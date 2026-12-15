import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {extractChapters} from '../tools/manuscript/extract.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const bible=read('../docs/chayah/bible-interne.md'),encyclopedia=JSON.parse(read('../assets/ebook/chayah-encyclopedie.json'));
const chapters=read('../abandon-des-immortels.html');

test('la bible n’invente aucun numéro d’épisode',()=>{
 const total=extractChapters(chapters).length-1;
 const refs=[...bible.matchAll(/EP(\d{3})/g)].map(m=>Number(m[1]));
 assert.ok(refs.length>100);
 assert.ok(refs.every(n=>n>=1&&n<=total),'référence hors manuscrit : '+refs.filter(n=>n>total||n<1));
});
test('les noms principaux cités existent dans le manuscrit',()=>{
 const text=extractChapters(chapters).map(c=>c.title+' '+c.text).join(' ');
 for(const name of ['CHAYAH','ZI','SÉRAPHINE','AZRAEL','ELYAN','KAVEN','VÉRATH','THALÉOR','NÉRÉVAN','NAHÉRA','LYSANDRE','AÉLYSIA','LUNARÉTH','FERROX','NÉON-VEL','MAËRA','TESSA'])assert.ok(text.includes(name),name);
});
test('la bible interne est marquée spoilers et ne se présente pas comme publique',()=>{
 assert.match(bible,/spoilers/i);assert.match(bible,/Ne pas publier/);
});
test('l’encyclopédie publique ne révèle rien au-delà des dix premiers épisodes',()=>{
 assert.ok(encyclopedia.entries.every(e=>e.revealedAt<=encyclopedia.revealedThrough&&e.revealedAt<=10));
 const secret=['AZRAEL','FERROX','KAVEN','ELYAN','VÉRATH','THALÉOR','NÉRÉVAN','NAHÉRA','LYSANDRE','AÉLYSIA','LUNARÉTH','la Mère','Être Unique','fragments','NÉON-VEL'];
 const json=JSON.stringify(encyclopedia);
 for(const w of secret)assert.equal(json.includes(w),false,w);
});
test('les entrées publiques ont un identifiant unique et un résumé',()=>{
 const ids=encyclopedia.entries.map(e=>e.id);assert.equal(new Set(ids).size,ids.length);
 assert.ok(encyclopedia.entries.every(e=>e.name&&e.summary&&e.type));
});
