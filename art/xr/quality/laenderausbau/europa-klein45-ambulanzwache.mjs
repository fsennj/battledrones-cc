import {sides,wheels,dark,metal,glass} from "./europa-klein45-form.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const white=0xe3e4dc,red=0xb33c36,orange=0xe06b31,lime=0xb7ce46,grey=0xafb3ad,blue=0x375b99;

function vanFront(f,fire){
  const body=fire?red:white, bumper=fire?white:dark;
  for(const z of [-1.90,1.85])wheels(f,.916,.383,z,.383,.191,metal);
  f.box(0,.544,.07,1.66,.219,5.61,dark);
  f.box(0,.927,-1.62,1.86,.74,2.82,body);
  f.box(0,1.055,-2.62,1.84,.411,.97,body);
  panel(f,[[-.910,1.252,-3.105],[.910,1.252,-3.105],[.934,1.507,-2.274],[-.934,1.507,-2.274]],body);
  panel(f,[[-.900,1.484,-2.32],[.900,1.484,-2.32],[.835,2.368,-1.615],[-.835,2.368,-1.615]],glass);
  f.box(0,2.409,-.83,1.78,.125,1.79,body);
  f.box(0,1.80,-.06,1.76,1.19,.176,body);
  f.box(0,.76,-3.066,1.916,.39,.21,bumper);
  f.box(0,1.073,-3.124,1.03,.274,.137,dark);
  for(const s of sides){
    for(const [a,b,upper] of [[-2.18,-.992,-1.612],[-.903,-.21,-.90]]){
      panel(f,[[s*.932,1.451,a],[s*.932,1.451,b],[s*.856,2.343,b],[s*.856,2.343,upper]],glass);
    }
    f.rod([s*.927,1.44,-2.316],[s*.85,2.388,-1.598],.051,body);
    f.rod([s*.931,1.44,-.957],[s*.852,2.383,-.957],.049,body);
    f.rod([s*.90,1.61,-1.95],[s*1.04,1.64,-1.97],.041,dark);
    f.box(s*1.067,1.712,-1.98,.16,.26,.171,dark);
    f.box(s*.706,1.176,-3.106,.376,.154,.113,0xd1d3bd);
    for(const z of [-1.08,-.32])f.box(s*.942,1.371,z,.044,.047,.147,dark);
  }
}
export function vaticanFire(f){
  vanFront(f,true);
  f.box(0,1.527,1.40,1.977,1.945,2.93,red);
  f.box(0,2.491,1.43,2.02,.112,3.027,grey);
  f.box(0,2.531,-1.003,1.549,.168,.472,white);
  for(const s of sides){
    f.box(s*.579,2.577,-1.017,.381,.103,.423,blue);
    f.box(s*.953,.826,-1.463,.042,.238,2.43,white);
    panel(f,[[s*.964,1.17,-2.21],[s*.964,1.27,-.192],[s*.964,1.39,-.192],[s*.964,1.22,-2.21]],white);
    for(const [z,y,h] of [[.638,1.52,1.50],[2.12,1.744,1.04]]){
      f.box(s*.999,y,z,.037,h,1.365,grey);
      for(let j=0;j<12;j++)f.box(s*1.018,y-h*.44+j*h*.081,z,.018,.015,1.297,0x89938f);
      panel(f,[[s*1.032,1.449,z-.65],[s*1.032,1.59,z+.65],[s*1.032,1.744,z+.65],[s*1.032,1.601,z-.65]],0xdfa636);
    }
    f.box(s*.90,2.621,1.45,.062,.075,2.42,grey);
    f.box(s*.829,1.11,2.88,.199,.271,.052,red);
  }
  f.box(0,1.55,2.882,1.384,1.52,.048,grey);
  // Individual rear ladder rungs. No full-length ladder over the crew cab.
  for(const x of [-.77,-.432])f.rod([x,.59,2.991],[x,2.54,2.977],.036,metal);
  for(let i=0;i<7;i++)f.rod([-.77,.70+i*.27,2.99],[-.432,.70+i*.27,2.99],.035,grey);
  f.box(0,.53,2.969,1.799,.122,.174,white);
}
export function sammarineseAmbulance(f){
  vanFront(f,false);
  f.box(0,1.669,1.28,1.904,1.993,2.878,white);
  f.box(0,2.591,.62,1.81,.282,4.10,white);
  for(const s of sides){
    f.box(s*.949,1.753,.956,.054,.53,1.65,glass);
    f.box(s*.964,1.125,.291,.048,.417,4.78,lime);
    f.box(s*.970,1.386,.289,.038,.128,4.78,orange);
    for(const z of [-1.23,2.35])f.rod([s*.744,2.701,z],[s*.744,2.829,z],.091,blue);
    f.box(s*.458,1.641,2.746,.756,1.709,.060,white);
    f.box(s*.458,1.931,2.787,.631,.581,.022,glass);
    f.box(s*.458,1.089,2.791,.73,.34,.025,lime);
  }
  f.box(0,1.309,-3.09,1.80,.091,.08,orange);
  for(const x of [-.28,-.102,.102,.28])f.rod([x,2.60,-1.43],[x,2.60,-1.515],.074,grey);
}

