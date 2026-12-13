import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {sides,dark,glass,wood,light,metal,wheels,ring} from "./europa-klein45-form.mjs";
import {transitBus} from "./europa-klein45-bergbetrieb.mjs";
function snowCarrier(f){
  const red=0xb8453e;
  for(const s of sides){
    const x=s*1.03;f.box(x,.49,0,.65,.64,3.62,dark);
    for(const z of [-1.81,1.81])f.rod([x-.33,.5,z],[x+.33,.5,z],.37,dark);
    for(let i=0;i<6;i++)f.wheel(x,.48,-1.76+i*.7,.27,.72);
    for(let j=0;j<24;j++)for(const y of [.11,.83])f.box(x,y,-2.04+j*.177,.76,.061,.06,metal);
    f.rod([s*.43,.66,-1.30],[s*.74,.49,-2.19],.085,metal);
  }
  f.box(0,.90,-.02,2.29,.22,4.11,red);
  f.box(0,1.50,1.00,2.18,1.14,2.21,red);f.box(0,2.08,1.0,2.26,.08,2.31,red);
  for(const s of sides)for(const z of [.32,1.02,1.72])f.box(s*1.108,1.66,z,.064,.64,.54,glass);
  for(const s of sides)f.box(s*.57,1.64,2.133,.71,.61,.053,glass);
  f.box(0,1.19,-1.14,2.06,.34,1.69,red);f.box(0,1.70,-.35,2.06,.79,.13,red);
  panel(f,[[-.97,1.33,-1.98],[.97,1.33,-1.98],[.93,2.05,-1.67],[-.93,2.05,-1.67]],glass);
  for(const s of sides){
    panel(f,[[s*1.01,1.29,-1.91],[s*1.01,1.30,-.40],[s*.96,2.04,-.40],[s*.96,2.04,-1.66]],glass);
    f.rod([s*.99,1.29,-1.99],[s*.95,2.08,-1.68],.041,red);
  }
  f.box(0,2.10,-1.03,2.12,.08,1.46,red);
  for(let j=-1;j<=1;j++)f.box(j*.89,.49,-2.33-Math.abs(j)*.10,.94,.66,.1,dark,-.10,-j*.17);
}
function fishCart(f){
  for(const z of [-.71,.72])wheels(f,.88,.32,z,.32,.20);
  f.box(0,.56,0,1.99,.16,2.99,0x527081);
  for(const s of sides)f.rod([s*.58,.52,-1.12],[0,.43,-2.48],.044,metal);
  for(const x of [-.48,.48])for(const z of [-.7,.67]){
    f.box(x,.71,z,.89,.13,1.13,0xafb7b0);
    for(const s of sides){
      f.box(x+s*.423,1.00,z,.062,.53,1.10,0xb2c4c4);f.box(x,1.00,z+s*.53,.85,.53,.062,0xb2c4c4);
      f.box(x+s*.23,.64,z,.17,.14,.95,0x77989e);
    }
    f.box(x,.78,z,.74,.038,.95,0x829a9e);
  }
}
function turbine(f){
  for(const x of [-1.36,1.36]){
    f.box(x,.24,0,.41,.47,1.17,0x52758a);f.rod([x-.20,.64,0],[x+.20,.64,0],.25,metal);
  }
  f.rod([-1.60,.69,0],[1.60,.69,0],.155,metal);
  for(let i=0;i<8;i++){
    const x=-1.06+i*.30,r=.34+i*.045;
    f.rod([x-.062,.69,0],[x+.067,.69,0],r*.57,metal);
    for(let j=0;j<32;j++){
      const a=j*Math.PI*2/32,pt=(dx,rr,b)=>[x+dx,.69+rr*Math.cos(b),rr*Math.sin(b)];
      panel(f,[pt(-.04,r*.54,a),pt(.036,r*.57,a+.08),pt(.081,r,a+.13),pt(-.037,r,a+.025)],i%2?0xa7afb0:0x808e95);
    }
  }
  for(const part of f.parts)part.rotateY(Math.PI/2);
}
function highlandJeep(f){
  const body=0x949fa0, trim=0x374248;
  for(const z of [-1.57,1.49])wheels(f,1.01,.59,z,.59,.43);
  f.box(0,.77,0,1.68,.28,4.55,trim);
  f.box(0,1.11,.08,1.93,.51,4.64,body);
  f.box(0,1.40,-1.50,1.77,.16,1.44,body);
  f.box(0,1.44,.78,1.88,.18,3.04,body);
  panel(f,[[-.91,1.52,-.91],[.91,1.52,-.91],[.82,2.11,-.51],[-.82,2.11,-.51]],glass);
  f.box(0,2.16,.87,1.76,.12,2.89,body);
  f.box(0,1.82,2.29,1.81,.64,.075,body);f.box(0,1.88,2.337,1.47,.43,.05,glass);
  for(const s of sides){
    f.rod([s*.91,1.50,-.94],[s*.83,2.13,-.53],.047,body);
    panel(f,[[s*.91,1.52,-.86],[s*.91,1.52,.26],[s*.85,2.10,.26],[s*.85,2.10,-.49]],glass);
    for(const z of [.80,1.79])f.box(s*.90,1.82,z,.07,.58,.87,glass);
    for(const z of [.29,1.30,2.24])f.rod([s*.92,1.42,z],[s*.85,2.13,z],.051,body);
    for(const z of [-1.57,1.49]){
      const arc=Array.from({length:11},(_,i)=>[s*1.05,.60+.68*Math.sin(i*Math.PI/10),z+.69*Math.cos(i*Math.PI/10)]);
      for(let j=1;j<arc.length;j++)f.rod(arc[j-1],arc[j],.094,trim);
    }
    f.box(s*1.01,.73,0,.22,.09,1.65,metal);
    f.box(s*.70,1.28,-2.269,.41,.24,.065,light);
    f.rod([s*.35,.83,-2.45],[s*.52,1.40,-2.41],.050,metal);
    f.rod([s*.71,2.25,-.36],[s*.71,2.25,2.13],.036,trim);
  }
  for(const z of [-.34,.81,2.02])f.rod([-.75,2.27,z],[.75,2.27,z],.036,trim);
  f.box(0,1.19,-2.273,.86,.24,.075,trim);f.rod([-.52,1.40,-2.41],[.52,1.40,-2.41],.046,metal);
}
function glacierEquipment(f,r){
  if(r.id==="vetur"){
    const yellow=0xdbaa35;for(const z of [-1.83,.94,1.61])wheels(f,1.02,.45,z,.45,.30);
    f.box(0,.75,0,1.96,.32,4.8,dark);f.box(0,1.45,-1.6,2.06,1.21,1.66,yellow);f.box(0,1.65,-2.45,1.82,.61,.043,glass);
    for(const s of sides)f.box(s*1.045,1.69,-1.56,.05,.59,1.03,glass);
    f.box(0,1.23,1.07,1.35,.38,2.52,yellow);
    for(const s of sides)panel(f,[[s*.68,1.40,-.25],[s*1.05,1.93,-.25],[s*1.05,1.93,2.31],[s*.68,1.40,2.31]],yellow);
    f.box(0,1.91,1.02,2.12,.08,2.69,yellow);
    for(const s of sides)f.rod([s*.42,.78,-2.03],[s*.79,.37,-2.84],.067,metal);
    f.box(0,.51,-2.79,2.75,.71,.13,0xb87737,-.18,.24);f.box(0,.21,-2.89,2.79,.11,.16,light,0,.24);
  }else{
    for(const s of sides){
      const x=s*.61;f.box(x,.39,0,.15,.77,.94,metal);
      f.rod([x-.08,.69,0],[x+.08,.69,0],.46,0x5b7980);
    }
    f.rod([-.63,.69,0],[.63,.69,0],.27,wood);
    for(let j=0;j<12;j++)ring(f,-.44+j*.079,.69,0,.31,.029,0x7e7662,"x");
    f.box(.80,.69,0,.28,.33,.43,metal);
  }
}
export const islandEquipment={straeto:transitBus,ringstrasse:transitBus,hochland:highlandJeep,gletscher:snowCarrier,fischkisten:fishCart,hverfill:turbine,vetur:glacierEquipment,netavinda:glacierEquipment};

