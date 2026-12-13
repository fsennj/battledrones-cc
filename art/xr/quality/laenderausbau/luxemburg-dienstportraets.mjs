import {portraitBody, jacketArm, collar} from "./portraet-grundform.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1];
function forestryOfficer(f) {
  const coat=0x465b48, bark=0x534c40, felt=0x836747, leather=0x746e50;
  portraitBody(f,bark,coat);
  // Long field jacket over rubber boots; the member on the right holds a folder.
  f.joint="torso";
  f.hull([[.77,.220,0,.151],[.91,.222,0,.15],[1.08,.199,0,.146]],coat,16);
  f.parts.at(-1).rotateX(-Math.PI/2);
  collar(f,0x405344);
  for(const s of sides) {
    const z=s*.041;
    f.rod([s*.124,.10,z],[s*.115,.47,z-.010],.092,leather,.105);
    f.rod([s*.115,.463,z-.010],[s*.115,.487,z-.010],.108,0x5d5a44);
    f.egg(s*.124,.10,z-.060,.195,.16,.30,leather);
    f.box(s*.154,.935,-.143,.106,.133,.035,0x4d6151);
    f.box(s*.154,1.008,-.153,.125,.032,.031,0x3e5040);
  }
  f.box(.018,1.105,-.213,.26,.34,.040,0x46688a,-.20,.04,.32);
  f.box(.016,1.103,-.241,.229,.305,.011,0xd8d7c6,-.20,.04,.32);
  for(const s of sides)jacketArm(f,s,[s*.286,1.039,-.085],[s*.072,1.053,-.247],coat);
  f.joint="head";
  f.egg(0,1.673,0,.36,.045,.36,felt);
  f.egg(.012,1.718,.012,.254,.156,.259,felt);
  f.egg(0,1.690,.003,.258,.047,.259,0x5b4835);
}
function flightCrew(f) {
  const suit=0x334b79;
  portraitBody(f,suit,suit);collar(f,0x273b63);
  for(const s of sides){
    jacketArm(f,s,[s*.317,1.105,.028],[s*.218,.964,-.055],suit);
    f.egg(s*.222,1.317,-.014,.055,.086,.080,0x344976);
    f.box(s*.142,.744,-.049,.132,.178,.04,0x354c73);
  }
  f.joint="head";f.egg(.008,1.670,.015,.248,.111,.252,0x604e40);
  f.joint="torso";
  seam(f,[[0,1.396,-.112],[0,1.23,-.160],[0,1.02,-.149],[0,.91,-.139]],.008,0x263954);
  f.egg(.118,1.272,-.134,.080,.073,.018,0xbdc1b6);
  f.egg(.118,1.272,-.147,.052,.044,.014,0x9a5554);
  f.box(-.110,1.279,-.143,.093,.017,.017,0x905453);
}
export const luxPortraits={naturverwaltung:forestryOfficer,luftrettung:flightCrew};
