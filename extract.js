// Browser-side JS: extract chapter content as Markdown
(function() {
  try {
  var content = document.querySelector('.chapter-content');
  if (!content) return 'ERROR: no .chapter-content found';

  var parts = [];

  function getNodeText(node) {
    try {
    if (node.nodeType === 3) return node.textContent;
    if (node.nodeType !== 1) return '';
    var tag = node.tagName.toLowerCase();
    if (tag === 'script' || tag === 'style') return '';
    if (tag === 'span' && node.className && node.className.indexOf('katex') !== -1) {
      var annotation = node.querySelector('annotation');
      if (annotation) {
        return '$' + annotation.textContent.trim() + '$';
      }
    }
    var text = '';
    for (var i = 0; i < node.childNodes.length; i++) {
      text += getNodeText(node.childNodes[i]);
    }
    return text;
    } catch(e) { return '[err:'+e.message+']'; }
  }

  function getCleanText(node) {
    var text = getNodeText(node);
    text = text.replace(/[​‌‍]/g, '');
    return text.trim();
  }

  function extractNode(node) {
    try {
    if (!node || !node.tagName) return;
    var tag = node.tagName.toLowerCase();

    if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') {
      var text = getCleanText(node);
      var level = parseInt(tag[1]);
      if (text) parts.push({t:'h', l:level, text:text});
      return;
    }
    if (tag === 'p') {
      var text = getCleanText(node);
      if (text) parts.push({t:'p', text:text});
      return;
    }
    if (tag === 'blockquote') {
      var text = getCleanText(node);
      if (text) parts.push({t:'bq', text:text});
      return;
    }
    if (tag === 'pre') {
      var codeText = node.textContent.trim();
      var codeEl = node.querySelector('code');
      var lang = codeEl ? (codeEl.className.match(/language-(\w+)/)?.[1] || '') : '';
      if (codeText) parts.push({t:'code', lang:lang, text:codeText});
      return;
    }
    if (tag === 'ul' || tag === 'ol') {
      var items = [];
      var lis = node.querySelectorAll(':scope > li');
      for (var j = 0; j < lis.length; j++) {
        var itemText = getCleanText(lis[j]);
        if (itemText) items.push(itemText);
      }
      if (items.length) parts.push({t:'list', ordered:tag==='ol', items:items});
      return;
    }
    if (tag === 'table') {
      var rows = [];
      var trs = node.querySelectorAll('tr');
      for (var r = 0; r < trs.length; r++) {
        var cells = [];
        var tds = trs[r].querySelectorAll('td, th');
        for (var c = 0; c < tds.length; c++) {
          cells.push(getCleanText(tds[c]));
        }
        if (cells.length) rows.push(cells);
      }
      if (rows.length) parts.push({t:'table', rows:rows});
      return;
    }
    if (tag === 'hr') {
      parts.push({t:'hr'});
      return;
    }
    for (var k = 0; k < node.childNodes.length; k++) {
      if (node.childNodes[k].nodeType === 1) {
        extractNode(node.childNodes[k]);
      }
    }
    } catch(e) { parts.push({t:'p', text:'[ERROR: '+e.message+']'}); }
  }

  extractNode(content);

  var md = '';
  for (var i = 0; i < parts.length; i++) {
    var p = parts[i];
    switch(p.t) {
      case 'h':
        md += '#'.repeat(p.l) + ' ' + p.text + '\n\n';
        break;
      case 'p':
        md += p.text + '\n\n';
        break;
      case 'bq':
        md += '> ' + p.text.split('\n').join('\n> ') + '\n\n';
        break;
      case 'code':
        md += '```' + p.lang + '\n' + p.text + '\n```\n\n';
        break;
      case 'list':
        for (var j = 0; j < p.items.length; j++) {
          md += (p.ordered ? (j+1)+'. ' : '- ') + p.items[j] + '\n';
        }
        md += '\n';
        break;
      case 'table':
        if (p.rows.length > 0) {
          md += '| ' + p.rows[0].join(' | ') + ' |\n';
          md += '| ' + p.rows[0].map(function(){return '---'}).join(' | ') + ' |\n';
          for (var k = 1; k < p.rows.length; k++) {
            md += '| ' + p.rows[k].join(' | ') + ' |\n';
          }
          md += '\n';
        }
        break;
      case 'hr':
        md += '---\n\n';
        break;
    }
  }
  return md;
  } catch(e) { return 'FATAL: '+e.message; }
})();
