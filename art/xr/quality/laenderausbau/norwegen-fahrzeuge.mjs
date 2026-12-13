import {Color} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {tracked} from "../schweiz/land.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {dingo} from "../bundesheer/dingo.mjs";
import {chassis,cab} from "../bundeswehr/land.mjs";
import {bridge,hull,rails} from "../kroatien/jadran.mjs";
const sides=[-1,1], green=0x64715b, grey=0x899295, wood=0x997653, coal=0x424a46;
function repaint(f,map){
  const c=new Color();
  for(const g of f.parts){
    const rgb=g.attributes.color,ink=map[c.fromBufferAttribute(rgb,0).getHex()];
    if(ink===undefined)continue;c.setHex(ink);
    for(let j=0;j<rgb.count;j++)rgb.setXYZ(j,c.r,c.g,c.b);
  }
}
function felt(f,{size:[w,l]}){
  chassis(f,w,l,.363,[-.302,.308]);cab(f,1.62,-1.925,-.57,.77,1.98,.14,green);
  f.box(0,.99,.61,1.62,.59,2.38,green);
  f.box(0,1.65,.66,1.64,.70,2.49,0x777b62);
  f.box(0,2.006,.08,1.69,.106,3.73,0x737961);
  for(const s of sides){
    f.box(s*.829,1.61,.53,.037,.39,.48,"frame");f.box(s*.855,1.61,.53,.025,.33,.42,"glass");
    seam(f,[[s*.83,1.28,-.52],[s*.84,1.28,1.82],[s*.86,1.87,1.88]],.022,coal);
    for(let j=0;j<5;j++)f.rod([s*.83,1.32,-.37+j*.49],[s*.81,1.16,-.33+j*.49],.018,wood);
    f.rod([s*.59,1.02,-1.95],[s*.59,1.02,-1.98],.11,"cream");
    f.box(s*.56,.72,-1.95,.41,.13,.15,coal);
  }
  for(let j=0;j<8;j++)f.box(-.35+j*.10,1.05,-1.962,.044,.20,.039,"dark");
  f.box(0,1.66,1.925,.69,.32,.034,"glass");f.box(0,.80,1.955,1.52,.11,.12,"dark");
}
function skin(f,w,l,z,y){
  for(const s of sides)for(let j=0;j<2;j++){
    const zz=z+l*(j*.34-.25),x=s*w;
    panel(f,[[x,y-.17,zz],[x,y+.14,zz+.21],[x,y+.14,zz+.71],[x,y-.17,zz+.51]],j?0x444f47:0x827b61);
  }
}
function k9(f){
  running(f,3.29,7.22,.05,.39,6);
  panelBody(f,3.28,-3.51,3.52,.68,1.54,1.65,.78,.12,green);
  f.rod([0,1.58,.76],[0,1.69,.76],1.23,coal);
  panelBody(f,2.96,-.96,2.94,1.64,2.89,3.01,.33,.19,green);
  for(const s of sides){
    f.box(s*1.49,2.15,1.84,.17,.59,1.20,coal);f.box(s*1.585,2.17,1.84,.050,.47,1.08,green);
    for(const z of [-2.58,-1.57,-.55,.48,1.51,2.56])f.box(s*1.61,1.12,z,.15,.34,.97,green);
    f.box(s*1.53,1.43,-2.89,.25,.16,.13,"cream");
    f.rod([s*.73,3.005,1.26],[s*.73,3.10,1.26],.30,coal);
  }
  f.box(-.47,2.29,2.96,.81,.92,.10,coal);f.box(-.47,2.30,3.025,.72,.82,.06,green);
  f.egg(0,2.29,-.80,1.02,.79,.91,green);
  f.rod([0,2.39,-.90],[0,2.57,-7.89],.139,coal,.10);
  f.rod([0,2.39,-1.01],[0,2.50,-4.40],.206,green,.148);
  f.rod([0,2.57,-7.72],[0,2.59,-8.16],.18,coal,.163);
  skin(f,1.69,6.05,.27,1.11);
}
function m113(f){
  running(f,2.59,4.48,.05,.306,5);panelBody(f,2.58,-2.42,2.37,.54,1.98,2.05,.91,.05,green);
  const glacis=(x,t)=>[x,.54+1.44*t+.016,-2.42+.91*t-.035];
  const trimPlate=[glacis(-.96,.23),glacis(.96,.23),glacis(.96,.76),glacis(-.96,.76)];
  panel(f,trimPlate,0x768168);seam(f,[...trimPlate,trimPlate[0]],.026,coal);
  for(const s of sides){
    const [x,y,z]=glacis(s*1.01,.85);
    f.rod([x,y,z],[x,y,z-.16],.106,coal);f.rod([x,y,z-.145],[x,y,z-.169],.081,"cream");
    seam(f,[[x-.15,y-.08,z-.19],[x-.15,y+.14,z-.19],[x+.15,y+.14,z-.19],[x+.15,y-.08,z-.19]],.018,coal);
  }
  f.rod([-.43,2,.06],[-.43,2.24,.06],.39,coal);
  f.rod([-.43,2.23,.06],[-.43,2.35,.06],.36,green);
  for(let j=0;j<5;j++){
    const a=j*2*Math.PI/5;
    f.box(-.43+.32*Math.sin(a),2.27,.06+.32*Math.cos(a),.12,.075,.065,"glass",0,a,0);
  }
  f.box(0,1.32,2.40,1.98,1.48,.064,coal);
  f.box(0,1.32,2.45,1.88,1.37,.043,green);
  f.box(-.44,1.32,2.48,.68,1.11,.032,coal);f.box(-.44,1.32,2.51,.59,1.01,.038,green);
  for(const s of sides){
    f.box(s*1.26,.83,.03,.093,.17,4.42,coal);
    for(const z of [-.93,.56,1.55])seam(f,[[s*1.28,1.69,z],[s*1.34,1.69,z],[s*1.34,1.69,z+.20],[s*1.28,1.69,z+.20]],.019,"metal");
  }
  f.box(.48,2.04,-.65,.73,.04,.96,coal);
  for(let j=0;j<8;j++)f.box(.48,2.074,-1.03+j*.108,.69,.038,.043,green);
}
function snowmobile(f){
  f.hull([[-1.34,.24,.48,.14],[-.91,.47,.61,.36],[-.36,.48,.71,.36],[.17,.39,.54,.17],[1.40,.32,.46,.10]],green,12);
  f.box(0,.38,.61,.64,.16,1.51,"rubber");
  for(const s of sides){
    seam(f,[[s*.48,.29,-1.61],[s*.49,.095,-1.40],[s*.5,.054,-1.10],[s*.50,.067,-.26]],.067,coal);
    f.rod([s*.27,.50,-.55],[s*.50,.10,-.97],.043,"metal");
    f.rod([s*.32,.54,-1.02],[s*.50,.11,-.94],.036,"metal");
    for(let j=0;j<4;j++)f.wheel(s*.235,.228,.15+j*.372,.17,.13);
    f.box(s*.41,.55,.54,.17,.048,1.32,coal);
    panel(f,[[s*.02,1.03,-.58],[s*.39,.92,-.66],[s*.31,1.28,-.43],[s*.08,1.37,-.38]],"glass");
    f.rod([s*.02,.90,-.17],[s*.38,1.08,-.20],.033,coal);
    f.rod([s*.39,.74,.82],[s*.39,.74,1.50],.023,coal);
  }
  panel(f,[[-.08,1.37,-.38],[.08,1.37,-.38],[.02,1.03,-.58],[-.02,1.03,-.58]],"glass");
  seam(f,[[-.31,1.28,-.43],[-.08,1.37,-.38],[.08,1.37,-.38],[.31,1.28,-.43]],.014,"rubber");
  for(let j=0;j<17;j++)f.box(0,.063,.02+j*.083,.64,.062,.045,coal);
  f.egg(0,.77,.27,.66,.33,1.32,"rubber");f.box(0,.59,1.18,.81,.061,.74,green);
  seam(f,[[-.39,.73,.83],[-.39,.74,1.51],[.39,.74,1.51],[.39,.73,.83]],.029,coal);
  f.egg(0,.85,-1.02,.44,.13,.12,"cream");
}
function skjold(f){
  for(const s of sides){
    const k=f.parts.length;hull(f,3.7,46.2,3.22);
    for(const p of f.parts.slice(k))p.translate(s*4.73,0,0);
  }
  f.slab([[-1.6,-23.2],[1.6,-23.2],[6.69,-15.0],[6.59,19.5],[5.7,22.3],[-5.7,22.3],[-6.59,19.5],[-6.69,-15.0]],2.91,.45,grey);
  const lower=[[-5.99,3.34,-12.2],[5.99,3.34,-12.2],[5.89,3.34,12.8],[-5.89,3.34,12.8]];
  const upper=[[-4.69,6.83,-8.37],[4.69,6.83,-8.37],[4.55,6.83,8.35],[-4.55,6.83,8.35]];
  for(let i=0;i<4;i++)panel(f,[lower[i],lower[(i+1)%4],upper[(i+1)%4],upper[i]],i%2?0x777f74:grey);panel(f,upper,grey);
  bridge(f,0,6.5,-3.5,8.6,8.2,2.05);
  for(const s of sides){
    panel(f,[[s*5.96,3.54,-7.4],[s*5.88,3.64,-4.8],[s*4.75,6.71,-2.1],[s*4.8,6.70,-5.8]],0x556557);
    f.rod([s*1.69,7.10,1.04],[s*.17,12.9,2.2],.22,grey);
    f.box(s*2.70,5.30,12.20,3.30,2.62,6.13,grey,-.11);
  }
  f.box(0,12.3,2.2,3.46,.61,.84,coal);f.rod([0,10.1,2.1],[0,15.1,2.2],.14,grey);
  f.egg(0,4.29,-15.1,2.92,2.05,3.44,grey);f.rod([0,4.49,-16.25],[0,4.74,-19.4],.13,grey);
}
function ula(f){
  const c=0x444e52;
  f.hull([[-29,.12,2.68,.15],[-27.6,1.55,2.67,1.60],[-24,2.57,2.65,2.52],[-17,2.72,2.71,2.72],[8,2.67,2.73,2.69],[18,2.24,2.67,2.32],[24.2,1.18,2.67,1.19],[27.38,.275,2.67,.30]],c,24);
  f.hull([[-8.0,.12,6.39,1.05],[-7.0,.77,6.63,1.43],[-2.3,.86,6.69,1.39],[-.46,.18,6.48,1.15]],0x424a50,12);
  for(const [z,h,r] of [[-6.07,2.10,.15],[-5.11,2.49,.13],[-3.96,1.38,.18]])f.rod([0,7.57,z],[0,7.57+h,z],r,"metal");
  for(const s of sides){
    f.slab([[s*.64,-5.8],[s*3.85,-5.32],[s*3.72,-4.41],[s*.66,-4.65]],6.13,.13,c);
    f.slab([[0,20.59],[s*4.06,23.48],[s*3.84,24.44],[0,23.65]],2.60,.19,c);
    const k=f.parts.length;f.slab([[0,21],[s*3.20,23.60],[s*3.09,24.36],[0,23.55]],0,.13,c);f.parts[k].rotateZ(Math.PI/2).translate(0,2.66,0);
    for(let j=0;j<11;j++)f.box(s*2.04,4.39,-13+j*2.30,.10,.11,.42,coal);
  }
  f.rod([0,2.67,26.94],[0,2.67,28.94],.29,0x83775c,.13);
  for(let j=0;j<7;j++){
    const k=f.parts.length;panel(f,[[0,.16,0],[.22,1.15,-.14],[.75,1.45,-.20],[.58,.84,.12],[.18,.26,.17]],0x95805a);
    f.parts[k].rotateZ(j*2*Math.PI/7).translate(0,2.67,28.17);
  }
}
function fram(f){
  const rings=hull(f,10.92,35.8,4.52);
  repaint(f,{[0x738385]:0x3a4240,[0x606e70]:0x9b7e60});
  for(const s of sides){
    const line=rings.map(r=>r[s<0?0:1]);seam(f,line,.155,wood);rails(f,line,.78,.045);
    seam(f,line.map(([x,y,z])=>[x*.992,y-.41,z]),.083,0xc8b999);
    for(let j=0;j<6;j++)f.box(s*2.21,6.34,1.02+j*1.32,.06,.44,.52,"glass");
  }
  f.box(0,5.70,4.65,4.48,1.85,9.43,0xddcba5);f.box(0,6.68,4.65,4.85,.18,9.79,wood);
  f.box(0,5.40,-6.61,3.74,1.36,4.25,0xcebb97);
  f.rod([0,6.39,4.05],[0,10.39,4.33],.65,0xb99b6b);f.rod([0,10.12,4.30],[0,10.54,4.34],.70,coal);
  for(const [z,h] of [[-9.18,23],[.21,27],[10.07,19.5]]){
    f.rod([0,4.88,z],[0,h,z+.43],.25,wood,.095);
    f.rod([0,6.87,z],[0,7.08,z+6.87],.135,wood);
    for(const s of sides)for(const d of [-1.18,1.53])f.rod([s*4.44,5.55,z+d],[0,h-.67,z+.43],.030,coal);
  }
  for(const [y,span] of [[12.7,10.7],[17.3,8.66],[20.4,6.35]])f.rod([-span/2,y,-9.11],[span/2,y,-9.11],.13,wood);
  f.rod([0,5.21,-15.6],[0,7.63,-21.52],.16,wood,.085);
  seam(f,[[0,7.55,-21.4],[0,22.7,-8.75],[0,26.78,.63],[0,19.35,10.5],[0,4.91,17.6]],.038,coal);
}
export function vehicle(f,row){
  switch(row.id){
    case "leo4":
      tracked(f,{...row,id:"leo"});skin(f,row.size[0]*.489,6.9,0,1.19);return;
    case "vidar":return k9(f);
    case "m113":return m113(f);
    case "felt":return felt(f,row);
    case "yeti":return snowmobile(f);
    case "dingo2":
      dingo(f,{...row,family:"dingo"});repaint(f,{[0x685f53]:0x535f50});return;
    case "ula":return ula(f);
    case "skjold":return skjold(f);
    case "fram":return fram(f);
  }
}
