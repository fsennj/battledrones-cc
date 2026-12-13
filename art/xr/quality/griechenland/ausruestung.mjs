import {TorusGeometry} from "three";
import {equipment as relief} from "../liechtenstein/geraete.mjs";
import {equipment as medical} from "../albanien/personal.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],steel=0x757e7c,signal=0xdbad40;
function buoy(f){
  f.rod([0,.07,0],[0,.40,0],.54,0x5b6660,.82);
  f.rod([0,.40,0],[0,1.08,0],.82,signal,.76);
  f.rod([0,1.08,0],[0,1.30,0],.76,signal,.36);
  f.part(new TorusGeometry(.806,.045,8,32),0x515a56,0,.54,0,Math.PI/2);
  for(const s of sides){
    f.rod([s*.37,1.21,0],[s*.175,2.17,0],.039,signal);
    f.rod([0,1.21,s*.37],[0,2.17,s*.175],.039,signal);
  }
  f.rod([0,1.29,0],[0,2.62,0],.087,steel);
  f.rod([0,2.07,0],[0,2.15,0],.248,signal);
  f.rod([0,2.15,0],[0,2.36,0],.144,0xe4d69f);
  for(const s of sides)f.box(0,2.79,0,.094,.62,.071,signal,0,0,s*Math.PI/4);
  for(const y of [.62,.82,1.02])f.box(0,y,-.817,.26,.028,.070,steel);
}
function groundPower(f){
  for(const z of [-.92,.86]){
    f.rod([-.591,.286,z],[.591,.286,z],.075,"metal");
    for(const s of sides)f.wheel(s*.60,.274,z,.265,.175);
  }
  f.box(0,.51,0,1.30,.16,2.56,steel);
  f.box(0,.991,.07,1.24,.92,2.22,0x697a64);
  f.box(0,1.49,.07,1.29,.091,2.30,0x7b886f);
  for(const s of sides){
    f.box(s*.627,1.001,-.28,.034,.69,1.18,0x495951);
    for(let j=0;j<9;j++)f.box(s*.661,1.01,-.76+j*.118,.053,.54,.048,0x849084,0,0,s*.07);
    f.box(s*.64,1.01,.694,.045,.69,.55,0x849084);
    f.box(s*.665,1.05,.82,.043,.115,.041,"dark");
    f.rod([s*.45,.49,-1.11],[0,.37,-1.83],.048,steel);
  }
  f.part(new TorusGeometry(.1,.027,8,16),steel,0,.37,-1.90,Math.PI/2);
  for(let j=0;j<4;j++)f.part(new TorusGeometry(.294,.036,6,26),"rubber",0,.98,1.24+j*.043);
}
function stairs(f){
  const count=7,rise=.196,run=.27;
  for(let i=0;i<count;i++)f.box(0,(i+1)*rise,-1.04+i*run,1.03,.052,.29,steel);
  f.box(0,1.57,1.00,1.07,.081,.74,steel);
  for(const s of sides){
    const x=s*.48;
    seam(f,[[x,.13,-1.13],[x,.13,1.32],[x,1.53,1.32]],.045,0x556669);
    f.rod([x,.14,1.26],[x,1.48,.67],.037,steel);
    f.rod([x,.135,-1.13],[x,1.53,.69],.047,steel);
    for(const [z,y] of [[-1.10,.22],[-.26,.80],[.71,1.53],[1.27,1.55]])
      f.rod([x,y,z],[x,y+.73,z],.029,steel);
    seam(f,[[x,.93,-1.10],[x,2.27,.71],[x,2.27,1.27]],.031,signal);
    for(const z of [-.81,1.05])f.wheel(x,.115,z,.11,.087);
  }
}
export function equipment(f,row){
  switch(row.id){
    case "buoy":return buoy(f);
    case "powercart":return groundPower(f);
    case "stairs":return stairs(f);
    case "litter":return medical(f,{id:"litter"});
    default:return relief(f,{id:({pump:"pumpe",floodlight:"licht",sandbags:"schutzdamm"})[row.id]});
  }
}
