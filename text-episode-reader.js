/* Shared episodic reader. Keeps the original chapter array and storage key. */
(function(){
"use strict";
const $=id=>document.getElementById(id);
window.mountTextEpisodeReader=function(chapters,key){
 const arcs=Array.from(document.querySelectorAll('section[aria-label="Programme de la saison"] ol li')).map(x=>x.textContent);
 const reader=$('reader'), article=reader.querySelector('article'), controls=reader.querySelector('nav'), bottom=reader.querySelectorAll('nav')[1];
 const layout=document.createElement('div');layout.className='wl-reader-layout';
 const toc=document.createElement('aside');toc.className='wl-toc';toc.setAttribute('aria-label','Sommaire des épisodes');
 const main=document.createElement('div');main.className='wl-reader-main';layout.append(toc,main);reader.append(layout);main.append(controls,$('status'),article,bottom);
 controls.classList.add('wl-reader-controls');bottom.classList.add('wl-reader-controls');
 const progress=document.createElement('progress');progress.className='wl-progress';progress.max=100;progress.value=0;progress.setAttribute('aria-label','Progression dans cet épisode');main.insertBefore(progress,article);
 const meta=document.createElement('p');meta.className='wl-reading-meta';article.insertBefore(meta,$('text'));
 const title=$('title');title.tabIndex=-1;
 const buttons=[];const groups=[];const heading=document.createElement('h3');heading.textContent='Sommaire';toc.append(heading);
 const filter=document.createElement('input');filter.type='search';filter.placeholder='Rechercher un épisode';filter.setAttribute('aria-label','Rechercher un épisode');toc.append(filter);
 const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v);return true}catch{return false}}};
 let i=0, size=Number(store.get('wl-episode-font')||18), spacing=Number(store.get('wl-episode-leading')||1.85);
 if(!Number.isFinite(size))size=18;size=Math.min(28,Math.max(14,size));if(!Number.isFinite(spacing))spacing=1.85;spacing=Math.min(2.2,Math.max(1.5,spacing));
 const addButton=(label,fn)=>{const x=document.createElement('button');x.type='button';x.textContent=label;x.onclick=fn;controls.append(x);return x};
 const apply=()=>{document.body.style.setProperty('--wl-size',size+'px');document.body.style.setProperty('--wl-leading',String(spacing));store.set('wl-episode-font',String(size));store.set('wl-episode-leading',String(spacing))};
 addButton('A−',()=>{size=Math.max(14,size-1);apply()});addButton('A+',()=>{size=Math.min(28,size+1);apply()});
 addButton('Interligne',()=>{spacing=spacing>=2.15?1.5:Math.min(2.2,spacing+.2);apply()});
 const focus=addButton('Lecture seule',()=>{const active=document.body.classList.toggle('wl-focus');focus.setAttribute('aria-pressed',String(active));focus.textContent=active?'Afficher le sommaire':'Lecture seule'});focus.setAttribute('aria-pressed','false');
 const theme=$('theme');let mode=store.get('wl-episode-theme')||'dark';
 function setTheme(){document.body.classList.toggle('light',mode==='light');document.body.classList.toggle('wl-sepia',mode==='sepia');theme.textContent='Thème : '+({dark:'sombre',light:'clair',sepia:'sépia'}[mode]||'sombre');store.set('wl-episode-theme',mode)}
 theme.onclick=()=>{mode=({dark:'light',light:'sepia',sepia:'dark'}[mode]||'dark');setTheme()};setTheme();apply();
 function stop(){if('speechSynthesis' in window)window.speechSynthesis.cancel()}
 const words=s=>(s.match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[]).length;
 function position(){const rect=$('text').getBoundingClientRect();const height=Math.max(1,rect.height-window.innerHeight);progress.value=Math.max(0,Math.min(100,-rect.top/height*100));}
 function show(n,scroll){if(!Number.isInteger(n)||n<0||n>=chapters.length)return;stop();i=n;title.textContent=chapters[i][0];$('text').replaceChildren(...chapters[i][1].split(/\n\s*\n/).map(t=>{const p=document.createElement('p');p.textContent=t.trim()==='***'?'· · ·':t;if(t.trim()==='***')p.className='scene-break';return p}));$('picker').value=String(i);$('prev').disabled=i===0;$('next').disabled=i===chapters.length-1;buttons.forEach((x,j)=>{if(j===i)x.setAttribute('aria-current','true');else x.removeAttribute('aria-current')});if(i>0)groups[Math.floor((i-1)/10)].open=true;const saved=store.set(key,String(i));$('status').textContent=(i===0?'Prologue':'Épisode '+i+' / 100')+' · '+(chapters.length-1)+' épisodes disponibles · '+(saved?'Position enregistrée':'Position non enregistrée');const nwords=words(chapters[i][1]);meta.textContent=nwords.toLocaleString('fr-FR')+' mots · environ '+Math.max(1,Math.ceil(nwords/200))+' min';if(scroll){title.focus({preventScroll:true});title.scrollIntoView({block:'start'})}position();}
 function item(n,host){const label=n===0?chapters[0][0]:String(n).padStart(2,'0')+' — '+chapters[n][0];const bt=document.createElement('button');bt.type='button';bt.textContent=label;bt.onclick=()=>show(n,true);host.append(bt);buttons[n]=bt;const o=document.createElement('option');o.value=String(n);o.textContent=label;$('picker').append(o);}
 item(0,toc);for(let start=1;start<chapters.length;start+=10){const d=document.createElement('details'),s=document.createElement('summary');s.textContent=arcs[Math.floor((start-1)/10)]||('Épisodes '+start+'–'+Math.min(start+9,chapters.length-1));d.append(s);for(let n=start;n<Math.min(start+10,chapters.length);n++)item(n,d);toc.append(d);groups.push(d)}
 filter.oninput=()=>{const q=filter.value.trim().toLocaleLowerCase('fr');buttons.forEach(x=>x.hidden=!x.textContent.toLocaleLowerCase('fr').includes(q));groups.forEach(d=>{d.hidden=![...d.querySelectorAll('button')].some(x=>!x.hidden);if(q&&!d.hidden)d.open=true})};
 $('picker').onchange=()=>show(Number($('picker').value),true);$('prev').onclick=()=>show(i-1,true);$('next').onclick=()=>show(i+1,true);
 $('enter').onclick=()=>{$('gate').hidden=true;reader.hidden=false;const raw=store.get(key),saved=raw===null?0:Number(raw);show(Number.isInteger(saved)&&saved>=0&&saved<chapters.length?saved:0,true)};
 $('voice').onclick=()=>{if(!('speechSynthesis' in window)){$('status').textContent='Synthèse vocale indisponible';return}stop();const u=new SpeechSynthesisUtterance(chapters[i].join('. '));u.lang='fr-FR';speechSynthesis.speak(u)};$('stop').onclick=stop;
 window.addEventListener('scroll',position,{passive:true});window.addEventListener('resize',position);window.addEventListener('pagehide',stop);
 const initial=store.get(key);if(initial!==null&&Number.isInteger(Number(initial))&&Number(initial)>0&&Number(initial)<chapters.length)$('enter').textContent='J’ai 18 ans ou plus — Reprendre à l’épisode '+initial;
};
})();