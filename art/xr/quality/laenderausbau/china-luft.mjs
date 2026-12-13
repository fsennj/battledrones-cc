import {plane,fin,blades,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],sea=0x8e9b9f,edge=0x56626a,white=0xdfdfd5,red=0xa84542,blue=0x466489;
function star(f,x,y,z,r){
  const points=Array.from({length:10},(_,j)=>{const a=j*Math.PI/5-Math.PI/2,b=r*(j%2?.43:1);return [x+Math.cos(a)*b,z+Math.sin(a)*b];});
  f.box(x,y+.014,z,r*3.3,.029,r*.42,red);f.slab(points,y+.020,.019,red);
  f.box(x-r*.09,y+.049,z,r*.08,.012,r*.30,0xd8b65d);f.box(x+r*.12,y+.049,z,r*.19,.012,r*.055,0xd8b65d);
}
function j20(f,{size:[w,l,h]}){
  const ink=0x717d81,y=1.76,b=1.07;f.hull([[-l*.506,.032,y-.02,.046],[-l*.417,.49,y,.36],[-l*.29,.76,y,.58],[-l*.15,1.05,y,.71],[-l*.012,1.30,y,.67],[l*.24,1.42,y,.59],[l*.399,.65,y+.02,.34]],ink,10);
  const canopy={y:y+.59,z:-l*.250,width:1.23,height:.86,depth:2.96};f.egg(0,canopy.y,canopy.z,canopy.width,canopy.height,canopy.depth,0x737d78);canopyFrame(f,canopy,[.59],ink);
  for(const s of sides){
    const ax=s*.79;
    f.hull([[-l*.214,.22,y-.06,.39],[-l*.146,.64,y-.09,.65],[l*.107,.71,y-.04,.55],[l*.33,.56,y,.48]],ink,8);f.parts.at(-1).translate(ax,0,0);
    panel(f,[[s*.91,y-.41,-l*.205],[s*1.54,y-.42,-l*.162],[s*1.54,y+.31,-l*.14],[s*1.01,y+.35,-l*.183]],edge);
    f.slab([[s*.68,-l*.199],[s*2.92,-l*.127],[s*3.19,-l*.072],[s*1.0,-l*.096]],y+.10,.083,ink);
    f.slab([[s*b,-l*.068],[s*w*.50,l*.227],[s*w*.424,l*.259],[s*w*.383,l*.252],[s*w*.219,l*.280],[s*1.12,l*.307]],y+.011,.133,ink);
    seam(f,[[s*1.50,y+.161,l*.192],[s*w*.395,y+.161,l*.236],[s*w*.441,y+.161,l*.235]],.022,edge);
    fin(f,0,0,0,l*.189,h*.465,ink,.60);f.parts.at(-1).rotateZ(-s*.49).translate(s*1.08,y+.37,l*.139);
    fin(f,0,0,0,l*.140,.74,edge,.48);f.parts.at(-1).rotateZ(Math.PI+s*.29).translate(s*1.14,y-.35,l*.240);
    f.rod([ax,y,l*.282],[ax,y,l*.414],.54,edge,.433);f.rod([ax,y,l*.41],[ax,y,l*.429],.388,"rubber");
    f.rod([s*.89,y-.34,1.14],[s*1.43,.31,1.32],.103,"metal");wheel(f,s*1.43,.306,1.32,.306);
  }
  wheel(f,0,.218,-l*.291,.218);star(f,w*.311,y+.160,l*.194,.30);
}
function kj(f,row){
  const [w,l,h]=row.size;plane(f,{...row,family:"fourprop"},star,6,0xa2a9a5);
  for(const s of sides){
    f.rod([s*1.32,h*.58,l*.039],[s*.92,h*.904,l*.071],.18,sea);
    fin(f,s*w*.14,h*.49,l*.328,l*.095,h*.148,sea,.24);
    f.egg(s*1.56,h*.424,l*.153,.82,1.16,3.61,sea);
  }
  const cy=h*.951,cz=l*.067;f.egg(0,cy,cz,10.2,1.02,10.2,white);
  for(let j=0;j<3;j++){
    const a=j*2*Math.PI/3;seam(f,[[0,cy+.522,cz],[Math.sin(a)*3.07,cy+.448,cz+Math.cos(a)*3.07],[Math.sin(a)*4.73,cy+.208,cz+Math.cos(a)*4.73]],.04,sea);}
}
function c919(f,{size:[w,l,h]}){
  const y=3.29,body=0xe3e4de;
  f.hull([[-l*.50,.06,y-.23,.10],[-l*.476,.81,y-.18,.60],[-l*.424,1.54,y,1.21],[-l*.36,1.89,y+.08,1.83],[-l*.305,1.98,y+.10,1.95],[l*.257,1.98,y+.10,1.95],[l*.349,1.58,y+.26,1.52],[l*.423,.67,y+.58,.74],[l*.483,.12,y+.72,.15]],body,24);
  const wy=y-.68;
  for(const s of sides){
    panel(f,[[s*.065,y+.57,-l*.447],[s*.93,y+.52,-l*.432],[s*1.18,y+1.09,-l*.406],[s*.065,y+1.24,-l*.408]],"glass");
    panel(f,[[s*1.0,y+.55,-l*.429],[s*1.61,y+.61,-l*.398],[s*1.57,y+1.04,-l*.390],[s*1.21,y+1.09,-l*.405]],"glass");
    for(let j=0;j<25;j++){const z=l*(-.316+j*.0222);f.egg(s*1.956,y+.48,z,.106,.252,.204,"glass");}
    for(const z of [-.342,.246]){const x=s*1.91;
      seam(f,[[x,y-.54,z*l-.37],[x,y+1.04,z*l-.37],[x,y+1.04,z*l+.35],[x,y-.54,z*l+.35],[x,y-.54,z*l-.37]],.033,sea);}
    f.slab([[s*.88,-l*.113],[s*w*.28,l*.037],[s*w*.488,l*.194],[s*w*.477,l*.231],[s*w*.294,l*.143],[s*1.3,l*.150]],wy,.21,body);
    f.slab([[0,0],[s*.74,.44],[s*.67,1.31],[0,1.10]],0,.09,body);f.parts.at(-1).rotateZ(s*.98).translate(s*w*.481,wy+.10,l*.187);
    const x=s*w*.185,z=-l*.047;
    f.rod([x,y-.28,z+.81],[x,y-1.23,z+.21],.23,edge);
    f.hull([[z-2.03,.83,y-1.39,.83],[z-1.75,.97,y-1.39,.98],[z-.09,.96,y-1.39,.94],[z+1.51,.66,y-1.42,.66]],body,18);f.parts.at(-1).translate(x,0,0);
    f.rod([x,y-1.39,z-2.02],[x,y-1.39,z-2.09],.75,"metal");f.rod([x,y-1.39,z-2.08],[x,y-1.39,z-2.11],.63,"rubber");
    f.slab([[0,l*.307],[s*w*.159,l*.414],[s*w*.150,l*.455],[0,l*.392]],y+1.08,.13,body);
    f.rod([s*1.28,y-.83,1.57],[s*2.31,.41,1.86],.13,"metal");for(const t of [-.18,.18])wheel(f,s*2.31+t,.40,1.86,.40);
  }
  fin(f,0,y+1.29,l*.247,l*.219,h*.49,body,.61);
  for(const s of sides){
    panel(f,[[s*.059,y+1.83,l*.302],[s*.059,y+2.68,l*.311],[s*.059,y+5.43,l*.374],[s*.059,y+4.80,l*.369]],blue);
    panel(f,[[s*.062,y+1.96,l*.327],[s*.062,y+2.71,l*.334],[s*.062,y+4.96,l*.386],[s*.062,y+4.50,l*.381]],red);}
  wheel(f,0,.27,-l*.331,.27);
}
function z8(f,{size:[diam,l,h]}){
  const body=0xc1c7c4,mid=2.05,nose=-5.79;
  f.hull([[nose,.10,1.81,.19],[-5.18,.96,1.91,.91],[-3.87,1.49,mid,1.32],[-1.86,1.62,mid,1.49],[2.94,1.54,mid+.10,1.40],[4.69,1.15,mid+.41,1.02],[5.76,.76,mid+.65,.63]],body,16);
  f.hull([[-5.13,.17,1.35,.24],[-3.82,.85,1.03,.57],[.27,1.06,.96,.64],[4.24,.84,1.42,.49]],body,6);
  for(const s of sides){
    panel(f,[[s*.06,2.14,-5.46],[s*1.07,2.02,-4.92],[s*1.22,2.93,-4.09],[s*.09,3.16,-4.39]],"glass");
    panel(f,[[s*1.07,2.09,-4.86],[s*1.47,2.08,-3.68],[s*1.47,3.02,-3.45],[s*1.25,2.95,-4.06]],"glass");
    for(let i=0;i<5;i++)f.box(s*1.57,2.25,-2.40+i*1.04,.072,.64,.66,"glass");
    f.egg(s*1.54,1.01,.67,.87,.82,5.95,body);
    f.rod([s*1.40,1.22,1.49],[s*1.78,.38,1.59],.12,"metal");wheel(f,s*1.78,.35,1.59,.35);
    f.egg(s*.72,3.46,.05,.88,.91,3.7,body);
    f.box(s*1.57,2.27,.66,.077,1.17,1.02,white);
    f.box(s*1.621,2.26,.66,.046,.81,.25,red);f.box(s*1.623,2.26,.66,.05,.26,.80,red);
  }
  f.egg(0,3.73,.73,.94,.94,3.56,body);
  const end=l-diam/2-.88;f.hull([[3.64,.79,2.84,.73],[5.93,.53,2.95,.53],[end,.17,3.70,.20]],body,12);
  fin(f,.02,3.45,end-1.75,2.17,2.38,body,.78);blades(f,.24,4.96,end-.40,1.23,5,"tail",edge);
  f.rod([0,3.66,-.29],[0,4.97,-.29],.22,steel);blades(f,0,4.99,-.29,diam/2,6,"main",edge);wheel(f,0,.24,-3.86,.24);
}
const steel=0x687377;
export function air(f,row){({j20,kj500:kj,c919,z8})[row.id](f,row);}
