import {LatheGeometry,Vector2} from "three";
import {hull,rails,bridge,mast} from "../kroatien/jadran.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],grey=0x8b989e,light=0xb1bcbf,steel=0x4e6067,deck=0x636c70,chalk=0xdcdac9,gold=0xc2a454;
function numeric(f,label,x,y,z,size,side){
  const font={"0":["111","101","101","101","111"],"1":["010","110","010","010","111"],"6":["111","100","111","101","111"]};
  for(const [i,digit] of [...label].entries())font[digit].forEach((row,j)=>[...row].forEach((k,n)=>{
    if(k==="1")f.box(x,y+(2-j)*size,z+(i*4+n)*size*.85,.12,size*.90,size*.77,chalk,0,side*.10);
  }));
}
function carrier(f){
  const w=75,l=304.5,h=16,rings=hull(f,w*.56,l,h); 
  for(const s of sides){const ledge=rings.map(r=>r[s<0?0:1]);seam(f,ledge,.42,steel);}
  // Transverse flight-deck stations allow a rising ski jump and an offset port-side landing strip.
  const cuts=[[-151,-7,8,23],[-135,-13,15,21.3],[-110,-18,21,18.5],[-83,-21,22,17.2],[-44,-34,25,17.2],[-5,-40,31,17.2],[49,-40,30,17.2],[72,-37,31,17.2],[113,-25,29,17.2],[147,-21,24,17.2]];
  for(let i=1;i<cuts.length;i++){
    const [a,b]=[cuts[i-1],cuts[i]],stations=[a,b].map(([z,left,right,y])=>[[left,y,z],[right,y,z],[right*.965,y-1.72,z],[left*.965,y-1.72,z]]);
    for(let k=0;k<4;k++)panel(f,[stations[0][k],stations[0][(k+1)%4],stations[1][(k+1)%4],stations[1][k]],k===0?deck:grey);}
  const rampY=z=>{let i=1;while(i<cuts.length-1&&z>cuts[i][0])i++;const a=cuts[i-1],b=cuts[i];return a[3]+(b[3]-a[3])*(z-a[0])/(b[0]-a[0])+.16;};
  const stripe=(x0,z0,x1,z1,width,c)=>{const n=32;for(let i=0;i<n;i++){const a=i/n,b=(i+1)/n;
    const point=(t,side)=>[x0+(x1-x0)*t+side*width*.5,rampY(z0+(z1-z0)*t),z0+(z1-z0)*t];
    panel(f,[point(a,-1),point(a,1),point(b,1),point(b,-1)],c);}};
  for(const x of [-5,5])stripe(x,-147,x,-18,.59,chalk);
  stripe(0,-145,0,-17,.34,gold);for(const x of [-15,10])stripe(x-13,136,x,-53,.70,chalk);
  for(let i=0;i<14;i++){const z=-44+i*12;stripe(-2.8-(z+44)*.069,z,-3.18-(z+44)*.069,z+5,.44,gold);}
  for(const z of [62,69,76])stripe(-22,z,1,z,.35,chalk);
  for(const s of sides)for(let i=0;i<8;i++){const z=-56+i*23,x=s*(s<0?26:23);
    f.box(x,14.67,z,5.80,1.31,8.4,grey);f.rod([s*17,11.42,z],[x,14.49,z],.47,steel);}
  const x=19;
  f.box(x,22,-.8,12.4,9.35,64,grey);
  f.box(x,29.0,-1.4,10.66,5.82,48,grey);
  bridge(f,x,31.7,-12.4,12.5,18.7,3.14);
  for(const z of [3.4,12.1]){f.box(x,34.25,z,7.23,5.6,6.44,grey);f.box(x,37.08,z,6.50,.32,5.94,steel);}
  mast(f,x,35.1,-9.31,19);mast(f,x,32.03,17.45,10.6);
  for(const z of [-22,24])f.egg(x,33.2,z,4.43,4.37,4.43,light);
  for(const s of sides)for(let j=0;j<12;j++)f.box(x+s*6.21,23.26,-25+j*4.1,.17,.95,1.61,"glass");
  numeric(f,"16",x+6.27,20,-24,.58,1);
}
function destroyer(f){
  const rings=hull(f,20,180,6.3);
  for(const s of sides)rails(f,rings.map(r=>r[s<0?0:1]),.84,.068);
  const house=(z,y,w,d,h,top)=>{
    for(const s of sides)panel(f,[[s*w*.5,y,z-d*.5],[s*w*.5,y,z+d*.5],[s*top*.5,y+h,z+d*.45],[s*top*.5,y+h,z-d*.44]],grey);
    for(const s of sides)panel(f,[[-w*.5,y,z+s*d*.5],[w*.5,y,z+s*d*.5],[top*.5,y+h,z+s*d*.445],[-top*.5,y+h,z+s*d*.445]],grey);
    f.box(0,y+h,z,top,.15,d*.89,grey);
  };
  house(-12,6.85,16.3,52,5.2,14);bridge(f,0,12.2,-23.8,14,15.7,4.2);house(-11,16.4,9.5,12,9.3,5.8);
  house(-10.8,25.8,5.2,7.2,3.6,3.48);f.rod([0,29.43,-11],[0,35.2,-11],.48,steel,.15);
  for(const z of [5.9,25.3]){house(z,7.42,10.27,11.3,7.2,7.72);for(const s of sides)f.box(s*1.96,14.73,z,2.61,.21,5.02,steel);}
  house(45,6.63,15.45,23.0,5.5,13.61);for(const x of [-3.43,3.43]){f.box(x,9.19,56.72,6.08,4.67,.21,steel);for(let j=0;j<6;j++)f.box(x,7.55+j*.63,56.85,5.74,.081,.10,grey);}
  for(const x of [-4.75,4.75])f.box(x,6.24,70.5,.18,.05,15,chalk);
  f.box(0,6.32,71,7.02,.05,.29,chalk);for(const x of [-3.54,3.54])f.box(x,6.32,71,.29,.05,5.88,chalk);
  f.rod([0,7.3,-55],[0,9.32,-55],2.34,grey,1.43);f.rod([0,9.03,-55],[0,9.56,-61],.24,steel);
  numeric(f,"101",8.89,5.72,-43,.56,1);
}
function submersible(f){
  const bone=0xd7ddd7,yellow=0xd2aa48,red=0xb14b42;
  f.hull([[-3.89,.16,1.23,.39],[-3.23,.78,1.34,.87],[-1.72,1.36,1.49,1.19],[.62,1.39,1.50,1.18],[2.58,1.09,1.54,1.03],[3.66,.39,1.56,.46]],bone,20);
  f.egg(0,1.53,-2.98,1.87,1.73,1.46,bone);f.rod([0,1.62,-3.55],[0,1.62,-3.65],.49,red);f.rod([0,1.62,-3.64],[0,1.62,-3.7],.359,"glass");
  for(const s of sides){
    f.rod([s*.92,.14,-2.99],[s*.92,.14,2.77],.105,steel);
    for(const z of [-2.41,-.70,1.61])f.rod([s*.92,.17,z],[s*1.16,.81,z+.12],.065,steel);
    const x=s*1.24;f.rod([x,1.32,.69],[x,1.32,1.24],.37,steel);f.rod([x,1.32,1.21],[x,1.32,1.38],.30,"rubber");
    seam(f,[[s*.64,1.01,-2.51],[s*.77,.79,-3.03],[s*.91,.92,-3.44],[s*1.10,.82,-3.68]],.08,yellow);
    f.rod([s*.67,2.26,-1.14],[s*.65,2.99,-.72],.062,yellow);f.rod([s*.65,2.99,-.72],[s*.61,2.90,.94],.062,yellow);
    f.egg(s*.55,1.92,-3.31,.34,.32,.33,steel);f.egg(s*.55,1.93,-3.45,.24,.22,.09,ivory);
  }
  f.rod([0,2.63,-.19],[0,2.83,-.19],.67,red);f.rod([0,2.79,-.19],[0,2.94,-.19],.52,bone);
  f.rod([0,2.08,1.93],[0,3.19,2.02],.07,steel);f.egg(0,3.20,2.02,.22,.22,.22,yellow);
}
const ivory=0xe6e0c9;
function dish(f,x,y,z,r,tilt){
  const start=f.parts.length;
  f.part(new LatheGeometry([[.05,0],[r*.45,r*.065],[r*.77,r*.18],[r,r*.32],[r*.992,r*.355],[r*.77,r*.221],[r*.44,r*.102],[.05,.04]].map(([x,y])=>new Vector2(x,y)),32),0xdce1da);
  for(let j=0;j<12;j++){const a=j*Math.PI/6;f.rod([Math.cos(a)*r*.12,.03,Math.sin(a)*r*.12],[Math.cos(a)*r,r*.32,Math.sin(a)*r],r*.013,steel);}
  for(let j=0;j<3;j++){const a=j*2*Math.PI/3;f.rod([Math.cos(a)*r*.82,r*.24,Math.sin(a)*r*.82],[0,r*.77,0],r*.021,light);}
  f.egg(0,r*.79,0,r*.13,r*.15,r*.13,ivory);
  for(const p of f.parts.slice(start))p.rotateX(tilt).translate(x,y,z);
}
function tracker(f){
  const r=hull(f,25.2,222.2,8.2);for(const s of sides)rails(f,r.map(x=>x[s<0?0:1]),1.08,.07);
  const white=0xd7ded7;
  for(const [z,d,w,h] of [[-26,113,20,5.9],[-42,73,18,5.4],[-56,37,16,4.8]]){
    const y=z===-26?8.09:z===-42?13.96:19.35;f.box(0,y+h/2,z,w,h,d,white);
    for(const s of sides)for(let j=0;j<13;j++)f.box(s*(w/2+.03),y+h*.63,z+d*(j/14-.425),.14,1.12,1.49,"glass");
  }
  bridge(f,0,24.16,-64,17.0,16.0,4.0);
  for(const [z,y,r,a] of [[-24,25.3,8.9,-.72],[18,19.1,12.6,.65],[61,13.8,10.2,-.62]]){
    f.rod([0,y-5.2,z],[0,y,z],r*.34,white,r*.24);dish(f,0,y,z,r,a);}
  for(const z of [-7,1.8]){f.box(0,18.4,z,5.2,11.3,4.8,white);f.box(0,24.24,z,4.8,.58,4.2,steel);}
  mast(f,0,27.3,-62.5,12.6);
}
export function ship(f,row){
  ({liaoning:carrier,nanchang:destroyer,jiaolong:submersible,yuanwang:tracker})[row.id](f);
}
