import {Color,TorusGeometry} from "three";
import {person as field} from "../slowakei/standort.mjs";
import {person as uniform} from "../bosnien-herzegowina/podrska.mjs";
import {person as sailor} from "../serbien/ljudi.mjs";
import {person as diver} from "../slowenien/figure.mjs";
import {person as rescue} from "../liechtenstein/figuren.mjs";
import {equipment as rescueGear} from "../liechtenstein/geraete.mjs";
import {equipment as bridge} from "../montenegro/obala.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],red=0xaf3b3c,dark=0x343d43;
function guard(f){
  uniform(f,{id:"garda"});
  for(const part of f.parts){
    const rgb=part.attributes.color;
    if(new Color().fromBufferAttribute(rgb,0).getHex()!==0x304056)continue;
    part.computeBoundingBox();const {min,max}=part.boundingBox;
    const col=new Color(max.y>1.01&&min.y<1.46?red:dark);
    for(let i=0;i<rgb.count;i++)rgb.setXYZ(i,col.r,col.g,col.b);
  }
  f.hull([[.986,.205,0,.157],[1.049,.205,0,.157]],0xe9e5da,16);f.parts.at(-1).rotateX(-Math.PI/2);
  f.box(0,1.016,-.162,.057,.05,.018,0xb7a267);
  f.rod([0,1.38,0],[0,1.433,0],.115,dark);
  for(let j=0;j<4;j++){
    const y=1.084+j*.078,w=.149+j*.009;
    seam(f,[[-w,y+.024,-.098],[-w*.65,y+.03,-.147],[0,y,-.163],[w*.65,y+.03,-.147],[w,y+.024,-.098]],.014,0x24292b);
    for(const s of sides)f.egg(s*w,y+.021,-.102,.039,.032,.035,0x292d30);
  }
  f.rod([-.103,1.708,-.102],[.101,1.748,-.107],.013,red);
}
function patch(f){
  f.box(.276,1.30,-.002,.024,.051,.075,red);
  for(const s of sides)f.box(.290,1.301,.000+s*.010,.008,.016,.021,0x333338,s*.48);
}
export function person(f,{id}){
  if(id==="garda")return guard(f);
  if(id==="sailor")return sailor(f,{id:"mornar"});
  if(id==="diver")return diver(f,{id:"potapljac"});
  if(id==="pilot")uniform(f,{id});
  else if(id==="sar"){
    rescue(f,{id:"bergretter"});
    for(const part of f.parts){
      part.computeBoundingBox();
      const rgb=part.attributes.color,colour=new Color().fromBufferAttribute(rgb,0).getHex();
      const trousers=colour===0x3a454b&&part.boundingBox.min.y>.10&&part.boundingBox.max.y<1;
      if(trousers||colour===0xe7ded1){
        const replacement=new Color(red);
        for(let i=0;i<rgb.count;i++)rgb.setXYZ(i,replacement.r,replacement.g,replacement.b);
      }
    }
    for(const s of sides){
      for(const h of [1.21,1.27])f.box(s*.119,h,-.152,.145,.032,.049,0xd9cb66);
      f.rod([s*.118,.25,s*.033],[s*.118,.29,s*.033],.093,0xd9cb66);
    }
  }else field(f,{id:id==="medic"?"zdravotnik":"strelec"});
  patch(f);
}
function litter(f){
  const corners=[[-.17,-.96],[.17,-.96],[.30,-.72],[.30,.72],[.17,.96],[-.17,.96],[-.30,.72],[-.30,-.72]];
  f.slab(corners.map(([x,z])=>[x*.73,z*.89]),.053,.055,0x7e503b);
  for(let j=0;j<8;j++){
    const [x,z]=corners[j],[xx,zz]=corners[(j+1)%8];
    panel(f,[[x*.73,.06,z*.89],[xx*.73,.06,zz*.89],[xx,.27,zz],[x,.27,z]],0xc76c3b);
    f.rod([x,.28,z],[xx,.28,zz],.022,0x556469);
  }
  for(const z of [-.53,.11,.61])f.box(0,.251,z,.567,.032,.069,0x374146);
  for(const s of sides)f.box(s*.14,.037,0,.04,.048,1.53,"metal");
}
function bag(f){
  f.hull([[-.14,.057,.135,.059],[-.10,.11,.129,.092],[.073,.12,.14,.11],[.14,.065,.17,.063]],0xd97234,16);
  for(const z of [-.06,.067])f.part(new TorusGeometry(.103,.012,7,24),0xe5dcb9,0,.136,z);
  seam(f,[[-.052,.20,.12],[-.063,.29,.14],[.016,.318,.14],[.068,.21,.12]],.014,"frame");
  seam(f,[[0,.106,-.14],[.035,.043,-.19],[.105,.021,-.18],[.136,.021,-.23],[.106,.021,-.28]],.012,0xd6bd61);
}
export function equipment(f,row){
  if(row.id==="bailey")return bridge(f,{id:"bejli"});
  if(row.id==="litter")return litter(f);
  if(row.id==="throwbag")return bag(f);
  rescueGear(f,{id:({pump:"pumpe",light:"licht",reel:"haspel",triage:"zelt"})[row.id]});
  if(row.id==="triage"){
    f.box(1.88,1.42,-3.288,.52,.51,.06,"white");
    f.box(1.88,1.42,-3.326,.13,.40,.032,"red");f.box(1.88,1.42,-3.326,.40,.13,.032,"red");
  }
}
