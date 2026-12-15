// Extrait le tableau `chapters` ([[titre, texte], …]) d'un lecteur HTML autonome, sans exécuter le reste de la page.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
export function extractChapters(html){
 const marker='const chapters=',a=html.indexOf(marker);
 if(a<0)throw new Error('tableau chapters introuvable');
 let depth=0,quote='',escaped=false,end=-1;
 for(let i=a+marker.length;i<html.length;i++){
  const c=html[i];
  if(quote){if(escaped)escaped=false;else if(c==='\\')escaped=true;else if(c===quote)quote='';continue}
  if(c==='"'||c==="'"||c==='`'){quote=c;continue}
  if(c==='[')depth++;else if(c===']'&&--depth===0){end=i+1;break}
 }
 if(end<0)throw new Error('tableau chapters non fermé');
 const value=vm.runInNewContext('('+html.slice(a+marker.length,end)+')',Object.create(null),{timeout:2000});
 if(!Array.isArray(value)||value.some(c=>!Array.isArray(c)||typeof c[0]!=='string'||typeof c[1]!=='string'))throw new Error('format de chapitre invalide');
 return value.map(([title,text])=>({title,text}));
}
export const extractChaptersFromFile=file=>extractChapters(readFileSync(file,'utf8'));
