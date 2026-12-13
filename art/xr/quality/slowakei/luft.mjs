import {blades,fin,wheel,helicopter} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {jets} from "../polen/luft.mjs";
import {commuter,jet,rotor} from "../tschechien/luft.mjs";

const sides=[-1,1],grey=0x8d979c,shade=0x697880,alloy=0xaeb3ac;

// A small shield with a double cross above three hills.
export function shield(f,x,y,z,r){
  const outline=[[-.78,-.90],[.78,-.90],[.76,.23],[.51,.69],[0,.99],[-.51,.69],[-.76,.23]];
  const scaled=(points,k)=>points.map(([a,b])=>[x+a*r*k,z+b*r*k]);
  f.slab(scaled(outline,1),y,.009,"white");
  f.slab(scaled(outline,.89),y+.010,.009,0xab423f);
  f.box(x,y+.024,z-r*.13,r*.14,.012,r*1.06,"white");
  for(const [dz,w] of [[-.47,.58],[-.18,.81]])f.box(x,y+.025,z+r*dz,r*w,.013,r*.135,"white");
  f.slab(scaled([[-.66,.29],[-.43,.15],[-.22,.24],[0,.04],[.22,.24],[.43,.15],[.66,.29],[.46,.60],[0,.86],[-.46,.60]],1),y+.035,.01,0x435c83);
}
function canopy(f,y,z,w,h,d,bars,ink){
  f.egg(0,y,z,w,h,d,"glass");canopyFrame(f,{y,z,width:w,height:h,depth:d},bars,ink);
}
export function spartan(f,{size:[w,l,h]},mark=shield,fullNose=false){
  const ink=0x9aa3a4,y=3.02,wy=4.51;
  const body=[[-l*.50,fullNose?.36:.19,2.61,fullNose?.48:.28],[-l*(fullNose?.471:.45),fullNose?1.13:.91,2.65,fullNose?1.13:.92],[-l*(fullNose?.401:.384),fullNose?1.62:1.49,2.91,fullNose?1.58:1.42],[-l*.29,1.68,y,1.73],[l*.15,1.68,y,1.73],[l*.25,1.47,3.25,1.42],[l*.39,.72,3.94,.68],[l*.47,.24,4.19,.26]];
  f.hull(body,ink,16);
  for(const s of sides){
    for(const [low,high] of [[.09,.52],[.52,.98]]){
      const v=(i,a)=>{const [z,b,cy,d]=body[i];return [s*(b+.038)*Math.sin(a),cy+(d+.038)*Math.cos(a),z-.021];};
      const p=[v(1,low),v(1,high),v(2,high),v(2,low)];
      panel(f,p,"glass");seam(f,[...p,p[0]],.035,ink);
    }
    for(const dz of [-.25,-.17,-.092,.012,.108])f.rod([s*1.62,y+.21,l*dz],[s*1.704,y+.21,l*dz],.180,"glass");
    f.slab([[0,-2.35],[s*w*.280,-1.82],[s*w*.482,-.23],[s*w*.50,.31],[s*w*.473,1.11],[0,1.82]],wy,.20,ink);
    const x=s*w*.181;
    f.egg(x,wy-.66,-1.04,1.48,1.64,4.35,shade);
    blades(f,x,wy-.59,-3.12,2.04,6,"prop","rubber");
    f.egg(x,wy-.59,-3.17,.51,.51,.66,alloy);
    f.egg(s*1.61,1.56,.74,.99,1.19,5.53,ink);
    for(const zz of [.23,1.22])wheel(f,s*1.66,.41,zz,.41);
    f.slab([[0,l*.303],[s*w*.185,l*.362],[s*w*.182,l*.462],[0,l*.437]],4.31,.15,ink);
    seam(f,[[s*1.45,2.23,4.88],[s*.89,3.11,7.72],[s*.25,3.94,9.83]],.045,shade);
  }
  fin(f,0,4.07,l*.226,l*.254,h-4.07,ink,.53);
  for(const s of sides)wheel(f,s*.22,.29,-l*.292,.29);
  mark(f,w*.344,wy+.212,.20,.45);
}
export function mig(f,{size:[w,l]},mark=shield,digital=true){
  const y=1.64,wy=1.78;
  f.hull([[-l*.50,.049,y,.06],[-l*.382,.54,y+.11,.47],[-l*.24,.78,y+.17,.68],[-l*.087,1.01,y+.18,.69],[l*.20,1.11,y+.10,.54],[l*.35,.77,y+.10,.39]],grey,16);
  canopy(f,y+.68,-l*.224,1.17,.95,3.16,[.62],grey);
  for(const s of sides){
    const x=s*.84;
    f.hull([[-3.19,.41,1.16,.39],[-2.06,.59,1.28,.56],[1.47,.66,1.42,.69],[5.71,.58,1.65,.54]],shade,14);
    f.parts.at(-1).translate(x,0,0);
    f.box(x,1.17,-3.198,.70,.58,.07,"frame",-.08);
    f.rod([x,1.66,5.37],[x,1.68,6.48],.56,"metal",.478);
    f.rod([x,1.68,6.48],[x,1.68,6.50],.408,"rubber");
    f.slab([[s*.56,-4.42],[s*1.70,-1.55],[s*w*.492,1.48],[s*w*.497,2.51],[s*1.01,2.91]],wy,.119,grey);
    f.slab([[s*.68,3.15],[s*w*.285,4.75],[s*w*.28,5.96],[s*.83,5.56]],1.77,.095,shade);
    const start=f.parts.length;fin(f,0,0,0,3.52,2.89,grey,.58);
    for(const p of f.parts.slice(start))p.rotateZ(-s*.12).translate(s*.94,1.83,2.38);
    if(digital)for(const [dx,dz,width,depth] of [[1.27,-.52,.82,.97],[1.96,.19,.61,1.08],[2.62,1.38,.75,.81],[3.47,1.86,.56,.45],[1.69,2.14,.95,.47]]){
      f.box(s*dx,wy+.126,dz,width,.012,depth,0x69777f);
    }
    f.rod([s*.87,1.16,.35],[s*1.55,.28,.68],.09,"metal");wheel(f,s*1.55,.29,.68,.29);
  }
  wheel(f,0,.22,-4.17,.22);mark(f,w*.35,wy+.141,1.62,.30);
}
function delfin(f,{size:[w,l]}){
  const y=1.32,wy=1.16,brown=0x785a46,olive=0x656c4d,dark=0x414e41,red=0xb04747;
  // The museum aircraft has a short red nose cap on the brown forward fuselage.
  const nose=[-l*.46,.275,y,.30],waist=[-l*.21,.63,y,.65],tail=[l*.22,.53,y+.09,.52];
  f.hull([[-l*.50,.073,y,.089],nose],red,18);
  f.hull([nose,[-l*.36,.52,y,.52],waist],brown,18);
  f.hull([waist,[-l*.046,.66,y,.67],[l*.12,.61,y+.03,.63],tail],olive,18);
  f.hull([tail,[l*.33,.42,y+.17,.44],[l*.43,.26,y+.30,.27]],dark,18);
  canopy(f,y+.50,-l*.182,1.01,.91,l*.282,[-.08,.62],brown);
  for(const s of sides){
    f.egg(s*.65,y-.06,-.51,.56,.56,1.68,olive);
    f.egg(s*.66,y-.055,-1.22,.43,.42,.15,"frame");
    f.slab([[0,-1.10],[s*w*.466,-.92],[s*w*.499,-.61],[s*w*.489,.28],[0,.81]],wy,.105,olive);
    f.slab([[s*w*.433,-.91],[s*w*.461,-.89],[s*w*.459,.31],[s*w*.432,.35]],wy+.107,.012,red);
    f.slab([[0,3.21],[s*1.89,3.55],[s*1.85,4.29],[0,4.32]],2.92,.077,olive);
    f.rod([s*1.10,.89,.15],[s*1.17,.25,.18],.062,"metal");
    wheel(f,s*1.17,.22,.18,.22);
    // The white display number is visible from the side.
    f.rod([s*.536,1.21,-3.95],[s*.556,1.50,-3.83],.026,0xe2d9c2);
    f.rod([s*.556,1.50,-3.83],[s*.529,1.43,-3.99],.024,0xe2d9c2);
  }
  fin(f,0,1.57,2.31,2.13,1.48,dark,.48);
  for(const s of sides){
    const start=f.parts.length;
    shield(f,0,0,0,.237);
    for(const part of f.parts.slice(start))part.rotateX(Math.PI/2).rotateY(s*Math.PI/2).translate(s*.108,2.53,3.57);
  }
  f.rod([0,1.62,4.48],[0,1.62,4.78],.27,"metal",.241);
  f.rod([0,.91,-2.67],[0,.18,-2.87],.058,"metal");wheel(f,0,.165,-2.87,.165);
}
function survey(f,row){
  commuter(f,row,shield,3);
  const l=row.size[1];
  const sections=[[-l*.549,.19,1.62,.29],[-l*.522,.49,1.60,.43],[-l*.456,.75,1.62,.54],[-l*.388,.72,1.66,.45]];
  f.hull(sections,0x52727e,12);
  for(const s of sides){
    const p=(i,a)=>{const [z,w,y,h]=sections[i];return [s*(w+.012)*Math.sin(a),y+(h+.016)*Math.cos(a),z];};
    for(const a of [.12,.81,1.56])seam(f,sections.map((_,i)=>p(i,a)),.033,alloy);
    for(const i of [1,2])seam(f,[p(i,.12),p(i,.81),p(i,1.56)],.027,alloy);
  }
}
export function aircraft(f,row){
  switch(row.id){
    case "f16c":case "f16d":return jets(f,{...row,id:"f16"},shield,false,row.id==="f16d");
    case "spartan":return spartan(f,row);
    case "l410":return commuter(f,row,shield);
    case "l410fg":return survey(f,row);
    case "l39":return jet(f,{...row,id:"albatros"},shield);
    case "mig29":return mig(f,row);
    case "delfin":return delfin(f,row);
  }
}
function milTwo(f,{size:[diam,l,h]}){
  const y=1.40,nose=-2.91,w=.91,ink=0x84917e;
  f.hull([[nose,.17,1.20,.22],[-2.54,.66,1.33,.59],[-1.85,w,y,.86],[.73,w,y,.91],[1.82,.66,1.59,.63],[2.61,.35,1.81,.37]],ink,14);
  canopy(f,1.70,-2.08,1.60,1.13,1.50,[-.19,.68],ink);
  for(const s of sides){
    for(const z of [-1.31,-.48,.41])f.box(s*.91,1.64,z,.043,.55,.68,"glass");
    f.egg(s*.43,2.49,-.24,.89,.88,2.24,ink);
    f.rod([s*.43,2.54,.42],[s*.49,2.56,1.02],.24,"metal",.20);
    f.rod([s*.49,2.56,1.02],[s*.49,2.56,1.04],.173,"rubber");
    f.rod([s*.69,1.04,.64],[s*1.31,.27,.89],.079,ink);wheel(f,s*1.31,.25,.89,.25);
    f.egg(s*1.03,.99,-.01,.43,.43,1.84,shade);
  }
  const tip=l-diam/2-1.17;
  f.hull([[1.85,.46,1.81,.42],[4.26,.24,2.12,.24],[tip,.10,2.41,.12]],ink,12);
  fin(f,0,2.31,tip-1.10,1.30,.96,ink,.56);
  f.slab([[-1.13,tip-1.34],[1.13,tip-1.34],[1.09,tip-.95],[-1.09,tip-.95]],2.33,.061,ink);
  blades(f,.15,2.82,tip-.15,.90,2,"tail","dark");
  f.rod([0,2.56,0],[0,h-.20,0],.14,"metal");blades(f,0,h-.19,0,diam/2,3,"main","dark");
  wheel(f,0,.17,-1.73,.17);
}
export function rotary(f,row){
  if(row.id==="mi2")return milTwo(f,row);
  if(row.id==="hawk"){
    helicopter(f,{...row,family:"hawk"});
    const start=f.parts.length;shield(f,0,0,0,.223);
    for(const p of f.parts.slice(start))p.rotateZ(-Math.PI/2).rotateY(.083).translate(1.17,2.01,1.19);
    return;
  }
  const transport=row.id==="mi17";
  rotor(f,{...row,id:transport?"mi171":"hind"},shield);
  if(transport){
    for(const s of sides)seam(f,[[s*1.19,1.77,3.14],[s*.81,1.74,3.94],[s*.13,2.05,4.70]],.032,shade);
  }
}
