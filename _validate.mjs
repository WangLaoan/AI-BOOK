import fs from 'fs';

const catalog = fs.readFileSync('socratopia_catalog.md', 'utf8');
const lines = catalog.split('\n');
const all = JSON.parse(fs.readFileSync('all.json', 'utf8'));

console.log('=== Deep Validation ===\n');

// 1. Count ### headings
const h3Lines = lines.filter(l => l.startsWith('### '));
console.log(`### headings: ${h3Lines.length}`);
console.log(`Total lines: ${lines.length}`);

// 2. For each slug, find link and verify ### before it
let noLink = [];
let noH3 = [];
let dupes = [];
let seen = {};

for (const slug of all.available) {
  // Find the link line for this exact slug (not substring match)
  let linkIdx = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes(`/library/${slug}`) &&
        (lines[i].endsWith(slug) || lines[i].includes(slug + ')') || lines[i].includes(slug + ' '))) {
      linkIdx = i;
      break;
    }
  }

  if (linkIdx === -1) {
    noLink.push(slug);
    continue;
  }

  // Track for duplicates
  if (seen[linkIdx]) {
    dupes.push(slug);
  }
  seen[linkIdx] = true;

  // Look backwards for ###
  let hasH3 = false;
  for (let j = linkIdx - 1; j >= Math.max(0, linkIdx - 10); j--) {
    if (lines[j].startsWith('### ')) { hasH3 = true; break; }
    if (lines[j].startsWith('## ')) break;
  }
  if (!hasH3) noH3.push({slug, line: linkIdx + 1, context: lines.slice(linkIdx - 2, linkIdx + 2).join(' | ')});
}

if (noLink.length) {
  console.log(`\n❌ No link found: ${noLink.length}`);
  noLink.forEach(s => console.log(`  ${s}`));
} else {
  console.log('✅ All slugs have links');
}

if (noH3.length) {
  console.log(`\n❌ No ### before link: ${noH3.length}`);
  noH3.forEach(n => console.log(`  ${n.slug} at line ${n.line}: ${n.context}`));
} else {
  console.log('✅ All entries have ### heading');
}

if (dupes.length) {
  console.log(`\n❌ Duplicate links: ${dupes.length}`);
  dupes.forEach(s => console.log(`  ${s}`));
} else {
  console.log('✅ No duplicate entries');
}

// 3. Check for formatting issues
let issues = [];
for (let i = 0; i < lines.length; i++) {
  const l = lines[i];
  // Check for lines starting with -- that should be -
  if (l.startsWith('-- ') || l.startsWith('--\t')) {
    issues.push(`Line ${i+1}: starts with --: ${l.substring(0, 60)}`);
  }
  // Check for garbled encoding
  if (/[�]/.test(l)) {
    issues.push(`Line ${i+1}: U+FFFD: ${l.substring(0, 60)}`);
  }
  // Check for MYMEMORY
  if (l.includes('MYMEMORY')) {
    issues.push(`Line ${i+1}: MYMEMORY: ${l.substring(0, 60)}`);
  }
}

if (issues.length) {
  console.log(`\n❌ Format issues: ${issues.length}`);
  issues.slice(0, 20).forEach(i => console.log(`  ${i}`));
  if (issues.length > 20) console.log(`  ... and ${issues.length - 20} more`);
} else {
  console.log('✅ No format issues');
}

// 4. Check entry completeness (sample 1st, last, and random)
console.log('\n--- Structure Sample ---');
function findEntry(slug) {
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes(`/library/${slug}`)) {
      const start = Math.max(0, i - 2);
      const end = Math.min(lines.length, i + 4);
      return lines.slice(start, end);
    }
  }
  return [];
}

const sampleSlugs = [all.available[0], all.available[100], all.available[359]];
for (const s of sampleSlugs) {
  console.log(`\nEntry for ${s}:`);
  findEntry(s).forEach((l, i) => console.log(`  ${l}`));
}

// 5. Summary
console.log(`\n=== Summary ===`);
console.log(`Slugs in all.json: ${all.available.length}`);
console.log(`### headings: ${h3Lines.length}`);
console.log(`Total lines: ${lines.length}`);
console.log(`No link: ${noLink.length}`);
console.log(`No ###: ${noH3.length}`);
console.log(`Format issues: ${issues.length}`);

if (noLink.length === 0 && noH3.length === 0 && dupes.length === 0 && issues.length === 0 && h3Lines.length === all.available.length) {
  console.log('\n✅ ALL CLEAN!');
} else {
  console.log(`\n⚠️  ${noLink.length + noH3.length + dupes.length + issues.length} issues found`);
}
