import assert from 'node:assert/strict';
import { readFile, writeFile, rm, mkdir, cp, access } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const source = resolve(root, 'web');
const output = resolve(root, 'public');

// Validate first, so a source issue does not produce a partial deployment.
const index = await readFile(resolve(source, 'index.html'), 'utf8');
assert.match(index, /<!doctype html>/i);
assert.match(index, /Finance Helper/);
const cards = JSON.parse(await readFile(resolve(source, 'cards.json'), 'utf8'));
assert.ok(Array.isArray(cards) && cards.length > 0, 'Credit-card catalogue is missing');
assert.equal(new Set(cards.map(card => card.id)).size, cards.length, 'Duplicate card IDs');
for (const path of ['app.js', 'style.css', 'manifest.webmanifest', 'assets/finance-helper-chip-64.png', 'assets/finance-helper-chip-192.png']) {
  await access(resolve(source, path));
}
const manifest = JSON.parse(await readFile(resolve(source, 'manifest.webmanifest'), 'utf8'));
for (const icon of manifest.icons ?? []) await access(resolve(source, icon.src));

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(source, output, { recursive: true });
// Public static hosting intentionally does not enable private cloud APIs.
await writeFile(resolve(output, 'api-status.json'), JSON.stringify({
  authenticated: false, cloud: false, ai: false
}) + '\n');
assert.equal(await readFile(resolve(output, 'index.html'), 'utf8'), index);
const copied = JSON.parse(await readFile(resolve(output, 'cards.json'), 'utf8'));
assert.equal(copied.length, cards.length);
console.log('Vercel static build ready: public/index.html, ' + cards.length + ' catalogue entries, scripts and assets.');
