import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], skin=0xb88d72;
export function portraitBody(f,trousers,coat) {
  figure(f,{family:"uniform",headwear:"bare",suitColour:trousers,fieldEquipment:false});
  f.parts=f.parts.filter(part=>!["armL","armR","torso"].includes(part.userData.joint));
  f.joint="torso";
  f.hull([[.876,.175,0,.136],[.960,.198,0,.145],[1.095,.184,0,.143],
    [1.239,.224,0,.159],[1.339,.231,0,.149],[1.416,.111,0,.104]],coat,16);
  f.parts.at(-1).rotateX(-Math.PI/2);
  f.rod([0,1.371,0],[0,1.458,0],.068,skin);
}
export function jacketArm(f,side,elbow,hand,ink,short=false){
  const shoulder=[side*.205,1.329,0],cuff=shoulder.map((v,i)=>v+(elbow[i]-v)*.74);
  f.joint=side<0?"armL":"armR";
  f.egg(...shoulder,.162,.148,.158,ink);
  f.rod(shoulder,short?cuff:elbow,.083,ink,.070);
  if(short)f.rod(cuff,elbow,.063,skin,.061);
  f.rod(elbow,hand,.067,short?skin:ink,.050);
  f.egg(...hand,.10,.10,.082,skin);
}
export function collar(f,ink){
  for(const s of sides)panel(f,[[s*.063,1.412,-.061],[s*.136,1.356,-.104],
    [s*.084,1.300,-.148],[s*.026,1.362,-.135]],ink);
}
