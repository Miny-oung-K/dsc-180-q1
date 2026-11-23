import assert from 'node:assert/strict';
import {analyzeMouth} from '../dist/mouth-dsp.mjs';
import {synthModel} from '../dist/plane-model.mjs';
const rate=48000;let seed=31;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/2147483648-1};
function recording(noise){const x=new Float32Array(rate);let last=0;for(let k=rate*.2;k<rate*.8;k++){const r=random(),hiss=(r-last)*.15;last=r;x[k]=.15*Math.sin(2*Math.PI*145*k/rate)+noise*hiss;}return x;}
const sounds=[0,.4,.8,1.5,3].map(n=>analyzeMouth(recording(n),rate));
console.log('voicing as friction increases',sounds.map(m=>m.voicing.toFixed(3)));
assert(sounds[0].voicing>.85);for(let i=1;i<sounds.length;i++)assert(sounds[i].voicing<sounds[i-1].voicing,'noise should reduce tonal fraction');assert(sounds[2].voicing>.05&&sounds[2].voicing<.9,'mixed source lost one component');
const hiss=new Float32Array(rate);let prev=0;for(let k=rate*.2;k<rate*.8;k++){const r=random();hiss[k]=.15*(r-prev);prev=r;}const unvoiced=analyzeMouth(hiss,rate);assert(unvoiced.voicing<.1);assert(unvoiced.noiseSpectrum.slice(-12).reduce((a,b)=>a+b,0)>unvoiced.noiseSpectrum.slice(0,12).reduce((a,b)=>a+b,0),'hiss spectral shape lost');
const anchors=[{model:sounds[0]},{model:unvoiced}];let previous=1;for(let t=0;t<=1;t+=.01){const m=synthModel(anchors,[1-t,t]);assert(m.voicing<=previous+1e-6);assert(previous-m.voicing<.02);previous=m.voicing;}
globalThis.sampleRate=rate;globalThis.AudioWorkletProcessor=class{constructor(){this.port={}}};let Processor;globalThis.registerProcessor=(_,c)=>Processor=c;await import('../dist/plane-worklet.js');
const p=new Processor({processorOptions:{model:synthModel(anchors,[1,0])}});let energy=0,minRms=1,maxJump=0,last=0;const blocks=[];for(let i=0;i<1200;i++){if(i%4===0){const t=Math.min(1,i/600);p.port.onmessage({data:{model:synthModel(anchors,[1-t,t])}});}const out=new Float32Array(128);p.process([],[[out]]);for(const v of out){assert(Number.isFinite(v)&&Math.abs(v)<=1);if(i>100){energy+=v*v;maxJump=Math.max(maxJump,Math.abs(v-last));}last=v;}if(i>900)blocks.push(...out);if(i>100&&i%16===15){minRms=Math.min(minRms,Math.sqrt(energy/(16*128)));energy=0;}}
assert(minRms>.04,'transition dropout');let corr=0,xx=0,yy=0;const lag=1024;for(let i=lag;i<blocks.length;i++){corr+=blocks[i]*blocks[i-lag];xx+=blocks[i]**2;yy+=blocks[i-lag]**2;}corr/=Math.sqrt(xx*yy);assert(Math.abs(corr)<.2,'noise repeats instead of remaining stochastic');
console.log({result:'PASS',minRms,noiseRepeatCorrelation:corr,maxJump});
