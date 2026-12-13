import {Shape,ExtrudeGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],brick=0x9f6753,trim=0xba8466,slate=0x555e62,plaster=0xcac1a5;
function endShape(f,points,z,depth,ink){
  const shape=new Shape();points.forEach(([x,y],i)=>i?shape.lineTo(x,y):shape.moveTo(x,y));shape.closePath();
  f.part(new ExtrudeGeometry(shape,{depth,bevelEnabled:false}),ink,0,0,z-depth/2);
}
function hipRoof(f,w,d,y,rise,ink){
  const x=w/2,z=d/2,top=Math.max(.44,z-x*.75),a=[0,y+rise,-top],b=[0,y+rise,top];
  for(const s of sides){
    panel(f,[[s*x,y,-z],a,b,[s*x,y,z]],ink);
    panel(f,[[-x,y,s*z],[x,y,s*z],s===1?b:a],ink);
    seam(f,[[s*x,y,-z],a,b,[s*x,y,z]],.083,slate);
  }
}
function window(f,x,y,z,w,h,side=false){
  const start=f.parts.length;
  f.box(0,0,0,w+.18,h+.20,.136,trim);
  f.box(0,0,-.084,w,h,.066,"glass");
  f.box(0,0,-.125,.069,h,.039,plaster);f.box(0,h*.14,-.126,w,.066,.042,plaster);
  f.box(0,-h*.535,-.054,w+.28,.12,.245,"stone");
  const arch=Array.from({length:9},(_,i)=>{const a=Math.PI*i/8;return [w*.55*Math.cos(a),h*.51+.23*Math.sin(a),-.087];});
  seam(f,arch,.085,brick);
  const rot=side?(x<0?Math.PI/2:-Math.PI/2):z>0?Math.PI:0;
  for(const p of f.parts.slice(start))p.rotateY(rot).translate(x,y,z);
}
function doors(f,x,y,z,w,h,ink){
  f.box(x,y,z,w+.25,h+.20,.17,"stone");
  const s=Math.sign(z);
  for(const i of sides){
    f.box(x+i*w*.246,y,z+s*.109,w*.469,h,.095,ink);
    for(let j=0;j<5;j++)f.box(x+i*w*.246+(j-2)*w*.081,y,z+s*.169,.023,h*.93,.023,"dark");
    f.box(x+i*.14,y,z+s*.183,.095,.31,.039,"metal");
  }
}
function barracks(f){
  f.box(0,3.15,0,11.3,6.3,25.8,brick);
  f.box(0,.47,0,11.53,.94,26.02,"stone");
  for(const y of [3.15,6.20])f.box(0,y,0,11.70,.21,26.17,trim);
  hipRoof(f,11.98,26.52,6.34,3.02,slate);
  f.box(-5.82,3.40,0,1.24,6.8,5.72,brick);
  const start=f.parts.length;
  endShape(f,[[-3,6.77],[0,8.94],[3,6.77]],0,1.73,trim);
  for(const p of f.parts.slice(start))p.rotateY(Math.PI/2).translate(-5.93,0,0);
  for(const s of sides){
    for(let j=0;j<9;j++){
      const z=(j-4)*2.70;if(s<0 && Math.abs(z)<3)continue;
      for(const y of [1.82,4.77])window(f,s*5.68,y,z,1.13,1.73,true);
    }
    for(const x of [-3.52,0,3.52])for(const y of [1.83,4.77])window(f,x,y,s*12.93,1.24,1.73);
    f.box(s*1.91,8.14,s*6.52,.83,2.53,.95,brick);
    f.box(s*1.91,9.41,s*6.52,.99,.17,1.12,trim);
  }
  window(f,-6.46,5.14,0,1.72,2.00,true);
  const at=f.parts.length;doors(f,0,1.54,-.01,2.08,3.01,0x626a5f);
  for(const p of f.parts.slice(at))p.rotateY(Math.PI/2).translate(-6.49,0,0);
  // The long public facade faces the catalogue camera.
  for(const p of f.parts)p.rotateY(-Math.PI/2);
}
function hangar(f){
  const w=31,d=24,wall=5.97;
  f.box(0,wall/2,0,w,wall,d,0x858d83);
  const arc=Array.from({length:19},(_,i)=>{const a=Math.PI*i/18;return [w*.509*Math.cos(a),wall+3.82*Math.sin(a)];});
  endShape(f,arc,0,d+.40,0x687c79);
  for(let i=0;i<13;i++){const z=-d/2+i*d/12;seam(f,arc.map(([x,y])=>[x,y+.03,z]),.075,0x96a198);}
  for(const s of sides){
    for(let i=0;i<8;i++){
      const z=(i-3.5)*2.80;
      f.box(s*w*.504,3.81,z,.11,1.18,2.17,"frame");
      f.box(s*w*.507,3.81,z,.075,.99,1.99,"glass");
      f.box(s*w*.510,3.81,z,.077,.98,.066,plaster);
    }
    for(let i=0;i<6;i++){
      const x=(i-2.5)*4.54;
      f.box(x,2.84,s*(d/2+.086),4.49,5.51,.16,0x72847c);
      for(let j=0;j<5;j++)f.box(x+(j-2)*.80,2.67,s*(d/2+.18),.052,4.82,.047,0x97a197);
      f.box(x,4.61,s*(d/2+.20),3.92,.59,.05,"glass");
    }
    f.box(0,5.70,s*(d/2+.19),28.01,.22,.35,"metal");
  }
}
function stable(f){
  const w=11.4,l=25.2,h=4.66,wall=0x9d5847,moulding=0xaf6953;
  f.box(0,h/2,0,w,h,l,wall);
  f.box(0,.21,0,w+.10,.42,l+.10,0x8e6758);
  endShape(f,[[-w*.512,h],[0,6.32],[w*.512,h]],0,l+.23,0x825b4e);
  // The restored Olsztyn dragoon stable has brick lesenes and recessed arched openings.
  for(const s of sides){
    const x=s*w*.501;
    for(let i=0;i<8;i++){
      const z=(i-3.5)*3.01;
      f.box(x+s*.033,2.06,z,.13,2.60,1.41,0x663e33);
      f.box(x+s*.047,1.94,z,.13,2.39,1.22,(i%3===1)?0x494c47:0x9b5948);
      const points=[];
      for(let j=0;j<=10;j++){const a=Math.PI*j/10;points.push([x+s*.128,3.3+.26*Math.sin(a),z+.76*Math.cos(a)]);}
      seam(f,points,.113,moulding);
      f.box(x+s*.083,.735,z,.24,.105,1.49,moulding);
    }
    for(const z of [-12.32,-6.07,0,6.07,12.32]){
      f.box(x+s*.087,2.29,z,.34,4.55,.52,moulding);
      f.box(x+s*.139,4.20,z,.43,.28,.73,wall);
    }
    for(const y of [3.68,4.37,4.64])f.box(x+s*.051,y,0,.29,.12,l, moulding);
    for(let i=0;i<38;i++)f.box(x+s*.098,4.50,(i-18.5)*.646,.30,.13,.245,wall);
    doors(f,0,1.57,s*l*.503,3.13,3.05,0x69594c);
    f.box(0,4.43,s*l*.504,w,.19,.24,moulding);
    for(const dx of [-3.66,3.66])window(f,dx,2.28,s*l*.501,1.04,1.33);
  }
}
export function building(f,{id}){({koszary:barracks,hangar,stajnia:stable})[id](f);}
function rogat(f){
  const band=0x414345,crown=0x74746a;
  f.rod([0,1.65,0],[0,1.744,0],.132,band);
  const corners=[[-.144,-.116],[.146,-.118],[.148,.125],[-.146,.124]];
  const upper=corners.map(([x,z])=>[x,1.774-.105*z,z]);
  const lower=corners.map(([x,z])=>[x*.80,1.725,z*.87]);
  panel(f,upper,crown);for(let i=0;i<4;i++)panel(f,[lower[i],lower[(i+1)%4],upper[(i+1)%4],upper[i]],crown);
  f.egg(0,1.667,-.104,.255,.033,.194,"rubber");
  f.egg(0,1.727,-.132,.041,.048,.016,"grey");
}
function honourGuard(f){
  const tunic=0x61705c;
  for(const s of sides){
    f.egg(s*.108,.082,-.03,.171,.16,.30,"rubber");
    f.rod([s*.108,.13,0],[s*.09,.92,0],.078,tunic,.111);
    f.rod([s*.202,1.34,0],[s*.245,1.09,.016],.083,tunic,.067);
    f.rod([s*.245,1.09,.016],[s*.25,.91,-.023],.066,tunic,.050);
    f.egg(s*.25,.886,-.028,.098,.142,.101,"white");
  }
  f.hull([[-.144,.15,1.17,.208],[0,.239,1.16,.25],[.143,.164,1.17,.207]],tunic,10);
  f.box(0,1.026,0,.40,.056,.32,"white");
  for(const side of sides)seam(f,[[side*.138,1.39,-.059],[side*.055,1.29,-.133],[0,1.315,-.151]],.018,"dark");
  for(const y of [1.10,1.18,1.26])f.egg(0,y,-.154,.029,.029,.017,0xb9a66d);
  seam(f,[[.14,1.37,-.06],[.233,1.31,-.103],[.191,1.215,-.129],[.118,1.236,-.148],[.117,1.316,-.143]],.016,"white");
  f.rod([0,1.35,0],[0,1.49,0],.070,"skin");f.egg(0,1.56,0,.236,.297,.238,"skin");f.egg(0,1.556,-.115,.053,.063,.041,"skin");
  rogat(f);
}
export function person(f,{id}){
  if(id==="guard")return honourGuard(f);
  const family=id==="pilot"?"pilot":id==="medic"?"medic":"militia";
  figure(f,{family,headwear:["podhale","wot"].includes(id)?"bare":"standard"});
  if(id==="infantry"){
    // The ministry photograph shows a fabric-covered helmet and a soft field bag at the hip.
    f.egg(-.203,.85,.066,.210,.315,.236,0x637257);
    f.box(-.215,.932,.072,.195,.066,.240,0x70805f,-.12);
    for(const side of sides){
      f.rod([side*.099,1.63,-.05],[side*.092,1.497,-.065],.010,0x40473b);
      f.box(side*.278,1.305,.012,.054,.04,.109,0x596b56);
    }
  }
  if(id==="podhale"){
    f.egg(0,1.683,0,.371,.047,.359,0x74775e);f.egg(0,1.72,.01,.266,.157,.260,0x777961);
    f.rod([0,1.691,.008],[0,1.723,.008],.134,edgeColour);
    seam(f,[[.128,1.707,.018],[.164,1.82,.071],[.185,1.922,.132]],.018,"dark");
    f.egg(0,0,0,.051,.205,.032,"dark");f.parts.at(-1).rotateX(.49).translate(.176,1.842,.099);
  }
  if(id==="wot"){
    f.rod([0,1.655,0],[0,1.69,0],.136,edgeColour);
    f.egg(0,0,0,.33,.119,.29,0x78563d);f.parts.at(-1).rotateZ(-.16).translate(.022,1.707,0);
    f.egg(-.09,1.704,-.111,.046,.054,.02,"grey");
  }
  if(id==="pilot"){
    f.egg(0,1.55,-.139,.147,.140,.104,"frame");
    seam(f,[[.039,1.54,-.168],[.068,1.45,-.204],[.103,1.40,-.181],[.139,1.33,-.159]],.021,"rubber");
  }
  for(const [y,colour] of [[1.311,"white"],[1.283,"red"]])f.box(.319,y,-.007,.019,.028,.090,colour);
}
const edgeColour=0x454638;
