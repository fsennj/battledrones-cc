import {sides,metal,light,glass,dark,wheels,ring} from "./europa-klein45-form.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

function wheelArch(f,x,y,z,ry,rz,width,thickness,colour){
  // A continuous pressed-metal strip around the tyre, including the visible
  // side lip. Separate radial blocks read as tread lugs at tabletop scale.
  const sign=Math.sign(x),inside=x-sign*width*.52,outside=x+sign*width*.52;
  function point(dx,a,t){return [dx,y+(ry+t)*Math.sin(a),z+(rz+t)*Math.cos(a)];}
  for(let i=0;i<12;i++){
    const a=Math.PI*i/12,b=Math.PI*(i+1)/12;
    panel(f,[point(inside,a,0),point(outside,a,0),point(outside,b,0),point(inside,b,0)],colour);
    panel(f,[point(outside,a,0),point(outside,a,-thickness),point(outside,b,-thickness),point(outside,b,0)],colour);
  }
}
function profileCab(f,stations,c){
  for(let j=1;j<stations.length;j++){
    const [z0,y0,w0]=stations[j-1],[z1,y1,w1]=stations[j];
    for(const s of sides)panel(f,[[s*w0,.64,z0],[s*w0,y0,z0],[s*w1,y1,z1],[s*w1,.64,z1]],c);
    panel(f,[[-w0,y0,z0],[w0,y0,z0],[w1,y1,z1],[-w1,y1,z1]],c);
  }
}
function renault(f){
  const body=0xe4e2d8;
  for(const z of [-1.11,1.13])wheels(f,.64,.292,z,.292,.143,0xb4b7ae);
  f.hull([[-1.82,.58,.50,.21],[-1.62,.71,.57,.27],[-.54,.75,.57,.27],[1.53,.745,.57,.26],[1.80,.68,.56,.22]],body,8);
  profileCab(f,[[-.68,.83,.70],[-.37,1.40,.644],[.98,1.47,.63],[1.52,1.43,.65],[1.75,.91,.70]],body);
  panel(f,[[-.60,.885,-.655],[.60,.885,-.655],[.558,1.36,-.395],[-.558,1.36,-.395]],glass);
  for(const s of sides){
    for(const [a,b,top] of [[-.36,.18,1.369],[.26,.86,1.40],[.93,1.45,1.386]]){
      panel(f,[[s*.71,.912,a-.07],[s*.644,top,a],[s*.646,top,b],[s*.71,.912,b+.01]],glass);
      if(a<.9)f.box(s*.731,.88,b-.09,.031,.028,.093,dark);
      f.box(s*.738,.70,b+.038,.02,.28,.014,metal);
    }
    for(const z of [-1.11,1.13])wheelArch(f,s*.70,.292,z,.341,.352,.118,.048,body);
    f.box(s*.504,.64,-1.812,.30,.18,.06,light);
    f.rod([s*.58,.81,-.66],[s*.78,.98,-.48],.018,metal);
    f.box(s*.78,.975,-.47,.11,.084,.055,dark);
  }
  panel(f,[[-.568,1.35,1.563],[.568,1.35,1.563],[.62,.966,1.747],[-.62,.966,1.747]],glass);
  for(const s of sides){f.box(s*.609,.641,1.793,.091,.23,.042,0xa94c3d);f.box(s*.609,.715,1.816,.091,.059,.019,0xe3a74e);}
  f.box(0,.64,-1.824,1.30,.25,.055,dark);
  for(const s of sides)f.rod([s*.48,.64,-1.85],[s*.48,.64,-1.89],.105,light);
  for(let j=-2;j<=2;j++)f.box(0,.64+j*.027,-1.86,.62,.012,.012,metal);
  f.box(0,.375,-1.83,1.44,.09,.16,metal);f.box(0,.38,1.8,1.43,.09,.14,metal);
  for(const s of sides)f.rod([s*.43,.87,-.656],[s*.23,.985,-.595],.011,dark);
}
function c6(f){
  const c=0x673c39,gold=0xc6a569,ebony=0x323336;
  for(const z of [-1.47,1.35])wheels(f,.77,.38,z,.38,.149,gold);
  f.box(0,.40,.08,1.32,.24,4.28,ebony);f.box(0,.89,-1.21,.94,.63,1.55,c);
  f.box(0,.835,.68,1.45,.65,2.42,c);f.box(0,1.49,.70,1.40,.71,2.38,c);
  f.box(0,1.87,.65,1.54,.12,2.47,ebony);f.box(0,1.92,1.23,1.52,.06,1.25,ebony);
  f.box(0,1.57,-.504,1.27,.41,.045,glass);f.box(0,1.335,-.523,1.36,.038,.048,gold);
  for(const s of sides){
    for(const [z,d] of [[-.18,.49],[.45,.58],[1.16,.58]])f.box(s*.711,1.55,z,.035,.49,d,glass);
    f.box(s*.725,1.27,.64,.035,.044,2.36,gold);
    f.box(s*.77,.44,0,.21,.1,2.63,ebony);
    for(const z of [-1.47,1.35]){
      wheelArch(f,s*.786,.37,z,.51,.56,.29,.065,c);
      ring(f,s*.852,.38,z,.294,.018,gold,"x");
    }
    f.rod([s*.66,.78,-1.87],[s*.66,.89,-1.92],.032,gold);f.rod([s*.66,.93,-1.84],[s*.66,.93,-1.98],.148,gold);
    f.rod([s*.66,.93,-1.982],[s*.66,.93,-1.994],.114,light);
  }
  f.box(0,.88,-2.035,.75,.75,.10,gold);f.box(0,.88,-2.091,.65,.63,.022,dark);
  for(let j=-6;j<=6;j++)f.box(j*.048,.88,-2.109,.009,.58,.012,gold);
  for(const y of [.35,.39])f.box(0,y,-2.18,1.61,.029,.071,gold);
  f.egg(0,1.243,-2.014,.105,.13,.12,gold);
}
function skopje(f){
  const c=0xb43d36,w=2.5,h=4.18,l=10.55;for(const z of [-3,3.05])wheels(f,1.08,.48,z,.48,.275,metal);
  f.box(0,1.11,.31,2.33,1.52,9.45,c);
  f.box(0,3.01,-.02,2.42,2.16,10.02,c);
  f.box(0,4.07,-.01,2.45,.15,10.16,c);
  // The front upper deck overhangs an inset driver's window and projecting bonnet.
  f.box(0,.85,-4.62,2.30,.82,1.25,c);
  f.box(0,.84,-5.275,1.02,.61,.07,metal);f.box(0,.84,-5.316,.88,.50,.025,dark);
  for(let j=-5;j<=5;j++)f.box(j*.073,.845,-5.338,.025,.47,.016,metal);
  for(const s of sides){
    f.rod([s*.81,.93,-5.223],[s*.81,.93,-5.301],.104,light);
    f.box(s*.557,1.65,-4.398,1.00,.67,.051,glass);
    f.box(s*.558,3.55,-5.045,1.03,.70,.055,glass);
    for(let j=0;j<7;j++){
      f.box(s*1.218,3.27,-4.25+j*1.30,.031,.97,1.11,glass);
      if(j>0)f.box(s*1.173,1.71,-4.17+j*1.27,.05,.71,1.05,glass);
    }
    f.box(s*1.177,1.15,-2.24,.055,1.67,.75,dark);
    f.box(s*1.209,1.51,-2.24,.034,.72,.55,glass);
  }
  for(const s of sides){
    f.box(s*.567,3.38,4.997,1.02,.81,.065,glass);f.box(s*.55,1.73,5.045,.98,.60,.05,glass);
    f.box(s*.99,.88,5.065,.16,.35,.055,0xcc6951);
    f.rod([s*.43,1.36,-4.434],[s*.14,1.38,-4.438],.017,dark);
    f.rod([s*.44,3.225,-5.087],[s*.13,3.25,-5.091],.016,dark);
  }
  f.box(0,2.56,-5.060,2.02,.50,.06,dark);f.box(0,2.58,-5.101,1.63,.074,.021,0xd7aa51);
}
export const bodyStudies={renault,lictoria:c6,skopje};

