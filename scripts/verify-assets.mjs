#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';

// Usage: node scripts/verify-assets.mjs [directory-to-serve]
// Resolve against the current project, so the same check can validate a build copy.
const root = path.resolve(process.cwd(), process.argv[2] || 'dist');
const failures = new Set();
const checked = new Set();
const external = new Set();
const imageExtensions = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg', '.avif', '.gif']);

function walk(directory) {
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap(entry => {
    const filename = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(filename) : entry.isFile() ? [filename] : [];
  });
}

function reference(value, from, label = path.relative(root, from)) {
  if (typeof value !== 'string') return;
  const raw = value.trim();
  if (!raw || raw.startsWith('#') || /^(?:data|blob|mailto|tel|javascript):/i.test(raw)) return;
  if (/^(?:https?:)?\/\//i.test(raw)) { external.add(raw); return; }
  if (raw.includes('${')) return; // Constructed paths are checked explicitly below.
  let relative;
  try { relative = decodeURIComponent(raw.split(/[?#]/, 1)[0]); }
  catch { failures.add(`${label}: malformed URL ${raw}`); return; }
  const filename = relative.startsWith('/')
    ? path.resolve(root, '.' + relative)
    : path.resolve(path.dirname(from), relative);
  const withinRoot = path.relative(root, filename);
  if (withinRoot.startsWith('..' + path.sep) || withinRoot === '..' || path.isAbsolute(withinRoot)) {
    failures.add(`${label}: reference leaves the served directory: ${raw}`);
    return;
  }
  checked.add(withinRoot);
  if (!fs.existsSync(filename) || !fs.statSync(filename).isFile()) {
    failures.add(`${label}: missing file ${withinRoot}`);
  }
}

function asset(value, label) {
  reference(value, path.join(root, 'index.html'), label);
}

function scanJson(value, label) {
  if (typeof value === 'string' && /^(?:\.\/|\/)?(?:assets|data)\/[^\s]+\.[a-z0-9]+(?:[?#].*)?$/i.test(value)) {
    asset(value, label);
  } else if (Array.isArray(value)) {
    value.forEach((child, index) => scanJson(child, `${label}[${index}]`));
  } else if (value && typeof value === 'object') {
    Object.entries(value).forEach(([key, child]) => scanJson(child, `${label}.${key}`));
  }
}

function json(relative) {
  const filename = path.join(root, relative);
  try { return JSON.parse(fs.readFileSync(filename, 'utf8')); }
  catch (error) { failures.add(`${relative}: ${error.message}`); return null; }
}

if (!fs.existsSync(root) || !fs.statSync(root).isDirectory()) {
  console.error(`Missing served directory: ${root}`);
  process.exit(1);
}

const files = walk(root);
for (const filename of files) {
  const extension = path.extname(filename).toLowerCase();
  if (!['.html', '.css', '.js', '.mjs', '.json'].includes(extension)) continue;
  const source = fs.readFileSync(filename, 'utf8');
  const label = path.relative(root, filename);
  if (extension === '.json') {
    try { scanJson(JSON.parse(source), label); }
    catch (error) { failures.add(`${label}: invalid JSON: ${error.message}`); }
    continue;
  }
  if (['.js', '.mjs'].includes(extension)) {
    for (const match of source.matchAll(/\b(?:import|export)\s+(?:[^'";]*?\s+from\s*)?(['"])([^'"\r\n]+)\1/g)) {
      reference(match[2], filename);
    }
    for (const match of source.matchAll(/\bimport\s*\(\s*(['"])([^'"\r\n]+)\1\s*\)/g)) {
      reference(match[2], filename);
    }
  }
  if (extension === '.html') {
    for (const match of source.matchAll(/\b(?:src|href|poster)\s*=\s*(['"])(.*?)\1/gi)) {
      reference(match[2].replaceAll('&amp;', '&'), filename);
    }
    for (const match of source.matchAll(/\bsrcset\s*=\s*(['"])(.*?)\1/gi)) {
      if (match[2].trim().startsWith('data:')) continue;
      for (const candidate of match[2].split(',')) reference(candidate.trim().split(/\s+/, 1)[0], filename);
    }
  }
  if (extension === '.css') {
    for (const match of source.matchAll(/url\(\s*(['"]?)(.*?)\1\s*\)/gi)) reference(match[2], filename);
    for (const match of source.matchAll(/@import\s+(['"])(.*?)\1/gi)) reference(match[2], filename);
  }
  // Complete literal asset URLs only: a prefix such as 'assets/ring-' is not a file.
  for (const match of source.matchAll(/(['"`])((?:\.\/|\/)?(?:assets|data)\/[^'"`\s]+)\1/g)) {
    if (/\.[a-z0-9]+(?:[?#].*)?$/i.test(match[2])) asset(match[2], label);
  }
}

let badges = [];
try {
  ({badges} = await import(pathToFileURL(path.join(root, 'catalog.mjs')).href));
  const {legacyCatalog} = await import(pathToFileURL(path.join(root, 'legacy.mjs')).href);
  for (const badge of badges) if (badge.art) asset(badge.art, `catalog: ${badge.id}`);
  for (const badge of Object.values(legacyCatalog)) if (badge.art) asset(badge.art, `legacy: ${badge.id}`);
} catch (error) { failures.add(`Cannot load the runtime catalogs: ${error.message}`); }

// These filenames are assembled from known enum values at runtime.
for (const tier of ['silver', 'gold', 'diamond']) asset(`assets/ring-${tier}.png`, 'dynamic tier artwork');
for (const family of ['A', 'B', 'C', 'D', 'E', 'E2']) asset(`assets/boards/${family}.png`, 'reference boards');

const exportedCatalog = json('data/badge-catalog.v2.json');
const exportedManifest = json('data/asset-manifest.v2.json');
const productArtwork = json('data/product-artwork.json');
if (productArtwork) Object.entries(productArtwork).forEach(([id, value]) => asset(value, `product artwork: ${id}`));
if (exportedCatalog && exportedManifest) {
  const exported = new Map((exportedCatalog.badges || []).map(badge => [badge.id, badge]));
  const assets = new Map((exportedManifest.assets || []).map(item => [item.badgeId, item]));
  for (const badge of badges) {
    const entry = exported.get(badge.id);
    const entryAsset = assets.get(badge.id);
    if (!entry || entry.art !== badge.art || entry.assetStatus !== badge.assetStatus) {
      failures.add(`Stale badge-catalog.v2.json artwork for ${badge.id}; run node scripts-export.mjs`);
    }
    if (!entryAsset || entryAsset.artworkUrl !== badge.art || entryAsset.status !== badge.assetStatus) {
      failures.add(`Stale asset-manifest.v2.json artwork for ${badge.id}; run node scripts-export.mjs`);
    }
  }
  if (exported.size !== badges.length || assets.size !== badges.length) {
    failures.add('Integration export badge counts differ from the runtime catalog; run node scripts-export.mjs');
  }
}

const images = files.filter(filename => imageExtensions.has(path.extname(filename).toLowerCase()));
const byExtension = Object.fromEntries([...imageExtensions].map(extension => [extension, images.filter(filename => path.extname(filename).toLowerCase() === extension).length]).filter(([, count]) => count));
console.log(JSON.stringify({
  directory: path.relative(process.cwd(), root) || '.',
  files: files.length,
  imageFiles: images.length,
  imageBytes: images.reduce((total, filename) => total + fs.statSync(filename).size, 0),
  imageFormats: byExtension,
  runtimeBadges: badges.length,
  checkedLocalReferences: checked.size,
  externalResources: [...external].sort(),
  failures: [...failures].sort(),
}, null, 2));
if (failures.size) process.exitCode = 1;
else console.log('Asset, module and integration-export checks passed.');
