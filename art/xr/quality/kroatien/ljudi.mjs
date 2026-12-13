import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {person as fieldFigure} from "../slowakei/standort.mjs";
import {person as diver} from "../slowenien/figure.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],navy=0x37475a,red=0xa93137,gold=0xc7a561;
function shoulder(f){
  for(const [i,ink] of [0xaa373b,"white",0x385478].entries())f.box(.284,1.33-i*.017,0,.016,.017,.078,ink);
}
function dress(f,guard){
  figure(f,{family:"militia",headwear:"bare"});
  f.parts=f.parts.filter(p=>p.userData.joint==="head");
  const coat=guard?red:navy,pants=guard?0x36383a:0x374553;
  f.hull([[guard?.78:.93,.214,0,.153],[1.02,.186,0,.139],[1.28,.238,0,.162],[1.41,.16,0,.115]],coat,14);
  f.parts.at(-1).rotateX(-Math.PI/2);
  for(const s of sides){
    const x=s*.102;
    f.egg(x,.081,-.047,.175,.145,.275,"rubber");
    f.rod([x,.104,.018],[x,.58,.008],.084,guard?"rubber":pants,.096);
    f.rod([x,.54,.011],[s*.089,.94,0],.098,pants,.115);
    f.rod([s*.20,1.35,.003],[s*.253,1.13,.017],.08,coat,.064);
    f.rod([s*.253,1.13,.017],[s*.253,.947,-.015],.067,coat,.055);
    f.egg(s*.251,.926,-.021,.104,.128,.095,guard?"white":"skin");
    if(guard){
      for(let j=0;j<6;j++){const y=1.12+j*.044;
        seam(f,[[0,y,-.148],[s*.116,y+.019,-.146],[s*.151,y+.053,-.127]],.009,gold);
        f.egg(s*.148,y+.052,-.137,.022,.023,.018,gold);}
      f.box(s*.253,.973,-.007,.113,.039,.110,gold);
    }else{f.box(s*.112,1.25,-.142,.103,.097,.029,0x415264);f.box(s*.112,1.293,-.161,.108,.024,.022,navy);}
  }
  f.box(0,1.025,-.133,.33,.054,.052,guard?0x333637:navy);f.box(0,1.025,-.169,.054,.041,.017,gold);
  if(guard){
    f.egg(-.014,1.75,.007,.293,.22,.278,0x33353a);
    f.rod([0,1.663,0],[0,1.70,0],.14,gold);
    f.egg(0,1.75,-.130,.05,.08,.016,gold);
  }else{
    f.egg(0,1.688,-.051,.285,.042,.32,navy);f.egg(0,1.72,.009,.293,.118,.27,navy);
    f.box(0,1.72,-.125,.043,.041,.016,"metal");shoulder(f);
  }
}
export function person(f,{id}){
  if(id==="wache"||id==="mornar")return dress(f,id==="wache");
  if(id==="taucher")return diver(f,{id:"potapljac"});
  fieldFigure(f,{id:({gardist:"strelec",pauci:"vysadkar",medic:"zdravotnik",pilot:"pilot"})[id]});
  shoulder(f);
}
