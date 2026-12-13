import {sides,light,metal,dark,wood,glass,arch,gable,ring,wheels} from "./europa-klein45-form.mjs";
import {landau,salone} from "./europa-klein45-papstwagen.mjs";
const chrome=0xb7bab1, black=0x24282a;
function limousine(f,{id}){
  const sedan=id==="sel",graham=id==="graham",w=.82;
  for(const z of [-1.51,1.54])wheels(f,w,.42,z,sedan?.354:.399,.151,chrome);
  f.box(0,.524,0,1.51,.21,4.61,black);
  f.box(0,.827,.05,1.53,.51,4.67,black);
  f.box(0,1.08,-1.47,sedan?1.5:.981,.28,1.70,black);
  const front=sedan?-.79:-.39,rear=sedan?1.48:2.11;
  f.hull([[front-.189,.67,1.25,.14],[front+.19,.707,1.41,.36],[rear-.24,.707,1.42,.36],[rear,.661,1.30,.27]],glass,8);
  f.box(0,1.773,(front+rear)/2,1.41,.093,rear-front-.29,black);
  for(const s of sides){
    for(let j=0;j<4;j++)f.box(s*.709,1.45,front+.16+j*(rear-front-.39)/3,.045,.53,.069,black);
    f.box(s*.782,1.087,.16,.043,.035,4.27,chrome);f.box(s*.811,.477,.013,.245,.08,2.58,sedan?chrome:black);
    for(const z of [-1.51,1.54]){
      f.egg(s*.741,.683,z,.401,.32,.99,black);
      if(!sedan)f.box(s*.753,.606,z+.33,.35,.129,.59,black);
    }
    const x=s*(sedan?.676:.583);
    f.rod([x,1.013,-2.22],[x,1.013,-2.32],sedan?.17:.154,chrome);
    f.rod([x,1.013,-2.321],[x,1.013,-2.34],sedan?.139:.119,light);
    if(!sedan&&!graham)f.wheel(s*.753,.944,-.67,.362,.119);
  }
  f.box(0,.91,-2.32,sedan?.90:.80,sedan?.37:.75,.075,chrome);for(let j=0;j<10;j++)f.box((j-4.5)*.068,.91,-2.368,.035,sedan?.273:.653,.025,dark);
  for(const z of [-2.43,2.43])f.box(0,.525,z,1.73,.099,.13,chrome);
}
function beetle(f){
  const c=0xe4dcc0;
  for(const z of [-1.19,1.20])wheels(f,.669,.32,z,.313,.138,c);
  f.hull([[-1.91,.15,.55,.11],[-1.73,.42,.64,.22],[-1.22,.595,.72,.27],[-.51,.696,.71,.31],[.64,.705,.70,.31],[1.49,.559,.70,.33],[1.95,.29,.571,.17]],c,12);
  f.hull([[-.68,.51,.88,.08],[-.34,.613,1.03,.29],[.22,.628,1.07,.377],[.68,.60,1.035,.32],[1.17,.49,.90,.20],[1.39,.38,.80,.08]],glass,12);
  f.hull([[-.38,.47,1.293,.05],[-.05,.52,1.365,.085],[.38,.52,1.37,.084],[.68,.48,1.304,.057],[.91,.42,1.19,.055]],c,10);
  for(const s of sides){
    f.rod([s*.608,.86,.143],[s*.543,1.367,.13],.043,c);
    f.rod([s*.592,.87,-.66],[s*.50,1.31,-.34],.041,c);
    f.rod([s*.569,.86,1.16],[s*.485,1.31,.65],.052,c);
    for(const z of [-1.18,1.21])f.egg(s*.594,.605,z,.397,.378,1.07,c);
    f.rod([s*.608,.707,-1.57],[s*.608,.707,-1.702],.106,chrome);f.rod([s*.608,.707,-1.703],[s*.608,.707,-1.723],.086,light);
    f.box(s*.723,.431,0,.125,.061,1.40,black);
  }
  for(const z of [-1.93,1.95])f.box(0,.405,z,1.26,.082,.12,chrome);
}
function station(f){
  const c=0xe2ddce, green=0x799c8e;
  for(const s of sides){
    f.box(s*19.46,2.77,.71,22.08,5.54,14.30,c);f.box(s*19.46,5.70,.71,22.08,.50,14.61,c);
    for(let j=0;j<7;j++)for(const t of sides)f.box(s*(9.97+2.81*j),3.15,.71+t*7.22,1.32,2.75,.13,glass);
  }
  f.box(0,4.45,0,16.31,8.9,21.5,c);f.box(0,9.06,.01,16.95,.35,21.5,c);
  for(let j=0;j<18;j++){const a=(j+.5)*Math.PI/18;
    f.box(6.73*Math.cos(a),9.20+7.22*Math.sin(a),1.45,1.35,.32,15.3,green,0,0,a-Math.PI/2);}
  for(const z of [-6.49,9.29]){
    f.box(0,10.46,z,13.6,2.44,.56,c);arch(f,0,10.99,z,5.62,.96,.81,c);
    f.rod([0,11.0,z-.07],[0,11.0,z-.40],4.99,glass);
    for(let j=-3;j<=3;j++){const x=j*1.16;f.box(x,11.91,z-.44,.11,Math.sqrt(24.85-x*x)*.95,.16,chrome);}
  }
  f.box(0,5.0,-10.52,13.73,9.97,.42,c);f.box(0,4.02,-10.77,4.72,7.55,.14,glass);
  for(const s of sides){f.box(s*2.81,4.22,-10.72,.80,7.80,.43,c);f.box(s*4.78,4.35,-10.76,1.86,2.54,.17,0xbeb7a4);}
  f.egg(0,9.15,-10.69,1.61,1.78,.58,c);
}
function casina(f){
  const c=0xe7dfce;f.box(0,3.43,1.89,12.80,6.86,10.61,c);
  for(const x of [-4.70,0,4.70]){f.box(x,3.01,-3.55,2.38,4.95,.19,dark);arch(f,x,3.94,-3.69,1.16,.22,.25,c);}
  for(const x of [-6.44,-3.15,3.15,6.44]){f.box(x,3.39,-4.22,.67,6.22,.93,c);f.box(x,6.56,-4.22,1.06,.36,1.23,c);}
  f.box(0,6.93,-2.16,14.80,.52,6.32,c);gable(f,0,7.20,-.89,15.04,8.82,2.18,c);
  for(const s of sides)for(let j=0;j<4;j++){const z=-1.52+j*2.33;f.box(s*6.51,3.66,z,.22,3.34,1.32,glass);f.box(s*6.59,5.78,z,.25,.15,1.82,c);}
  f.box(0,7.89,4.19,10.17,2.31,5.94,c);gable(f,0,9.06,4.20,10.55,6.19,1.66,0xb18772);
}
function press(f){
  const ink=0x795a3f;
  for(const s of sides){f.box(s*.47,.85,0,.155,1.70,.29,ink);f.box(s*.47,.074,0,.191,.15,.95,ink);}
  f.box(0,1.48,0,1.15,.252,.40,ink);f.rod([0,1.01,0],[0,1.72,0],.072,metal);
  for(let j=0;j<9;j++)ring(f,0,1.07+j*.056,0,.077,.013,metal,"y");
  f.rod([-.05,1.31,.03],[.48,1.35,.27],.036,wood);
  f.box(0,.966,0,.77,.108,.49,ink);f.box(0,.692,-.13,.95,.135,.97,ink);
  f.box(0,.783,-.16,.74,.051,.70,metal);f.box(0,.965,-.64,.75,.045,.49,light,-.8);
}
function sistina(f){
  const brick=0xb18e76;f.box(0,10.94,0,17.02,21.88,41.11,brick);
  f.box(0,18.99,0,17.26,.34,41.26,0xc7ad91);gable(f,0,21.87,0,17.53,41.47,2.92,0x97735f);
  for(const side of sides)for(let j=0;j<6;j++){const z=(j-2.5)*6.40,x=side*8.55;f.box(x,14.86,z,.13,3.23,1.60,dark);f.rod([x,16.47,z],[x+side*.12,16.47,z],.80,dark);f.box(x,13.22,z,.31,.15,1.94,light);f.box(x,15,z,.16,3.86,.088,metal);}
  for(const side of sides)for(const z of [-17.7,-5.9,5.9,17.7])f.box(side*8.36,4.92,z,.91,9.84,1.19,brick);
}
export const vaticanStudies={sistina,landau,salone,graham:limousine,nurburg:limousine,sel:limousine,kaefer:beetle,stazione:station,casina,stampa:press};

