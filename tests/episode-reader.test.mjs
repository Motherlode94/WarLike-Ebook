// The shared episode reader of the novels (text-episode-reader.js).
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const source = readFileSync(new URL('../text-episode-reader.js', import.meta.url), 'utf8');

test('the storage helper is used through its get and set, never called as a function', () => {
  // `store` is an object. Calling it stopped the reader when it opened: no table of contents and no text.
  assert.match(source, /const store=\{get\(k\)/);
  assert.doesNotMatch(source, /\bstore\(/);
  assert.match(source, /store\.get\('wl-episode-font'\)/);
  assert.match(source, /store\.get\('wl-episode-theme'\)/);
});

test('the reader mounts on a page shaped like the novels and shows the first episode', () => {
  // A small stand-in for the page: enough of the DOM for the reader to mount.
  const made = [];
  const element = (tag = 'div') => {
    const node = {tag, children: [], classList: {add() {}, toggle() { return false; }, remove() {}, contains: () => false}, style: {setProperty() {}}, dataset: {},
      attributes: {}, textContent: '', hidden: false, value: '', tabIndex: 0,
      setAttribute(name, value) { this.attributes[name] = String(value); }, getAttribute(name) { return this.attributes[name] ?? null; },
      append(...nodes) { this.children.push(...nodes); }, prepend(...nodes) { this.children.unshift(...nodes); }, insertBefore(node) { this.children.push(node); }, replaceChildren(...nodes) { this.children = nodes; },
      addEventListener() {}, removeEventListener() {}, focus() {}, scrollIntoView() {}, remove() {},
      querySelector(selector) { return selector === 'article' ? article : selector === 'nav' ? navs[0] : element(); },
      querySelectorAll(selector) { return selector === 'nav' ? navs : []; },
      getBoundingClientRect: () => ({top: 0, height: 1000}),
    };
    made.push(node);
    return node;
  };
  const article = element('article'), navs = [element('nav'), element('nav')];
  const byId = {reader: element('section'), status: element('p'), text: element('div'), title: element('h2'), theme: element('button'), previous: element('button'), next: element('button'), speak: element('button'), stop: element('button')};
  const memory = new Map();
  const window = {innerHeight: 800, addEventListener() {}, scrollTo() {}, speechSynthesis: {cancel() {}, speak() {}}, location: {hash: ''}};
  const document = {getElementById: id => byId[id] ?? (byId[id] = element()), querySelectorAll: () => [], querySelector: () => element(), createElement: element, body: element('body'), addEventListener() {}, documentElement: element('html')};
  const localStorage = {getItem: key => memory.get(key) ?? null, setItem: (key, value) => memory.set(key, value)};
  new Function('window', 'document', 'localStorage', 'history', 'SpeechSynthesisUtterance', 'requestAnimationFrame', source)(window, document, localStorage, {replaceState() {}}, function () {}, callback => callback());
  assert.equal(typeof window.mountTextEpisodeReader, 'function');
  assert.doesNotThrow(() => window.mountTextEpisodeReader([['Épisode un', 'Premier paragraphe.\n\nSecond paragraphe.'], ['Épisode deux', 'Suite.']], 'essai-lecteur'));
  assert.ok(memory.has('wl-episode-font'), 'the reading preferences are saved through the helper');
});
