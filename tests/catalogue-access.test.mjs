import vm from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('the 17 homepage books are all reachable from Seasons',()=>{
 const home=read('index.html'),seasons=read('saisons.html');
 const ids=[...home.match(/const items=\[([\s\S]*?)\];/)[1].matchAll(/(?:\bid:|'id':|"id":)\s*['"]([^'"]+)['"]/g)].map(m=>m[1]);
 const historic=[...seasons.match(/const books=\[([\s\S]*?)\];/)[1].matchAll(/id:'([^']+)'/g)].map(m=>m[1]);
 const links=[...seasons.matchAll(/href="([^"]+)" data-book="([^"]+)"/g)];
 assert.equal(ids.length,17);assert.equal(historic.length,8);assert.equal(links.length,9);
 assert.deepEqual([...historic,...links.map(m=>m[2])].sort(),ids.sort());
 const routes=JSON.parse(seasons.match(/const otherReaders=(\{[^\n]+\});/)[1]);
 for(const [,href,id] of links){assert.equal(routes[id],href);const [path,query]=href.split('?');const reader=read(path.replace(/^\.\//,''));assert.ok(reader.includes('<html'));if(query){const key=new URLSearchParams(query).get('livre');const script=read('romans/'+key+'.js');const window={};vm.runInNewContext(script,{window});const data=window.WARLIKE_BOOKS[key];assert.equal(data.chapters.length,key==='chayah'?3:50);}}
 assert.ok(home.includes("b.id==='seven'?'./seven-livre.html'"));
});
test('historical seasons contain all 50 chapters',()=>{for(const id of ["ligne","jours","toi","dieu","ombres","heures","archives","neon"]){const data=JSON.parse(read('assets/seasons/'+id+'.json'));assert.equal(data.chapters.length,50);assert.equal(data.episodes.length,10);}});
test('episodic readers are included in dashboard and backups',()=>{const dashboard=read('reading-dashboard.js'),backup=read('reading-backup.js');for(const id of ['abandon-immortels','favori-des-reines']){assert.ok(dashboard.includes("['"+id+"'"));assert.ok(backup.includes("'warlike-reading-"+id+"'"));}assert.ok(dashboard.includes("...EPISODIC.map"));assert.ok(read('ma-lecture.html').includes('value="episodic"'));});

test('Chayah Vehuih contient 50 lignes de récit par chapitre hors titres',()=>{
 const window={};
 vm.runInNewContext(read('romans/chayah.js'),{window});
 const {chapters}=window.WARLIKE_BOOKS.chayah;
 assert.equal(chapters.length,3);
 for(const {title,text} of chapters){
  const lines=text.split('\n\n');
  assert.equal(lines.length,50,title);
  assert.ok(lines.every(line=>line.trim()&&!line.includes('\n')));
 }
});
