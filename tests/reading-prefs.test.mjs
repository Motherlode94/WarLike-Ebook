import test from 'node:test';
import assert from 'node:assert/strict';
import {PREFS_KEY,DEFAULTS,cleanPrefs,loadPrefs,savePrefs,applyPrefs} from '../reading-prefs.js';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v)}};
test('valeurs invalides ramenées dans les bornes',()=>{
 assert.deepEqual(cleanPrefs(null),DEFAULTS);
 assert.deepEqual(cleanPrefs({size:99,theme:'rouge',width:10}),{size:28,theme:'sepia',width:560});
 assert.equal(cleanPrefs({size:'x'}).size,DEFAULTS.size);
});
test('sauvegarde, rechargement et stockage corrompu',()=>{
 const db=storage();assert.equal(savePrefs({size:22,theme:'nuit',width:800},db),true);
 assert.deepEqual(loadPrefs(db),{size:22,theme:'nuit',width:800});
 db.setItem(PREFS_KEY,'{bad');assert.deepEqual(loadPrefs(db),DEFAULTS);
});
test('applyPrefs écrit les variables CSS',()=>{
 const el={style:{props:{},setProperty(k,v){this.props[k]=v}},dataset:{}};
 applyPrefs(el,{size:21,theme:'nuit',width:700});
 assert.equal(el.style.props['--prose-size'],'21px');assert.equal(el.style.props['--prose-bg'],'#14181f');assert.equal(el.dataset.theme,'nuit');
});
