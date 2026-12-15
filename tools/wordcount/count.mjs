// EBOOK.WORDCOUNT.01 — comptage lexical unique, reproductible, indépendant du lecteur HTML.
// Règle (v1) : un mot = une suite de caractères non blancs contenant au moins une lettre ou un chiffre Unicode.
//  - élisions et apostrophes (l’ombre, c'est, aujourd’hui) : 1 mot, comme dans un traitement de texte ;
//  - mots composés avec trait d’union (peut-être, vingt-et-un) : 1 mot ;
//  - tirets de dialogue isolés (—, –, -), puces, « * * * » et autres signes seuls : 0 mot ;
//  - balises HTML, <script> et <style> retirés avant comptage ; entités &nbsp; &amp; … décodées.
// Les titres ne sont jamais ajoutés au volume des épisodes ; ils sont comptés à part (titleWords).
export const RULE_VERSION=1;
export const WORDS_PER_MINUTE=230;
export const TARGET={words:600000,episodes:100,prologueWords:5000,episodesPerArc:10};
const ENTITIES={nbsp:' ',amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",laquo:'«',raquo:'»',rsquo:'’',lsquo:'‘',hellip:'…',mdash:'—',ndash:'–'};
export function stripMarkup(input){
 return String(input??'')
  .replace(/<(script|style)\b[\s\S]*?<\/\1\s*>/gi,' ')
  .replace(/<!--[\s\S]*?-->/g,' ')
  .replace(/<[^>]*>/g,' ')
  .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(m,e)=>{
   if(e[0]==='#'){const code=e[1].toLowerCase()==='x'?parseInt(e.slice(2),16):parseInt(e.slice(1),10);try{return String.fromCodePoint(code)}catch{return ' '}}
   return ENTITIES[e.toLowerCase()]??m});
}
const WORD=/[\p{L}\p{N}]/u;
export function tokenize(text){return stripMarkup(text).split(/[\s   ]+/).filter(t=>WORD.test(t))}
export const countWords=text=>tokenize(text).length;
export const readingMinutes=words=>Math.max(0,Math.round(words/WORDS_PER_MINUTE*10)/10);
// État estimé d'après le seul volume : jamais « révisé » ni « certifié » (décision éditoriale, voir le manifeste de statuts).
export function autoState(words){return words<200?'synopsis':words<700?'brouillon':'développé'}
export function paragraphs(text){return String(text??'').split(/\n\s*\n/).map(p=>p.trim()).filter(Boolean)}
const normalize=t=>t.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
/** Paragraphes d'au moins `minWords` mots présents dans plusieurs épisodes (ou deux fois dans un épisode) : à examiner avant inclusion. */
export function findDuplicates(episodes,minWords=12){
 const seen=new Map();
 for(const ep of episodes)for(const p of paragraphs(ep.text)){
  if(countWords(p)<minWords)continue;
  const key=normalize(p);const hit=seen.get(key)||{words:countWords(p),where:[]};hit.where.push(ep.number);seen.set(key,hit);
 }
 return [...seen.values()].filter(h=>h.where.length>1).map(h=>({words:h.words,episodes:h.where,extraWords:h.words*(h.where.length-1)}));
}
/**
 * entries : [{kind:'prologue'|'episode', number, title, text, branch?}]
 * Les entrées `branch` (alternatives narratives) sont comptées à part et jamais dans le total unique.
 */
export function buildReport(entries,{target=TARGET,generatedFrom=''}={}){
 const main=entries.filter(e=>!e.branch),branches=entries.filter(e=>e.branch);
 const prologue=main.find(e=>e.kind==='prologue'),episodes=main.filter(e=>e.kind==='episode').sort((a,b)=>a.number-b.number);
 const row=e=>{const words=countWords(e.text);return {number:e.number,title:e.title,words,titleWords:countWords(e.title),paragraphs:paragraphs(e.text).length,readingMinutes:readingMinutes(words),autoState:autoState(words)}};
 const epRows=episodes.map(row),prologueRow=prologue?row(prologue):null;
 const arcs=new Map();
 for(const r of epRows){const arc=Math.ceil(r.number/target.episodesPerArc),a=arcs.get(arc)||{arc,from:(arc-1)*target.episodesPerArc+1,to:arc*target.episodesPerArc,episodes:0,words:0};a.episodes++;a.words+=r.words;arcs.set(arc,a)}
 const arcRows=[...arcs.values()].map(a=>({...a,targetWords:Math.round((target.words)/(target.episodes/target.episodesPerArc)),readingMinutes:readingMinutes(a.words)}));
 const episodeWords=epRows.reduce((s,r)=>s+r.words,0),prologueWords=prologueRow?.words??0;
 const duplicates=findDuplicates([...(prologue?[prologue]:[]),...episodes]);
 const branchRows=branches.map(e=>({branch:e.branch,number:e.number,words:countWords(e.text)}));
 const states=Object.fromEntries(['synopsis','brouillon','développé'].map(s=>[s,epRows.filter(r=>r.autoState===s).length]));
 return {
  ruleVersion:RULE_VERSION,generatedFrom,wordsPerMinute:WORDS_PER_MINUTE,target,
  totals:{episodeWords,prologueWords,totalWords:episodeWords+prologueWords,episodesWritten:epRows.length,
   progressVsEpisodeTarget:Math.round(episodeWords/target.words*10000)/100,progressVsPrologueTarget:Math.round(prologueWords/target.prologueWords*10000)/100,
   readingMinutes:readingMinutes(episodeWords+prologueWords),autoStates:states,branchWords:branchRows.reduce((s,b)=>s+b.words,0)},
  prologue:prologueRow,arcs:arcRows,episodes:epRows,branches:branchRows,
  duplicates:{count:duplicates.length,extraWords:duplicates.reduce((s,d)=>s+d.extraWords,0),items:duplicates.slice(0,50)}
 };
}
