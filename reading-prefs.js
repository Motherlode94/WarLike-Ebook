// WarLike Ebook: réglages de lecture locaux (taille, thème, largeur). Clé propre, aucune donnée existante touchée.
export const PREFS_KEY='warlike:reading-prefs:v1';
export const THEMES={clair:{bg:'#f7f3ea',ink:'#22232b'},sepia:{bg:'#ebe3d4',ink:'#2b2418'},nuit:{bg:'#14181f',ink:'#d9d4c7'}};
export const DEFAULTS={size:19,theme:'sepia',width:740};
const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
export function cleanPrefs(value){
 const v=value&&typeof value==='object'?value:{};
 const size=Number(v.size),width=Number(v.width);
 return {size:Number.isFinite(size)?clamp(Math.round(size),15,28):DEFAULTS.size,theme:Object.hasOwn(THEMES,v.theme)?v.theme:DEFAULTS.theme,width:Number.isFinite(width)?clamp(Math.round(width/20)*20,560,920):DEFAULTS.width};
}
export function loadPrefs(storage=globalThis.localStorage){try{return cleanPrefs(JSON.parse(storage.getItem(PREFS_KEY)||'{}'))}catch{return {...DEFAULTS}}}
export function savePrefs(prefs,storage=globalThis.localStorage){try{storage.setItem(PREFS_KEY,JSON.stringify(cleanPrefs(prefs)));return true}catch{return false}}
export function applyPrefs(el,prefs){const p=cleanPrefs(prefs),t=THEMES[p.theme];el.style.setProperty('--prose-size',p.size+'px');el.style.setProperty('--prose-width',p.width+'px');el.style.setProperty('--prose-bg',t.bg);el.style.setProperty('--prose-ink',t.ink);el.dataset.theme=p.theme;return p}
export function mountReadingPrefs({target,host,storage=globalThis.localStorage}){
 let prefs=applyPrefs(target,loadPrefs(storage));
 const bar=document.createElement('div');bar.className='prefs-bar';bar.setAttribute('role','group');bar.setAttribute('aria-label','Réglages de lecture');
 const btn=(label,aria,fn)=>{const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=label;b.setAttribute('aria-label',aria);b.onclick=()=>{prefs=applyPrefs(target,fn({...prefs}));savePrefs(prefs,storage);sync()};bar.append(b);return b};
 btn('A−','Diminuer la taille du texte',p=>({...p,size:p.size-1}));btn('A+','Augmenter la taille du texte',p=>({...p,size:p.size+1}));
 btn('Colonne −','Réduire la largeur de colonne',p=>({...p,width:p.width-60}));btn('Colonne +','Élargir la colonne',p=>({...p,width:p.width+60}));
 const themes=Object.keys(THEMES).map(name=>btn(name[0].toUpperCase()+name.slice(1),'Thème '+name,p=>({...p,theme:name})));
 const sync=()=>themes.forEach((b,i)=>b.setAttribute('aria-pressed',String(Object.keys(THEMES)[i]===prefs.theme)));sync();
 host.append(bar);return bar;
}
