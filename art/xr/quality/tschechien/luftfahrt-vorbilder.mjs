import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {blades,wheel} from "../bundesheer/luftfahrt.mjs";
import {jet,rotor,roundel} from "./luft.mjs";
const sides=[-1,1],grey=0x899599,edge=0x636e70;
function transport(f,{size:[w,l,h]}){
  const y=2.51,ink=0x818a85;
  const sections=[[-l*.50,.21,1.87,.23],[-l*.47,.73,1.95,.55],[-l*.426,1.11,2.12,.84],[-l*.384,1.30,2.38,1.13],[-l*.328,1.43,y,1.36],[l*.188,1.43,y,1.41],[l*.273,1.24,2.65,1.17],[l*.405,.57,3.44,.64],[l*.487,.16,3.89,.21]];
  f.hull(sections,ink,20);
  for(const s of sides){
    const point=(j,t)=>{const [z,rx,cy,ry]=sections[j];return [s*(rx+.055)*Math.sin(t),cy+(ry+.055)*Math.cos(t),z-.018];};
    for(const [a,b] of [[.055,.56],[.59,1.06],[1.09,1.38]]){
      panel(f,[point(2,a),point(2,b),point(3,b),point(3,a)],"glass");
      seam(f,[point(2,a),point(3,a)],.031,ink);}
    panel(f,[point(3,1.07),point(3,1.44),point(4,1.49),point(4,1.08)],"glass");
    f.slab([[s*.74,-2.35],[s*w*.409,-1.66],[s*w*.499,-.88],[s*w*.498,.21],[s*w*.27,1.21],[s*.74,1.87]],3.97,.24,ink);
    const x=s*4.39;f.hull([[-3.95,.42,3.62,.48],[-3.36,.71,3.64,.74],[-1.25,.73,3.75,.82],[.90,.42,3.90,.42]],ink,14);
    f.parts.at(-1).translate(x,0,0);blades(f,x,3.63,-3.97,1.80,6,"prop","rubber");
    f.egg(x,3.63,-4.047,.52,.52,.56,ink);
    for(let i=0;i<7;i++){const z=-6.90+i*1.44;f.rod([s*1.36,2.81,z],[s*1.46,2.81,z],.166,edge);
      f.rod([s*1.46,2.81,z],[s*1.484,2.81,z],.125,"glass");}
    f.egg(s*1.36,1.44,.02,.89,.87,4.01,ink);
    for(const z of [-.42,.43]){f.rod([s*1.46,1.31,z],[s*1.61,.39,z],.112,"metal");wheel(f,s*1.62,.395,z,.39);}
    f.slab([[0,7.45],[s*w*.158,8.52],[s*w*.18,9.39],[s*.41,9.17]],3.89,.17,ink);
  }
  f.slab([[0,4.93],[.82,6.03],[h-3.05,8.57],[h-3.05,10.30],[0,11.24]],0,.15,ink);
  f.parts.at(-1).rotateZ(Math.PI/2).translate(.075,3.05,0);
  f.rod([0,1.63,-7.38],[0,.322,-7.47],.103,"metal");
  for(const s of sides)wheel(f,s*.145,.315,-7.49,.312);
  roundel(f,w*.31,4.219,-.24,.51);
}
export function airModel(f,row){
  const {id,size:[w,l,h]}=row;
  if(id==="c295")return transport(f,row);
  if(row.category==="Flugzeuge"){
    jet(f,{...row,catalogueProfile:true});
    if(id==="albatros"){
      f.hull([[-l*.501,.04,1.63,.052],[-l*.446,.376,1.63,.418]],0xebaa3e,16);
      const cap=[[h-.245,l*.312],[h+.003,l*.326],[h+.003,l*.370],[h-.245,l*.377]];
      f.slab(cap,0,.12,0xe5a13e);f.parts.at(-1).rotateZ(Math.PI/2).translate(.06,0,0);
    }
    for(const s of sides){const z=l*(id==="albatros"?-.054:-.091),x=s*.662;
      f.egg(x,1.79,z+.34,.62,.90,1.39,grey);
      f.egg(x,1.79,z-.16,.48,.69,.286,id==="albatros"?0xb95041:0x384446);}
    if(id==="alcat"){
      const frames=[[-.351,.12,2.05,2.14],[-.310,.33,2.10,2.51],[-.251,.455,2.15,2.82],[-.189,.48,2.21,3.01],[-.119,.46,2.24,3.06],[-.094,.428,2.27,3.01]];
      const vertex=([z,width,base,top],a)=>[width*Math.sin(a),base+(top-base)*Math.cos(a),z*l];
      for(let i=1;i<frames.length;i++)for(let k=0;k<12;k++){
        const a=(k/12-.5)*Math.PI,b=((k+1)/12-.5)*Math.PI;
        panel(f,[vertex(frames[i-1],a),vertex(frames[i-1],b),vertex(frames[i],b),vertex(frames[i],a)],"glass");
        if([1,3,5].includes(i))f.rod(vertex(frames[i],a),vertex(frames[i],b),.034,grey);}
      f.hull([[-l*.094,.43,2.46,.55],[-l*.050,.45,2.42,.48],[.30,.52,2.15,.33]],grey,16);}
    return;
  }
  rotor(f,{...row,catalogueProfile:true});
  if(id==="sokol"){
    const red=0xc43936;
    for(const s of sides){
      panel(f,[[s*.79,1.55,-2.69],[s*1.19,1.42,-1.25],[s*1.17,1.42,1.80],[s*.75,1.72,2.66],[s*1.11,1.91,1.81],[s*1.18,1.83,-1.21]],red);
      f.box(s*1.164,2.01,-.91,.049,.74,.26,red);
      f.egg(s*.68,3.04,.23,1.12,1.04,2.83,red);}
    const tip=l-w/2-h*.21;
    for(const z of [tip*.55,tip*.82]){const t=(z-4.17)/(tip-4.17),rx=.418+(.128-.418)*t,cy=2.704+(3.102-2.704)*t,ry=.378+(.147-.378)*t;
      f.hull([[z-.31,rx*1.06,cy-.007,ry*1.06],[z+.31,rx,cy+.022,ry]],red,12);}
  }
  if(id==="venom")for(const s of sides){
    panel(f,[[s*.85,1.92,-3.15],[s*1.17,1.89,-2.35],[s*1.209,2.53,-1.79],[s*.96,2.61,-2.30]],"glass");
    f.egg(s*.87,2.96,-.61,.77,.67,1.09,grey);
    f.egg(s*.87,2.97,-.984,.56,.42,.33,edge);}
  if(id==="viper")for(const s of sides){
    f.egg(s*.71,2.45,-.40,.90,.74,1.81,grey);
    f.egg(s*.74,2.45,-1.01,.68,.50,.36,edge);}
  if(id==="mi171")for(const s of sides){
    const x=s*1.81;
    seam(f,[[x,1.58,-1.46],[x,3.03,-1.46],[x,3.18,-.38],[x,1.57,-.38],[x,1.58,-1.46]],.041,edge);
    f.box(x,2.14,-.52,.084,.055,.225,edge);}
}

