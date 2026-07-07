// Direct HTTP extraction — no CDP needed since content is SSR'd
// Usage: node extract_raw.mjs <book-slug> [chapter-number]

const https = require('https');

const book = process.argv[2] || 'critical-thinking-en';
const ch = process.argv[3] || '1';
const url = `https://www.socratopia.app/library/${book}/chapter-${ch}`;

// Void elements that never have closing tags
const VOID = new Set([
  'area','base','br','col','embed','hr','img','input','link','meta','param',
  'source','track','wbr','path','circle','rect','svg','use','stop','animate',
  'feGaussianBlur','feMerge','feMergeNode','feOffset','feBlend'
]);

// Extract outer HTML of <div class="chapter-content"> (SSR rendered)
function extractChapterContent(html) {
  const pos = html.indexOf('class="chapter-content"');
  if (pos === -1) return null;

  let start = pos;
  while (start > 0 && html[start] !== '<') start--;
  if (!html.substring(start, start + 5).match(/<div/i)) return null;

  let depth = 0;
  let i = start;
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1 || lt + 1 >= html.length) return null;

    const next = html[lt + 1];
    // Closing tag </...>
    if (next === '/') {
      depth--;
      const gt = html.indexOf('>', lt + 2);
      if (gt === -1) return null;
      if (depth < 0) return html.substring(start, gt + 1);
      i = gt + 1;
    }
    // Comment <!--...-->
    else if (next === '!' && html[lt + 2] === '-' && html[lt + 3] === '-') {
      const endc = html.indexOf('-->', lt + 4);
      if (endc === -1) return null;
      i = endc + 3;
    }
    // Opening tag
    else if (next !== '?' && next !== '!') {
      depth++;
      // Extract tag name (starts at lt+1)
      let gn = lt + 1;
      while (gn < html.length && /[a-zA-Z:]/.test(html[gn])) gn++;
      const tagname = html.substring(lt + 1, gn).toLowerCase();

      // Find end of tag
      let gt = lt + 1;
      let selfClosing = false;
      while (gt < html.length && html[gt] !== '>') {
        if (html[gt] === '/' && html[gt + 1] === '>') selfClosing = true;
        if (html[gt] === '"' || html[gt] === "'") {
          const q = html[gt++];
          while (gt < html.length && html[gt] !== q) {
            if (html[gt] === '\\') gt++;
            gt++;
          }
        }
        gt++;
      }
      if (selfClosing || VOID.has(tagname)) depth--;
      i = gt + 1;
    } else {
      i = lt + 2;
    }
  }
  return null;
}

// Find matching closing tag, returns index of '>'
function findCloseTag(html, openIdx, tagName) {
  let depth = 0;
  let i = openIdx;
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1) return -1;
    const next = html[lt + 1];
    if (next === '/') {
      const gt = html.indexOf('>', lt + 2);
      if (gt === -1) return -1;
      const closeTag = html.substring(lt + 2, gt).trim().split(/\s/)[0];
      if (closeTag.toLowerCase() === tagName) {
        if (depth === 0) return gt;
        depth--;
      }
      i = gt + 1;
    } else if (/[a-zA-Z]/.test(next)) {
      const gt = html.indexOf('>', lt + 2);
      if (gt === -1) return -1;
      const openTag = html.substring(lt + 1, gt).trim().split(/\s/)[0];
      if (openTag.toLowerCase() === tagName && html[gt - 1] !== '/') depth++;
      i = gt + 1;
    } else {
      const gt = html.indexOf('>', lt + 2);
      i = gt > 0 ? gt + 1 : lt + 2;
    }
  }
  return -1;
}

function htmlToMarkdown(html) {
  let md = html;

  // KaTeX: match outer span.katex and extract annotation
  let result = '';
  let lastIdx = 0;
  let re = /<span class="katex[^"]*"[^>]*>/g;
  let match;
  while ((match = re.exec(md)) !== null) {
    const openIdx = match.index;
    const closeGt = findCloseTag(md, openIdx, 'span');
    if (closeGt === -1) continue;

    const katexBlock = md.substring(openIdx, closeGt + 1);
    const annMatch = katexBlock.match(/<annotation[^>]*>([\s\S]*?)<\/annotation>/);
    const tex = annMatch ? annMatch[1].trim() : '';
    const replacement = tex ? '$' + tex.replace(/\s+/g, ' ') + '$' : '';

    result += md.substring(lastIdx, openIdx) + replacement;
    lastIdx = closeGt + 1;
    re.lastIndex = lastIdx; // skip past the replaced block
  }
  result += md.substring(lastIdx);
  md = result;

  // Headers
  md = md.replace(/<h1[^>]*>/gi, '# ').replace(/<\/h1>/gi, '\n\n');
  md = md.replace(/<h2[^>]*>/gi, '## ').replace(/<\/h2>/gi, '\n\n');
  md = md.replace(/<h3[^>]*>/gi, '### ').replace(/<\/h3>/gi, '\n\n');
  md = md.replace(/<h4[^>]*>/gi, '#### ').replace(/<\/h4>/gi, '\n\n');

  // <style> blocks
  md = md.replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '');

  // Code blocks
  md = md.replace(/<pre><code[^>]*>([\s\S]*?)<\/code><\/pre>/gi, (m, code) => {
    return '\n```\n' + code.trim() + '\n```\n\n';
  });
  md = md.replace(/<code[^>]*>([\s\S]*?)<\/code>/gi, '`$1`');

  // Blockquote
  md = md.replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, (m, content) => {
    return '> ' + content.trim().split('\n').join('\n> ') + '\n\n';
  });

  // Ordered lists
  md = md.replace(/<ol[^>]*>([\s\S]*?)<\/ol>/gi, (m, items) => {
    const lis = items.match(/<li[^>]*>([\s\S]*?)<\/li>/gi) || [];
    return lis.map((li, i) => (i + 1) + '. ' + li.replace(/<\/?li[^>]*>/g, '').trim()).join('\n') + '\n\n';
  });
  // Unordered lists
  md = md.replace(/<ul[^>]*>([\s\S]*?)<\/ul>/gi, (m, items) => {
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

  // Table
  md = md.replace(/<table[^>]*>([\s\S]*?)<\/table>/gi, (m, content) => {
    const rows = [];
    const trs = content.match(/<tr[^>]*>([\s\S]*?)<\/tr>/gi) || [];
    for (const tr of trs) {
      const cells = (tr.match(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/gi) || [])
        .map(td => ' ' + td.replace(/<\/?t[dh][^>]*>/g, '').trim() + ' ');
      rows.push('|' + cells.join('|') + '|');
    }
    if (rows.length > 1) {
      const sep = '|' + rows[0].split('|').slice(1, -1).map(() => '---').join('|') + '|';
      return rows[0] + '\n' + sep + '\n' + rows.slice(1).join('\n') + '\n\n';
    }
    return rows.join('\n') + '\n\n';
  });

  // Paragraphs
  md = md.replace(/<p[^>]*>/g, '').replace(/<\/p>/g, '\n\n');

  // Horizontal rules
  md = md.replace(/<hr[^>]*\/?>/g, '\n---\n\n');

  // Line breaks
  md = md.replace(/<br[^>]*\/?>/g, '\n');

  // Remove remaining HTML tags
  md = md.replace(/<[^>]+>/g, '');

  // HTML entities
  const entities = {
    '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"',
    '&#x27;': "'", '&#x2F;': '/', '&#x201C;': '“', '&#x201D;': '”',
    '&#x2018;': '‘', '&#x2019;': '’', '&#x2014;': '—',
    '&#x2013;': '–', '&#xA0;': ' ', '&nbsp;': ' ',
    '&hellip;': '…', '&mdash;': '—', '&ndash;': '–',
    '&lsquo;': '‘', '&rsquo;': '’', '&ldquo;': '“', '&rdquo;': '”',
  };
  for (const [k, v] of Object.entries(entities)) {
    md = md.replace(new RegExp(k, 'g'), v);
  }

  // Zero-width chars
  md = md.replace(/[​‌‍]/g, '');

  // Cleanup whitespace
  md = md.replace(/\n{4,}/g, '\n\n\n');
  md = md.replace(/ +\n/g, '\n');

  return md.trim();
}

console.error(`Fetching ${url} ...`);

https.get(url, (res) => {
  if (res.statusCode !== 200) {
    console.error(`HTTP ${res.statusCode}`);
    process.exit(1);
  }

  let html = '';
  res.on('data', chunk => html += chunk);
  res.on('end', () => {
    const raw = extractChapterContent(html);
    if (!raw) {
      console.error('ERROR: chapter-content not found');
      process.exit(1);
    }

    // Remove outer <div class="chapter-content"> and </div>
    const inner = raw.replace(/^<div[^>]*>/, '').replace(/<\/div>$/, '').trim();
    const markdown = htmlToMarkdown(inner);
    console.log(markdown);
  });
}).on('error', e => {
  console.error('Error:', e.message);
  process.exit(1);
});
