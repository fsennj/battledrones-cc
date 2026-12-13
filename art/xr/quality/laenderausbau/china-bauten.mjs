import {flightSchool,fireStation} from "./china-zivilbauten.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],clay=0xc7996a,plinth=0x8b8171,roof=0x595e58,wood=0x84604a,dark=0x53483b,glass=0x66828a,ivory=0xdcdcc9;
function tulou(f){
  const n=56,rad=(r,a,h)=>[Math.sin(a)*r,h,Math.cos(a)*r],strip=(outer,inner,y1,y2,a,b,ink)=>
    panel(f,[rad(outer,a,y1),rad(outer,b,y1),rad(inner,b,y2),rad(inner,a,y2)],ink);
  for(let j=0;j<n;j++){
    const a=j*Math.PI*2/n,b=(j+1)*Math.PI*2/n,c=(a+b)*.5,gate=j===27||j===28;
    if(!gate){strip(22.6,22.6,0,1.05,a,b,plinth);strip(22.6,22.40,1.05,9.76,a,b,clay);}
    else strip(22.54,22.4,4.16,9.76,a,b,clay);
    strip(16.0,16.0,gate?4.16:0,9.77,a,b,wood);
    for(const y of [3.2,6.28,9.36]){
      if(gate&&y<4.16)continue;
      strip(14.48,16.0,y,y,a,b,0xa78058);
      strip(14.50,14.50,y-.15,y+.07,a,b,dark);
      const x=Math.sin(a)*14.6,z=Math.cos(a)*14.6;
      f.box(x,y-1.49,z,.16,3.04,.16,dark,0,a);
      panel(f,[rad(14.59,a,y+.10),rad(14.59,b,y+.10),rad(14.59,b,y+.68),rad(14.59,a,y+.68)],wood);
      if(j%2===0){const xx=Math.sin(c)*16.0,zz=Math.cos(c)*16.0;f.box(xx,y-1.53,zz,.96,1.71,.21,dark,0,c);}
    }
    strip(23.04,20.39,9.65,11.84,a,b,roof);strip(20.39,14.16,11.84,9.57,a,b,0x686961);
    for(const r of [14.16,20.39,23.04])seam(f,[rad(r,a,r===20.39?11.91:9.67),rad(r,b,r===20.39?11.91:9.67)],.09,roof);
    if(!gate&&j%2===0){const x=Math.sin(c)*22.48,z=Math.cos(c)*22.48;f.box(x,8.18,z,.74,1.21,.18,dark,0,c);f.box(x,8.14,z,.12,1.28,.24,wood,0,c);}
  }
  const z=-22.43;for(const s of sides)f.box(s*2.10,2.01,z,.45,4.02,1.23,plinth);f.box(0,4.12,z,4.63,.46,1.40,plinth);
  gable(f,0,z+.23,4.93,2.81,4.37,1.27,roof,wood);f.box(0,.08,-19.54,4.23,.17,8.36,plinth);
}
function bridge(f){
  const w=5,d=30;f.box(0,4.12,0,w,.31,d,wood);
  for(const s of sides){
    const x=s*w*.407;
    for(let j=-3;j<=3;j++){
      const z=j*3.78,y=3.74-.017*z*z,yy=3.74-.017*(z+3.78)**2;
      f.rod([x,y,z],[x,yy,z+3.78],.25,dark);
      f.rod([x,y,z],[x,4.01,z+2.65],.17,wood);
      f.rod([x,y,z],[x,4.01,z],.15,wood);
    }
    f.box(x,4.99,0,.15,1.43,d,wood);
    for(let j=0;j<11;j++){const z=(j-5)*2.83;f.box(x,5.96,z,.23,3.43,.23,dark);f.rod([x,6.64,z],[x,7.48,z+1.05],.10,wood);}
  }
  const wing=(z,span,height)=>{
    for(const s of sides){for(let j=0;j<4;j++){
      const p0=j/4,p1=(j+1)/4,floor=t=>height+1.23*(1-t)**2+.18*t*t;
      panel(f,[[s*w*.64*p0,floor(p0),z-span/2],[s*w*.64*p1,floor(p1),z-span/2],[s*w*.64*p1,floor(p1),z+span/2],[s*w*.64*p0,floor(p0),z+span/2]],roof);}
      for(const end of sides)f.rod([s*w*.59,height+.12,z+end*span*.43],[s*w*.66,height+.48,z+end*span*.52],.096,roof);}
  };
  wing(0,30.7,7.43);wing(0,6.76,8.28);
  for(const z of [-14.4,14.4])f.box(0,1.64,z,5.19,3.28,2.4,plinth);
}
function polar(f){
  const pale=0xcbd5d7,ink=0xb85144;
  const module=(angle,length,width,y)=>{
    const start=f.parts.length;
    f.box(0,y,length*.51,width,4.29,length,pale);f.box(0,y+2.23,length*.51,width+.22,.31,length+.17,ivory);
    for(const s of sides){
      const x=s*width*.5;
      for(let j=0;j<8;j++){const z=length*(j+.55)/8;f.box(x,y+.37,z,.09,1.22,length*.09,"glass");}
      for(const z of [length*.21,length*.56,length*.89]){f.rod([x*.69,.09,z],[x*.66,y-1.98,z],.26,ink);f.rod([x*.69,.29,z],[x*.66,y-2.02,z+2.2],.18,ink);}}
    for(const p of f.parts.slice(start))p.rotateY(angle);
  };
  for(const [a,l,w,y] of [[0,29,8.4,6.2],[Math.PI,26,9.3,7.13],[Math.PI/2,23,8.6,6.67],[-Math.PI/2,25.4,8.7,6.5]])module(a,l,w,y);
  f.box(0,7.1,0,14.0,6.25,15.4,pale);
  const base=[[-7.7,10.22,-8.2],[7.7,10.22,-8.2],[7.7,10.22,8.2],[-7.7,10.22,8.2]];
  const crown=base.map(([x,,z])=>[x*.78,13.22,z*.74]);
  for(let i=0;i<4;i++){
    const next=(i+1)%4;
    panel(f,[base[i],base[next],crown[next],crown[i]],pale);
    const pane=(along,height)=>base[i].map((a,k)=>
      (a+(base[next][k]-a)*along)*(1-height)+(crown[i][k]+(crown[next][k]-crown[i][k])*along)*height+
      (k===1?.018:0));
    for(let j=0;j<6;j++){
      const left=.08+j*.14;
      panel(f,[pane(left,.20),pane(left+.12,.20),pane(left+.12,.71),pane(left,.71)],glass);
    }
  }
  panel(f,crown,ivory);
}
function yachtWorkshop(f,{size:[w,d,h]}){
  const eave=h*.89,wall=0xc0c0ad,edge=0x728a95,steelwork=0x727a75;
  const face=-d/2,back=d/2;
  // Keep the bays genuinely open so the lintels, wall thickness and floor read at oblique angles.
  f.box(0,.065,0,w,.13,d+.35,0xa6a79b);
  for(const s of sides)f.box(s*w*.494,eave/2,0,.28,eave,d,wall);
  f.box(0,eave/2,back,w,eave,.26,0xacaf9f);
  f.box(0,eave*.49,back-.153,w-.43,eave*.95,.045,0x535b59);
  f.box(0,.154,d*.15,w*.97,.050,d*.68,0x757972);
  for(const s of sides)f.box(s*w*.483,eave*.46,0,.055,eave*.91,d*.97,0x747a71);
  for(const [cx,width] of [[-.466,.068],[.015,.287],[.464,.072]]){
    f.box(w*cx,eave*.467,face,w*width,eave*.934,.23,wall);
    const ribs=Math.max(3,Math.round(width*w/.37));
    for(let j=0;j<ribs;j++)f.box(w*(cx+width*((j+.5)/ribs-.5)),eave*.473,face-.145,.043,eave*.907,.057,0xa9ad9e);
  }
  const left=-w*.5,right=w*.5;
  for(const s of sides){
    const z=s*d/2;
    panel(f,[[left,eave-.035,z],[0,h,z],[right,eave-.035,z]],wall);
    f.box(0,eave*.969,z,w,eave*.074,.27,wall);
  }
  for(const s of sides){
    const half=w*.5,rise=h-eave,pitch=Math.atan2(rise,half);
    f.box(s*w*.25,eave+rise*.5,0,Math.hypot(half,rise)+.21,.12,d+.43,edge,0,0,-s*pitch);
  }
  f.box(0,eave*.93,face-.31,w+.43,.15,.95,wall);
  // A mobile work trestle sits inside one bay in the yard photograph.
  f.box(-w*.307,.79,d*.10,w*.156,.18,d*.18,0x847963);
  for(const sx of sides)for(const sz of sides)
    f.rod([-w*.307+sx*w*.063,.74,d*(.10+sz*.072)],[-w*.307+sx*w*.076,.18,d*(.10+sz*.082)],.069,steelwork);
  for(const z of [-.28,.02,.28]){
    f.box(0,eave-.19,z*d,w,.25,.16,steelwork);
    for(const s of sides)f.box(s*w*.479,eave*.46,z*d,.14,eave*.91,.17,steelwork);
  }
  for(const z of [-.32,0,.33])opening(f,w*.502,h*.52,z*d,2.14,.97,-Math.PI/2);
  f.rod([w*.514,.23,d*.257],[w*.514,h*.882,d*.257],.155,0x919a95);
  f.box(w*.537,h*.34,d*.10,w*.095,.097,d*.34,steelwork,0,0,-.12);
  f.box(w*.125,.83,face-.145,.91,1.64,.12,0xa9ac9e);
}
const steel=0x727b77;
export function building(f,row){
  if(row.id==="ausbildung")return flightSchool(f,row);
  if(row.id==="rettungswache")return fireStation(f,row);
  if(row.id==="tulou")return tulou(f);
  if(row.id==="holzbruecke")return bridge(f);
  if(row.id==="polarstation")return polar(f);
  if(row.id==="werft")return yachtWorkshop(f,row);
  throw Error("Unknown Chinese building "+row.id);
}
