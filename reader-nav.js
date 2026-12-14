// WarLike Ebook: navigation clavier, barre de progression de chapitre et reprise. Aucune donnée nouvelle n'est stockée.
export function keyAction(event){
 if(!event||event.defaultPrevented||event.ctrlKey||event.metaKey||event.altKey)return null;
 const tag=String(event.target?.tagName||'').toUpperCase();
 if(['INPUT','TEXTAREA','SELECT'].includes(tag)||event.target?.isContentEditable)return null;
 return {ArrowLeft:'prev',ArrowRight:'next',Escape:'close'}[event.key]||null;
}
export function resumeChapter(completed,total){
 const list=(Array.isArray(completed)?completed:[]).filter(n=>Number.isInteger(n)&&n>=1&&n<=total);
 if(!list.length)return null;const last=Math.max(...list);
 return last>=total?total:last;
}
export function scrollRatio(top,height,viewport){const range=Math.max(0,height-viewport);return range?Math.min(1,Math.max(0,top/range)):1}
export function mountReaderNav({reader,prose,onPrev,onNext,onClose,isOpen=()=>!reader.hidden,win=window,doc=document}){
 const bar=doc.createElement('div');bar.className='chapter-progress';bar.setAttribute('role','progressbar');bar.setAttribute('aria-label','Progression dans le chapitre');bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');
 const fill=doc.createElement('div');bar.append(fill);reader.insertBefore(bar,reader.firstChild);
 const update=()=>{if(!isOpen())return;const r=reader.getBoundingClientRect(),h=r.height,seen=Math.max(0,-r.top);const v=Math.round(scrollRatio(seen,h,win.innerHeight)*100);fill.style.width=v+'%';bar.setAttribute('aria-valuenow',String(v))};
 win.addEventListener('scroll',update,{passive:true});win.addEventListener('resize',update);
 doc.addEventListener('keydown',e=>{if(!isOpen())return;const a=keyAction(e);if(!a)return;e.preventDefault();({prev:onPrev,next:onNext,close:onClose})[a]?.()});
 update();return {update};
}
