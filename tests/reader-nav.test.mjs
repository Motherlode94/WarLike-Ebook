import test from 'node:test';
import assert from 'node:assert/strict';
import {keyAction,resumeChapter,scrollRatio} from '../reader-nav.js';
test('flèches et Échap ne s’activent pas dans un champ de saisie ni avec un modificateur',()=>{
 assert.equal(keyAction({key:'ArrowRight',target:{tagName:'DIV'}}),'next');
 assert.equal(keyAction({key:'ArrowLeft',target:{tagName:'BUTTON'}}),'prev');
 assert.equal(keyAction({key:'Escape',target:{}}),'close');
 assert.equal(keyAction({key:'ArrowRight',target:{tagName:'TEXTAREA'}}),null);
 assert.equal(keyAction({key:'ArrowRight',target:{tagName:'DIV',isContentEditable:true}}),null);
 assert.equal(keyAction({key:'ArrowRight',altKey:true,target:{}}),null);
 assert.equal(keyAction({key:'a',target:{}}),null);
 assert.equal(keyAction({key:'ArrowLeft',defaultPrevented:true,target:{}}),null);
});
test('reprise : dernier chapitre commencé, valeurs invalides ignorées',()=>{
 assert.equal(resumeChapter([1,2,7,3],50),7);
 assert.equal(resumeChapter([],50),null);
 assert.equal(resumeChapter(null,50),null);
 assert.equal(resumeChapter([0,51,'x',2.5],50),null);
 assert.equal(resumeChapter([50],50),50);
});
test('ratio de défilement borné',()=>{
 assert.equal(scrollRatio(0,2000,800),0);
 assert.equal(scrollRatio(600,2000,800),.5);
 assert.equal(scrollRatio(5000,2000,800),1);
 assert.equal(scrollRatio(10,500,800),1);
});
