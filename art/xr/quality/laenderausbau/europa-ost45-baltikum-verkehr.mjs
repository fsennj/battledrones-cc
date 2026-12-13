import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {panel,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";
import {carbody,bogies} from "./europa-ost45-nahverkehr.mjs";
import {landVehicle,aircraft} from "./europa-ost45-verkehr.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
import {smurd} from "./europa-ost45-rumaenien-verkehr.mjs";
import {blades,wheel,fin} from "../bundesheer/luftfahrt.mjs";

const side=[-1,1],blue=0x384c92,ivory=0xe4e2d8,green=0x44724f,iron=0x404747;
export function unimogBed(f,{size:[w,l,h]}){
  const col=0x63705b,r=w*.218;
  chassis(f,w,l,r,[-.290,.301]);cab(f,w*.89,-l*.315,-l*.081,h*.354,h*.963,.16,col);
  f.box(0,h*.452,-l*.391,w*.77,h*.203,l*.17,col);
  f.box(0,h*.431,-l*.48,w*.688,h*.142,.056,iron);
  for(let i=0;i<5;i++)f.box(0,h*(.379+i*.027),-l*.488,w*.66,.018,.034,col);
  f.box(0,h*.291,-l*.49,w*.954,.145,.158,iron);lamps(f,w,h*.303,-l*.498);
  f.box(0,h*.432,l*.218,w*.953,.14,l*.550,col);
  for(const s of side){f.box(s*w*.453,h*.538,l*.218,.09,h*.189,l*.55,col);
    for(let i=0;i<3;i++)f.box(s*w*.478,h*(.49+i*.054),l*.218,.029,.016,l*.539,iron);
    for(let i=-1;i<=1;i++)f.box(s*w*.486,h*.539,l*(.218+i*.215),.029,h*.188,.050,col);}
  for(const zz of [-.054,.487])f.box(0,h*.535,l*zz,w*.899,h*.19,.072,col);
}
export function rigaSprinter(f,row){
  smurd(f,row);paint(f,{[0xc7443b]:0xefdc56,[0xf1d33b]:0xc84938,[0xe7e2d3]:0xbc493b,[0x34588c]:0x446589});
  const [w,l,h]=row.size;
  for(const s of side){f.box(s*w*.456,h*.615,l*.126,.036,h*.208,l*.23,"glass");f.box(s*w*.458,h*.887,l*.135,.03,h*.052,l*.49,0xc84c3e);}
}
export function riga24(f,{size:[w,l,h]}){
  const top=h*.827,r=.475;
  for(const s of side)for(const a of [-.27,.32])f.wheel(s*w*.43,r,a*l,r,.29);
  carbody(f,w,l,[[.30,.463,-.481,.482,blue],[.74,.497,-.495,.495,blue],[1.05,.496,-.495,.495,blue],[2.62,.49,-.492,.493,ivory],[top,.46,-.468,.477,ivory]]);
  for(const s of side){const x=s*w*.498;
    for(let i=0;i<8;i++)f.box(x,1.95,l*(-.422+i*.120),.032,.94,l*.108,"glass");
    if(s>0)for(const a of [-.386,.032,.394])for(const dx of [-.25,.25]){
      const z=l*a+dx;f.box(x+.022,1.506,z,.034,1.97,.469,iron);f.box(x+.048,1.80,z,.022,1.216,.390,"glass");}
    f.rod([s*w*.13,top+.04,-l*.05],[s*w*.22,h-.04,l*.471],.036,iron);
    f.box(s*w*.286,.77,-l*.495,.26,.13,.06,ivory);
  }
  f.box(0,1.97,-l*.495,w*.84,1.14,.059,"glass");f.box(0,2.65,-l*.487,w*.70,.22,.054,iron);
  for(const s of side)parkedWiper(f,s*w*.20,w*.36,1.42,()=>-l*.502);
  f.box(0,2.20,l*.494,w*.68,.71,.059,"glass");f.box(0,top+.093,-l*.135,w*.63,.18,l*.43,0xc7c9c2);
}
function tractionWheel(f,x,r,z){
  f.wheel(x,r,z,r,.17);f.rod([x,r,z],[x+Math.sign(x)*.102,r,z],r*.45,0x898981);
}
export function rigaT3(f,{size:[w,l,h]}){
  const r=.351, top=h*.926;
  for(const a of [-.239,.239])for(const t of side)for(const s of side)tractionWheel(f,s*.79,r,l*a+t*.95);
  carbody(f,w,l,[[.68,.394,-.479,.479,blue],[.92,.46,-.495,.495,blue],[1.17,.487,-.492,.492,blue],[1.40,.495,-.488,.488,ivory],[2.42,.478,-.468,.468,ivory],[2.58,.461,-.456,.456,blue],[top,.397,-.434,.434,blue]]);
  for(const s of side){const x=s*w*.488;
    for(let i=0;i<9;i++)f.box(x,2.04,l*(-.399+i*.099),.043,.70,l*.082,"glass");
    if(s>0)for(const a of [-.364,0,.364])for(const dz of [-.26,.26]){f.box(x+.041,1.62,l*a+dz,.037,1.49,.46,iron);f.box(x+.063,1.88,l*a+dz,.027,.76,.35,"glass");}
    const front=y=>-l*(.488-(y-1.40)*.020/1.02)-.018;
    panel(f,[[.015*s,1.44,front(1.44)],[s*w*.363,1.48,front(1.48)],[s*w*.329,2.33,front(2.33)],[s*.019,2.37,front(2.37)]],"glass");parkedWiper(f,s*w*.17,w*.33,1.47,front);
    f.egg(s*w*.32,1.23,-l*.494,.18,.18,.068,ivory);
  }
  f.box(0,2.51,-l*.462,w*.44,.17,.049,iron);
  f.rod([0,top,-l*.092],[0,h,l*.405],.044,iron);f.box(0,h,l*.405,.28,.062,.083,iron);
}
export function er2(f,{size:[w,l,h]}){
  const yellow=0xe2ac45,silver=0x9da8ab,orange=0xc65e40;
  bogies(f,w,l,2,.52);carbody(f,w,l,[[.95,.416,-.47,.476,silver],[1.35,.49,-.495,.488,0x777f81],[1.50,.498,-.496,.488,orange],[1.73,.498,-.493,.488,silver],[3.34,.49,-.471,.488,silver],[3.76,.464,-.462,.482,yellow],[3.96,.386,-.45,.476,0x7c8380]]);
  for(const s of side){const face=y=>-l*(.49-.019*(y-1.73)/1.61)-.02;
    panel(f,[[s*.049,2.42,face(2.42)],[s*w*.411,2.40,face(2.40)],[s*w*.364,3.52,face(3.52)],[s*.046,3.54,face(3.54)]],"glass");
    parkedWiper(f,s*w*.20,w*.376,2.41,face);
    for(let i=0;i<11;i++)f.box(s*w*.492,2.76,l*(-.365+i*.075),.040,.84,l*.061,"glass");
    for(const z of [-.26,.40]){f.box(s*w*.498,2.10,l*z,.035,1.95,1.15,iron);for(const t of side)f.box(s*w*.512,2.62,l*z+t*.288,.025,.63,.422,"glass");}
    f.egg(s*w*.36,1.80,-l*.49,.21,.21,.087,ivory);
  }
  for(const [y,depth,c] of [[1.28,.16,orange],[1.58,.13,ivory],[1.84,.16,orange],[2.06,.25,yellow]])f.box(0,y,-l*(.49-(y-1.73)*.013),w*.85,depth,.077,c);
  f.rod([0,3.77,-l*.457],[0,3.77,-l*.475],.264,yellow);f.rod([0,3.77,-l*.473],[0,3.77,-l*.478],.167,ivory);
  f.box(0,2.45,l*.491,w*.314,2.25,.20,iron);f.box(0,2.58,l*.499,w*.17,.58,.065,"glass");
}
export function chme3(f,{size:[w,l,h]}){
  bogies(f,w,l,3,.529);
  f.box(0,1.25,0,w*.93,.56,l*.964,0xaf4f3e);
  f.box(0,2.22,-l*.08,w*.611,1.65,l*.546,green);
  f.box(0,1.97,l*.335,w*.60,1.37,l*.249,green);
  cab(f,w*.887,l*.138,l*.286,1.48,h*.96,.083,green);f.box(0,h*.966,l*.212,w*.963,.156,l*.176,0x4b6050);
  for(const s of side){const x=s*w*.308;
    f.box(x,2.77,-l*.081,.05,.16,l*.544,0xd5aa5c);
    for(let i=0;i<10;i++){const z=l*(-.314+i*.047);for(let j=0;j<5;j++)f.box(x+s*.023,2.19+j*.09,z,.022,.023,.42,iron);}
    for(let j=0;j<10;j++){const z=l*(-.444+j*.10);f.rod([s*w*.457,1.48,z],[s*w*.457,2.20,z],.04,0xb69c67);}
    f.rod([s*w*.457,2.20,-l*.448],[s*w*.457,2.20,l*.455],.04,0xb69c67);
  }
  f.rod([0,3.01,-l*.127],[0,3.64,-l*.127],.155,iron);
}
export function balticAir(f,row,k){
  if(k==="trainer")return yak18t(f,row);
  aircraft(f,row,k);const [w,l,h]=row.size;
  if(k==="airliner"){paint(f,{[0x607888]:0xc7df3e,[0x707c80]:0xc2d939});return;}
  if(k==="trijet"){paint(f,{[0x607888]:0x97454e});for(const s of side)f.box(s*w*.052,h*.391,.016*l,.06,.155,l*.625,0xac5158);return;}
  if(k==="mi8"){paint(f,{[0x7a836d]:0x3d8065});for(const s of side)f.box(s*.21,h*.47,.32*l,.06,.23,.75,0xcf6b4c);}
}
function yak18t(f,{size:[w,l,h]}){
  const y=h*.44,cream=0xd8dbd4;
  f.hull([[-.435,.54,y,.54],[-.348,.60,y,.60],[-.22,.674,y,.62],[.05,.69,y,.63],[.24,.43,y+.05,.44],[.47,.09,y+.14,.14]].map(([z,x,cy,r])=>[l*z,x,cy,r]),cream,18);
  f.rod([0,y,-l*.438],[0,y,-l*.446],.49,iron);
  blades(f,0,y,-l*.451,1.16,2,"prop","rubber");f.egg(0,y,-l*.458,.28,.28,.33,cream);
  for(const s of side){
    const a=[s*.67,y+.19,-l*.201],b=[s*.57,y+.86,-l*.113],c=[s*.555,y+.83,l*.101],d=[s*.662,y+.22,l*.148];
    panel(f,[a,b,c,d],"glass");panel(f,[a,b,[0,y+.91,-l*.114],[0,y+.21,-l*.216]],"glass");
    for(const [p,q] of [[a,b],[b,c],[c,d],[[s*.661,y+.207,l*.006],[s*.561,y+.846,l*.006]]])f.rod(p,q,.030,cream);
    f.slab([[0,-l*.118],[s*w*.458,-l*.084],[s*w*.50,-l*.035],[s*w*.481,l*.067],[0,l*.117]],y-.29,.123,cream);
    f.slab([[0,l*.300],[s*w*.190,l*.355],[s*w*.180,l*.431],[0,l*.427]],y+.22,.083,cream);
    for(const [cy,ink] of [[y+.101,blue],[y-.048,0xb64943]])f.box(s*.675,cy,-l*.06,.032,.065,l*.46,ink);
    f.rod([s*.54,y-.35,l*.036],[s*1.38,.277,l*.057],.07,iron);wheel(f,s*1.38,.277,l*.057,.277);
  }
  panel(f,[[-.57,y+.86,-l*.113],[.57,y+.86,-l*.113],[.555,y+.83,l*.101],[-.555,y+.83,l*.101]],cream);
  panel(f,[[-.555,y+.83,l*.101],[.555,y+.83,l*.101],[.662,y+.22,l*.148],[-.662,y+.22,l*.148]],cream);
  fin(f,0,y+.16,l*.278,l*.202,h-y-.16,cream,.43);
  f.rod([0,y-.35,-l*.286],[0,.224,-l*.319],.074,iron);wheel(f,0,.224,-l*.319,.224);
}
export function balticBlade(f,row,k){
  landVehicle(f,row,k);const [w,l,h]=row.size;
  f.box(0,h*.544,-l*.160,w*.46,h*.264,l*.408,0xaa6149);
  f.rod([w*.15,h*.67,-l*.239],[w*.15,h*.905,-l*.239],.054,iron);
}
