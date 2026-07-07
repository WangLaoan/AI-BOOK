// Socratopia Library — HTTP Bulk Crawler (SSR direct, no CDP)
// Usage: node crawl_http.mjs [--resume]

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SOCRA_DIR = __dirname;
const ALL_JSON = path.join(SOCRA_DIR, 'all.json');
const ARGS = process.argv.slice(2);
const RESUME = ARGS.includes('--resume');

const MAX_CHAPTERS = 35; // Max chapters to probe per book
const CONCURRENCY = 5;   // Parallel downloads

// === HTTP helpers ===

function httpGet(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { timeout: 15000 }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, data }));
    }).on('error', reject).on('timeout', function() { this.destroy(); reject(new Error('timeout')); });
  });
}

// === Chapter content extraction from SSR HTML ===

const VOID_TAGS = new Set([
  'area','base','br','col','embed','hr','img','input','link','meta','param',
  'source','track','wbr','path','circle','rect','svg','use','stop','animate',
  'feGaussianBlur','feMerge','feMergeNode','feOffset','feBlend'
]);

// Find matching closing tag for an opening tag at openIdx.
// Uses tag-depth counting with void/self-closing awareness.
function findMatchingClose(html, openIdx) {
  let depth = 0, i = openIdx;
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1 || lt + 1 >= html.length) return -1;
    const next = html[lt + 1];
    if (next === '/') {
      depth--;
      const gt = html.indexOf('>', lt + 2);
      if (gt === -1) return -1;
      if (depth < 0) return gt;
      i = gt + 1;
    } else if (next === '!' && html[lt + 2] === '-' && html[lt + 3] === '-') {
      const endc = html.indexOf('-->', lt + 4);
      i = endc > 0 ? endc + 3 : lt + 4;
    } else if (next !== '?' && next !== '!') {
      depth++;
      let gn = lt + 1;
      while (gn < html.length && /[a-zA-Z:]/.test(html[gn])) gn++;
      const tagname = html.substring(lt + 1, gn).toLowerCase();
      let gt = lt + 1, selfClosing = false;
      while (gt < html.length && html[gt] !== '>') {
        if (html[gt] === '/' && html[gt + 1] === '>') selfClosing = true;
        if (html[gt] === '"' || html[gt] === "'") {
          const q = html[gt++];
          while (gt < html.length && html[gt] !== q) { if (html[gt] === '\\') gt++; gt++; }
        }
        gt++;
      }
      if (selfClosing || VOID_TAGS.has(tagname)) depth--;
      i = gt + 1;
    } else {
      i = lt + 2;
    }
  }
  return -1;
}

function extractChapterContent(html) {
  const pos = html.indexOf('class="chapter-content"');
  if (pos === -1) return null;
  let start = pos;
  while (start > 0 && html[start] !== '<') start--;
  if (!html.substring(start, start + 5).match(/<div/i)) return null;
  const closeGt = findMatchingClose(html, start);
  if (closeGt === -1) return null;
  return html.substring(start, closeGt + 1);
}

function htmlToMarkdown(html) {
  let md = html;

  // KaTeX: replace <span class="katex">...<annotation>tex</annotation>...</span> with $tex$
  let result = '', lastIdx = 0;
  const katexRe = /<span class="katex[^"]*"[^>]*>/g;
  let match;
  while ((match = katexRe.exec(md)) !== null) {
    const openIdx = match.index;
    const closeGt = findMatchingClose(md, openIdx);
    if (closeGt === -1) { katexRe.lastIndex = openIdx + 1; continue; }
    const block = md.substring(openIdx, closeGt + 1);
    const ann = block.match(/<annotation[^>]*>([\s\S]*?)<\/annotation>/);
    const tex = ann ? ann[1].trim().replace(/\s+/g, ' ') : '';
    result += md.substring(lastIdx, openIdx) + (tex ? '$' + tex + '$' : '');
    lastIdx = closeGt + 1;
    katexRe.lastIndex = lastIdx;
  }
  result += md.substring(lastIdx);
  md = result;

  // Headers
  md = md.replace(/<h1[^>]*>/gi, '# ').replace(/<\/h1>/gi, '\n\n');
  md = md.replace(/<h2[^>]*>/gi, '## ').replace(/<\/h2>/gi, '\n\n');
  md = md.replace(/<h3[^>]*>/gi, '### ').replace(/<\/h3>/gi, '\n\n');
  md = md.replace(/<h4[^>]*>/gi, '#### ').replace(/<\/h4>/gi, '\n\n');

  // <style>
  md = md.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');

  // Code blocks
  md = md.replace(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, (_, c) => '\n```\n' + c.trim() + '\n```\n\n');
  md = md.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`');

  // Blockquotes
  md = md.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (_, c) =>
    '> ' + c.trim().split('\n').join('\n> ') + '\n\n');

  // Ordered lists
  md = md.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (_, items) => {
    const lis = items.match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];
    return lis.map((li, i) => (i + 1) + '. ' + li.replace(/<\/?li[^>]*>/g, '').trim()).join('\n') + '\n\n';
  });
  // Unordered lists
  md = md.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (_, items) => {
    const lis = items.match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];
    return lis.map(li => '- ' + li.replace(/<\/?li[^>]*>/g, '').trim()).join('\n') + '\n\n';
  });

  // Bold/italic
  md = md.replace(/<strong>/gi, '**').replace(/<\/strong>/gi, '**');
  md = md.replace(/<em>/gi, '*').replace(/<\/em>/gi, '*');
  md = md.replace(/<b[^>]*>/gi, '**').replace(/<\/b>/gi, '**');
  md = md.replace(/<i[^>]*>/gi, '*').replace(/<\/i>/gi, '*');

  // Links
  md = md.replace(/<a\s+href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)');
  // Images
  md = md.replace(/<img[^>]*src="([^"]*)"[^>]*>/gi, '![]($1)');

  // Tables
  md = md.replace(/<table[^>]*>([\s\S]*?)<\/table>/gi, (_, content) => {
    const trs = content.match(/<tr[^>]*>([\s\S]*?)<\/tr>/gi) || [];
    const rows = trs.map(tr =>
      '|' + ((tr.match(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi) || [])
        .map(td => ' ' + td.replace(/<\/?t[dh][^>]*>/g, '').trim() + ' ')).join('|') + '|');
    if (rows.length > 1) {
      const sep = '|' + rows[0].split('|').slice(1, -1).map(() => '---').join('|') + '|';
      return rows[0] + '\n' + sep + '\n' + rows.slice(1).join('\n') + '\n\n';
    }
    return rows.join('\n') + '\n\n';
  });

  // Paragraphs
  md = md.replace(/<p[^>]*>/g, '').replace(/<\/p>/g, '\n\n');

  // Horizontal rules and line breaks
  md = md.replace(/<hr[^>]*\/?>/g, '\n---\n\n');
  md = md.replace(/<br[^>]*\/?>/g, '\n');

  // Remove remaining tags
  md = md.replace(/<[^>]+>/g, '');

  // HTML entities
  md = md.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
  md = md.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&#x2F;/g, '/');
  md = md.replace(/&#x201[CD]/g, m => m.includes('C') ? '“' : '”');
  md = md.replace(/&#x201[89]/g, m => m.includes('8') ? '‘' : '’');
  md = md.replace(/&#x201[34]/g, m => m.includes('3') ? '–' : '—');
  md = md.replace(/&#xA0;/g, ' ').replace(/&nbsp;/g, ' ');
  md = md.replace(/&hellip;/g, '…').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–');
  md = md.replace(/&lsquo;/g, '‘').replace(/&rsquo;/g, '’');
  md = md.replace(/&ldquo;/g, '“').replace(/&rdquo;/g, '”');

  // Zero-width chars
  md = md.replace(/[​‌‍]/g, '');

  // Cleanup
  md = md.replace(/\n{4,}/g, '\n\n\n');
  md = md.replace(/ +\n/g, '\n');
  return md.trim();
}

// === Download a single chapter (returns {ch, content} or null) ===

async function tryChapter(book, chNum) {
  const url = `https://www.socratopia.app/library/${book}/chapter-${chNum}`;
  try {
    const { status, data } = await httpGet(url);
    if (status !== 200) return null;
    const raw = extractChapterContent(data);
    if (!raw) return null;
    const inner = raw.replace(/^<div[^>]*>/, '').replace(/<\/div>$/, '').trim();
    const markdown = inner ? htmlToMarkdown(inner) : null;
    return markdown ? { ch: chNum, content: markdown } : null;
  } catch {
    return null;
  }
}

// === Batched probe-and-save for a book ===
// Probes chapters in batches of 8 to avoid overwhelming the server.
// Returns array of chapter numbers found.

async function probeAndSaveBatched(book, bookDir) {
  const found = [];
  const BATCH = 8;
  let emptyBatches = 0;

  for (let start = 0; start <= MAX_CHAPTERS && emptyBatches < 2; start += BATCH) {
    const end = Math.min(start + BATCH, MAX_CHAPTERS + 1);
    const promises = [];

    for (let ch = start; ch < end; ch++) {
      promises.push(tryChapter(book, ch));
    }

    const results = await Promise.all(promises);
    let batchFound = 0;

    for (const result of results) {
      if (result) {
        const chFile = path.join(bookDir, `ch${result.ch}.md`);
        fs.writeFileSync(chFile, result.content, 'utf8');
        found.push(result.ch);
        batchFound++;
      }
    }

    if (batchFound === 0) {
      emptyBatches++;
    } else {
      emptyBatches = 0;
    }
  }

  found.sort((a, b) => a - b);

  // Filter: keep sequential chapters, stop at 2+ gap
  const cleanFound = [];
  for (const ch of found) {
    if (ch === 0) { cleanFound.push(ch); continue; }
    const expectedPrev = cleanFound.length > 0
      ? (cleanFound[cleanFound.length - 1] + 1) : 1;
    if (ch <= expectedPrev + 1) {
      cleanFound.push(ch);
    } else {
      break;
    }
  }

  if (cleanFound.length > 0) {
    console.error(`  ${cleanFound.length} chapters: ${cleanFound.join(', ')}`);
  }
  return cleanFound;
}

// === Process a single book (probe, download, save, build index) ===

async function processBook(book, status, statusFile) {
  const bookDir = path.join(SOCRA_DIR, book);
  if (!fs.existsSync(bookDir)) fs.mkdirSync(bookDir, { recursive: true });

  const chapters = await probeAndSaveBatched(book, bookDir);

  if (chapters.length === 0) {
    console.error(`  [EMPTY]`);
    status[book] = { status: 'empty', chapters: 0 };
    fs.writeFileSync(statusFile, JSON.stringify(status, null, 2));
    return 0;
  }

  // Build combined file and index
  let combined = '';
  for (const ch of chapters) {
    const chFile = path.join(bookDir, `ch${ch}.md`);
    if (fs.existsSync(chFile)) {
      combined += fs.readFileSync(chFile, 'utf8') + '\n\n---\n\n';
    }
  }
  fs.writeFileSync(path.join(bookDir, '_full.md'), combined.trim(), 'utf8');

  const indexLines = chapters.map(ch => {
    const f = path.join(bookDir, `ch${ch}.md`);
    const size = fs.statSync(f)?.size || 0;
    const title = fs.readFileSync(f, 'utf8').split('\n')[0]?.replace(/^#\s*/, '')?.trim() || '';
    return `- Ch ${ch}: [${title || `Chapter ${ch}`}](ch${ch}.md) (${size} bytes)`;
  });
  fs.writeFileSync(path.join(bookDir, '_index.md'), `# ${book}\n\n${indexLines.join('\n')}\n`, 'utf8');

  status[book] = { status: 'done', chapters: chapters.length };
  fs.writeFileSync(statusFile, JSON.stringify(status, null, 2));

  return chapters.length;
}

// === Main ===

async function main() {
  const allData = JSON.parse(fs.readFileSync(ALL_JSON, 'utf8'));
  const books = allData.available;
  console.error(`Total books: ${books.length}`);

  // Load/resume progress
  const STATUS_FILE = path.join(SOCRA_DIR, '_status.json');
  let status = {};
  if (RESUME && fs.existsSync(STATUS_FILE)) {
    status = JSON.parse(fs.readFileSync(STATUS_FILE, 'utf8'));
    console.error(`Resumed: ${Object.keys(status).length} books known`);
  }

  const toProcess = books.filter(b => !status[b] || status[b].status !== 'done');
  console.error(`Books to process: ${toProcess.length}\n`);

  // Process books concurrently
  const CONCURRENCY = 6;
  let totalChapters = 0;
  let completed = 0;
  let idx = 0;

  async function worker() {
    let chapters = 0;
    while (true) {
      const i = idx++;
      if (i >= toProcess.length) break;
      const book = toProcess[i];
      console.error(`[${i + 1}/${toProcess.length}] ${book}`);
      try {
        chapters += await processBook(book, status, STATUS_FILE);
        completed++;
      } catch (e) {
        console.error(`  ERROR: ${e.message}`);
        status[book] = { status: 'error', chapters: 0 };
        fs.writeFileSync(STATUS_FILE, JSON.stringify(status, null, 2));
      }
    }
    return chapters;
  }

  // Launch workers
  const workers = [];
  for (let w = 0; w < CONCURRENCY; w++) {
    workers.push(worker());
  }
  const workerResults = await Promise.all(workers);
  totalChapters = workerResults.reduce((a, b) => a + b, 0);

  // Summary
  const done = Object.values(status).filter(s => s.status === 'done').length;
  const empty = Object.values(status).filter(s => s.status === 'empty').length;
  const totalCh = Object.values(status).filter(s => s.status === 'done').reduce((s, v) => s + v.chapters, 0);
  console.error(`\n${'='.repeat(50)}`);
  console.error(`Done! ${done} books (${empty} empty/404, ${toProcess.length - done - empty} errors) of ${books.length}`);
  console.error(`Total chapters: ${totalCh}`);

  // Master index
  const masterIndex = books
    .filter(b => status[b]?.status === 'done')
    .map(b => `- [${b}](${b}/_index.md) — ${status[b].chapters} chapters`)
    .join('\n');
  fs.writeFileSync(path.join(SOCRA_DIR, 'README.md'),
    `# Socratopia Library — Scraped Books\n` +
    `Total: ${done} books, ${totalCh} chapters\n\n${masterIndex}\n`, 'utf8');
}

main().catch(e => { console.error('Fatal:', e); process.exit(1); });
