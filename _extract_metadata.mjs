// Extract Chinese title map + book metadata from Socratopia
// Step 1: extract titleZhMap from any book page (it's a global map)
// Step 2: for each book, get English description + series info from its page
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOCRA_DIR = __dirname;

function httpGet(url) {
  return new Promise((resolve, reject) => {
    const mod = url.startsWith('https') ? https : http;
    mod.get(url, { timeout: 30000 }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', reject).on('timeout', function() { this.destroy(); reject(new Error('timeout')); });
  });
}

// Extract metadata from a book page HTML
function extractMeta(html, slug) {
  // Extract meta description
  const descMatch = html.match(/<meta name="description" content="([^"]*)"/);
  const description = descMatch ? descMatch[1].replace(/&#x27;/g, "'").replace(/&amp;/g, '&') : '';

  // Extract English title from <title> tag
  const titleMatch = html.match(/<title>([^<]*)<\/title>/);
  const titleEn = titleMatch ? titleMatch[1].replace(/ — Socratopia Library$/, '').trim() : '';

  // Extract series info from HTML (more reliable than JSON parsing)
  let seriesName = '';
  let seriesPosition = 0;
  // Try colophon: <b>Series</b> · <!-- -->Text...
  const colophonMatch = html.match(/<b>Series<\/b>\s*[^<]*<!--\s*-->\s*([^<,]+?)(?:,|\s*<)/);
  if (colophonMatch) {
    seriesName = colophonMatch[1].replace(/&#x27;/g, "'").replace(/&amp;/g, '&').trim();
    // Also try to extract volume number from the colophon value
    const volMatch = colophonMatch[1].match(/Vol\.\s*(\w+)/);
    if (volMatch) {
      const romanMap = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 };
      seriesPosition = romanMap[volMatch[1]] || 0;
    }
  }
  // Also try series rail label
  if (!seriesName) {
    const railMatch = html.match(/bo-series-label[^<]*<em>([^<]+)<\/em>/);
    if (railMatch) seriesName = railMatch[1].replace(/&#x27;/g, "'").trim();
  }

  // Get the hook (short description) from enJson in __next_f pushes
  // It's embedded like: \"hook\":\"...\"
  let hook = '';
  const hookMatch = html.match(/\\"hook\\":\\"((?:\\\\.|[^\\"])*)\\"/);
  if (!hookMatch) {
    // Try unescaped
    const hookMatch2 = html.match(/"hook"\s*:\s*"((?:\\.|[^"\\])*)"/);
    if (hookMatch2) hook = hookMatch2[1];
  } else {
    hook = hookMatch[1];
  }
  hook = hook.replace(/\\u003c/g, '<').replace(/\\u003e/g, '>').replace(/\\"/g, '"');
  hook = hook.replace(/<[^>]+>/g, '').trim();

  // Get primary subject / level
  const subjectMatch = html.match(/"primarySubject"\s*:\s*"([^"]+)"/);
  const subject = subjectMatch ? subjectMatch[1] : '';
  const levelMatch = html.match(/"levels"\s*:\s*\[([^\]]+)\]/);
  const levels = levelMatch ? levelMatch[1].replace(/"/g, '').split(',').map(s => s.trim()) : [];

  return {
    slug,
    titleEn,
    description,
    seriesName,
    seriesPosition,
    hook,
    subject,
    levels
  };
}

async function main() {
  // Step 1: Fetch one book page to get the titleZhMap
  const allData = JSON.parse(fs.readFileSync(path.join(SOCRA_DIR, 'all.json'), 'utf8'));
  const books = allData.available;
  console.error(`Total books in index: ${books.length}`);

  // Try to get titleZhMap from a book page (should be on any page)
  const sampleSlug = books.includes('investment-foundation-portfolio-en') ? 'investment-foundation-portfolio-en' : books[0];
  console.error(`Fetching ${sampleSlug} for titleZhMap...`);
  let { data: pageHtml } = await httpGet(`https://www.socratopia.app/library/${sampleSlug}`);
  let tzIdx = pageHtml.indexOf('titleZhMap');
  if (tzIdx === -1) {
    console.error('titleZhMap not found, trying first book...');
    const resp = await httpGet(`https://www.socratopia.app/library/${books[0]}`);
    pageHtml = resp.data;
    tzIdx = pageHtml.indexOf('titleZhMap');
    if (tzIdx === -1) {
      console.error('Still not found! Page length:', pageHtml.length);
      process.exit(1);
    }
  }
  console.error(`Found titleZhMap at index ${tzIdx}`);

  // The titleZhMap is a JSON object value. Extract it by counting braces
  const colonIdx = pageHtml.indexOf(':', tzIdx + 10);
  const bracesStart = pageHtml.indexOf('{', colonIdx);
  let depth = 1, i = bracesStart + 1;
  while (i < pageHtml.length && depth > 0) {
    if (pageHtml[i] === '{') depth++;
    else if (pageHtml[i] === '}') depth--;
    i++;
  }
  const rawMapStr = pageHtml.substring(bracesStart, i);
  console.error(`Raw map string length: ${rawMapStr.length}`);

  // Unescape the JSON string: the data is inside a JS string so quotes are \"
  let cleaned = rawMapStr.replace(/\\"/g, '"').replace(/\\n/g, ' ').replace(/\\\\/g, '\\');
  // Also replace template expressions like ${...} with placeholder
  cleaned = cleaned.replace(/\$\{[^}]+\}/g, '" "');
  // Fix any remaining escaped forward slashes
  cleaned = cleaned.replace(/\\\//g, '/');

  // Parse as JSON
  let titleZhMap = {};
  try {
    titleZhMap = JSON.parse(cleaned);
    console.error(`Parsed! ${Object.keys(titleZhMap).length} Chinese titles`);
  } catch(e) {
    console.error('Parse error:', e.message);
    // Write raw for debugging
    const errPos = e.pos || e.position || 0;
    console.error('Around error:', cleaned.substring(Math.max(0, errPos - 30), errPos + 30));
    process.exit(1);
  }

  // Save the Chinese title map
  fs.writeFileSync(path.join(SOCRA_DIR, '_title_zh_map.json'), JSON.stringify(titleZhMap, null, 2));

  // Step 2: For each book, fetch metadata (description, series)
  // Check what's already done
  const META_FILE = path.join(SOCRA_DIR, '_book_meta.json');
  let meta = {};
  if (fs.existsSync(META_FILE)) {
    try { meta = JSON.parse(fs.readFileSync(META_FILE, 'utf8')); } catch(e) {}
  }
  console.error(`\nExisting meta: ${Object.keys(meta).length} books`);

  const toFetch = books.filter(b => !meta[b] || !meta[b].description);
  console.error(`Books to fetch: ${toFetch.length}`);

  // Concurrent fetch
  const CONCURRENCY = 8;
  let idx = 0;

  async function worker() {
    while (true) {
      const i = idx++;
      if (i >= toFetch.length) break;
      const slug = toFetch[i];

      try {
        const { status, data } = await httpGet(`https://www.socratopia.app/library/${slug}`);
        if (status !== 200) {
          console.error(`  [${i+1}/${toFetch.length}] ${slug} — HTTP ${status}`);
          meta[slug] = { slug, titleEn: '', description: '', seriesName: '', seriesPosition: 0, hook: '', subject: '', levels: [] };
          continue;
        }
        const m = extractMeta(data, slug);
        // Add Chinese title from map
        m.titleZh = titleZhMap[slug] || '';
        meta[slug] = m;
        console.error(`  [${i+1}/${toFetch.length}] ${slug} → ${m.titleZh || m.titleEn.substring(0, 40)}`);
      } catch(e) {
        console.error(`  [${i+1}/${toFetch.length}] ${slug} — ERROR ${e.message}`);
        meta[slug] = { slug, titleEn: '', description: '', seriesName: '', titleZh: '' };
      }

      // Save periodically
      if (i % 10 === 0) {
        fs.writeFileSync(META_FILE, JSON.stringify(meta, null, 2));
      }
    }
  }

  const workers = [];
  for (let w = 0; w < CONCURRENCY; w++) workers.push(worker());
  await Promise.all(workers);

  // Final save
  fs.writeFileSync(META_FILE, JSON.stringify(meta, null, 2));
  console.error(`\nDone! ${Object.keys(meta).length} books metadata saved.`);

  // Generate catalog
  generateCatalog(meta, titleZhMap, books);
}

function generateCatalog(meta, titleZhMap, books) {
  // Group by series
  const seriesMap = new Map(); // seriesName -> { books, slug? }
  const standalone = [];

  for (const slug of books) {
    const m = meta[slug];
    if (!m) continue; // skip un-fetched
    const zh = m.titleZh || titleZhMap[slug] || '';
    const en = m.titleEn || '';
    const desc = m.hook || m.description || '';
    const series = m.seriesName || '';
    // Treat "Standalone" as no series
    const isStandalone = !series || series === 'Standalone';

    const entry = { slug, zh, en, desc, seriesPosition: m.seriesPosition || 0 };
    if (!isStandalone) {
      if (!seriesMap.has(series)) seriesMap.set(series, []);
      seriesMap.get(series).push(entry);
    } else {
      standalone.push(entry);
    }
  }

  // Sort series by name
  const sortedSeries = [...seriesMap.entries()].sort((a, b) => a[0].localeCompare(b[0]));

  let output = `# Socratopia 中文书目清单\n\n`;
  output += `> 总计 ${books.length} 本书，`;
  output += `其中 ${sortedSeries.reduce((s, [,v]) => s + v.length, 0)} 本属于 ${sortedSeries.length} 个系列，`;
  output += `${standalone.length} 本独立书籍。\n\n`;
  output += `_生成日期：2026-07-03_\n\n`;

  output += `---\n\n`;

  // Series-based books
  for (const [seriesName, sBooks] of sortedSeries) {
    sBooks.sort((a, b) => (a.seriesPosition || 99) - (b.seriesPosition || 99));
    output += `## ${seriesName}\n\n`;
    for (const b of sBooks) {
      output += `### ${b.zh || b.en}\n`;
      output += `- **英文名**：${b.en}\n`;
      if (b.zh) output += `- **中文名**：${b.zh}\n`;
      output += `- **链接**：[socratopia](https://www.socratopia.app/library/${b.slug})\n`;
      if (b.desc) output += `- **简介**：${b.desc}\n`;
      output += '\n';
    }
  }

  // Standalone books
  if (standalone.length > 0) {
    standalone.sort((a, b) => (a.zh || a.en).localeCompare(b.zh || b.en));
    output += `## 独立书籍（无系列归属）\n\n`;
    for (const b of standalone) {
      output += `### ${b.zh || b.en}\n`;
      output += `- **英文名**：${b.en}\n`;
      if (b.zh) output += `- **中文名**：${b.zh}\n`;
      output += `- **链接**：[socratopia](https://www.socratopia.app/library/${b.slug})\n`;
      if (b.desc) output += `- **简介**：${b.desc}\n`;
      output += '\n';
    }
  }

  fs.writeFileSync(path.join(SOCRA_DIR, 'socratopia_catalog.md'), output, 'utf8');
  console.error(`Catalog saved to socratopia_catalog.md (${output.length} chars)`);
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
