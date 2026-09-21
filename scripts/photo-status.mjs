/**
 * Shows which images on the site are still the illustrated placeholders and which
 * are real photos, and warns about photos that are too small, too heavy or not real JPEGs.
 *
 *   npm run photos:status
 *
 * No libraries needed. The list of slots comes from scripts/placeholder-hashes.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const imgDir = path.join(root, 'public', 'images');
const hashes = JSON.parse(fs.readFileSync(path.join(root, 'scripts', 'placeholder-hashes.json'), 'utf8'));

const MIN_WIDTH = { hero: 1600, destinations: 1400, experiences: 1200, stories: 1200, stays: 900, og: 1200 };
const MAX_KB = 700;

function jpegSize(buf) {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  const sof = new Set([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf]);
  let i = 2;
  while (i < buf.length - 9) {
    if (buf[i] !== 0xff) { i++; continue; }
    const marker = buf[i + 1];
    if (marker === 0xff) { i++; continue; }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) { i += 2; continue; }
    if (sof.has(marker)) return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  return null;
}

const groups = {};
const problems = [];
let real = 0, placeholder = 0, missing = 0;

for (const [rel, placeholderHash] of Object.entries(hashes)) {
  const group = rel.includes('/') ? rel.split('/')[0] : 'og';
  const label = rel.startsWith('destinations/') && /-\d\.jpg$/.test(rel) ? 'destination gallery' : group;
  groups[label] ??= { total: 0, real: 0, todo: [] };
  groups[label].total++;

  const file = path.join(imgDir, ...rel.split('/'));
  if (!fs.existsSync(file)) { missing++; groups[label].todo.push(rel + ' (MISSING)'); continue; }

  const buf = fs.readFileSync(file);
  if (crypto.createHash('sha1').update(buf).digest('hex') === placeholderHash) {
    placeholder++;
    groups[label].todo.push(rel);
    continue;
  }

  real++;
  groups[label].real++;
  const size = jpegSize(buf);
  const kb = Math.round(buf.length / 1024);
  if (!size) problems.push(`${rel}: not a real JPEG - convert it to .jpg (do not just rename the extension)`);
  else if (size.width < (MIN_WIDTH[group] ?? 1200)) problems.push(`${rel}: only ${size.width}px wide - use at least ${MIN_WIDTH[group] ?? 1200}px for a sharp result`);
  if (kb > MAX_KB) problems.push(`${rel}: ${kb} KB - compress it (aim for under ${MAX_KB} KB) so pages load fast`);
}

const total = real + placeholder + missing;
console.log('\nSerendib Trails - image status');
console.log('='.repeat(46));
console.log(`Real photos: ${real} of ${total}   (illustrated placeholders: ${placeholder}, missing files: ${missing})\n`);
for (const [label, g] of Object.entries(groups)) {
  console.log(`${label.padEnd(20)} ${String(g.real).padStart(2)} / ${g.total} real`);
}

const todo = Object.entries(groups).filter(([, g]) => g.todo.length);
if (todo.length) {
  console.log('\nStill to replace (start with hero and destinations - they are the most visible):');
  for (const [label, g] of todo) {
    const names = g.todo.length > 6 ? `${g.todo.slice(0, 5).join(', ')} ... and ${g.todo.length - 5} more` : g.todo.join(', ');
    console.log(`  ${label}: ${names}`);
  }
}
if (problems.length) {
  console.log('\nCheck these photos:');
  for (const p of problems) console.log('  !! ' + p);
}
console.log('\nSee PHOTO-CHECKLIST.txt for what to photograph or search for, and where to find free images.\n');
