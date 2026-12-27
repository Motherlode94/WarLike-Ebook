import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');

test('le crossover CHAYAH est un hors-série séparé, lié depuis la saga',()=>{
 const saga=read('chayah-saga.html'),chapter=read('chayah-une-eternite-a-tes-cotes.html');
 assert.match(saga,/href="chayah-une-eternite-a-tes-cotes.html"/);
 assert.match(saga,/88 épisodes et prologue/);
 assert.match(chapter,/Univers alternatif/);
 assert.match(chapter,/FIN DU CHAPITRE/);
 assert.match(chapter,/L’éveil de la première étoile/);
 assert.match(chapter,/href="chayah-saga.html"/);
 const ids=[...chapter.matchAll(/id="(part\d+)"/g)].map(m=>m[1]);
 assert.equal(ids.length,9);
 assert.equal(new Set(ids).size,9);
 for(const id of ids)assert.ok(chapter.includes('href="#'+id+'"'));
 assert.doesNotMatch(chapter,/<(?:script|link|iframe|img)[^>]+(?:src|href)=["']https?:/);
});
