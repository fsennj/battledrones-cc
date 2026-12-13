import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {sides,wheels,wood,dark,glass,light,metal,gable} from "./europa-klein45-form.mjs";
import {evalia,rescueSled,mavic} from "./europa-klein45-andorra-service.mjs";
import {funicamp,liftMechanic} from "./europa-klein45-funicamp.mjs";

function sixSeatChair(f) {
  const pad=0x384b53;
  f.box(0,.87,.04,3.51,.10,.59,metal);
  for(let i=0;i<6;i++){
    const x=(i-2.5)*.57;
    f.box(x,.99,.02,.548,.15,.55,pad);
    f.box(x,1.27,.32,.548,.53,.104,pad,.11);
    if(i%2===0){
      f.rod([x+.28,1.23,-.37],[x+.28,.41,-.26],.035,metal);
      f.box(x+.28,.40,-.26,.66,.044,.092,dark);
    }
  }
  for(const s of sides){
    const x=s*1.76;
    seam(f,[[x,1.04,-.22],[x,1.42,.18],[x,2.09,.18],[s*1.38,2.32,.16],[s*.13,2.38,.13]],.04,metal);
    seam(f,[[x,1.37,.23],[x,1.44,-.12],[x,1.24,-.38]],.034,metal);
  }
  f.rod([-1.74,1.24,-.38],[1.74,1.24,-.38],.047,dark);
  seam(f,[[0,2.36,.13],[0,3.13,.13],[.27,3.42,.13],[.45,3.45,.13]],.057,metal);
  f.box(.45,3.45,.13,.17,.14,.46,dark);
}
function quad(f){
  const red=0xb94237;
  for(const z of [-.66,.71]){
    wheels(f,.50,.32,z,.31,.22);
    for(const s of sides)f.egg(s*.45,.55,z,.31,.16,.72,red);
  }
  f.box(0,.38,0,.84,.14,1.45,dark);
  f.hull([[-.96,.25,.56,.06],[-.78,.42,.63,.15],[-.40,.40,.69,.14],[-.11,.24,.66,.10],[.35,.24,.62,.09],[.88,.44,.60,.10]],red,8);
  f.egg(0,.69,.13,.41,.18,.83,dark);
  f.egg(0,.83,.46,.43,.28,.13,dark);
  for(const s of sides){
    f.box(s*.33,.37,.05,.23,.065,.78,dark);
    f.egg(s*.29,.66,-.855,.18,.10,.06,light);
    seam(f,[[0,.67,-.32],[s*.16,.89,-.32],[s*.34,.90,-.22]],.025,metal);
    f.rod([s*.32,.89,-.23],[s*.41,.89,-.18],.028,dark);
  }
  for(const z of [-.73,.72]){
    for(const x of [-.33,0,.33])f.rod([x,.75,z-.14],[x,.75,z+.14],.017,dark);
    for(const offset of [-.14,0,.14])f.rod([-.38,.75,z+offset],[.38,.75,z+offset],.019,dark);
  }
}
function snowGroomer(f){
  const red=0xc44b40;
  for(const s of sides){
    const x=s*1.48;
    f.box(x,.53,0,1.05,.85,3.22,dark);
    for(const z of [-1.56,1.56])f.rod([x-.53,.54,z],[x+.53,.54,z],.49,dark);
    for(let j=0;j<22;j++)for(const y of [.09,.97])f.box(x,y,-1.87+j*.18,1.12,.065,.075,metal);
    for(let j=0;j<5;j++)f.wheel(x,.54,-1.51+j*.75,.37,1.04);
    f.rod([s*.63,.61,-.94],[s*1.30,.43,-2.36],.086,metal);
    f.rod([s*.65,.76,1.04],[s*1.08,.37,2.20],.086,metal);
  }
  f.box(0,.95,-.02,2.05,.33,3.38,red);
  f.box(0,1.25,-1.04,1.92,.32,1.58,red);
  f.box(0,1.72,-.34,1.87,.69,.13,red);
  for(const s of sides)f.rod([s*.89,1.4,-1.85],[s*.86,2.13,-1.52],.046,red);
  panel(f,[[-.87,1.42,-1.83],[.87,1.42,-1.83],[.84,2.10,-1.51],[-.84,2.10,-1.51]],glass);
  for(const s of sides)panel(f,[[s*.96,1.40,-1.53],[s*.96,1.4,-.42],[s*.89,2.09,-.42],[s*.89,2.09,-1.46]],glass);
  f.box(0,2.17,-.96,1.99,.091,1.25,red);
  f.box(0,1.21,.75,1.55,.33,1.54,red);
  for(let i=0;i<7;i++)f.box(0,1.39,.28+i*.15,1.16,.04,.039,metal);
  for(let j=0;j<4;j++)f.egg((j-1.5)*.34,2.25,-1.51,.15,.13,.085,light);
  for(let i=-2;i<=2;i++){
    const x=i*.84,angle=-i*.13,z=-2.49-Math.abs(i)*.11;
    f.box(x,.54,z,.89,.84,.095,metal,-.12,angle);
    f.box(x,.15,z-.065,.89,.11,.16,light,0,angle);
  }
  f.rod([-1.96,.37,2.24],[1.96,.37,2.24],.22,0xcaa847);
  f.box(0,.25,2.43,3.99,.14,.49,0xcaa847);
  for(let j=-13;j<=13;j++)f.box(j*.14,.16,2.56,.035,.13,.36,dark);
}
export function transitBus(f,row){
  const coach=row.id==="ringstrasse",yellow=coach?0xe1ded5:0xeab630;
  for(const z of [-3.55,3.44])wheels(f,1.09,.48,z,.48,.25);
  f.box(0,1.50,0,2.46,2.22,11.7,yellow);f.box(0,2.72,.03,2.45,.25,11.56,row.id==="straeto"?yellow:light);
  f.box(0,1.91,-5.87,2.33,1.47,.11,dark);
  f.box(0,1.81,-5.94,2.18,1.04,.033,glass);f.box(0,2.44,-5.94,1.96,.21,.034,0x323b3d);
  for(let j=0;j<12;j++)f.box(-.77+.10*j,2.45,-5.969,.064,.034,.011,0xb48839);
  for(const s of sides){
    f.box(s*1.24,1.94,0,.07,1.27,11.36,dark);
    for(let j=0;j<9;j++)f.box(s*1.285,1.96,-4.94+1.24*j,.038,1.09,1.17,glass);
    f.box(s*.89,.78,-5.876,.34,.108,.10,light);
    f.rod([s*1.1,2.43,-5.74],[s*1.38,2.35,-5.84],.044,dark);f.box(s*1.38,2.2,-5.84,.13,.32,.16,dark);
  }
  for(const z of [-4.67,.53])for(const off of [-.28,.28]){
    if(coach&&z>0)continue;
      const doorSide=["tallinja","ktel"].includes(row.id)?-1:1;
    f.box(doorSide*1.31,1.25,z+off,.04,1.77,.54,dark);f.box(doorSide*1.337,1.33,z+off,.036,1.53,.45,glass);
  }
  f.box(0,1.92,5.87,2.14,1.14,.061,glass);
  if(coach)for(const s of sides){
    for(let j=0;j<3;j++)f.box(s*1.24,.81,-2.35+j*2.16,.043,.57,2.06,0xd0d0c7);
    panel(f,[[s*1.294,1.83,.77],[s*1.294,1.83,1.92],[s*1.294,1.23,2.22],[s*1.294,1.23,1.13]],0x536891);
  }
  for(const s of sides)f.box(s*1.09,.85,5.873,.11,.48,.062,0xa33c36);
}
function forge(f){
  const stone=0x938a77,slate=0x555c61,eave=4.55;
  f.box(0,eave*.5,0,12,eave,20,stone);
  for(const s of sides)panel(f,[[0,eave+2.75,-10.43],[s*6.325,eave,-10.43],[s*6.325,eave,10.43],[0,eave+2.75,10.43]],slate);
  for(const end of sides){
    const z=end*10.05;
    panel(f,[[-6,eave,z],[6,eave,z],[0,eave+2.66,z]],wood);
    for(let j=-10;j<=10;j++){
      const x=j*.54,h=2.56*(1-Math.abs(x)/6);
      f.box(x,eave+h*.5,z+end*.04,.049,h,.046,0x63503f);
    }
    f.box(-.52,4.65,z+end*.075,1.03,4.64,.14,stone);
    f.box(-.52,6.31,z+end*.16,.65,.53,.035,dark);
  }
  f.box(5.89,1.83,4.41,2.71,3.65,4.38,stone);
  gable(f,5.89,3.65,4.41,3.16,4.77,.94,slate);
  f.box(7.265,1.23,4.55,.12,2.44,1.28,dark);
  f.rod([1.05,5.99,-5.75],[1.05,7.51,-5.75],.14,dark);
}
function anvil(f){
  f.rod([0,0,0],[0,.54,0],.31,wood,.29);
  const levels=[[.54,.21,.24],[.59,.23,.26],[.65,.13,.16],[.72,.095,.14],[.80,.154,.234],[.86,.153,.258]];
  for(let j=1;j<levels.length;j++){
    const [y0,x0,z0]=levels[j-1],[y1,x1,z1]=levels[j];
    for(const s of sides){
      panel(f,[[s*x0,y0,-z0],[s*x0,y0,z0],[s*x1,y1,z1],[s*x1,y1,-z1]],metal);
      panel(f,[[-x0,y0,s*z0],[x0,y0,s*z0],[x1,y1,s*z1],[-x1,y1,s*z1]],metal);
    }
  }
  f.box(0,.877,.068,.32,.062,.66,metal);
  f.rod([0,.823,-.23],[0,.865,-.65],.14,metal,.012);
}
function poleSet(f){
  for(const x of [-.63,0,.63]){
    const z=x*.19;
    f.rod([x,0,z],[x,2.1,z],.017,0x52565a);
    f.rod([x,1.31,z],[x,2.12,z],.020,0xea7639);
    f.rod([x,2.01,z],[x,2.06,z],.021,light);
  }
}
function skiStand(f){
  for(const x of [-.96,.96])for(const s of sides)f.rod([x,.035,s*.38],[x,1.14,0],.044,wood);
  f.box(0,1.13,0,2.30,.13,.11,metal);
  for(let j=-3;j<=3;j++){
    const x=j*.292;
    for(const s of sides)f.rod([x+s*.097,1.13,.035],[x+s*.097,1.15,.185],.019,metal);
    const ink=j%2?0xb45140:0x557b80;
    f.rod([x,.06,.35],[x,1.44,.112],.039,ink);
    f.box(x,.77,.228,.100,1.48,.030,ink,-.17);
    f.egg(x,1.53,.123,.110,.16,.051,ink);
    f.box(x,.82,.267,.083,.13,.072,dark);
  }
}
function bellows(f){
  const profile=[[0,.54],[.36,.43],[.43,.09],[.42,-.41],[.28,-.65],[0,-.84],[-.28,-.65],[-.42,-.41],[-.43,.09],[-.36,.43]];
  const point=(i,level,scale)=>{const [x,z]=profile[i];return [x*scale,.23+level*((z+.87)*.45+.04),z*scale];};
  const levels=[[0,1],[.20,.89],[.38,1],[.57,.88],[.78,1],[1,.94]];
  for(let j=1;j<levels.length;j++)for(let i=0;i<profile.length;i++){
    const n=(i+1)%profile.length;
    panel(f,[point(i,...levels[j-1]),point(n,...levels[j-1]),point(n,...levels[j]),point(i,...levels[j])],j%2?dark:0x625346);
  }
  for(const y of [0,1]){
    panel(f,profile.map((_,i)=>point(i,y,y?.94:1)),wood);
    f.rod([0,.24+y*.60,.32],[0,.24+y*.83,.92],.048,wood);
  }
  f.rod([0,.26,-.71],[0,.26,-1.09],.084,metal,.027);
}
export const mountainStudies={cadira:sixSeatChair,trail:quad,pistenraupe:snowGroomer,"bus-nacional":transitBus,rossell:forge,enclusa:anvil,balisa:poleSet,esquis:skiStand,manxa:bellows,servei:evalia,remolc:rescueSled,inspektion:mavic,estacio:funicamp,operari:liftMechanic};

