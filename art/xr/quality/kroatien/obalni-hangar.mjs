import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

export function hangar(f,{size:[w,l,h]}){
  const spring=h*.18,foot=w*.5,canvas=0xe1dfd5,frame=0xaaa99e,door=w*.245;
  const at=(x,z)=>[x,spring+(h-spring)*Math.sqrt(Math.max(0,1-(x/foot)**2)),z];
  const xs=[-foot,-door,door,foot];
  for(let i=1;i<32;i++)xs.push(-foot*Math.cos(Math.PI*i/32));
  xs.sort((a,b)=>a-b);
  for(let j=0;j<xs.length-1;j++){
    const a=xs[j],b=xs[j+1];
    panel(f,[at(a,-l/2),at(b,-l/2),at(b,l/2),at(a,l/2)],canvas);
    for(const z of [-l/2,l/2]){
      const low=z<0&&a>=-door&&b<=door?h*.68:0;
      panel(f,[[a,low,z],[b,low,z],at(b,z),at(a,z)],canvas);
    }
  }
  for(const s of [-1,1])f.box(s*foot,spring/2,0,.085,spring,l,canvas);
  for(let i=0;i<=8;i++)seam(f,xs.map(x=>at(x,l*(i/8-.5))),.056,frame);
  f.box(0,.06,0,w,.12,l,0x969893);
  f.box(0,h*.335,-l*.36,door*2.02,h*.67,.12,0x454942);
  for(const s of [-1,1])f.box(s*door,h*.34,-l/2,.14,h*.68,.16,frame);
  f.box(0,h*.683,-l/2,door*2.04,.15,.18,frame);
}

