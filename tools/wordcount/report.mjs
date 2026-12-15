// Usage : node tools/wordcount/report.mjs [--out assets/ebook/chayah-wordcount.json] [--check]
// Lit le manuscrit de L'Abandon des Immortels, écrit un rapport JSON sans extrait de texte (aucun spoiler).
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {dirname} from 'node:path';
import {extractChapters} from '../manuscript/extract.mjs';
import {buildReport} from './count.mjs';
const args=process.argv.slice(2),opt=n=>{const i=args.indexOf(n);return i>=0?args[i+1]:null};
const source=opt('--source')||'abandon-des-immortels.html',out=opt('--out')||'assets/ebook/chayah-wordcount.json';
const chapters=extractChapters(readFileSync(source,'utf8'));
const entries=chapters.map((c,i)=>/^prologue\b/i.test(c.title)?{kind:'prologue',number:0,...c}:{kind:'episode',number:i,...c});
const report=buildReport(entries,{generatedFrom:source});
const json=JSON.stringify(report,null,1)+'\n';
if(args.includes('--check')){let current='';try{current=readFileSync(out,'utf8')}catch{}if(current!==json){console.error('Rapport obsolète : relancer node tools/wordcount/report.mjs');process.exit(1)}console.log('Rapport à jour');process.exit(0)}
mkdirSync(dirname(out),{recursive:true});writeFileSync(out,json);
const t=report.totals;console.log(`${t.totalWords} mots (prologue ${t.prologueWords}, épisodes ${t.episodeWords}) · ${t.episodesWritten} épisodes · ${t.progressVsEpisodeTarget} % de l'objectif · doublons ${report.duplicates.count}`);
