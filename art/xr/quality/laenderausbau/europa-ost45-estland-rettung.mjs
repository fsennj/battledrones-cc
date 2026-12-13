import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],red=0xb94140,pale=0xe2e1d8,blue=0x28477c,dark=0x3d4448,metal=0x959c9d;
export function sarPatrol(f,{size:[w,l,h]}){
  const r=.379;
  chassis(f,w,l,r,[-.307,.290]);panelBody(f,w*.93,-l*.476,l*.441,.513,h*.60,h*.61,.09,.078,pale);
  cab(f,w*.892,-l*.18,l*.436,h*.508,h*.956,.343,pale,true);
  for(const s of sides){
    const x=s*w*.472;
    panel(f,[[x,.62,-l*.462],[x,h*.602,-l*.445],[x,h*.60,-l*.183],[x,.61,-l*.114]],blue);
    panel(f,[[x,.63,l*.054],[x,h*.604,l*.134],[x,h*.603,l*.429],[x,.64,l*.434]],red);
    for(const a of [-.066,.086,.279])f.box(s*w*.45,h*.745,l*a,.039,h*.239,l*.149,"glass");
    f.box(s*w*.452,h*.919,l*.294,.043,.068,l*.247,red);
    f.box(s*w*.463,h*.546,-l*.024,.032,.044,.115,dark);
    f.box(s*w*.463,h*.547,l*.182,.032,.044,.115,dark);
    f.box(s*w*.470,.549,l*.012,.110,.1,l*.37,dark);
    f.egg(s*w*.316,h*.538,-l*.466,.276,.156,.092,pale);
  }
  f.box(0,h*.466,-l*.475,w*.497,.265,.096,metal);f.box(0,h*.464,-l*.49,w*.397,.19,.054,dark);
  for(let i=-2;i<=2;i++)f.box(i*w*.062,h*.465,-l*.499,.024,.180,.029,metal);
  f.box(0,.547,-l*.471,w*.903,.174,.158,dark);
  f.rod([0,h*.53,l*.429],[0,h*.53,l*.49],r*.967,dark);f.rod([0,h*.53,l*.488],[0,h*.53,l*.505],r*.63,metal);
}
export function ladderTruck(f,{size:[w,l,h]}){
  const r=w*.201;chassis(f,w,l,r,[-.300,.265]);
  cab(f,w*.903,-l*.410,-l*.168,r*1.44,h*.78,.225,red,true);
  f.box(0,h*.363,l*.129,w*.93,h*.262,l*.595,red);
  for(const s of sides){for(let i=0;i<3;i++){const z=l*(-.087+i*.157);f.box(s*w*.468,h*.396,z,.05,h*.196,l*.141,metal);for(let j=0;j<5;j++)f.box(s*w*.48,h*(.323+j*.033),z,.03,.012,l*.136,dark);}
    f.box(s*w*.461,h*.58,-l*.293,.052,.089,l*.23,0xdeab52);
    f.box(s*w*.431,h*.846,-l*.275,.133,.145,.178,blue);}
  f.box(0,h*.324,-l*.415,w*.893,.145,.163,pale);lamps(f,w*.91,h*.388,-l*.415);
  f.rod([0,h*.50,l*.294],[0,h*.624,l*.294],w*.25,metal);
  for(const s of sides){const x=s*w*.229;f.rod([x,h*.595,l*.28],[x,h*.72,l*.334],.105,red);
    const pt=(z,y)=>[x,h*(.748+y)+(.31-z)*.128,l*z];
    for(const y of [0,.078])f.rod(pt(.391,y),pt(-.451,y),.048,metal);
    for(let j=0;j<19;j++){const z=-.437+j*.044;f.rod(pt(z,0),pt(z+.038,.077),.030,metal);}}
  for(let i=0;i<23;i++){const z=-.423+i*.036;f.rod([-w*.227,h*.751+(.31-z)*.128,l*z],[w*.227,h*.751+(.31-z)*.128,l*z],.03,metal);}
  const z=-l*.438;f.box(0,h*.788,z,w*.631,.106,l*.104,metal);
  for(const s of sides){for(const t of sides)f.rod([s*w*.31,h*.79,z+t*l*.048],[s*w*.31,h*.96,z+t*l*.048],.031,metal);
    f.rod([s*w*.31,h*.96,z-l*.048],[s*w*.31,h*.96,z+l*.048],.035,metal);
    f.rod([-w*.31,h*.96,z+s*l*.048],[w*.31,h*.96,z+s*l*.048],.035,metal);}
}
