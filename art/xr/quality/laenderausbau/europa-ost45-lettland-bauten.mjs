import {gable,opening} from "../tschechien/standort.mjs";
import {seam,panel} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1], wood=0x77644c,stone=0xa39980,white=0xdcded8,iron=0x49585e;
export function mikel(f,{size:[w,,h]}){
  const profile=[[0,.489],[.026,.49],[.059,.356],[.09,.307],[.79,.286],[.816,.408],[.835,.414],[.849,.323],[.894,.321],[.906,.355],[.916,.346],[.923,.225],[.963,.216],[.969,.241],[.987,.06]];
  for(let i=1;i<profile.length;i++){const [a,ra]=profile[i-1],[b,rb]=profile[i];f.rod([0,h*a,0],[0,h*b,0],w*ra,i===13?0xad464a:i===11?"glass":white,w*rb);}
  for(const [y,rad] of [[.836,.408],[.91,.331]])for(let i=0;i<16;i++){const pt=(i,y)=>[w*rad*Math.sin(i*Math.PI/8),h*y,w*rad*Math.cos(i*Math.PI/8)];f.rod(pt(i,y),pt(i,y+.019),.047,iron);f.rod(pt(i,y+.018),pt(i+1,y+.018),.050,iron);}
  for(let i=0;i<8;i++){const a=i*Math.PI/4;f.rod([w*.217*Math.sin(a),h*.921,w*.217*Math.cos(a)],[w*.217*Math.sin(a),h*.964,w*.217*Math.cos(a)],.056,iron);}
  f.rod([0,h*.982,0],[0,h,0],.056,iron);
}
export function araisi(f,{size:[w,l,h]}){
  const r=w*.316, cap=.661, hub=h*.604, y0=h*.006, z=.012*l;
  f.rod([0,y0,z],[0,h*cap,z],r,0xb69b7c,r*.64);
  f.box(0,h*.704,z,r*1.66,h*.14,r*1.65,0x756052);
  gable(f,0,z,r*1.67,r*1.65,h*.765,h*.078,0x705d55,0x7b6552);
  for(const [a,cy] of [[0,.11],[.15,.32],[.15,.49],[.15,.608]]){const rr=r*(1-.36*cy/cap);f.box(a*r,h*cy,z-rr,.49+(cy<.2?.59:0),cy<.2?1.62:.75,.093,0x50453a);}
  const front=z-r*.908,rad=h*.388;f.rod([0,hub,front-.21],[0,hub,front+.54],.23,wood);
  for(let k=0;k<4;k++){
    const a=.22+k*Math.PI/2,pt=(t,off)=>[Math.sin(a)*t*rad+Math.cos(a)*off,hub+Math.cos(a)*t*rad-Math.sin(a)*off,front-.23];
    f.rod(pt(.05,0),pt(1,0),.10,wood);f.rod(pt(.40,.70),pt(.99,.70),.045,wood);
    for(let i=4;i<=12;i++)f.rod(pt(i/12,0),pt(i/12,.73),.043,wood);
  }
}
export function courtyardGranary(f,{size:[w,l,h]}){
  const base=h*.095,ew=h*.55,x=.085*w;
  for(const s of sides)for(let i=-2;i<=2;i++)f.box(s*w*.335,base*.52,i*l*.184,.59,base,.69,stone);
  f.box(0,base,0,w*.91,.23,l*.94,wood);
  f.box(x,(ew+base)/2,0,w*.66,ew-base,l*.91,0x90887a);
  for(const s of sides)for(let i=1;i<=12;i++)f.box(x+s*w*.334,base+(ew-base)*i/13,0,.046,.031,l*.915,0x736d61);
  gable(f,0,0,w*.97,l*.957,ew,h*.436,0x928a68,0x958d7e);
  for(let i=-2;i<=2;i++){const z=i*l*.202;f.box(-w*.453,(ew+base)/2,z,.17,ew-base,.17,wood);
    for(const t of sides)f.rod([-w*.453,ew-.64,z],[-w*.453,ew-.04,z+t*.58],.07,wood);}
  for(const az of [-.255,.255]){const z=l*az;f.box(-w*.254,base+.76,z,.085,1.54,1.05,0x4c443b);f.egg(-w*.256,base+1.54,z,.087,.52,1.05,0x4c443b);}
}
export function skaras(f,{size:[w,l,h]}){
  const e=h*.54,wall=0xc49a73,trim=0x703e46;
  f.box(0,.15,0,w*.83,.30,l*.94,stone);f.box(0,e*.51,0,w*.836,e*.98,l*.936,wall);
  gable(f,0,0,w*.87,l*.94,e,h*.439,0x514d4d,wall);
  for(const s of sides)for(const a of [-.339,-.170,.170,.339])opening(f,s*w*.422,e*.52,l*a,1.16,1.52,s<0?Math.PI/2:-Math.PI/2);
  f.box(-w*.445,e*.497,0,w*.14,e*.952,l*.199,trim);
  const start=f.parts.length;gable(f,0,0,l*.218,w*.159,e*.85,h*.278,0x754049,trim);
  for(const p of f.parts.slice(start))p.rotateY(Math.PI/2).translate(-w*.449,0,0);
  for(const a of [-.061,0,.061])opening(f,-w*.517,e*.52,l*a,.52,1.42,Math.PI/2);
  for(const a of [-.265,.222])f.box(w*.108,h*.923,l*a,.46,.83,.49,0x865c4e);
}
export function aglona(f,{size:[w,l,h]}){
  const e=h*.637,wall=0xb7a694;
  f.box(0,e*.50,0,w*.77,e,l*.95,wall);
  gable(f,0,0,w*.83,l*.967,e,h*.35,0x696962,wall);
  for(const s of sides){
    for(let i=-3;i<=3;i++){const z=l*i*.128,door=i===0||i===-2;opening(f,s*w*.390,door?e*.356:e*.528,z,door?1.03:1.25,door?e*.677:e*.46,s<0?Math.PI/2:-Math.PI/2);}
    for(const z of [-.390,-.235,.095,.387])f.box(s*w*.390,e*.49,l*z,.14,e*.98,.146,0x98816a);
  }
  for(const a of [-.268,.319])f.box(w*.083,h*.902,l*a,.44,.78,.49,0x935c45);
}
export function rigaBuoy(f,{size:[w,,h]}){
  const red=0xb44741;f.rod([0,.018,0],[0,h*.069,0],w*.493,0x86413c);
  f.rod([0,h*.069,0],[0,h*.893,0],w*.491,red,w*.215);
  f.rod([0,h*.893,0],[0,h*.916,0],w*.231,0x92453d);
  for(const s of sides)f.rod([s*w*.145,h*.91,0],[s*w*.131,h*.991,0],.021,iron);f.rod([-w*.131,h*.991,0],[w*.131,h*.991,0],.021,iron);
}
