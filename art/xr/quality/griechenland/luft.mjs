import {CircleGeometry, Color} from "three";
import {TessellateModifier} from "three/addons/modifiers/TessellateModifier.js";
import {blades, fin, wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {navLight, panel, seam} from "../bundesheer/modelloberflaechen.mjs";
import {fastJet} from "../frankreich/luft.mjs";
import {rotorcraft} from "../italien/luft.mjs";
import {aircraft as amphibian} from "../kroatien/luft.mjs";
import {jets} from "../polen/luft.mjs";
import {glazing, helicopter as puma} from "../schweiz/luft.mjs";

const sides=[-1,1], blue=0x28588d, white=0xe7e9e5, red=0xb83a37;

function roundel(f,x,y,z,r,flank=false) {
  const side=Math.sign(x);
  for(const [i,ink] of [blue,white,blue].entries()){
    const disc=new CircleGeometry(r*(1-i/3),32);
    if(flank) f.part(disc.rotateY(side*Math.PI/2),ink,x+side*.004*i,y,z);
    else f.part(disc.rotateX(-Math.PI/2),ink,x,y+.004*i,z);
  }
}

// The HAF fin flash is a white cross on a blue square.
function finFlash(f,x,y,z,size) {
  for(const s of sides){
    const face=x+s*.052;
    f.box(face,y,z,.014,size,size,blue);
    f.box(face+s*.012,y,z,.009,size*.20,size,white);
    f.box(face+s*.012,y,z,.009,size,size*.20,white);
  }
}

// Subdivide the painted skin alone. The pattern meets continuously across
// each wing root and leaves glazing, recesses, wheels and insignia intact.
function paintSkin(f,inks,edge,colourAt) {
  const subdivide=new TessellateModifier(edge,8), sample=new Color(), palette=new Map();
  for(const [i,part] of f.parts.entries()){
    const base=sample.fromBufferAttribute(part.attributes.color,0).getHex();
    if(!inks.includes(base)) continue;
    const skin=subdivide.modify(part), pos=skin.attributes.position, rgb=skin.attributes.color;
    for(let j=0;j<pos.count;j++){
      const ink=colourAt(pos.getX(j),pos.getY(j),pos.getZ(j));
      if(!palette.has(ink)) palette.set(ink,new Color(ink));
      const colour=palette.get(ink);
      rgb.setXYZ(j,colour.r,colour.g,colour.b);
    }
    f.parts[i]=skin;
  }
}

function fighter(f,row) {
  const [w,l,h]=row.size;
  if(row.id==="f16"){
    jets(f,row,roundel);
    paintSkin(f,[0x78848a,0x929ca2],.51,(x,y,z)=>{
      if(z < -5.65) return 0x747d83;
      const band=Math.sin(.83*z+.41*x)+.72*Math.cos(1.07*x-.31*z);
      return band>.58?0x647782:band<-.51?0x8b9694:0xa4adae;
    });
    roundel(f,-w*.31,h*.38+.046,l*.112,.205);
    finFlash(f,-.045,h*.38+1.69,l*.31,.32);
    f.rod([0,.26,-l*.275],[0,h*.38-.69,-l*.258],.055,"metal");
    return;
  }
  fastJet(f,row,roundel);
  if(row.id==="mirage"){
    paintSkin(f,[0x8798aa],.50,(x,y,z)=>{
      if(z < -5.12) return 0x8e989c;
      const band=Math.cos(.98*z+.44*x)+.79*Math.sin(1.02*x-.39*z);
      return band>.07?0x7996a8:0xafb6b8;
    });
    // Fixed refuelling probe alongside the starboard windscreen.
    seam(f,[[.55,2.03,-3.52],[.72,2.50,-4.24],[.73,2.51,-4.58]],.055,0x939fa4);
  }
  finFlash(f,-.045,1.96+(h-1.95)*.57,l*.314,.32);
  for(const s of sides)navLight(f,s*w*.486,1.68,l*.281,.049);
}

function texan(f) {
  const navy=0x315c86, y=1.43;
  const sections=[[-4.49,.27,y,.29],[-4.14,.42,y,.43],[-2.67,.52,y,.54],
    [-1.25,.57,y+.03,.64],[.94,.51,y+.07,.60],[3.49,.22,y+.21,.32],[4.53,.07,y+.26,.11]];
  f.hull(sections,white,20);
  paintSkin(f,[white],.22,(x,yy,z)=>yy<1.54+.046*z?navy:white);
  const canopy={y:1.93,z:-.36,width:.93,height:1.03,depth:3.07};
  f.egg(0,canopy.y,canopy.z,canopy.width,canopy.height,canopy.depth,"glass");
  canopyFrame(f,canopy,[-.63,.08,.66],white);
  for(const s of sides){
    f.slab([[s*.25,-1.35],[s*4.57,-.74],[s*5.08,-.41],[s*5.06,.09],[s*4.80,.36],[s*.33,1.02]],1.08,.13,white);
    seam(f,[[s*2.43,1.215,.34],[s*3.06,1.215,.29],[s*4.72,1.215,.12]],.012,0x8c999f);
    roundel(f,s*3.40,1.215,-.10,.23);
    f.slab([[0,2.93],[s*1.87,3.45],[s*1.90,3.97],[s*.16,4.01]],1.70,.089,white);
    f.rod([s*.51,1.10,-.23],[s*1.16,.25,-.05],.054,"metal");
    wheel(f,s*1.16,.24,-.05,.24);
    f.rod([s*.43,1.49,-3.27],[s*.58,1.44,-3.04],.11,"metal",.09);
    f.rod([s*.58,1.44,-3.043],[s*.59,1.438,-3.026],.074,"rubber");
    roundel(f,s*.426,1.57,1.74,.17,true);
    navLight(f,s*5.02,1.19,-.27,.047);
  }
  fin(f,.045,1.62,2.32,2.10,1.56,white,.44);
  finFlash(f,0,2.65,3.60,.23);
  blades(f,0,y,-4.55,1.16,4,"prop","rubber");
  f.egg(0,y,-4.59,.51,.51,.58,0xa4a8a5);
  f.rod([0,1.14,-2.66],[0,.20,-2.74],.057,"metal");
  wheel(f,0,.18,-2.74,.18);
}

function hercules(f) {
  const green=0x737d63;
  const sections=[[-14.51,.25,3.08,.41],[-13.63,1.12,3.03,1.17],[-12.10,1.77,3.24,1.77],
    [-10.52,2.01,3.44,2.09],[-7.52,2.07,3.49,2.19],[3.31,2.07,3.49,2.19],
    [6.27,1.94,3.67,1.99],[9.49,1.14,4.39,1.36],[13.70,.31,4.96,.43]];
  f.hull(sections,green,20);
  for(const s of sides){
    for(const [a,b] of [[.06,.43],[.48,.82],[.88,1.17]])
      glazing(f,sections.slice(2,4),s,a,b,.03,.77,green);
    f.slab([[s*.92,-3.70],[s*10.63,-3.70],[s*19.62,-1.94],[s*20.20,-1.65],
      [s*20.14,-.23],[s*11.12,1.56],[s*.92,2.03]],5.47,.32,green);
    f.slab([[0,8.08],[s*7.91,10.62],[s*7.88,12.38],[s*.36,12.13]],4.96,.22,green);
    // The paired main wheels sit fore-and-aft inside low fuselage sponsons.
    f.egg(s*1.87,1.88,.64,1.40,1.58,7.79,green);
    for(const z of [-.36,1.09])wheel(f,s*2.10,.57,z,.57);
    for(const [x,z] of [[4.82,-3.18],[9.85,-2.82]]){
      f.hull([[z-1.64,.46,5.11,.50],[z-1.17,.66,5.12,.72],[z+.82,.69,5.09,.75],[z+3.35,.31,5.37,.31]],green,12);
      f.parts.at(-1).translate(s*x,0,0);
      f.rod([s*x,5.16,z-1.57],[s*x,5.16,z-1.72],.47,"metal",.40);
      blades(f,s*x,5.19,z-1.79,2.07,4,"prop","rubber");
      f.egg(s*x,5.19,z-1.82,.58,.58,.72,"metal");
    }
    for(const z of [-7.94,-5.53,3.31])f.egg(s*2.02,3.74,z,.115,.44,.44,"glass");
    seam(f,[[s*2.02,2.91,-8.47],[s*2.02,4.25,-8.47],[s*2.02,4.25,-7.34],[s*2.02,2.91,-7.34]],.026,0x515c56);
    roundel(f,s*2.06,3.69,-3.55,.39,true);
    roundel(f,s*13.71,5.80,-.75,.64);
    navLight(f,s*20.04,5.72,-1.36,.11);
  }
  // Long dorsal fillet, then the steep leading edge of the Hercules fin.
  f.slab([[0,2.94],[.61,6.41],[1.13,7.74],[6.56,9.88],[6.61,11.47],
    [5.98,11.76],[.48,13.73],[0,13.84]],0,.09,green);
  f.parts.at(-1).rotateZ(Math.PI/2).translate(.045,4.85,0);
  paintSkin(f,[green],1.0,(x,y,z)=>{
    if(y<2.64 || (y<5.29&&Math.abs(x)>3))return 0xadaca1;
    if(z< -12.0 && y<3.83)return 0x535853;
    const band=Math.sin(.47*z+.32*x)+.73*Math.sin(.65*x-.29*z+.25*y);
    return band>.64?0x9c8969:band<-.44?0x596b5c:0x768366;
  });
  finFlash(f,0,9.86,10.76,.79);
  f.rod([0,2.35,-9.42],[0,.46,-9.58],.16,"metal");
  for(const s of sides)wheel(f,s*.27,.44,-9.58,.44);
}

function canadair(f,row) {
  amphibian(f,row);
  for(const s of sides){
    // Red waistline sweeps up the rear fuselage on the HAF water bomber.
    const stations=[[-8.74,.65,2.35],[-7.67,1.17,2.58],[-6.55,1.52,2.70],
      [-4.04,1.70,2.76],[2.52,1.55,2.83],[5.50,1.00,3.18],[7.31,.57,3.63]];
    for(let i=1;i<stations.length;i++){
      const [z0,x0,y0]=stations[i-1], [z1,x1,y1]=stations[i];
      panel(f,[[s*x0,y0,z0],[s*x1,y1,z1],[s*x1,y1+.19,z1],[s*x0,y0+.19,z0]],red);
    }
    fin(f,s*14.24,4.64,-1.86,1.30,.86,red,.47);
    roundel(f,s*1.60,2.98,1.72,.20,true);
    seam(f,[[s*1.65,2.06,-4.39],[s*1.69,3.35,-4.41],[s*1.66,3.36,-3.49],[s*1.67,2.06,-3.48]],.021,0x796d4a);
  }
  finFlash(f,-.045,6.40,7.33,.38);
}

function superPuma(f,row) {
  puma(f,row,(f,x,y,z,r)=>roundel(f,x,y,z,r,true));
  paintSkin(f,[0x626f60],.64,(x,y,z)=>{
    if(row.rescueMarkings&&((z>1.25&&z<2.83&&y>1.55)||(Math.abs(x)>1.17&&z>-.41&&z<2.16)))return 0xd9783d;
    if(y<1.27) return 0x8c9292;
    return Math.sin(z*.99+y*.83)+.45*Math.cos(x*1.54-z*.61)>.12?0x647470:0x737f86;
  });
  f.egg(0,1.74,-4.61,.83,.73,.80,0x495355);
  f.rod([1.05,2.76,-.48],[1.67,2.78,-.48],.088,"metal");
  f.egg(1.67,2.78,-.48,.34,.35,.61,0x6b7373);
  f.rod([1.68,2.72,-.48],[1.68,2.28,-.48],.025,"dark");
  f.egg(1.68,2.28,-.48,.11,.15,.11,0xc0a957);
}

function chinook(f,row) {
  rotorcraft(f,row);
  const olive=0x67705a;
  for(const s of sides){
    // Long side fairings and raised aft pylon soften the cabin's slab sides.
    f.hull([[-5.67,.10,1.77,.12],[-4.65,.32,1.64,.38],
      [3.52,.33,1.66,.38],[5.18,.19,1.82,.24],[5.84,.06,2.00,.09]],olive,12);
    f.parts.at(-1).translate(s*1.23,0,0);
    roundel(f,s*1.55,1.73,.66,.196,true);
    seam(f,[[s*.90,1.65,6.48],[s*.82,2.53,6.89],[s*.58,3.09,7.06]],.036,0x515b4a);
  }
  const z=5.91;
  f.hull([[z-1.47,.72,3.69,.67],[z-.43,.71,4.29,1.12],[z+.57,.56,4.35,1.04],
    [z+1.03,.42,4.12,.81]],olive,12);
}

const builders={rafale:fighter,mirage:fighter,f16:fighter,hercules,cl415:canadair,texan,superpuma:superPuma,chinook};
export function air(f,row) {
  builders[row.id](f,row);
}
