// The security policy of the site, and what the pages must respect for it to hold.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = file => readFileSync(path.join(root, file), 'utf8');
const pages = [...readdirSync(root).filter(file => file.endsWith('.html')), ...readdirSync(path.join(root, 'livres')).filter(file => file.endsWith('.html')).map(file => 'livres/' + file)];
const policy = read('_headers').match(/Content-Security-Policy: (.+)/)[1];
const directive = name => policy.match(new RegExp(`(?:^|; )${name} ([^;]+)`))?.[1] ?? null;

test('nothing can be loaded from, or sent to, another site', () => {
  assert.equal(directive('default-src'), "'self'");
  for (const name of ['script-src', 'style-src', 'img-src', 'media-src', 'font-src', 'frame-src', 'connect-src']) {
    assert.doesNotMatch(directive(name), /https?:|\*/, name);
  }
  assert.equal(directive('object-src'), "'none'");
});

test('no page asks another site for a script, a stylesheet, a frame or an image', () => {
  assert.ok(pages.length >= 17);
  for (const page of pages) assert.doesNotMatch(read(page), /<(script|link|iframe|img)[^>]+(src|href)=["']https?:/, page);
});

test('the EPUB libraries are served by the site, with their licences', () => {
  const library = read('mes-livres.html');
  for (const file of ['vendor/jszip/jszip.min.js', 'vendor/epubjs/epub.min.js']) {
    assert.ok(library.includes(`./${file}`), file);
    assert.ok(existsSync(path.join(root, file)), file);
  }
  assert.match(read('vendor/jszip/LICENSE.markdown'), /MIT/);
  assert.match(read('vendor/epubjs/LICENSE'), /Redistribution and use/);
  assert.match(read('THIRD_PARTY_NOTICES.md'), /JSZip 3\.10\.1/);
  assert.match(read('THIRD_PARTY_NOTICES.md'), /epub\.js 0\.3\.93/);
});

test('the version is declared', () => {
  assert.match(JSON.parse(read('package.json')).version, /^\d+\.\d+\.\d+$/);
});
