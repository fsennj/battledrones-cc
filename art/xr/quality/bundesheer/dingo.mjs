import { BufferGeometry, ExtrudeGeometry, Float32BufferAttribute, Shape, Vector2 } from "three";
import { tyre } from "./pandur.mjs";
import { parkedWiper } from "./modelloberflaechen.mjs";
import { panelBody } from "./land-aussendetails.mjs";

const transport = {body:0x646951, trim:0x757961, shade:0x454b41};
const ac = {body:0x637657, trim:0x738366, shade:0x475645};
const seal=0x303c3e, glass=0x6c8793;

// Body rings narrow above the waist. Each ring is [height, half-width, nose, tail].
function shell(f, rings, ink) {
  const slices=rings.map(([y,x,a,b])=>[[-x,y,a],[x,y,a],[x,y,b],[-x,y,b]]);
  const points=[];
  for(let k=1;k<slices.length;k++) {
    const low=slices[k-1], high=slices[k];
    for(let i=0;i<4;i++) {
      const j=(i+1)%4;
      points.push(...low[i],...high[j],...low[j],...low[i],...high[i],...high[j]);
    }
  }
  const bottom=slices[0],top=slices.at(-1);
  for(const i of [1,2]) points.push(...bottom[0],...bottom[i],...bottom[i+1],...top[0],...top[i+1],...top[i]);
  const g=new BufferGeometry();g.setAttribute("position",new Float32BufferAttribute(points,3));f.part(g,ink);
}

// Flat clipped outlines for the door skins and glazing, following the side rake.
function sideFace(f,s,outline,sideX,offset,ink) {
  const v=outline.map(([z,y])=>[s*(sideX(y)+offset),y,z]);
  const points=[];
  for(let i=1;i<v.length-1;i++){
    const a=v[0],b=v[i],c=v[i+1];
    const normalX=(b[1]-a[1])*(c[2]-a[2])-(b[2]-a[2])*(c[1]-a[1]);
    points.push(...a,...(s*normalX>0?b:c),...(s*normalX>0?c:b));
  }
  const g=new BufferGeometry();g.setAttribute("position",new Float32BufferAttribute(points,3));f.part(g,ink);
}

function inset(outline,factor) {
  const z=outline.reduce((sum,p)=>sum+p[0],0)/outline.length;
  const y=outline.reduce((sum,p)=>sum+p[1],0)/outline.length;
  return outline.map(([pz,py])=>[z+(pz-z)*factor,y+(py-y)*factor]);
}

function door(f,s,a,b,sideX,paint) {
  const skin=[[a,1.36],[a+.06,1.29],[b-.055,1.29],[b,1.36],[b,1.90],[a+.018,1.90]];
  sideFace(f,s,skin,sideX,.008,paint.shade);
  sideFace(f,s,inset(skin,.96),sideX,.014,paint.body);
  const window=[[a+.045,1.935],[a+.20,2.365],[b-.12,2.365],[b-.028,1.935]];
  sideFace(f,s,window,sideX,.012,seal);
  sideFace(f,s,inset(window,.84),sideX,.021,glass);
  sideFace(f,s,[[a+.19,2.02],[a+.246,2.283],[a+.33,2.283],[a+.245,2.02]],sideX,.024,0x758f98);
  f.box(s*(sideX(1.72)+.034),1.72,b-.16,.060,.046,.15,"dark");
  for(const y of [1.41,1.78]) f.box(s*(sideX(y)+.026),y,a+.038,.050,.095,.047,paint.trim);
}

function wheelHousing(f,s,x,axle,top,paint) {
  const outline=[[-.79,top],[.80,top],[.80,.72],[.64,.72],[.61,.99],
    [.37,1.215],[-.36,1.215],[-.60,1.00],[-.66,.73],[-.79,.73]];
  const shape=new Shape(outline.map(([dz,y])=>new Vector2(-dz,y)));
  const depth=.29;
  const arch=new ExtrudeGeometry(shape,{depth,bevelEnabled:false});
  f.part(arch.rotateY(Math.PI/2),paint.body,s*x-depth/2,0,axle);
}

function rearModule(f,w,l,front,isAC,paint) {
  const back=l*.469,half=w*(isAC?.449:.433);
  const waist=isAC?2.19:1.86, roof=isAC?2.44:2.31;
  const taper=isAC?.13:.32, sideX=y=>half-Math.max(0,y-waist)*taper;
  shell(f,[[1.29,half,front,back],[waist,half,front,back],
    [roof,sideX(roof),front+.022,back-(isAC?.045:.15)]],paint.body);
  for(const s of [-1,1]) {
    if(isAC) {
      // The visible equipment side has a small square pane, large service panels and a vent.
      const split=front+(back-front)*.58;
      for(const [a,b] of [[front+.06,split-.025],[split+.025,back-.09]]) {
        const panel=[[a,1.41],[b,1.41],[b,2.12],[a,2.12]];
        sideFace(f,s,panel,sideX,.01,paint.shade);
        sideFace(f,s,inset(panel,.965),sideX,.018,paint.body);
        f.box(s*(half+.030),1.69,a+.16,.033,.04,.11,paint.shade);
      }
      if(s===1) {
        const z=front+.27*(back-front);
        sideFace(f,s,[[z-.12,2.02],[z+.12,2.02],[z+.12,2.26],[z-.12,2.26]],sideX,.026,seal);
        sideFace(f,s,[[z-.082,2.06],[z+.082,2.06],[z+.082,2.22],[z-.082,2.22]],sideX,.032,0x45575b);
      }
      for(let i=0;i<5;i++) f.box(s*(sideX(2.12)+.024),2.015+i*.044,back-.18,.033,.022,.21,paint.shade);
    }else{
      const a=front+.08,b=back-.09;
      sideFace(f,s,[[a,2.26],[a+.18,2.28],[b-.12,1.99],[b,1.90],[a+.39,1.88]],sideX,.008,0x545958);
      const panel=[[a,1.36],[b,1.36],[b,1.80],[a,1.80]];
      sideFace(f,s,panel,sideX,.01,paint.shade);
      sideFace(f,s,inset(panel,.94),sideX,.02,paint.body);
      f.box(s*(half+.035),1.61,b-.10,.05,.05,.095,"dark");
    }
  }
  f.box(0,1.63,back+.016,w*.69,.52,.034,paint.shade);
  f.box(0,1.63,back+.037,w*.67,.48,.025,paint.body);
  f.box(0,1.63,back+.056,.027,.45,.018,paint.shade);
  for(const s of [-1,1]) f.box(s*w*.32,1.36,back+.037,.16,.08,.046,"red");
}

export function dingo(f,{family,size:[w,l]}) {
  const isAC=family==="dingo-ac", paint=isAC?ac:transport;
  const nose=-l*.467, wind=-l*.217, brow=wind+.34, roof=2.46, waist=1.90;
  const tail=l*(isAC?.017:.247);
  const half=w*.446,sideX=y=>half-Math.max(0,y-waist)*.255;
  const r=.56;
  f.box(0,.78,0,w*.65,.37,l*.88,"dark");
  for(const s of [-1,1]) for(const axle of [-l*.302,l*.315]) {
    tyre(f,s,s*w*.389,axle,r,.32);
    wheelHousing(f,s,w*.383,axle,1.39,paint);
    const hub=s*(w*.389+.181);
    f.rod([hub,r,axle],[hub+s*.046,r,axle],.258,paint.shade,.235);
    f.rod([hub+s*.043,r,axle],[hub+s*.066,r,axle],.172,paint.trim,.151);
    // Three flat wings describe the angular wheel opening in both photographs.
    const edge=s*w*.416;
    f.box(edge,1.24,axle,.35,.078,.68,paint.shade);
    for(const t of [-1,1]) f.box(edge,1.10,axle+t*.447,.35,.077,.36,paint.shade,t*.89);
  }
  panelBody(f,w*.85,nose,wind+.23,1.245,1.64,1.91,.015,.03,paint.body);
  if(!isAC){
    const hoodX=()=>w*.425;
    for(const s of [-1,1]) {
      sideFace(f,s,[[nose+.24,1.34],[nose+.34,1.63],[nose+.74,1.69],[nose+.87,1.58],[nose+.59,1.37]],hoodX,.005,0x685f53);
    }
    const hoodY=z=>1.644+.27*(z-nose-.015)/(wind+.20-nose-.015);
    const outline=[[-w*.36,nose+.24],[-w*.24,nose+.19],[w*.26,nose+.34],[w*.37,nose+.57],[w*.29,nose+.74],[-w*.29,nose+.45]];
    const face=[];
    for(let i=1;i<outline.length-1;i++)for(const [x,z] of [outline[0],outline[i+1],outline[i]])face.push(x,hoodY(z)+.010,z);
    const g=new BufferGeometry();g.setAttribute("position",new Float32BufferAttribute(face,3));f.part(g,0x685f53);
  }
  f.box(0,1.44,nose-.016,w*.72,.35,.044,seal);
  for(let i=0;i<6;i++)f.box(0,1.305+i*.054,nose-.045,w*.707,.022,.032,paint.shade);
  f.box(0,1.087,nose-.051,w*.90,.235,.20,paint.shade);
  for(const s of [-1,1]){
    f.box(s*w*.31,1.09,nose-.16,.164,.134,.036,"cream");
    f.box(s*w*.39,1.37,nose-.026,.099,.073,.036,"orange");
    f.box(s*w*.373,1.017,0,.294,.545,l*.363,paint.body);
    const x=s*(w*.373+.153);
    for(const z of [-l*.090,l*.090]) {
      f.box(x,1.03,z,.018,.32,l*.165,paint.shade);
      f.box(x+s*.012,1.03,z,.015,.299,l*.160,paint.body);
      f.box(x+s*.028,1.125,z+.14,.035,.032,.10,paint.trim);
      f.box(s*w*.447,.781,z,.20,.053,.39,"metal");
    }
  }
  shell(f,[[1.275,half,wind-.02,tail],[waist,half,wind,tail],
    [roof,sideX(roof),brow,tail-.045]],paint.body);
  const rake=Math.atan((brow-wind)/(roof-waist));
  const y=2.166,z=wind+(y-waist)*Math.tan(rake);
  f.box(0,y,z-.018,w*.734,.545,.035,seal,rake);
  f.box(0,y,z-.041,w*.696,.478,.021,glass,rake);
  for(const s of [-1,1]){
    parkedWiper(f,s*w*.171,w*.321,y-.239*Math.cos(rake),yy=>wind+(yy-waist)*Math.tan(rake)-.041-.0105/Math.cos(rake));
    door(f,s,wind+.16,isAC?tail-.057:wind+1.27,sideX,paint);
    if(!isAC){
      door(f,s,tail-1.00,tail-.060,sideX,paint);
      const a=wind+1.25,b=tail-1.01;
      sideFace(f,s,[[a-.07,2.39],[b,2.32],[b-.02,2.07],[a+.17,1.94]],sideX,.012,0x585b54);
      sideFace(f,s,[[wind+.20,1.35],[wind+.73,1.34],[wind+.60,1.54],[wind+.33,1.59]],sideX,.022,0x655d50);
    }
    const mx=s*(half+.09);
    f.rod([s*half,1.92,wind+.22],[mx,1.97,wind+.12],.025,"dark");
    f.box(mx,2.10,wind+.12,.105,.25,.075,"dark");
    f.box(mx,2.10,wind+.163,.082,.21,.018,0x88999b);
  }
  const intake=-half*.86;
  f.rod([intake,1.85,wind],[intake,2.57,brow-.08],.064,paint.shade);
  f.rod([intake,2.53,brow-.08],[intake,2.64,brow-.08],.117,paint.trim);
  rearModule(f,w,l,tail+.056,isAC,paint);
  const roofZ=isAC?tail+.28:wind+.98;
  f.rod([0,roof-.035,roofZ],[0,roof+.08,roofZ],.32,"dark");
  panelBody(f,.68,roofZ-.30,roofZ+.29,roof+.064,roof+.33,roof+.32,.075,.05,paint.shade);
  f.box(0,roof+.322,roofZ,.44,.032,.40,paint.trim);
  for(const s of [-1,1]) f.box(s*.341,roof+.185,roofZ,.022,.115,.34,paint.body);
  if(!isAC) {
    for(const s of [-1,1]){
      const x=s*w*.354, z=l*.38;
      f.box(x,2.315,z,.20,.15,.18,paint.shade);
      f.rod([x,2.38,z],[x,2.54,z],.023,"dark");
    }
  }
}
