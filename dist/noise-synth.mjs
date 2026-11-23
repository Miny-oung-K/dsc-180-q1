import {fft,NOISE_BANDS} from './mouth-dsp.mjs';
// Independent random-phase frames, overlap-added with a square-root Hann
// window. Unlike fixed oscillators this preserves a stochastic texture.
export class ShapedNoise {
 constructor(rate){this.rate=rate;this.n=1024;this.hop=512;this.at=this.hop;this.seed=0x6d2b79f5;this.re=new Float64Array(this.n);this.im=new Float64Array(this.n);this.tail=new Float64Array(this.hop);this.out=new Float64Array(this.hop);this.window=Float64Array.from({length:this.n},(_,i)=>Math.sin(Math.PI*i/this.n));this.spectrum=new Float64Array(NOISE_BANDS);this.ready=false;}
 random(){let s=this.seed;s^=s<<13;s^=s>>>17;s^=s<<5;this.seed=s;return(s>>>0)/4294967296;}
 frame(target){const {n,hop,re,im}=this;const alpha=this.ready?1-Math.exp(-hop/(this.rate*.07)):1;for(let b=0;b<NOISE_BANDS;b++)this.spectrum[b]+=(target[b]-this.spectrum[b])*alpha;this.ready=true;re.fill(0);im.fill(0);let energy=0;
  for(let k=1;k<n/2;k++){const hz=k*this.rate/n;if(hz<40||hz>Math.min(20000,this.rate*.46))continue;const b=Math.max(0,Math.min(NOISE_BANDS-1,Math.log(hz/40)/Math.log(500)*(NOISE_BANDS-1))),lo=Math.floor(b),f=b-lo,power=Math.max(0,this.spectrum[lo]*(1-f)+this.spectrum[Math.min(NOISE_BANDS-1,lo+1)]*f);const magnitude=Math.sqrt(power),phase=this.random()*2*Math.PI;re[k]=magnitude*Math.cos(phase);im[k]=magnitude*Math.sin(phase);re[n-k]=re[k];im[n-k]=-im[k];energy+=power;}
  // fft with conjugated input is an inverse transform up to scale.
  for(let k=0;k<n;k++)im[k]=-im[k];fft(re,im);const gain=.18/Math.sqrt(2*energy||1);
  for(let j=0;j<hop;j++){this.out[j]=this.tail[j]+re[j]*gain*this.window[j];this.tail[j]=re[j+hop]*gain*this.window[j+hop];}this.at=0;
 }
 next(spectrum){if(this.at>=this.hop)this.frame(spectrum);return this.out[this.at++];}
}
