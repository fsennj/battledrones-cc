import {Color} from "three";
import {arlan} from "./kasachstan-aussenformen5.mjs";
import {aibar,qonaev} from "./kasachstan-bauform5.mjs";
import {hull,rails,bridge,mast} from "../kroatien/jadran.mjs";
import {vessel as tender} from "../albanien/schiffe.mjs";
import {equipment as support} from "../griechenland/ausruestung.mjs";
import {person as rescue} from "../liechtenstein/figuren.mjs";
import {person as field} from "../slowakei/standort.mjs";
import {vehicle as emergency} from "../liechtenstein/fahrzeuge.mjs";
import {borjomiFire,yerevanFire} from "./europa-ost45-feuerwehr.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {atlas} from "../bundeswehr/luft.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
import {jet,rotor} from "../tschechien/luft.mjs";
import {rotary} from "../ungarn/luft.mjs";
import {plane,blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {seam,panel} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],ivory=0xdedfd5,steel=0x6a797d,frame=0x495458;
const palette={RU:[0x626c55,0xc3b589,0x637376],GE:[0x686d57,0xad997e,0x805f44],AM:[0x757157,0xb78f80,0x776f66],AZ:[0x79765b,0xc8b598,0x648384],KZ:[0x757861,0xbcb9a4,0x4c7993]};
function paint(f,old,newInk){
  const key=new Color(),next=new Color(newInk);
  for(const p of f.parts){const a=p.attributes.color;if(!old.includes(key.fromBufferAttribute(a,0).getHex()))continue;
    for(let i=0;i<a.count;i++)a.setXYZ(i,next.r,next.g,next.b);}
}
function star(f,x,y,z,r,ink){
  const points=Array.from({length:10},(_,i)=>{const a=i*Math.PI/5-Math.PI/2,k=r*(i%2?.43:1);return [x+Math.cos(a)*k,z+Math.sin(a)*k];});
  f.slab(points,y,.012,ink);
}
function insignia(country){return (f,x,y,z,r)=>{
  if(country==="KZ"||country==="RU"){star(f,x,y,z,r,country==="KZ"?0xccad58:ivory);star(f,x,y+.014,z,r*.79,0xb55749);return;}
  const inks=country==="AZ"?[0xb64842,0x5c9872,0x539bc1]:[0xa95145,0x566a94,0xd99b58];
  inks.forEach((ink,j)=>f.rod([x,y+j*.012,z],[x,y+.012+j*.012,z],r*(1-j*.31),ink));
};}
function vessel(f,row){
  const {id,size:[w,l,h]}=row;
  if(id==="sevan"){tender(f,{...row,id:"rescue-boat"});return;}
  const ice=id==="krasin",small=id==="corvette",coast=id==="ochamchire",patrol=id==="aibar";
  const d=h*(ice?.26:small?.32:.24),rings=hull(f,w,l,d);
  const c=ice?0x373934:coast||small?ivory:0x8a9ba1;
  paint(f,[0x738385],c);
  for(const s of sides){const lip=rings.map(r=>r[s<0?0:1]);if(small)seam(f,lip,.042,frame);else rails(f,lip,ice?1:.70,ice?.09:.05);}
  if(small){
    f.box(0,d+.08,-.3,w*.72,.24,.72,ivory);
    for(const s of sides){panel(f,[[0,d+.19,-.98],[s*w*.36,d+.18,-.9],[s*w*.334,d+.62,-.68],[0,d+.65,-.73]],"glass");f.egg(s*.37,d+.17,.36,.42,.31,.44,steel);}
    f.box(0,d+.12,l*.48,.39,.52,.31,frame);f.box(0,.22,l*.51,.11,.43,.16,frame);return;
  }
  if(ice){
    for(const [i,b,z,dep] of [[0,.81,-.05,.68],[1,.70,-.078,.53],[2,.55,-.129,.31]]){
      f.box(0,d+h*(.049+i*.083),l*z,w*b,h*.089,l*dep,ivory);
      for(const s of sides)for(let j=0;j<11;j++)f.box(s*(w*b/2+.04),d+h*(.058+i*.083),l*(z+dep*(j/12-.423)),.14,.77,.86,frame);}
    bridge(f,0,d+h*.251,-l*.212,w*.62,l*.104,h*.068);
    f.rod([0,d+h*.22,.048*l],[0,d+h*.48,.056*l],w*.089,0xb89962,w*.086);
    f.rod([0,d+h*.46,.056*l],[0,d+h*.50,.058*l],w*.09,0x41453f);
    for(const z of [-.33,.31]){mast(f,0,d+h*.09,z*l,h*.67);for(const s of sides)f.rod([s*w*.30,d+h*.09,l*(z+.08)],[0,d+h*.61,l*z],.054,frame);}
    for(const s of sides)for(const j of [0,1])f.egg(s*w*.356,d+h*.193,l*(.043+j*.117),w*.12,h*.048,l*.104,ivory);
    return;
  }
  const z=patrol?-l*.075:-l*.04;
  f.box(0,d+h*.063,z,w*.72,h*.126,l*.43,c);
  bridge(f,0,d+h*.128,z-l*.052,w*.75,l*(id==="tufan"?.20:.24),h*.145);
  if(coast)paint(f,[0x738385],ivory);
  mast(f,0,d+h*.273,z+l*.038,h*.39);
  for(const s of sides){
    for(let i=0;i<5;i++)f.box(s*w*.366,d+h*.067,z+l*(-.142+i*.066),.07,h*.041,l*.033,"glass");
    if(coast){const x=s*w*.472;panel(f,[[x,d,-l*.224],[x,d,-l*.19],[s*w*.387,d*.48,-l*.152],[s*w*.387,d*.48,-l*.183]],0xb84b42);}
    if(id==="tufan")f.box(s*w*.235,d+.12,l*.339,.10,.06,l*.126,ivory);
    else f.egg(s*w*.28,d+.31,l*.232,w*.19,.63,l*.095,frame);}
}
function armour(f,row){
  const {id,country,size:[w,l,h]}=row,ink=palette[country][0];
  if(id==="waldbrand")return borjomiFire(f,row);
  if(id==="pumper")return yerevanFire(f,row);
  if(id==="leiter"||id==="ambulanz"){
    emergency(f,{...row,id:id==="leiter"?"hubretter":"sanbus"});return;
  }
  if(id==="kamaz"||id==="service"){
    const cargo=id==="kamaz",wheelR=.51,back=cargo?-.18*l:-.13*l;
    chassis(f,w,l,wheelR,cargo?[-.31,.183,.348]:[-.30,.31]);
    cab(f,w*.92,-l*.46,back,.96,h*.86,.24,ink);lamps(f,w,1.10,-l*.46);
    f.box(0,.90,-l*.469,w,.22,.18,steel);
    const start=back+.12,end=l*.47,mid=(start+end)/2;
    f.box(0,1.27,mid,w*.96,.17,end-start,frame);
    if(cargo){for(const s of sides){f.box(s*w*.47,1.73,mid,.11,.87,end-start,ink);for(let j=0;j<8;j++)f.box(s*w*.493,1.72,start+.14+(end-start-.28)*j/7,.07,.81,.068,0x49553e);}
      for(const z of [start,end])f.box(0,1.74,z,w*.94,.87,.09,ink);
    }else{f.box(0,2.10,mid,w*.91,1.65,end-start,0x849081);for(const s of sides)for(let j=0;j<3;j++){const z=start+(j+.5)*(end-start)/3;f.box(s*w*.46,2.12,z,.044,1.16,(end-start)*.27,frame);f.box(s*w*.475,2.13,z,.035,1.05,(end-start)*.255,0x90998d);}}
    return;
  }
  if(id==="btr82"){
    chassis(f,w,l,.55,[-.331,-.123,.133,.34]);panelBody(f,w*.96,-l*.49,l*.48,.64,1.54,1.88,1.37,.29,ink);
    for(const s of sides){for(let j=0;j<3;j++)f.box(s*w*.419,1.64,l*(-.19+j*.17),.11,.135,.31,frame);
      f.box(s*.435,1.51,-l*.351,.65,.29,.087,"glass",-.51);seam(f,[[s*w*.40,1.14,-l*.28],[s*w*.48,1.17,.08*l],[s*w*.44,1.14,l*.29]],.062,ink);}
    f.rod([0,1.84,.22],[0,2.38,.26],.56,ink,.37);f.rod([0,2.24,-.06],[0,2.25,-2.02],.046,frame);return;
  }
  const med=id==="didgori",bot=1.05,top=h*.83;
  chassis(f,w,l,.55,[-.30,.30]);panelBody(f,w*.91,-l*.46,l*.46,.84,1.27,1.46,.45,.16,ink);
  panelBody(f,w*.79,-l*.461,-l*.19,1.19,1.64,1.79,.29,.14,ink);
  cab(f,w*.84,-l*.213,l*.34,bot,top,.49,ink);
  if(med){f.box(0,top-.02,l*.204,w*.83,.72,l*.48,ink);for(const s of sides){f.box(s*w*.423,top,l*.16,.04,.43,.47,ivory);f.box(s*w*.437,top,l*.16,.024,.31,.10,0xb34b48);f.box(s*w*.439,top,l*.16,.026,.10,.31,0xb34b48);}}
  for(const s of sides){for(const z of [-l*.30,l*.30]){f.box(s*w*.438,1.27,z,.42,.13,l*.213,ink);for(const end of [-1,1])f.box(s*w*.437,1.13,z+end*l*.113,.41,.12,.25,ink,end*.72);}
    for(let j=0;j<2;j++){const z=(j*.16-.032)*l;f.box(s*w*.427,top-.24,z,.045,.38,l*.114,"glass");f.box(s*w*.428,top-.56,z+.26,.04,.065,.13,"metal");}}
  lamps(f,w,1.23,-l*.46);
}
function air(f,row){
  const {id,country,size:[w,l,h]}=row,m=insignia(country);
  switch(id){
    case "atlas":return atlas(f,row,m);
    case "c295":return plane(f,{...row,family:"fourprop"},m,6,0x8e9798,[.205]);
    case "il76":plane(f,{...row,family:"fan"},m,4,null,[.197,.351]);
      for(const s of sides)for(let j=0;j<3;j++)f.egg(s*(.49+j*.35),h*.358,-l*(.465-j*.007),.59,.45,.29,"glass");
      return;
    case "mi8":rotor(f,{...row,id:"mi171"},()=>{});paint(f,[0x7a836d],0xe0dfd2);for(const s of sides)f.box(s*1.51,2.03,.25,.055,.17,4.97,0x537991);return;
    case "h145":{
      rotary(f,{...row,id:"h145"},()=>{});paint(f,[0x63705e],0xc84e47);
      // Five-blade D3 head replaces the four blades and their separate tips and cuffs.
      f.parts.splice(-12);blades(f,0,1.32+.84+.65,0,w/2,5,"main","rubber");return;
    }
    case "l39":return jet(f,{...row,id:"albatros"},m);
    case "cessna":{
      const yy=1.34;
      f.hull([[-2.88,.24,yy,.22],[-2.17,.48,yy,.36],[-1.07,.55,yy+.1,.59],[.40,.53,yy+.12,.61],[2.71,.09,yy+.24,.11]],ivory,12);
      for(const s of sides){panel(f,[[0,1.36,-1.71],[s*.51,1.39,-1.35],[s*.49,1.97,-.71],[0,1.98,-.84]],"glass");
        f.box(s*.535,1.66,-.26,.061,.52,.78,"glass");f.slab([[0,-1],[s*w*.488,-.83],[s*w*.50,-.60],[s*w*.485,.28],[0,.35]],2.05,.12,ivory);
        f.rod([s*.41,1.03,-.22],[s*w*.34,2.04,-.38],.036,ivory);f.slab([[0,2.15],[s*1.75,2.59],[s*1.65,2.98],[0,2.75]],1.63,.059,ivory);wheel(f,s*.91,.19,.11,.19);
        f.box(s*.528,1.28,.10,.028,.066,1.6,0x587a97);}
      fin(f,0,1.6,1.85,1.11,1.02,ivory,.48);wheel(f,0,.15,-1.92,.15);blades(f,0,yy,-2.91,1.07,2,"prop","rubber");return;
    }
    case "su30":{
      const ink=0x8899a7,y=2.40;f.hull([[-l*.51,.07,y,.10],[-.38*l,.48,y,.40],[-l*.235,.87,y,.72],[-l*.05,1.17,y,.80],[l*.19,1.30,y,.65],[l*.39,.65,y,.42],[l*.49,.14,y,.18]],ink,18);
      const c={y:3.05,z:-l*.223,width:1.29,height:.99,depth:l*.258};f.egg(0,c.y,c.z,c.width,c.height,c.depth,"glass");canopyFrame(f,c,[-.14,.66],ink);
      for(const s of sides){
        const x=s*.99;f.egg(x,2.12,.96,1.25,1.57,l*.62,ink);f.box(x,1.89,-l*.173,1.11,.65,.13,frame,-.15);
        f.rod([x,2.12,l*.28],[x,2.14,l*.416],.57,"metal",.48);f.rod([x,2.14,l*.415],[x,2.14,l*.420],.40,"rubber");
        f.slab([[s*.59,-l*.22],[s*w*.128,-l*.08],[s*w*.488,l*.13],[s*w*.493,l*.213],[s*1.01,l*.19]],2.44,.14,ink);
        f.slab([[s*.72,-l*.216],[s*w*.224,-l*.13],[s*w*.206,-l*.086],[s*.85,-l*.107]],2.51,.091,ink);
        f.slab([[s*.72,l*.238],[s*w*.244,l*.355],[s*w*.217,l*.437],[s*.91,l*.390]],2.44,.097,ink);
        fin(f,0,0,0,3.39,2.78,ink,.55);f.parts.at(-1).rotateZ(-s*.065).translate(s*1.27,2.60,l*.153);
        wheel(f,s*1.61,.34,l*.073,.34);}
      m(f,w*.32,2.60,l*.115,.42);wheel(f,0,.28,-l*.30,.28);return;
    }
    case "be200":{
      const y=2.75;f.hull([[-l*.48,.12,y,.19],[-.41*l,.86,y,.74],[-l*.32,1.45,y,1.38],[-l*.13,1.76,y,1.64],[l*.14,1.69,y,1.57],[l*.35,.88,y+.41,.79],[l*.49,.16,y+.74,.19]],ivory,16);
      for(const s of sides){
        panel(f,[[0,y+.69,-l*.413],[s*1.04,y+.63,-l*.373],[s*1.24,y+1.24,-l*.317],[0,y+1.38,-l*.344]],"glass");
        f.slab([[s*.8,-l*.112],[s*w*.471,l*.01],[s*w*.499,l*.051],[s*w*.481,l*.098],[s*1.13,l*.10]],y+1.30,.21,ivory);
        const x=s*2.28,ey=y+2.28;f.egg(x,ey,.54,1.88,1.97,5.6,ivory);f.rod([x,ey,-1.93],[x,ey,-2.1],.78,frame);
        f.rod([s*w*.417,y+1.31,.98],[s*w*.421,y-.12,1.03],.13,"metal");f.egg(s*w*.421,y-.33,1.03,.61,.59,3.21,0xb85246);
        f.slab([[0,l*.325],[s*w*.191,l*.411],[s*w*.179,l*.467],[0,l*.407]],h*.84,.12,ivory);
        f.box(s*1.70,y+.09,-.31,.05,.18,l*.37,0xb15546);
        for(let j=0;j<6;j++)f.egg(s*1.66,y+.57,l*(-.225+j*.057),.13,.40,.37,"glass");}
      fin(f,0,y+.51,l*.267,l*.207,h*.55,ivory,.58);return;
    }
  }
}
function site(f,row){
  const {id,country,size:[w,d,h]}=row,[ink,wall,roof]=palette[country];
  const hall=id==="halle",eave=h*(hall?.72:.61);
  f.box(0,eave/2,0,w,eave,d,wall);gable(f,0,0,w,d,eave,h-eave,roof,wall);
  for(const a of sides){
    const x=a*(w*.503);for(let i=0;i<(hall?6:4);i++)opening(f,x,eave*(hall?.74:.54),d*((i+.5)/(hall?6:4)-.5),hall?1.81:1.10,hall?.85:1.49,-a*Math.PI/2);
    for(const z of [-d*.487,d*.487])f.box(a*w*.489,eave*.5,z,.26,eave,.31,ivory);
  }
  if(hall){
    for(let i=0;i<4;i++){const x=(i-1.5)*w*.22;
      f.box(x,eave*.455,-d*.51,w*.212,eave*.9,.16,country==="AM"?0xac514c:roof);
      f.box(x,eave*.663,-d*.518,w*.184,eave*.18,.061,"glass");
      for(let j=0;j<5;j++)f.box(x,eave*(.12+j*.097),-d*.520,w*.195,.042,.039,steel);}
    if(country==="AM"||country==="AZ"){f.box(w*.35,1.53,d*.536,w*.22,3.06,d*.22,wall);f.box(w*.35,3.09,d*.536,w*.23,.17,d*.231,roof);}
  }else{
    for(const a of sides){opening(f,a*w*.32,eave*.55,-d*.505,1.29,1.56);opening(f,a*w*.19,eave*.55,d*.505,1.25,1.56,Math.PI);}
    f.box(0,eave*.32,-d*.509,1.44,eave*.64,.17,ink);f.box(.47,eave*.32,-d*.526,.13,.05,.055,"metal");
    if(country==="GE"){f.box(0,3.0,-d*.63,w*.89,.20,d*.32,roof,-.10);f.box(0,.15,-d*.63,w*.88,.30,d*.31,wall);
      for(let j=-2;j<=2;j++)f.box(j*w*.201,1.58,-d*.766,.15,2.91,.15,roof);}
    else if(country==="KZ"){f.box(0,1.29,-d*.59,2.78,2.58,d*.22,wall);f.box(0,2.66,-d*.59,3.0,.22,d*.25,roof);f.box(0,1.09,-d*.708,1.27,2.18,.14,ink);}
    else {f.box(0,eave*.76,-d*.551,w*.264,.17,d*.123,roof);for(const a of sides)f.box(a*w*.117,eave*.37,-d*.606,.15,eave*.74,.15,ivory);}
  }
}
function people(f,row){
  if(row.id==="technik")field(f,{id:"mechanik"});
  else if(row.country==="KZ")figure(f,{family:"pilot"});
  else if(row.country==="GE"||row.country==="AM")rescue(f,{id:"bergretter"});
  else {field(f,{id:"mechanik"});for(const a of sides)f.box(a*.10,1.22,-.147,.117,.37,.09,0xd1814e,0,0,a*.12);}
  const stripes={RU:[ivory,0x536d95,0xb35249],GE:[ivory,0xba5a51,ivory],AM:[0xb65a4e,0x596a93,0xcf995b],AZ:[0x6f9ba5,0xb55858,0x609374],KZ:[0x56a0aa,0xbfac63,0x56a0aa]}[row.country];
  stripes.forEach((ink,j)=>f.box(.273,1.302-j*.014,.014,.019,.014,.071,ink));
}
import {marauder} from "./aserbaidschan-nacharbeit5.mjs";
import {doblo,shikhStation} from "./aserbaidschan-rettung5.mjs";
import {tufan} from "./aserbaidschan-see-luft5.mjs";

export function build(f,row){
  if(row.country==="AZ"){
    const local={marauder,ambulanz:doblo,station:shikhStation,tufan}[row.id];
    if(local)return local(f,row);
  }
  if(row.country==="KZ"&&row.id==="arlan")return arlan(f,row);
  if(row.country==="KZ"&&row.id==="aibar")return aibar(f,row);
  if(row.country==="KZ"&&row.id==="station")return qonaev(f,row);
  switch(row.category){
    case "Radfahrzeuge":return armour(f,row);
    case "Flugzeuge":case "Hubschrauber":return air(f,row);
    case "Wasserfahrzeuge":return vessel(f,row);
    case "Gebäude":return site(f,row);
    case "Figuren":return people(f,row);
    case "Geräte und Systeme":return support(f,{id:({trage:"litter",pumpe:"pump",treppe:"stairs",strom:"powercart",licht:"floodlight"})[row.id]});
    default:throw Error("Unknown category "+row.category);
  }
}
