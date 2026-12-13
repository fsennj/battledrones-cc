import {portraitBody as body, jacketArm, collar} from "./portraet-grundform.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], skin=0xb88d72, hair=0x433833, dark=0x343b3e;
export function greimPortrait(f){
  const green=0x42594e;
  body(f,0x35453d,green);
  for(const s of sides)jacketArm(f,s,[s*.263,1.058,.052],[s*.096,.956,.175],green,true);
  f.joint="head";f.egg(.014,1.687,.013,.277,.112,.254,0x3e4941);
  f.parts.at(-1).translate(-.014,-1.687,-.013).rotateZ(-.13).translate(.014,1.687,.013);
  f.egg(-.038,1.680,-.101,.051,.056,.016,0xb79c5e);
  f.joint="torso";collar(f,0x354c40);f.box(0,.993,0,.393,.056,.289,dark);
  f.egg(.114,1.251,-.137,.069,.083,.012,0xa18b56);
  f.egg(.114,1.252,-.149,.048,.062,.010,0x475847);
  seam(f,[[0,1.361,-.137],[0,1.299,-.146],[0,1.225,-.155]],.006,0x304438);
}
export function flightSuitPortrait(f){
  const green=0x68735c;
  body(f,green,green);f.joint="head";f.egg(0,1.663,.014,.249,.145,.253,hair);
  for(const s of sides){
    const elbow=[s*.269,1.026,-.058],wrist=[-s*.114,1.117-s*.022,-.202];
    jacketArm(f,s,elbow,wrist,green);
    f.rod(wrist,[-s*.165,1.154-s*.024,-.191],.046,skin,.042);
  }
  f.joint="torso";collar(f,0x556149);
  panel(f,[[-.081,1.39,-.114],[.081,1.39,-.114],[0,1.228,-.157]],dark);
  f.egg(-.112,1.279,-.137,.094,.097,.022,0xd08d38);
  f.egg(-.112,1.279,-.152,.070,.073,.014,0xa94e43);
  f.box(.119,1.281,-.149,.135,.052,.022,0x2d3f3b);
  f.box(.263,1.277,0,.026,.057,.085,0xbc4a3b);
  f.box(.279,1.277,0,.014,.027,.085,0xe7b745);
  seam(f,[[0,1.231,-.158],[0,1.103,-.147],[0,.965,-.145]],.008,0x444c3f);
}
export function medicalPortrait(f){
  const bright=0xd4e447, yoke=0x39464b, reflector=0xd1d4c1;
  body(f,0x344653,bright);
  for(const s of sides){
    const elbow=[s*.268,1.064,.006],hand=[s*.249,.884,-.074];
    jacketArm(f,s,elbow,hand,bright);
    f.rod([s*.263,1.108,.005],[s*.267,1.056,.004],.074,reflector);
    f.egg(s*.201,1.329,.008,.182,.113,.174,yoke);
    for(const z of [-1,1])panel(f,[[s*.061,1.405,z*.087],[s*.202,1.355,z*.094],
      [s*.225,1.249,z*.060],[s*.145,1.302,z*.120],[s*.062,1.343,z*.137]],yoke);
    f.rod([s*.117,.274,s*.041-.004],[s*.119,.326,s*.041-.005],.094,reflector);
  }
  f.joint="torso";
  f.hull([[1.055,.194,0,.149],[1.107,.194,0,.148]],reflector,16);f.parts.at(-1).rotateX(-Math.PI/2);
  f.rod([0,.947,-.143],[0,1.342,-.147],.009,dark);collar(f,bright);
  for(const s of sides)f.rod([s*.123,1.116,-.143],[s*.121,1.230,-.157],.007,0xbf4a39);
  f.egg(.112,1.269,-.147,.068,.071,.014,0x59886d);
  f.joint="head";f.egg(-.009,1.655,.028,.256,.173,.263,0x56493e);
  f.egg(-.083,1.597,.010,.098,.160,.170,0x56493e);
  for(const s of sides){
    f.box(s*.053,1.603,-.120,.085,.011,.014,0x454642);
    f.box(s*.094,1.590,-.119,.010,.035,.013,0x454642);
  }
}
