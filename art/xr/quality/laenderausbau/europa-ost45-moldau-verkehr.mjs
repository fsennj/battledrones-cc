import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {Color} from "three";
import {aircraft} from "./europa-ost45-verkehr.mjs";
import {chme3,riga24} from "./europa-ost45-baltikum-verkehr.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
const sides=[-1,1],iron=0x474e4f,pale=0xd9dcd6,red=0xb24840;
export function moldovanChme(f,row){
  chme3(f,row);const [w,l,h]=row.size,z=-l*.355;
  f.box(0,2.82,z-.014,w*.607,.154,.051,0xe4ae48);f.box(0,2.68,z-.041,w*.59,.091,.05,red);
  f.egg(0,2.97,z-.043,.26,.26,.064,pale);
  for(const s of sides)f.box(s*w*.332,1.30,-l*.489,w*.223,.323,.073,pale);
}
export function aksm(f,row){riga24(f,row);paint(f,{[0x384c92]:0x455d96,[0xe4e2d8]:0xe6e3d7});
  const [w,l,h]=row.size;for(const s of sides){f.box(s*w*.498,h*.691,0,.039,.106,l*.889,0x455d96);f.box(s*w*.496,h*.308,l*.144,.042,.179,l*.582,pale);}
}
export function tractor50(f,{size:[w,l,h]}){
  running(f,w*.942,l*.856,l*.02,.271,4);f.box(0,h*.438,0,w*.521,h*.22,l*.86,red);
  f.box(0,h*.62,-l*.214,w*.54,h*.19,l*.44,red);f.box(0,h*.616,-l*.433,w*.465,h*.25,.092,iron);
  f.box(0,h*.78,-l*.209,w*.568,.135,l*.489,red);
  for(const s of sides){f.box(s*w*.321,h*.355,l*.205,w*.270,.084,l*.433,red);
    for(let j=0;j<4;j++)f.rod([s*w*.26,h*.53,-l*(.08+j*.07)],[s*w*.251,h*.684,-l*(.06+j*.07)],.048,iron);}
  f.rod([w*.14,h*.78,-l*.26],[w*.14,h*.999,-l*.26],.058,iron);
  f.box(0,h*.62,l*.212,.57,.118,.45,0x854b42);f.box(0,h*.722,l*.254,.59,.302,.098,red,-.16);
  for(const s of sides)f.rod([s*.085,h*.51,.09*l],[s*.131,h*.78,l*.113],.022,iron);
}
export function gaz66(f,{size:[w,l,h]}){
  const olive=0x73785e,r=.515;chassis(f,w,l,r,[-.28,.313]);cab(f,w*.871,-l*.471,-l*.166,h*.288,h*.884,.24,olive);
  f.box(0,h*.401,-l*.474,w*.617,h*.197,.102,iron);
  for(let j=-5;j<=5;j++)f.box(j*w*.05,h*.401,-l*.488,.025,h*.176,.033,olive);
  f.box(0,h*.251,-l*.465,w*.933,.183,.188,iron);lamps(f,w,h*.349,-l*.484);
  f.box(0,h*.465,l*.172,w*.898,.172,l*.601,olive);
  for(const s of sides){f.box(s*w*.439,h*.559,l*.174,.085,h*.18,l*.601,olive);for(let i=0;i<4;i++)f.box(s*w*.456,h*.564,l*(-.048+i*.154),.042,h*.172,.052,iron);}
  for(const z of [-.124,.469])f.box(0,h*.552,z*l,w*.887,h*.174,.073,olive);
}
export function moldovaVan(f,{size:[w,l,h]}){
  const r=.32;chassis(f,w,l,r,[-.311,.31]);cab(f,w*.919,-l*.367,l*.469,h*.284,h*.86,.476,pale,true);
  f.box(0,h*.422,-l*.382,w*.88,h*.24,l*.176,pale);f.box(0,h*.328,-l*.476,w*.926,.167,.094,iron);lamps(f,w,h*.449,-l*.473);
  for(const s of sides){f.box(s*w*.466,h*.465,l*.068,.041,.084,l*.797,0xca7347);for(const z of [.056,.217,.372])f.box(s*w*.464,h*.66,l*z,.044,h*.213,l*.139,"glass");
    f.egg(s*w*.335,h*.917,-l*.12,.142,.137,.172,0x42729a);}
  f.box(0,h*.889,-l*.113,w*.74,.061,.156,0x42729a);
  for(const s of sides)f.box(s*w*.208,h*.652,l*.471,w*.373,h*.202,.053,"glass");
}
export function moldAir(f,row,k){
  aircraft(f,row,k);const [w,l,h]=row.size;
  if(k==="mi8"){paint(f,{[0x7a836d]:pale});for(const s of sides){f.box(s*1.565,2.53,-.24,.05,.28,6.24,0x516b91);}return;}
  const blue=0x334886, swatch=new Color();paint(f,{[0x5d876e]:pale});
  const y=h*.39,r=w*.052*1.02;
  for(const g of f.parts){const a=g.getAttribute("color"),p=g.getAttribute("position");if(swatch.fromBufferAttribute(a,0).getHex()!==0xe0dfcf)continue;
    for(let i=0;i<a.count;i++){const z=p.getZ(i)/l,cut=y+r*(-.42+Math.max(0,z+.12)*1.87);if(z<.26&&p.getY(i)>cut){swatch.setHex(blue);a.setXYZ(i,swatch.r,swatch.g,swatch.b);}}}
  for(const s of sides){for(const [cy,col] of [[.45,red],[.54,0xdbb14a],[.64,blue]]){
    const x=s*.076,z=l*(.30+(cy-.45)*.29);panel(f,[[x,h*cy,z],[x,h*(cy+.058),z+l*.012],[x,h*(cy+.043),z+l*.066],[x,h*(cy-.01),z+l*.075]],col);}}
}
