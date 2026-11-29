// ShortyClips audio tap: runs on the browser's audio thread, so no sound is ever dropped
// even when the page is busy encoding video. Sends 2048-frame stereo blocks to the page.
class ShortyTap extends AudioWorkletProcessor{
  constructor(){super();this.on=false;this.n=0;this.N=2048;this.L=new Float32Array(this.N);this.R=new Float32Array(this.N);this.port.onmessage=e=>{this.on=!!e.data;this.n=0}}
  process(inputs){
    const i=inputs[0];
    if(this.on&&i&&i.length){
      const l=i[0],r=i[1]||i[0];
      this.L.set(l,this.n);this.R.set(r,this.n);this.n+=l.length;
      if(this.n>=this.N){this.port.postMessage({l:this.L,r:this.R},[this.L.buffer,this.R.buffer]);this.L=new Float32Array(this.N);this.R=new Float32Array(this.N);this.n=0}
    }
    return true;
  }
}
registerProcessor('shorty-tap',ShortyTap);
