import {CylinderGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],navy=0x303b46,black=0x353938,white=0xe3e1d2,skin=0xb68c72;
function hair(f,c=0x483e35){f.joint="head";f.egg(0,1.672,.023,.250,.156,.252,c);f.egg(0,1.636,.096,.206,.170,.11,c);}
function arms(f,shirt,hand,endY,wristX,wristZ){
 for(const s of sides){f.joint=s<0?"armL":"armR";const a=[s*.218,1.352,.004],b=[s*.275,1.113,.015],c=[s*wristX,endY,wristZ];
   f.rod(a,b,.090,shirt,.072);f.rod(b,c,.073,shirt,.050);f.egg(...c,.104,.119,.096,hand);}
}
export function uniform(f,{id}){
 const guard=id==="guarda-nacional-republicana",diver=id==="diver",lifeguard=id==="nadador-salvador",mountain=id==="bergrettung";
 const shirt=guard?navy:diver?0x363b40:lifeguard?0xe2ae3c:mountain?0xa64744:0x28313a;
 figure(f,{family:"uniform",headwear:"bare",suitColour:shirt,fieldEquipment:false});
 // Use the documented outfit and pose, replacing the template's boots, cargo pockets, belt and arms.
 {
   f.parts=f.parts.filter(p=>!p.userData.joint.startsWith("shin")&&!p.userData.joint.startsWith("thigh"));
   for(const s of sides){
     const x=s*.12,z=s*.027,shorts=lifeguard?0xc65e35:guard?white:diver?0x333c40:mountain?0x344048:shirt;
     f.joint=s<0?"thighL":"thighR";f.rod([x,lifeguard?.666:.535,z],[x*.77,.94,z],.093,shorts,.132);
     if(lifeguard){f.rod([x,.644,z],[x,.712,z],.105,0xca6232,.12);}
     f.joint=s<0?"shinL":"shinR";const lower=lifeguard?skin:guard?black:shorts;
     f.rod([x,.116,z],[x,lifeguard?.661:.552,z],.068,lower,.090);
     if(guard)f.rod([x,.529,z],[x,.632,z],.094,black,.097);
     f.egg(x,.079,z-.057,lifeguard?.135:.176,lifeguard?.104:.15,lifeguard?.235:.289,lifeguard?skin:black);}
 }
 f.parts=f.parts.filter(p=>{if(p.userData.joint.startsWith("arm"))return false;
   if(p.userData.joint!=="torso"||guard)return true;
   p.computeBoundingBox();return !(p.boundingBox.min.y>.91&&p.boundingBox.max.y<1.06);});
 if(guard){
   arms(f,navy,white,1.054,.193,-.138);f.joint="head";
   f.egg(0,1.695,0,.275,.215,.285,0x343837);f.egg(0,1.665,-.057,.275,.038,.303,black);
   f.rod([0,1.751,-.006],[0,1.849,-.039],.041,0xb1995e,.022);f.egg(0,1.835,.026,.065,.187,.112,0xe0dcca);
   f.egg(0,1.698,-.139,.068,.083,.022,0xbd9f5b);f.joint="torso";
   f.box(0,.99,-.018,.427,.061,.323,white);
   seam(f,[[-.164,1.393,-.076],[-.079,1.233,-.165],[.112,1.004,-.16]],.022,white);
   for(const s of sides)f.rod([s*.16,1.389,.078],[s*.149,1.298,-.137],.022,white);
 }else if(diver){
   arms(f,shirt,skin,1.022,.071,-.201);hair(f);f.joint="torso";
   f.rod([0,1.399,.008],[0,1.485,.002],.097,0x333f45);
   for(const s of sides){seam(f,[[s*.137,1.402,.048],[s*.156,1.287,-.133],[s*.162,1.097,-.136],[s*.105,.996,-.14]],.034,0x252b2d);
     f.egg(s*.200,1.239,.121,.108,.369,.146,black);}
   seam(f,[[.13,1.374,.13],[.185,1.299,-.067],[.197,1.112,-.195],[.08,1.002,-.209]],.015,0x62656a);
   f.egg(0,1.183,.176,.344,.385,.147,0x3c4245);
 }else if(lifeguard){
   for(const s of sides){
     f.joint=s<0?"armL":"armR";f.rod([s*.216,1.348,0],[s*.261,1.19,0],.095,shirt,.078);
     f.rod([s*.261,1.19,0],[s*.269,.98,-.057],.066,skin,.048);f.egg(s*.269,.963,-.060,.091,.121,.093,skin);}
   hair(f);f.egg(0,1.571,.157,.097,.196,.093,0x44392f);f.joint="torso";
   f.box(0,1.259,.172,.236,.033,.014,0xa45135);
   f.rod([0,.939,0],[0,1.019,0],.186,shirt,.209);
 }else if(mountain){
   arms(f,shirt,0x323a39,1.026,.274,-.121);hair(f);f.joint="torso";
   f.egg(0,1.176,.191,.328,.502,.234,0x3c4c52);
   for(const s of sides)seam(f,[[s*.135,1.035,.210],[s*.141,1.393,.07],[s*.141,1.279,-.146],[s*.103,1.095,-.136]],.022,0x374450);
   seam(f,[[0,1.383,-.128],[0,1.248,-.171],[0,1.009,-.163]],.010,0x394146);
 }else{
   for(const s of sides){const top=[s*.208,1.355,.02],elbow=[s*.232,1.105,-.073],wrist=[-s*.138,1.166+s*.041,-.198];
     f.joint=s<0?"armL":"armR";f.rod(top,elbow,.091,shirt,.075);f.rod(elbow,wrist,.075,shirt,.051);f.egg(...wrist,.091,.079,.093,skin);}
   f.joint="head";
   f.part(new CylinderGeometry(.145,.133,.050,24),black,0,1.676,.004);f.part(new CylinderGeometry(.162,.137,.074,24),white,0,1.737,.006);
   f.box(0,1.675,-.134,.099,.016,.012,0xc0a15c);f.joint="torso";
   panel(f,[[-.164,1.389,-.115],[0,1.172,-.178],[.16,1.389,-.115]],white);
   for(const s of sides){
     const p=[[s*.198,1.407,-.070],[s*.17,1.386,-.154],[0,1.157,-.184],[s*.051,1.27,-.170]];
     panel(f,p,navy);seam(f,[[s*.173,1.39,-.145],[s*.083,1.298,-.169],[0,1.194,-.184]],.009,white);}
   f.box(0,1.328,.143,.329,.144,.025,navy);
 }
 f.joint="torso";
}
