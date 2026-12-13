import {ameco,schoolGate} from "./china-zivilbauten.mjs";
import {reliefTruck} from "./china-hilfstransport.mjs";
import {icebreaker} from "./xuelong.mjs";
import {malteseSwimmer} from "./europa-klein45-malta-werkstatt.mjs";
import {policeLivery} from "./europa-klein45-zypern.mjs";
import {Color,TorusGeometry} from "three";
import {plane,fin,blades,wheel,helicopter} from "../bundesheer/luftfahrt.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {dingo} from "../bundesheer/dingo.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {tracked} from "../bundesheer/fahrzeuge.mjs";
import {atlas} from "../bundeswehr/luft.mjs";
import {luxDrawing,luxFinish} from "./west45-luxemburg.mjs";
import {chassis,cab,lamps,wolf} from "../bundeswehr/land.mjs";
import {aircraft as italianJet,rotorcraft} from "../italien/luft.mjs";
import {armour} from "../italien/land.mjs";
import {jets} from "../polen/luft.mjs";
import {tracked as leopard} from "../polen/land.mjs";
import {rotary as airbus} from "../ungarn/luft.mjs";
import {rotary as bell} from "../slowenien/luft.mjs";
import {aircraft as waterBomber} from "../kroatien/luft.mjs";
import {hull,rails,bridge,mast} from "../kroatien/jadran.mjs";
import {building as mediterranean} from "../kroatien/zgrade.mjs";
import {building as aegean} from "../griechenland/bauten.mjs";
import {vessel as sub} from "../griechenland/marine.mjs";
import {person as uniform} from "../serbien/ljudi.mjs";
import {person as field} from "../slowakei/standort.mjs";
import {person as emergency} from "../liechtenstein/figuren.mjs";
import {vehicle as emergencyVehicle} from "../liechtenstein/fahrzeuge.mjs";
import {wheeled as utility} from "../tschechien/land.mjs";
import {gable,shell,opening,gate} from "../tschechien/standort.mjs";

const sides=[-1,1],white=0xe3e7e4,blue=0x305783,red=0xb23b3e,yellow=0xe2b446;
const stripes={LU:[red,white,0x75b7d5],MT:[white,red],PT:[0x35725b,red],ES:[red,yellow,red],CY:[white,0xbe834f,white],CN:[red,0xe7bb4c,red]};
const alias=(row,id)=>({...row,id});
function paint(f,replacements){
  const color=new Color();
  for(const part of f.parts){
    const attr=part.getAttribute("color"),target=replacements[color.fromBufferAttribute(attr,0).getHex()];
    if(target===undefined)continue;
    color.setHex(target);
    for(let j=0;j<attr.count;j++)attr.setXYZ(j,color.r,color.g,color.b);
  }
}
function wingMark(country){
  return (f,x,y,z,r)=>{
    if(country==="PT"){
      f.rod([x,y,z],[x,y+.008,z],r,white);
      for(let i=0;i<4;i++){
        const offset=f.parts.length;
        f.slab([[-r*.14,0],[-r*.14,r*.36],[-r*.37,r*.69],[r*.37,r*.69],[r*.14,r*.36],[r*.14,0]],0,.009,red);
        f.parts[offset].rotateY(i*Math.PI/2).translate(x,y+.011,z);
      }
    }else if(country==="ES"){
      for(const [i,ink] of [red,yellow,red].entries())f.rod([x,y+i*.011,z],[x,y+(i+1)*.011,z],r*(1-i/3),ink);
    }else if(country==="CN"){
      f.box(x,y+.025,z,r*2.6,.031,r*.39,red);
      const points=Array.from({length:10},(_,i)=>{const t=i*Math.PI/5,k=(i%2?.42:1)*r;return [x+k*Math.sin(t),z-k*Math.cos(t)]});
      f.slab(points,y+.041,.013,red);
    }else{
      const inks=stripes[country];
      for(const [i,ink] of inks.entries())f.box(x,y+.014,z+r*((i+.5)/inks.length-.5),r*1.45,.024,r/inks.length,ink);
    }
  };
}
function railDeck(f,w,l,level,z,colour){
  f.box(0,level,z,w,.14,l,colour);
  for(const s of sides){
    f.box(s*w*.42,level+.083,z,.12,.020,l*.85,white);
    for(let i=-2;i<=2;i++)f.box(0,level+.086,z+i*l*.142,.12,.018,l*.069,white);
  }
}
function outerShip(f,row){
  if(row.id==="xuelong")return icebreaker(f,row);
  const {id,size:[w,l,h]}=row,big=id==="juancarlos",hospital=id==="peace";
  const cy=id==="patrol",colour=hospital?white:cy?0x354f73:0x78868c,d=h*(big?.33:.235);
  const rings=hull(f,w,l,d);
  paint(f,{[0x738385]:colour,[0x606e70]:0x5c686c});
  for(const s of sides)rails(f,rings.map(r=>r[s<0?0:1]),big?.98:.79,big?.084:.057);
  if(big){
    const y=d*1.23;
    railDeck(f,w*.97,l*.745,y,l*.108,0x666f73);
    const ramp=[[-.48,y+2.8],[-.435,y+2.35],[-.39,y+1.52],[-.335,y+.61],[-.262,y]];
    for(let i=1;i<ramp.length;i++){
      const [a,b]=ramp.slice(i-1,i+1);
      panel(f,[[-w*.44,a[1],a[0]*l],[w*.34,a[1],a[0]*l],[w*.34,b[1],b[0]*l],[-w*.44,b[1],b[0]*l]],0x666f73);
      for(const s of sides)panel(f,[[s*w*(s<0?.44:.34),a[1],a[0]*l],[s*w*(s<0?.44:.34),b[1],b[0]*l],[s*w*(s<0?.44:.34),y-1.8,b[0]*l],[s*w*(s<0?.44:.34),y-1.8,a[0]*l]],colour);
    }
    const x=w*.307;
    f.box(x,y+2,1.2,w*.29,4,l*.37,colour);
    bridge(f,x,y+4,-l*.061,w*.31,l*.13,4.1);
    for(const z of [-.043,.115]){f.box(x,y+7.3,l*z,w*.17,7.1,l*.052,colour);mast(f,x,y+10.4,l*z,11);}
    for(let i=0;i<5;i++)f.part(new TorusGeometry(4.0,.10,5,28),white,-w*.21,y+.094,l*(-.18+i*.132),Math.PI/2);
    return;
  }
  const z=-l*(cy?.024:.094),pw=w*(cy?.69:.82);
  const decks=cy?1:hospital?4:2,bh=cy?.82:hospital?2.34:1.7;
  let top=d*1.025;
  for(let j=0;j<decks;j++){
    const width=pw*(1-j*.041),length=l*((hospital?.53:.38)-j*.021);
    f.box(0,top+bh*.5,z,width,bh,length,hospital||cy?white:colour);
    for(const s of sides)for(let n=0;n<(cy?4:12);n++)f.box(s*width*.504,top+bh*.57,z+length*(-.44+n*.88/(cy?3:11)),.094,bh*.38,Math.min(1.53,length*.053),"glass");
    top+=bh;
  }
  const from=f.parts.length;
  bridge(f,0,top,z-l*.049,pw*1.04,l*.172,bh*1.08);
  if(hospital||cy){const slice={parts:f.parts.slice(from)};paint(slice,{[0x738385]:white});}
  if(id==="p71"){
    f.box(0,top+bh+1.42,z,w*.258,2.91,l*.077,0x78868c);
    mast(f,0,top+bh+2.84,z,h*.24);
    for(const side of sides){
      f.egg(side*w*.329,d+bh*.56,l*.095,w*.169,bh*.73,l*.111,0x565e61);
      f.rod([side*w*.347,d+bh,l*.087],[side*w*.414,d+bh*1.66,l*.081],.091,white);
    }
  }else mast(f,0,top+bh,z,h*.34);
  if(!cy){
    f.box(0,top+bh*1.05,z+l*.13,w*.26,bh*2.11,l*.055,colour);
    f.box(0,top+bh*2.12,z+l*.13,w*.263,.23,l*.058,0x333c40);
    railDeck(f,w*.79,l*.272,d*1.017,l*.326,0x607070);
    if(hospital)for(const s of sides){
      f.box(s*w*.495,d*.47,l*.16,.14,2.19,6.6,red);f.box(s*w*.497,d*.47,l*.16,.17,6.59,2.21,red);
      f.box(s*pw*.506,d*1.025+bh*1.38,z,.13,1.98,5.95,red);f.box(s*pw*.509,d*1.025+bh*1.38,z,.17,5.96,1.99,red);
    }
  }
}
function shortBoat(f,{id,size:[w,l]}){
  const closed=id==="defenderboat",h=.81,rings=hull(f,w*.90,l,h);
  for(const s of sides){
    const edge=rings.map(r=>r[s<0?0:1]);seam(f,edge,.18,closed?0x89969b:0x555d62);
    if(closed)seam(f,edge.map(([x,y,z])=>[x+s*.15,y-.073,z]),.083,0x393e40);
    rails(f,edge.slice(0,4),.37,.029);
    f.box(s*.28,.67,l*.45,.29,.65,.34,"frame");
    f.egg(s*.28,.78,l*.475,.30,.42,.30,"dark");
  }
  if(closed){
    bridge(f,0,.79,-l*.047,w*.70,l*.385,1.18);
    for(const s of sides){
      f.box(s*w*.362,1.38,-l*.023,.053,1.14,l*.089,0x3d474a);
      f.box(s*w*.378,1.65,l*.077,.047,.446,l*.074,"glass");
    }
    f.egg(0,2.21,-l*.04,.56,.30,.77,white);f.rod([0,2.11,-.24],[0,2.93,-.23],.025,"metal");
  }
  else{f.box(0,1.02,-.12,.84,.69,.68,"cream");f.box(0,1.58,-.35,.83,.46,.053,"glass",.19);}
  const x=w*.32,z=l*(closed?.41:.28),height=closed?1.20:2.02;seam(f,[[-x,.84,z],[-x,height,z],[x,height,z],[x,.84,z]],.058,"metal");
  if(!closed)f.box(0,2.11,z,.67,.093,.15,white);
}
function commuter(f,row){
  const {id,country,size:[w,l,h]}=row,high=id==="islander",b=w*(high?.046:.052),y=h*.46,depth=h*.165,ink=country==="MT"?0xd8dfde:0xe6e6da,wy=y+depth*(high?.94:-.61);
  f.hull([[-l*.50,b*.09,y,.08],[-l*.43,b*.52,y,depth*.59],[-l*.32,b*.92,y,depth],[-l*.21,b,y,depth*1.10],[l*.17,b*.94,y,depth],[l*.34,b*.48,y+depth*.17,depth*.52],[l*.489,.074,y+depth*.53,.094]],ink,high?8:18);
  for(const s of sides){
    panel(f,[[0,y+depth*.59,-l*.404],[s*b*.74,y+depth*.43,-l*.376],[s*b*.77,y+depth,-l*.276],[0,y+depth*1.04,-l*.28]],"glass");
    const outer=s*w*.5;
    f.slab([[s*b*.48,-l*.132],[outer,-l*(high?.125:.02)],[outer,l*.095],[s*b*.47,l*.142]],wy,.104,ink);
    for(let j=0;j<7;j++)f.egg(s*b*.96,y+depth*.30,l*(-.24+j*.058),.066,depth*.54,l*.036,"glass");
    const ex=s*w*.193,ey=wy-.19;
    f.egg(ex,ey,-l*.057,b*.82,b*.86,l*.256,ink);
    blades(f,ex,ey,-l*.18,b*.99,high?3:4,"prop","rubber");
    f.rod([ex,ey,-l*.17],[ex,ey,-l*.206],b*.18,"metal",.029);
    f.rod([ex,ey-.08,.17],[ex,.29,l*.075],.07,"metal");wheel(f,ex,.26,l*.075,.26);
    f.slab([[0,l*.30],[s*w*.166,l*.376],[s*w*.156,l*.447],[0,l*.429]],high?y+depth*.53:h*.91,.076,ink);
    for(let j=0;j<2;j++)f.box(s*b*.978,y-depth*(.19+j*.19),0,.035,.065,l*.48,j?red:blue);
  }
  fin(f,0,y+depth*.30,l*.24,l*.244,h-y-depth*.31,ink,.52);
  wheel(f,0,.19,-l*.322,.19);wingMark(country)(f,w*.35,wy+.124,l*.015,.36);
}
function amphibian(f,row){
  const [w,l,h]=row.size,ink=white;
  f.hull([[-l*.5,.12,h*.26,.16],[-l*.461,.83,h*.27,.81],[-l*.355,1.51,h*.263,1.56],[-l*.215,1.81,h*.266,1.85],[l*.045,1.83,h*.265,1.77],[l*.241,1.29,h*.33,1.26],[l*.449,.29,h*.421,.37]],ink,14);
  for(const s of sides){
    panel(f,[[0,h*.304,-l*.45],[s*1.08,h*.295,-l*.411],[s*1.42,h*.376,-l*.333],[0,h*.397,-l*.352]],"glass");
    for(let j=0;j<9;j++)f.egg(s*1.76,h*.291,l*(-.274+j*.058),.107,.41,.39,"glass");
    f.slab([[0,-l*.11],[s*w*.47,-l*.068],[s*w*.499,-l*.01],[s*w*.49,l*.071],[0,l*.123]],h*.447,.29,ink);
    for(const ratio of [.186,.346]){const x=s*w*ratio;f.egg(x,h*.437,-l*.059,1.29,1.48,4.96,ink);blades(f,x,h*.438,-l*.126,2.04,6,"prop","rubber");f.egg(x,h*.438,-l*.128,.67,.67,.63,0xaa4743);}
    const x=s*w*.414;
    f.rod([x,h*.45,-.56],[x,h*.285,-.41],.115,"metal");f.egg(x,h*.255,-.23,.78,.75,3.36,0xa13b3a);
    panel(f,[[0,.07,-l*.13],[s*1.52,1.32,-l*.2],[s*1.51,1.51,l*.13],[0,.29,l*.13]],0xae4341);
    f.slab([[0,l*.31],[s*w*.21,l*.391],[s*w*.187,l*.463],[0,l*.427]],h*.91,.135,ink);
  }
  fin(f,0,h*.431,l*.197,l*.282,h*.55,ink,.62);wingMark("CN")(f,w*.365,h*.447+.306,.72,.71);
}
function transportTruck(f,row){
  const {id,size:[w,l,h]}=row,container=id==="mlst",ink=container?0x687065:0x62735b;
  chassis(f,w,l,.51,container?[-.32,-.16,.21,.36]:[-.33,.21,.36]);
  cab(f,w*.94,-l*.48,-l*.237,1.06,2.70,.24,ink);lamps(f,w*.93,1.17,-l*.484);
  const z=l*.137,d=l*.65,bottom=1.25;
  f.box(0,bottom,z,w,.21,d,0x525a53);
  f.box(0,(bottom+h)*.5,z,w*.96,h-bottom,d,container?0x737667:0x6c7664);
  for(const s of sides)for(let i=0;i<16;i++)f.box(s*w*.483,(bottom+h)*.51,z+d*(-.47+i*.062),.05,h-bottom-.12,container?.08:.042,ink);
  f.box(0,h+.02,z,w*.986,.071,d*1.01,ink);for(const s of sides)f.box(s*w*.253,(bottom+h)*.50,z+d*.503,w*.459,h-bottom-.10,.064,ink);
}
function limousine(f,{size:[w,l]}){
  const ink=0x282e31,chrome=0xb4b8b6;
  for(const s of sides)for(const z of [-l*.306,l*.31])f.wheel(s*w*.43,.38,z,.378,.225);
  f.box(0,.64,0,w*.94,.62,l*.938,ink);
  f.box(0,.99,-l*.31,w*.934,.21,l*.34,ink,-.025);
  f.box(0,1.0,l*.351,w*.940,.21,l*.237,ink,.027);
  const a=-l*.237,b=-l*.131,c=l*.207,d=l*.293;
  f.box(0,1.12,l*.044,w*.92,.31,l*.501,ink);
  for(const s of sides){
    const side=[[s*w*.46,1.21,a],[s*w*.397,1.64,b],[s*w*.397,1.64,c],[s*w*.46,1.21,d]];
    panel(f,side,"glass");seam(f,[...side,side[0]],.024,chrome);
    for(const z of [-.42,.31,.85])f.rod([s*w*.46,1.21,z],[s*w*.397,1.64,z],.029,ink);
    for(const z of [-.53,.91])f.box(s*w*.475,1.06,z,.036,.055,.245,chrome);
    f.box(s*w*.476,.67,0,.039,.047,l*.876,chrome);
    for(const dx of [.33,.425])f.egg(s*w*dx,.91,-l*.472,.137,.137,.083,"cream");
  }
  for(const [lo,hi] of [[a,b],[d,c]])panel(f,[[-w*.46,1.21,lo],[w*.46,1.21,lo],[w*.397,1.64,hi],[-w*.397,1.64,hi]],"glass");
  f.box(0,1.664,(b+c)/2,w*.814,.09,c-b,ink);
  f.box(0,1.718,.59,w*.49,.026,.72,0x101719);
  f.box(0,.813,-l*.475,w*.57,.49,.10,chrome);
  for(let j=-8;j<=8;j++)f.box(w*.029*j,.812,-l*.484,.028,.424,.025,0x343d41);
  f.box(0,.521,-l*.484,w*.94,.10,.13,chrome);
  f.box(0,1.109,-l*.402,.044,.043,.243,red);
}
function pickup(f,row){
  const {size:[w,l]}=row;
  utility(f,alias(row,"hilux"));paint(f,{[0x59664e]:0xb44236,[0x657150]:0xb44236});
  f.box(0,1.31,l*.256,w*.70,.77,l*.26,0xca4a36);
  f.rod([-.34,1.69,l*.251],[.34,1.69,l*.251],.305,0x3e4a4a);
  for(let j=-3;j<=3;j++)f.part(new TorusGeometry(.272,.045,6,16),yellow,j*.082,1.69,l*.251,0,Math.PI/2);
}
function type99(f,row){
  const w=row.size[0],green=0x607352,shade=0x475448,light=0x81916b;
  running(f,w*.98,6.58,.24,.53,6);
  panelBody(f,w*.96,-3.64,3.74,.66,1.47,1.66,.96,.19,green);
  for(const s of sides){
    for(let j=0;j<7;j++){
      const z=-2.86+j*.98;
      f.box(s*w*.483,1.17,z,.12,.65,.949,j%3===1?light:green);
      f.box(s*w*.491,.82,z,.118,.13,.917,shade);
      if(j%2===0)f.box(s*w*.504,1.23,z-.13,.032,.248,.56,shade);
    }
    f.box(s*1.49,1.52,-3.02,.34,.20,.55,shade);
    f.rod([s*1.48,1.56,-3.30],[s*1.48,1.56,-3.35],.10,0xe4d8b7);
    for(let j=0;j<9;j++)f.box(s*.79,1.673,2.12+j*.147,.92,.041,.061,shade);
  }
  const outline=[[-.43,-1.92],[-1.22,-1.38],[-1.48,-.49],[-1.43,1.69],[-1.18,1.98],[1.18,1.98],[1.43,1.69],[1.48,-.49],[1.22,-1.38],[.43,-1.92]];
  const ring=(p,y,k)=>p.map(([x,z])=>[x*k,y,z*k]);
  const a=ring(outline,1.66,.83),b=ring(outline,2.02,1),c=ring(outline,2.43,.88);
  for(let i=0;i<outline.length;i++){const j=(i+1)%outline.length;panel(f,[a[i],a[j],b[j],b[i]],shade);panel(f,[b[i],b[j],c[j],c[i]],i%3?green:light);}
  panel(f,c,green);
  for(const s of sides){
    f.rod([s*.66,2.43,.12],[s*.66,2.53,.12],.317,shade);
    f.rod([s*.66,2.53,.12],[s*.66,2.55,.12],.287,green);
    f.box(s*.94,2.49,-.59,.31,.15,.29,shade);
    f.box(s*.94,2.497,-.751,.242,.079,.021,"glass");
    for(let j=0;j<5;j++)f.box(s*1.414,2.08,-.42+j*.422,.11,.24,.38,j%2?green:shade);
  }
  f.rod([0,2.115,-1.38],[0,2.116,-2.20],.198,shade,.148);
  f.rod([0,2.116,-2.18],[0,2.12,-6.59],.117,green,.083);
  f.rod([0,2.12,-3.74],[0,2.12,-4.26],.151,shade);
  f.box(0,2.311,1.85,2.35,.20,.32,shade);
}
function z20(f,row){
  helicopter(f,{...row,family:"hawk"});
  f.parts=f.parts.filter(g=>g.userData.joint!=="mainRotor");
  const [diam,,h]=row.size;blades(f,0,h*.945,0,diam/2,5,"main","rubber");
  paint(f,{[0x586158]:0x4f5e54});
  for(const s of sides){
    f.box(s*1.19,1.82,1.43,.034,.091,.33,red);
    f.egg(s*1.21,1.82,1.43,.024,.122,.122,red);
    f.rod([s*.72,2.88,.44],[s*.78,3.16,1.56],.216,0x576258);
  }
}
function aircraft(f,row){
  const {id,country}=row,mark=wingMark(country);
  switch(id){
    case "z20":return z20(f,row);
    case "a400":{atlas(f,row,mark);if(row.country==="LU")luxFinish(f,row);return;}
    case "piper":return plane(f,{...row,family:"highprop"},mark);
    case "h145":airbus(f,alias(row,"h145"),mark);paint(f,{[0x63705e]:0x6e7f89});return;
    case "aw139":{
      rotorcraft(f,alias(row,"hh139"));paint(f,{[0x586b67]:country==="MT"?0x747c78:0xe1e7e4});
      const stripe=country==="MT"?0xaf4543:0x3a6091;
      for(const s of sides)f.box(s*1.07,1.57,.22,.047,.095,3.84,stripe);
      f.rod([1.00,2.57,-.59],[1.45,2.59,-.59],.10,"metal");
      f.egg(1.44,2.52,-.59,.25,.27,.49,"grey");if(country==="CY")policeLivery(f,id);return;
    }
    case "kingair":case "islander":return commuter(f,row);
    case "c295":return plane(f,{...row,family:"fourprop"},mark,6,0x999e98,[.205]);
    case "f16":return jets(f,alias(row,"f16"),mark,false);
    case "kc390":return plane(f,{...row,family:"fan"},mark);
    case "uh60":return helicopter(f,{...row,family:"hawk"});
    case "typhoon":return italianJet(f,alias(row,"f2000"),mark);
    case "cl415":waterBomber(f,row);for(const s of sides)mark(f,s*10.28,4.78,.03,.53);return;
    case "bell412":bell(f,alias(row,"bell412"),()=>{});if(country==="CY")policeLivery(f,id);else paint(f,{[0x667559]:0xe1e4df,[0x777957]:0xe1e4df,[0x916d59]:0x365783});return;
    case "y20":return plane(f,{...row,family:"fan"},mark,0,undefined,[.18,.335]);
    case "ag600":return amphibian(f,row);
    case "j10":{
      const [w,l,h]=row.size,bw=w*.086,y=h*.34;
      f.hull([[-l*.5,.045,y,.047],[-l*.376,bw*.66,y,.39],[-l*.227,bw,y,.64],[l*.031,bw,y,.70],[l*.303,bw*.83,y,.66],[l*.464,bw*.67,y,.49]],0x929ba2,18);
      f.egg(0,y+.51,-l*.218,bw*1.40,.88,l*.188,0x677f8a);
      f.rod([0,y,l*.365],[0,y,l*.47],bw*.62,"metal",bw*.57);f.rod([0,y,l*.469],[0,y,l*.473],bw*.47,"rubber");
      for(const s of sides){
        f.slab([[s*bw*.5,-l*.105],[s*w*.5,l*.225],[s*w*.478,l*.293],[s*bw*.51,l*.309]],y-.13,.13,0x929ba2);
        f.slab([[s*bw*.58,-l*.267],[s*w*.226,-l*.137],[s*w*.20,-l*.110],[s*bw*.54,-l*.156]],y+.12,.082,0x929ba2);
        f.rod([s*bw*.57,y-.33,.47],[s*1.18,.33,1.13],.086,"metal");wheel(f,s*1.18,.31,1.13,.31);
      }
      f.hull([[-l*.227,.53,y-.52,.33],[-l*.122,.68,y-.42,.45],[l*.146,.63,y-.30,.42]],0x899398,10);f.box(0,y-.52,-l*.229,.84,.42,.068,"frame");
      fin(f,0,y+.38,l*.175,l*.266,h-y-.38,0x929ba2,.58);wheel(f,0,.225,-3.84,.225);mark(f,w*.326,y+.018,l*.187,.31);return;
    }
    default:throw Error("Unbekanntes Fluggerät "+id);
  }
}
function emergencyDoctor(f){
  uniform(f,{id:"mornar"});
  f.parts=f.parts.filter(p=>{p.computeBoundingBox();return p.boundingBox.max.y<1.676||p.userData.joint==="head";});
  paint(f,{[0x30445b]:0xd9e4df,[0xc0a466]:0xd9e4df});
  f.hull([[.788,.236,0,.156],[1.125,.212,0,.161],[1.354,.220,0,.152],[1.409,.133,0,.104]],white,16);f.parts.at(-1).rotateX(-Math.PI/2);
  for(const side of sides){
    panel(f,[[side*.07,1.394,-.100],[side*.139,1.34,-.122],[side*.038,1.161,-.164],[0,1.205,-.158]],0xd0d7d4);
    f.box(side*.132,.978,-.124,.133,.106,.043,white);
  }
  f.box(-.103,1.28,-.133,.106,.07,.031,0xb7c8c8);
}
function personnel(f,row){
  const {id,country}=row;
  if(id==="rescue"&&country==="MT")return malteseSwimmer(f);
  if(id==="sailor"&&country==="MT"){
    emergency(f,{id:"flugretter"});paint(f,{[0xd9d350]:0x3f505f,[0xe0dbbc]:0xc7c5b6});
    for(const side of sides)f.egg(side*.113,1.228,-.145,.115,.278,.119,0xd17b42);
  }
  else if(id==="medic"&&country==="CN")emergencyDoctor(f);
  else if(id==="sailor"||id==="guard"){
    uniform(f,{id:id==="sailor"?"mornar":"garda"});
    if(country==="CN"){
      if(id==="guard")paint(f,{[0x578ba2]:0x536b56,[0x30445b]:0x48584c});
      else paint(f,{[0x30445b]:white});
    }
  }else if(id==="diver"){
    emergency(f,{id:"atemschutz"});paint(f,{[0x354857]:0x303a3b,[0xd1b967]:0x404f51});
    for(const s of sides)f.slab([[s*.135-.046,-.076],[s*.135+.046,-.076],[s*.135+.091,-.47],[s*.135-.091,-.47]],.018,.043,0x354c4f);
  }else if(["rescue","rescuer","firefighter"].includes(id)){
    emergency(f,{id:id==="firefighter"?"feuerwehr":"flugretter"});
    if(id!=="firefighter")for(const s of sides)f.egg(s*.104,1.23,-.15,.105,.269,.091,0xd37c3c);
  }else field(f,{id:({pilot:"pilot",infantry:"strelec",technician:"mechanik",medic:"zdravotnik"})[id]});
  const inks=stripes[country];for(const [i,c] of inks.entries())f.box(.261,1.314-i*.046/inks.length,0,.027,.047/inks.length,.077,c);
}
function coastalTower(f){
  const stone=0xd4bc8a;
  shell(f,8.4,8.7,9.3,stone);
  for(const s of sides)for(const t of sides){
    f.box(s*3.69,4.79,t*3.81,.91,9.58,1.02,0xc9b08b);
    f.box(s*3.86,9.14,t*3.97,1.62,1.94,1.64,stone);
  }
  for(const y of [2.63,5.52,8.06])for(const sx of [-2.18,2.18])opening(f,sx,y,-4.41,.69,1.00);
  gate(f,0,-4.42,1.4,2.26);
  for(const s of sides){f.box(s*4.11,9.69,0,.27,.84,8.84,stone);f.box(0,9.69,s*4.27,8.47,.84,.26,stone);}
  f.box(0,9.27,0,8.70,.28,8.97,0xc1ad8e);
  f.rod([2.5,9.35,2.77],[2.5,12,2.77],.063,"metal");
}
function lookout(f){
  for(const s of sides)for(const t of sides)f.rod([s*2.01,0,t*2.01],[s*1.6,9.1,t*1.60],.16,"wood");
  for(const s of sides)for(let j=0;j<3;j++){
    const y=j*2.96,a=1.99-j*.132,b=a-.132;
    for(const t of sides){
      f.rod([s*a,y,t*a],[s*b,y+2.96,-t*b],.092,"wood");
      f.rod([t*a,y,s*a],[-t*b,y+2.96,s*b],.092,"wood");
    }
  }
  f.box(0,9.12,0,5.0,.27,5.0,"wood");f.box(0,10.18,0,3.63,1.97,3.63,0x788367);
  for(const s of sides)for(let j=-1;j<=1;j++){opening(f,j*.97,10.43,s*1.84,.81,.78,s<0?0:Math.PI);opening(f,s*1.84,10.43,j*.97,.81,.78,-s*Math.PI/2);}
  gable(f,0,0,4.29,4.29,11.24,.92,0x6f7970);
  for(const s of sides)for(const t of sides)rails(f,[[s*2.39,9.23,t*2.39],[s*2.39,9.23,0]],.81,.036);
  for(const s of sides)f.rod([s*.32,.19,-2],[s*.32,9.18,-1.68],.054,"metal");
  for(let j=1;j<24;j++)f.box(0,j*.38,-2+j*.013,.71,.052,.068,"metal");
}
function building(f,row){
  const {id,country}=row;
  if(id==="tower")return coastalTower(f);
  if(id==="lookout")return lookout(f);
  if(id==="courtyard")return schoolGate(f);
  if(country==="CN"&&id==="hangar")return ameco(f,row);
  if(id==="arcade")return mediterranean(f,{id:"skola"});
  aegean(f,row);
  if(country==="LU")paint(f,{[0xa56449]:0x636d74,[0xb27358]:0x62696b,[0xaf7657]:0x696f71,[0x995e46]:0x5c646b,[0xa65f45]:0x606b76});
  if(id==="academy")for(let j=-9;j<=9;j++)for(let k=0;k<2;k++)f.box(j*1.31,1.09+k*.16,-5.12,1.24,.14,.08,(j+k)%2===0?blue:0xd7e5e2);
  if(id==="boathouse"&&country==="MT")paint(f,{[0xe2decc]:0xcebb92,[0x466a7f]:0x527468});
  if(id==="boathouse"&&country==="CY")paint(f,{[0xe2decc]:0xe2cfad,[0x466a7f]:0x637667});
}
import {spanishDrawing,spanishFinish} from "./west45-espana.mjs";
import {portugueseDrawing,portugueseFinish} from "./west45-portugal.mjs";
export function build(f,row){
  if(row.country==="LU"&&luxDrawing(f,row))return;
  if(row.country==="PT"){if(portugueseDrawing(f,row))return;southernBase(f,row);return portugueseFinish(f,row);}
  if(row.country==="ES"){if(spanishDrawing(f,row))return;southernBase(f,row);return spanishFinish(f,row);}
  return southernBase(f,row);
}
function southernBase(f,row){
  if(row.category==="Figuren")return personnel(f,row);
  if(row.category==="Gebäude")return building(f,row);
  if(["Flugzeuge","Hubschrauber"].includes(row.category))return aircraft(f,row);
  if(row.category==="Wasserfahrzeuge"){
    if(["defenderboat","rib"].includes(row.id))return shortBoat(f,row);
    if(["tridente","isaac"].includes(row.id)){
      sub(f,{...row,id:"papanikolis"});
      if(row.id==="isaac")f.slab([[-.82,-15],[-3.42,-11.5],[-3.23,-10.2],[-.40,-11.1],[.40,-11.1],[3.23,-10.2],[3.42,-11.5],[.82,-15]],9.27,.16,0x424c50);
      return;
    }
    return outerShip(f,row);
  }
  switch(row.id){
    case "type99":return type99(f,row);
    case "dingo":return dingo(f,{...row,family:"dingo"});
    case "cargo":return row.country==="CN"?reliefTruck(f,row):transportTruck(f,row);
    case "mlst":return transportTruck(f,row);
    case "landrover":return utility(f,alias(row,"defender"));
    case "ambulance":return emergencyVehicle(f,alias(row,"sanbus"));
    case "pandur":return utility(f,alias(row,"pandur"));
    case "leopardo":return leopard(f,alias(row,"leopard"));
    case "pizarro":return tracked(f,{...row,family:"ifv"});
    case "centauro":return armour(f,row);
    case "firepickup":return pickup(f,row);
    case "utility":return wolf(f,row);
    case "hongqi":return limousine(f,row);
    default:throw Error("Unbekanntes Außenmodell "+row.country+"/"+row.id);
  }
}
