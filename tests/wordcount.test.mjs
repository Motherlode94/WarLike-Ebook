import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {countWords,stripMarkup,autoState,findDuplicates,buildReport,readingMinutes,TARGET} from '../tools/wordcount/count.mjs';
import {extractChapters} from '../tools/manuscript/extract.mjs';

test('apostrophes, traits d’union et accents : un mot chacun',()=>{
 assert.equal(countWords('L’ombre d’aujourd’hui n\'est pas peut-être là.'),6);
 assert.equal(countWords('Élodie, Ægir et œuvre : ÀÉÎÕÜ'),5);
});
test('tirets de dialogue isolés, puces et séparateurs ne comptent pas',()=>{
 assert.equal(countWords('— Qu’as-tu fait ?\n– Rien.\n- Peut-être.\n* * *\n…'),4);
});
test('balises, scripts, styles, commentaires et entités',()=>{
 const html='<p>Un&nbsp;mot &amp; deux</p><script>var a="ignoré ignoré";</script><style>p{color:red}</style><!-- caché --><b>trois</b>';
 assert.equal(countWords(html),4);
 assert.equal(stripMarkup('&#233;t&#xE9;').trim(),'été');
 assert.equal(countWords(null),0);
});
test('états automatiques : jamais révisé ni certifié',()=>{
 assert.equal(autoState(138),'synopsis');assert.equal(autoState(454),'brouillon');assert.equal(autoState(1911),'développé');
});
test('doublons détectés mais non retirés du total',()=>{
 const para='Elle avança lentement dans le couloir sombre, sans lâcher la poignée de la porte qui grinçait encore.';
 const eps=[{number:1,title:'a',text:para+'\n\nAutre.'},{number:2,title:'b',text:'Début différent.\n\n'+para.toUpperCase()}];
 const d=findDuplicates(eps);assert.equal(d.length,1);assert.deepEqual(d[0].episodes,[1,2]);
 const r=buildReport([{kind:'episode',number:1,title:'a',text:eps[0].text},{kind:'episode',number:2,title:'b',text:eps[1].text}]);
 assert.equal(r.totals.episodeWords,countWords(eps[0].text)+countWords(eps[1].text));assert.equal(r.duplicates.count,1);
});
test('prologue, arcs et branches comptés séparément ; les titres ne gonflent pas les épisodes',()=>{
 const e=(number,w)=>({kind:'episode',number,title:'Titre de '+number,text:'mot '.repeat(w)});
 const r=buildReport([{kind:'prologue',number:0,title:'Prologue',text:'mot '.repeat(50)},e(1,100),e(10,100),e(11,200),{...e(2,999),branch:'fin-b'}]);
 assert.equal(r.totals.prologueWords,50);assert.equal(r.totals.episodeWords,400);assert.equal(r.totals.totalWords,450);
 assert.deepEqual(r.arcs.map(a=>[a.arc,a.words]),[[1,200],[2,200]]);assert.equal(r.totals.branchWords,999);
 assert.equal(r.episodes[0].titleWords,3);
 assert.equal(readingMinutes(2300),10);
});
test('le rapport publié correspond au manuscrit et ne contient aucun extrait de texte',()=>{
 const html=readFileSync(new URL('../abandon-des-immortels.html',import.meta.url),'utf8');
 const chapters=extractChapters(html),report=JSON.parse(readFileSync(new URL('../assets/ebook/chayah-wordcount.json',import.meta.url),'utf8'));
 assert.equal(report.episodes.length,chapters.length-1);
 assert.equal(report.totals.episodeWords,report.episodes.reduce((s,r)=>s+r.words,0));
 assert.equal(report.target.words,TARGET.words);
 // extractChapters uses a VM realm; create the input array in this realm so strict equality checks data, not foreign Array prototypes.
 const entries=Array.from(chapters,(c,number)=>({...c,number,kind:number===0?'prologue':'episode'}));
 assert.deepEqual(report,buildReport(entries,{generatedFrom:'abandon-des-immortels.html'}));
 const sample=chapters[5].text.split(/\s+/).slice(0,6).join(' ');
 assert.equal(JSON.stringify(report).includes(sample),false);
});
test('extraction : tableau chapters avec guillemets et crochets dans le texte',()=>{
 const html='<script>const chapters=[["T1","un [crochet] \\"cité\\""],["T2","deux"]];const x=1</script>';
 const c=extractChapters(html);assert.equal(c.length,2);assert.equal(c[0].text,'un [crochet] "cité"');
 assert.throws(()=>extractChapters('<script></script>'));
});


test('ARC.10 : douze jours de LUNARÉTH avant le retour dans EP074',()=>{
 const chapters=extractChapters(readFileSync(new URL('../abandon-des-immortels.html',import.meta.url),'utf8'));
 const days=['Huitième','Neuvième','Dixième','Onzième','Douzième'];
 for(const [i,day] of days.entries())assert.ok(chapters[69+i].text.startsWith(day+' jour des vacances de ZI — LUNARÉTH.'));
 assert.match(chapters[73].text,/Au matin suivant, lorsque les douze journées seraient entièrement écoulées, ils ouvriraient le passage vers le Palais des Sept Lunes\.$/);
 assert.equal(chapters[74].title,'Le retour aux Sept Lunes');
 assert.ok(chapters[74].text.startsWith('Au matin suivant la douzième nuit — LUNARÉTH.'));
});
