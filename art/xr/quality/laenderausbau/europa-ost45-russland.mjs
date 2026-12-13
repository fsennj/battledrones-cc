import {hull,bridge,rails} from "../kroatien/jadran.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {chassis} from "../bundeswehr/land.mjs";
import {carbody,bogies} from "./europa-ost45-nahverkehr.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
import {aircraft} from "./europa-ost45-verkehr.mjs";
const sides=[-1,1],ivory=0xdeddd1,steel=0x6f7979,dark=0x474c4e,maroon=0xa45249;
export function vityaz(f,{size:[w,l,h]}){
  const d=h*.218,r=hull(f,w,l,d),light=0xc8c7ba;
  paint(f,{[0x738385]:light,[0x606e70]:0x968f79});
  for(const s of sides){
    const index=s<0?0:1;
    rails(f,r.map(q=>q[index]),.74,.054);
    for(let j=0;j<18;j++){const z=-.258+j*.039,x=s*w*(.485-Math.max(0,-.175-z)*.48-Math.max(0,z-.33)*.36);
      f.rod([x,h*.181,l*z],[x+s*.063,h*.181,l*z],.177,dark);}
  }
  f.box(0,h*.287,l*.089,w*.859,h*.141,l*.487,ivory);
  const start=f.parts.length;
  bridge(f,0,h*.353,l*.022,w*.814,l*.311,h*.119);
  bridge(f,0,h*.472,-l*.048,w*.701,l*.126,h*.098);
  paint({parts:f.parts.slice(start)},{[0x738385]:ivory,[0x606e70]:light});
  for(const [a,b,c] of [[.46,.59,ivory],[.59,.674,maroon],[.674,.696,dark]]){
    f.rod([0,h*a,l*.088],[0,h*b,l*.092],w*.093,c);
  }
  for(const [p,scale] of [[-.273,1],[.311,.834]]){
    f.rod([0,d,p*l],[0,h*.978*scale,p*l],.215,light,.119);
    f.box(0,h*.843*scale,p*l,w*.393,.12,.14,light);
    for(const s of sides){f.rod([0,h*.822*scale,p*l],[s*w*.373,d,(p+s*.057)*l],.036,steel);}
  }
}
export function metroE(f,{size:[w,l,h]}){
  const low=0x386186,blue=0x5196ae;
  bogies(f,w,l,2,.397);
  carbody(f,w,l,[[.709,.439,-.476,.478,low],[1.019,.491,-.495,.492,low],[h*.484,.497,-.491,.489,low],
    [h*.499,.497,-.490,.489,ivory],[h*.805,.492,-.488,.487,blue],[h*.896,.454,-.475,.473,blue],[h*.978,.352,-.463,.463,blue]]);
  for(const s of sides){
    for(const z of [-.374,-.126,.128,.373]){const x=s*w*.502;f.box(x,h*.514,z*l,.042,h*.531,l*.075,low);
      for(const m of [-1,1])f.box(s*w*.517,h*.630,z*l+m*l*.018,.024,h*.215,l*.029,"glass");}
    for(const z of [-.254,-.006,.251])f.box(s*w*.504,h*.641,z*l,.049,h*.219,l*.143,"glass");
    for(const e of [-1,1])f.box(s*w*.251,h*.635,e*l*.488,w*.177,h*.203,.072,"glass");
    for(let j=0;j<4;j++)f.box(s*w*.499,h*(.283+j*.054),0,.049,.030,l*.962,low);
  }
  for(const e of sides){
    f.box(0,h*.535,e*l*.496,w*.331,h*.554,.071,blue);
    f.box(0,h*.656,e*l*.499,w*.231,h*.212,.061,"glass");
  }
}
export function maz525(f,{size:[w,l,h]}){
  const paint=0x848c76,bed=0x7a8171,r=w*.229;
  chassis(f,w,l,r,[-.297,.318]);
  f.box(0,h*.548,-l*.292,w*.621,h*.280,l*.348,paint);
  f.box(0,h*.511,-l*.47,w*.605,h*.261,.082,dark);
  for(let j=-5;j<=5;j++)f.box(w*j*.049,h*.514,-l*.479,.034,.615,.055,steel);
  f.box(0,h*.705,-l*.099,w*.702,h*.499,l*.207,paint);
  for(const s of sides){
    f.box(s*w*.171,h*.796,-l*.207,w*.299,h*.181,.050,"glass");
    f.box(s*w*.354,h*.796,-l*.099,.052,h*.178,l*.162,"glass");
    f.box(s*w*.393,h*.548,-l*.284,w*.185,.112,l*.282,paint);
    f.box(s*w*.428,h*.697,l*.219,.109,h*.406,l*.544,bed);
    for(let j=0;j<6;j++)f.box(s*w*.446,h*.707,l*(-.021+j*.093),.081,h*.382,.073,dark);
  }
  f.box(0,h*.488,l*.220,w*.875,.21,l*.539,bed);f.box(0,h*.707,l*.483,w*.880,h*.395,.088,bed);
  f.box(0,h*.735,-l*.049,w*.88,h*.497,.117,bed);f.box(0,h*.966,-l*.095,w*.879,.119,l*.171,bed);
}
export function po2(f,{size:[w,l,h]}){
  const skin=0x908c79,wood=0x867156,r=w*.039,y=h*.413;
  f.hull([[-.411,.77,.71],[-.285,1,1],[-.155,.98,1],[.071,.91,.83],[.312,.41,.51],[.461,.05,.08]]
    .map(([a,b,c])=>[l*a,r*b,y,r*c]),skin,16);
  f.rod([0,y,-l*.428],[0,y,-l*.385],r*.806,dark);
  for(let j=0;j<5;j++){const a=j*2*Math.PI/5;f.egg(r*.818*Math.sin(a),y+r*.818*Math.cos(a),-l*.412,r*.478,r*.558,r*.416,steel);}
  for(const p of [-.121,.050]){
    f.egg(0,y+r*.836,l*p,r*1.23,r*.337,l*.123,dark);
    f.egg(0,y+r*.970,l*(p-.052),r*.942,r*.413,l*.028,"glass");
  }
  for(const s of sides){
    for(const [alt,p] of [[y-r*.657,-.025],[h*.857,-.079]])
      f.slab([[0,l*(p-.129)],[s*w*.448,l*(p-.118)],[s*w*.493,l*(p-.088)],[s*w*.494,l*(p+.072)],[s*w*.448,l*(p+.107)],[0,l*(p+.119)]],alt,.062,skin);
    for(const a of [.205,.377])for(const z of [-.107,.061])f.rod([s*w*a,y-r*.653,l*z],[s*w*(a+.009),h*.861,l*(z-.031)],.038,wood);
    f.rod([s*w*.206,y-r*.653,l*.056],[s*w*.379,h*.856,-l*.136],.015,steel);
    f.slab([[0,l*.303],[s*w*.157,l*.342],[s*w*.172,l*.409],[s*w*.092,l*.448],[0,l*.433]],y+.065,.064,skin);
    f.rod([s*r*.715,y-.15,-l*.181],[s*w*.095,h*.089,-l*.139],.053,steel);wheel(f,s*w*.095,h*.092,-l*.139,h*.092);
  }
  fin(f,0,y+.039,l*.307,l*.159,h*.267,skin,.387);
  blades(f,0,y,-l*.461,h*.371,2,"prop",dark);
}
export function aeroflot(f,row,k){
  aircraft(f,row,k);const [w,l,h]=row.size;
  paint(f,{[0x707c80]:0x9da6ad,[0x6e8c7e]:0x354e77,[0xe0dfcf]:0xc5c8c7});
  for(const s of sides){
    panel(f,[[s*.068,h*.580,l*.335],[s*.069,h*.601,l*.329],[s*.068,h*.861,l*.455],[s*.068,h*.899,l*.459]],0x3e5578);
    panel(f,[[s*.073,h*.589,l*.348],[s*.074,h*.608,l*.342],[s*.074,h*.830,l*.445],[s*.073,h*.857,l*.450]],maroon);
  }
}
export function redBuoy(f,{size:[w,,h]}){
  const red=0xb24d43;
  f.rod([0,.026,0],[0,h*.199,0],w*.424,red,w*.488);
  f.rod([0,h*.199,0],[0,h*.305,0],w*.488,red,w*.343);
  f.rod([0,h*.302,0],[0,h*.745,0],w*.188,red,w*.143);
  f.rod([0,h*.745,0],[0,h*.788,0],w*.236,red);
  for(const s of sides){f.rod([s*w*.173,h*.302,0],[s*w*.198,h*.891,0],.032,red);
    f.rod([s*w*.177,h*.664,0],[s*w*.270,h*.724,0],.027,ivory);}
  f.rod([0,h*.779,0],[0,h*.936,0],w*.090,ivory);
  f.rod([0,h*.936,0],[0,h*.991,0],w*.111,red,w*.040);
}
