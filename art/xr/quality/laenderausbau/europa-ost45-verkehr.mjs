import {blades,fin,plane,wheel} from "../bundesheer/luftfahrt.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {Color} from "three";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {cab,chassis,lamps,fireTruck} from "../bundeswehr/land.mjs";
import {vehicle as rescueVan} from "../liechtenstein/fahrzeuge.mjs";
import {commuter,jet,rotor,trainer} from "../tschechien/luft.mjs";
import {rotary} from "../slowakei/luft.mjs";
import {flags,paint} from "./europa-ost45-wasser.mjs";
import {te33a,georgianKiss,maz203} from "./europa-ost45-nahverkehr.mjs";
const sides=[-1,1],steel=0x707c80,iron=0x3f494a,cream=0xe0dfcf,wood=0x916e4e,olive=0x737c60;
const fleet={BG:0x916648,BY:0xad4f46,EE:0xc97645,LT:0xa24d49,LV:0x607888,MD:0x5d876e,RO:0x67849b,RU:0x6e8c7e,UA:0x52859c,KZ:0x67869a,AM:0x597c8d,AZ:0x63829e,GE:0xaa6655};
function rail(f,row,k){
  if(row.country==="KZ"&&k==="diesel")return te33a(f,row);
  if(row.country==="GE"&&k==="emu")return georgianKiss(f,row);
  if(row.country==="BY"&&k==="bus")return maz203(f,row);
  const [w,l,h]=row.size,col=fleet[row.country],freight=k==="diesel"||k==="electric",double=/Doppelstock|KISS/.test(row.name);
  const road=k==="trolley"||k==="bus",joint=row.name.includes("Gelenk"),modules=joint?(row.country==="RO"?3:2):1;
  const bogies=joint?modules+1:2,deck=h*(road?.24:.27),radius=w*(road?.166:.147);
  for(let j=0;j<bogies;j++){const z=l*(-.34+j*.68/(bogies-1));f.box(0,radius*1.21,z,w*.74,radius*1.28,l*(road?.07:.103),iron);
    for(const s of sides)for(const dz of road?[0]:[-1,1]){const zz=z+dz*l*.037;f.wheel(s*w*(road?.42:.32),radius,zz,radius,w*.14);
      if(!road)f.rod([s*w*.26,radius,zz],[s*w*.29,radius,zz],radius*1.095,steel);}}
  if(k==="diesel"){
    f.box(0,deck,0,w*.94,h*.13,l*.97,col);
    f.box(0,h*.54,l*.068,w*.57,h*.46,l*.72,col);cab(f,w*.88,-l*.29,-l*.10,h*.30,h*.89,.08,col);
    f.box(0,h*.46,-l*.38,w*.6,h*.27,l*.20,col);
    for(const s of sides){
      for(let j=0;j<8;j++)f.box(s*w*.291,h*.61,l*(-.017+j*.054),.032,h*.23,l*.032,iron);
      for(let j=0;j<9;j++)f.rod([s*w*.448,h*.317,l*(-.46+j*.115)],[s*w*.448,h*.505,l*(-.46+j*.115)],w*.011,steel);
      f.rod([s*w*.448,h*.50,-l*.46],[s*w*.448,h*.50,l*.46],w*.011,steel);}
    f.rod([0,h*.73,l*.13],[0,h*.91,l*.13],w*.088,iron);return;
  }
  const top=h*(k==="trolley"?.80:k==="electric"||k==="tram"?.82:.92),zspan=l/modules;
  for(let m=0;m<modules;m++){
    const zc=-l*.50+(m+.5)*zspan,len=zspan*(joint?.963:.996);
    panelBody(f,w*.96,zc-len*.493,zc+len*.493,deck,top-.11,top,len*.012,.06,col);
    f.box(0,top,zc,w*.895,.13,len*.949,cream);
    for(const s of sides){
      f.box(s*w*.477,deck+h*.105,zc,.035,h*.052,len*.90,cream);
      const num=Math.max(4,Math.round(len/(freight?1.75:1.7)));
      for(let j=0;j<num;j++){
        const z=zc+len*(-.43+(j+.5)*.86/num),door=!freight&&[1,Math.floor(num*.63)].includes(j);
        if(door){f.box(s*w*.483,(deck+top)*.49,z,.035,(top-deck)*.88,len*.82/num,iron);
          for(const side of sides)f.box(s*w*.492,(deck+top)*.58,z+side*len*.2/num,.024,(top-deck)*.44,len*.32/num,"glass");}
        else if(freight){if(j<2||j>=num-2)f.box(s*w*.482,top-h*.16,z,.045,h*.20,len*.77/num,"glass");
          else for(let b=0;b<5;b++)f.box(s*w*.485,h*(.51+b*.032),z,.041,h*.014,len*.78/num,iron);}
        else {const levels=double?2:1;for(let b=0;b<levels;b++)f.box(s*w*.482,top-h*(.18+.279*b),z,.032,h*(double?.154:.25),len*.78/num,"glass");}
      }
    }
    for(const s of sides){if(modules>1&&((s<0&&m!==0)||(s>0&&m!==modules-1)))continue;
      if(k==="emu"&&row.country==="KZ"){
        f.box(0,(deck+top)*.49,zc+s*len*.495,w*.41,(top-deck)*.77,.11,iron);
        for(let j=-2;j<=2;j++)f.box(j*w*.062,(deck+top)*.49,zc+s*len*.498,.035,(top-deck)*.74,.10,steel);
        continue;
      }
      for(const x of sides){f.box(x*w*.209,top-h*.159,zc+s*len*.494,w*.37,h*.213,.051,"glass");f.box(x*w*.348,deck+h*.12,zc+s*len*.496,w*.095,.1,.052,"cream");}}
    if(m<modules-1){for(let j=-2;j<=2;j++)f.box(0,(top+deck)/2,zc+zspan*.5+j*.057,w*(.82+Math.abs(j)%2*.04),top-deck,.055,iron);}
  }
  if(k==="electric"||k==="tram"||k==="emu"&&row.country!=="KZ"){
    const z=-l*.21;for(const s of sides){const x=s*w*.13;
      f.rod([x,top+.1,z-l*.06],[x,h*.94,z+l*.025],.04,iron);f.rod([x,h*.94,z+l*.025],[x,h,z-l*.052],.038,iron);}
    f.box(0,h,z-l*.052,w*.59,.04,.068,steel);
  }else if(k==="trolley"){
    for(const s of sides)f.rod([s*w*.19,top+.13,-l*.06],[s*w*.29,h,l*.40],.041,iron);
  }else if(road||double)f.box(0,top+.12,.12*l,w*.60,.24,l*.16,steel);
}
function tractor(f,row){
  const [w,l,h]=row.size,large=row.name.includes("700"),col=large?0xc99949:0xb05444;
  f.box(0,h*.29,0,w*.55,h*.17,l*.91,iron);f.box(0,h*.5,-l*.21,w*(large?.80:.53),h*.31,l*.50,col);
  const r=w*(large?.34:.32);
  for(const s of sides){f.wheel(s*w*.37,r,l*.27,r,w*.24);const small=large?r:r*.65;f.wheel(s*w*.37,small,-l*.31,small,w*.20);f.box(s*w*.36,r*1.95,l*.26,w*.26,.1,l*.37,col);}
  cab(f,w*.62,-l*.008,l*.33,h*.42,h*.96,.09,col);f.box(0,h*.96,l*.16,w*.71,.13,l*.37,cream);
  for(let i=0;i<8;i++)f.box((i-3.5)*w*.055,h*.49,-l*.47,w*.022,h*.19,.045,iron);
  f.rod([w*.22,h*.6,-l*.12],[w*.22,h*.94,-l*.12],w*.027,iron);
}
export function landVehicle(f,row,k){
  if(["trolley","tram","metro","electric","diesel","bus","emu"].includes(k))return rail(f,row,k);
  if(k==="tractor")return tractor(f,row);
  if(k==="medvan"){
    rescueVan(f,{...row,id:"sanbus"});
    if(row.country==="LT"){
      paint(f,{[0xe6d649]:0xc44743,[0x274c80]:0xa74040});
      for(const s of sides){
        f.egg(s*.60,2.63,-row.size[1]*.27,.230,.16,.230,0x476a99);
        f.box(s*.49,1.13,-row.size[1]*.463,.087,.26,.044,0xb84a44);
      }
    }
    return;
  }
  if(k==="fire")return fireTruck(f,{...row,id:row.name.includes("Flugplatz")?"z8":"lf1000"});
  if(k==="ladder")return rescueVan(f,{...row,id:"hubretter"});
  const [w,l,h]=row.size,col=fleet[row.country];
  if(k==="tank"||k==="ifv"||k==="bulldozer"||k==="snowcat"){
    const civilian=k==="bulldozer"||k==="snowcat",ww=w*(civilian?.79:.96),ll=l*(k==="tank"?.68:.86),zz=k==="tank"?l*.10:0;
    const roadWheels=row.name.startsWith("M113")||row.name.startsWith("T-34")?5:row.name.startsWith("BMP-23")?7:6;
    running(f,ww,ll,zz,ww*.111,roadWheels);
    panelBody(f,ww*.91,zz-ll*.50,zz+ll*.49,h*.22,h*.44,h*.49,ll*.16,ll*.09,civilian?col:olive);
    if(civilian){cab(f,ww*.72,-ll*.23,ll*.20,h*.44,h*.9,.18,k==="snowcat"?0xb64b3e:0xc19b54);
      f.box(0,h*.225,-l*.47,w,.45*h,.20,steel,-.14);
      for(const s of sides)f.rod([s*ww*.39,h*.29,-ll*.12],[s*ww*.42,h*.15,-l*.46],.074,steel);
    }else if(row.name.startsWith("M113")){
      panelBody(f,ww*.80,-ll*.37,ll*.46,h*.42,h*.88,h*.90,ll*.16,.04,olive);f.rod([0,h*.88,-ll*.16],[0,h*.99,-ll*.16],ww*.14,iron);
    }else {
      const turY=h*.50;sides.forEach(s=>f.box(s*ww*.444,h*.39,zz,ww*.086,h*.10,ll*.80,olive));
      f.rod([0,turY,zz],[0,h*.84,zz],ww*(k==="tank"?.34:.22),olive,ww*(k==="tank"?.25:.16));
      f.rod([0,h*.70,zz-ll*.095],[0,h*.72,-l*.49],ww*(k==="tank"?.031:.018),iron);
      for(const s of sides){f.rod([s*w*.12,h*.80,zz],[s*w*.12,h*.91,zz],w*.067,olive);f.box(s*w*.14,h*.93,zz,w*.08,h*.048,.14,"glass");}}
    return;
  }
  const mine=k==="minehaul",armor=k==="apc",suv=k==="suv",r=w*(mine?.175:armor?.185:.175);
  const four=armor&&!row.name.includes("Matador");
  const axles=mine&&row.country==="BY"?[-.18,-.18+8/l]:(mine||suv||armor&&!four||row.name.includes("GAZ")||row.name.includes("KAZ")||row.name.includes("5335"))?[-.31,.31]:four?[-.33,-.14,.14,.33]:[-.32,.19,.35];
  chassis(f,w,l,r,axles);
  if(mine&&row.country==="BY"){
    // Two axles with paired tyres on both sides distinguish the 75710.
    for(const s of sides)for(const axle of axles)f.wheel(s*w*.269,r,l*axle,r*.988,w*.13);
  }
  if(armor){
    panelBody(f,w*.92,-l*.49,l*.47,r*.89,h*.64,h*.78,l*.20,l*.11,olive);
    if(!four)cab(f,w*.82,-l*.25,l*.32,h*.47,h*.90,.47,olive);
    for(const s of sides){for(let j=0;j<4;j++)f.box(s*w*.443,h*.66,l*(-.17+j*.113),.045,h*.053,l*.047,"frame");
      f.box(s*w*.23,h*.60,-l*.405,w*.35,h*.10,.06,"glass",-.57);}
    f.rod([0,h*.74,.05*l],[0,h*.96,.05*l],w*.13,olive,w*.094);return;
  }
  if(suv){
    panelBody(f,w*.89,-l*.49,l*.48,r*1.5,h*.53,h*.56,.05,.06,olive);
    cab(f,w*.82,-l*.18,l*.42,h*.49,h*.94,.28,olive);
    for(const s of sides)f.box(s*w*.42,h*.74,l*.23,.044,h*.17,l*.19,"glass");
    f.rod([0,h*.56,l*.45],[0,h*.56,l*.50],r*.88,"rubber");lamps(f,w,h*.43,-l*.49);return;
  }
  const top=mine?h*.79:h*.92,front=-l*.48,rear=mine?-l*.24:-l*.16;
  const first=f.parts.length;cab(f,w*(mine?.36:.88),front,rear,h*(mine?.45:.27),top,.17, mine?0xd4ae57:col);
  if(mine)for(const g of f.parts.slice(first))g.translate(-w*.235,0,0);
  lamps(f,w,h*.37,front);f.box(0,h*.31,front-.04,w*.92,h*.10,.14,steel);
  const bed=mine?-.19*l:rear+.12,mid=(bed+l*.49)/2,depth=l*.49-bed,base=h*(mine?.48:.39);
  if(row.name.includes("608")){f.box(0,h*.36,l*.29,w*.6,h*.11,l*.39,iron);f.rod([0,h*.38,l*.24],[0,h*.43,l*.24],w*.24,steel);return;}
  const tipping=mine||k==="tipper",ink=mine?0xcca044:col;
  f.box(0,base,mid,w*.94,h*.08,depth,iron);
  for(const s of sides){
    f.box(s*w*.442,base+h*.15,mid,w*.067,h*.32,depth,ink,0,0,tipping?-s*.14:0);
    for(let j=0;j<(tipping?5:7);j++)f.box(s*w*.474,base+h*.15,bed+depth*((j+.5)/(tipping?5:7)),w*.038,h*.31,.075,steel);
  }
  for(const z of [bed,l*.485])f.box(0,base+h*.15,z,w*.91,h*.32,.12,ink);
  if(mine){
    f.box(0,h*.91,-l*.25,w*.96,h*.087,l*.39,ink,.09);
    if(row.country==="BY"){
      f.box(0,h*.937,-l*.446,w*.956,h*.049,.12,0xe1e0d4,.09);
      for(const s of sides)f.box(s*w*.391,h*.809,-l*.445,w*.148,h*.048,.13,0x607b9d);
    }
    // The railed service deck and high radiator occupy the full front face.
    f.box(0,h*.463,-l*.36,w*.87,h*.31,l*.19,ink);
    f.box(0,h*.475,-l*.462,w*.57,h*.207,.09,iron);
    for(let j=0;j<13;j++)f.box(w*(j-6)*.041,h*.475,-l*.467,w*.014,h*.195,.05,steel);
    f.box(0,h*.627,-l*.378,w*.97,h*.042,l*.245,steel);
    for(let j=0;j<8;j++)f.box(-w*.379,h*(.27+j*.045),l*(-.499+j*.012),w*.101,h*.016,l*.043,steel);
    for(const s of sides){
      const x=w*(-.379+s*.052);
      f.rod([x,h*.27,-l*.5],[x,h*.63,-l*.397],w*.007,0xc88936);
      for(const xx of [.02,.21,.41])f.rod([s*w*xx,h*.65,-l*.487],[s*w*xx,h*.76,-l*.487],w*.004,ink);
      f.rod([s*w*.01,h*.76,-l*.487],[s*w*.455,h*.76,-l*.487],w*.004,ink);
    }
  }
}
function passengerJet(f,row,kind){
  const [w,l,h]=row.size,tailEngines=kind==="trijet"||row.name.includes("CRJ"),tri=kind==="trijet",body=cream,b=w*(tailEngines?.053:.052),y=h*.39,rad=b*1.02;
  f.hull([[-.5,.08,-.11,.07],[-.47,.56,-.08,.64],[-.41,.95,-.015,.92],[-.32,1,0,1],[.23,1,0,1],[.34,.82,.12,.79],[.455,.25,.47,.29],[.5,.03,.60,.08]].map(([z,x,dy,r])=>[l*z,b*x,y+dy*rad,r*rad]),body,20);
  for(const s of sides){
    panel(f,[[s*b*.06,y+rad*.40,-l*.465],[s*b*.70,y+rad*.37,-l*.449],[s*b*.70,y+rad*.66,-l*.423],[s*b*.08,y+rad*.82,-l*.439]],"glass");
    const n=Math.min(25,Math.floor(l*.57/.82));
    for(let j=0;j<n;j++){const zz=l*(-.318+j*.551/(n-1));f.box(s*b*.992,y+rad*.16,zz,.04,rad*.19,l*.4/n,"glass");}
    f.slab([[s*b*.50,-l*.085],[s*w*.491,l*.151],[s*w*.50,l*.184],[s*w*.40,l*.164],[s*w*.18,l*.087],[s*b*.55,l*.104]],y-rad*.47,w*.008,0xc1c8c7);
    const ex=tailEngines?b*1.15:w*.20,ez=tailEngines?l*.30:-l*.052,ey=tailEngines?y+rad*.18:y-rad*.94;
    f.egg(s*ex,ey,ez,b*.99,b*.99,l*.133,steel);f.rod([s*ex,ey,ez-l*.054],[s*ex,ey,ez-l*.065],b*.37,iron);
    if(!tailEngines)f.box(s*ex,ey+b*.54,ez+l*.015,b*.15,b*.65,l*.065,steel);
    const yy=tailEngines?h*.91:y+rad*.29;
    f.slab([[0,l*.30],[s*w*.18,l*.404],[s*w*.178,l*.447],[0,l*.393]],yy,w*.005,steel);
    wheel(f,s*w*.102,h*.052,l*.06,h*.052);
  }
  fin(f,0,y+rad*.26,l*.28,l*.21,h-y-rad*.26,fleet[row.country],.65);
  if(tri){f.egg(0,y+rad*1.22,l*.351,b*.81,b*.90,l*.19,body);f.rod([0,y+rad*1.24,l*.30],[0,y+rad*1.24,l*.286],b*.34,iron);}
  wheel(f,0,h*.044,-l*.32,h*.044);
}
function historicalPlane(f,row,k){
  const [w,l,h]=row.size,float=k==="floatplane",glider=k==="glider",b=w*(glider?.026:.045),y=h*.47,ink=glider?cream:row.country==="EE"?0xb6a585:0x839386;
  f.hull([[-.47,.11,.12],[-.43,.8,.75],[-.29,1,.95],[.05,.92,.86],[.36,.31,.33],[.48,.09,.10]].map(([z,rr,hh])=>[l*z,b*rr,y,h*(glider?.21:.15)*hh]),ink,14);
  if(float){
    for(const z of [-.131,-.015]){
      f.egg(0,y+h*.164,l*z,b*1.19,h*.061,l*.113,wood);
      f.egg(0,y+h*.178,l*z,b*.95,h*.049,l*.095,iron);
    }
    f.box(0,y+h*.225,-l*.295,b*1.46,h*.339,l*.105,iron);
    for(let j=-3;j<=3;j++)f.box(j*b*.17,y+h*.251,-l*.349,b*.043,h*.23,.027,steel);
  }else f.egg(0,y+h*.14,-l*.16,b*1.67,h*.28,l*.27,"glass");
  if(glider&&row.country==="LT"){
    f.hull([[-.478,.05,.07],[-.448,.63,.68],[-.419,.82,.77]].map(([z,rr,hh])=>[l*z,b*rr,y,h*.21*hh]),0xba503c,16);
    canopyFrame(f,{y:y+h*.14,z:-l*.16,width:b*1.67,height:h*.28,depth:l*.27},[.7],cream);
  }
  for(const s of sides){
    for(const height of glider?[y]:[y-h*.09,y+h*.31]){
      const leading=glider?.09:.155,span=height>y?w*.5:w*(glider?.5:.46);
      f.slab([[s*b*.45,-l*leading],[s*span*.83,-l*(glider?.046:.136)],[s*span,-l*.061],[s*span*.99,l*.047],[s*span*.73,l*.069],[s*b*.36,l*.112]],height,w*.0046,ink);
    }
    if(!glider){for(const x of float?[.126,.278,.427]:[.23,.40])for(const zz of [-.085,.052])f.rod([s*w*x,y-h*.07,l*zz],[s*w*(x+.01),y+h*.315,l*(zz-.02)],w*.0038,wood);
      f.rod([s*w*.23,y-h*.08,l*.05],[s*w*.41,y+h*.30,-l*.10],w*.0019,steel);}
    f.slab([[0,l*.325],[s*w*(glider?.105:.18),l*.355],[s*w*(glider?.11:.19),l*.42],[0,l*.437]],y+.02,w*.005,ink);
    if(float){const first=f.parts.length;f.hull([[-l*.39,.04,.46,.08],[-l*.30,b*.35,.42,.25],[l*.17,b*.29,.41,.24],[l*.28,.04,.5,.06]],0x888d87,10);f.parts[first].translate(s*w*.11,0,0);
      for(const zz of [-.20,.10])f.rod([s*b*.6,y,l*zz],[s*w*.11,.55,l*zz],w*.0043,steel);
      f.egg(s*w*.433,y-h*.183,l*.015,w*.025,h*.177,l*.116,0x857e64);
      for(const z of [-.025,.057])f.rod([s*w*.432,y-h*.080,l*z],[s*w*.433,y-h*.157,l*z],w*.0025,steel);
    }
    else if(!glider)wheel(f,s*w*.101,h*.067,-l*.14,h*.067);
    if(glider&&row.country==="LT"){
      f.box(s*w*.219,y+w*.006+h*.055,l*.001,w*.110,h*.108,.058,0x9d553c);
      seam(f,[[s*b*.92,y,-l*.31],[s*b*.989,y,-l*.238],[s*b*.946,y,-l*.182]],.018,0xba503c);
    }
  }
  fin(f,0,y,l*.29,l*.19,glider?h*.49:h*.32,ink,.36);
  if(float){f.egg(0,h*.13,l*.393,b*.77,h*.20,l*.12,0x857e64);
    f.rod([0,y,l*.384],[0,h*.18,l*.396],w*.0049,steel);}
  if(glider)wheel(f,0,h*.072,-l*.02,h*.072);else blades(f,0,y,-l*.475,w*.107,row.name.includes("Po-2")?2:4,"prop",iron);
}
function soim(f,{size:[w,l,h]}){
  const navy=0x264777,gold=0xedae28,orange=0xd85a32,y=1.55,rad=.63,rings=[
    [-.478,.018,.10],[-.414,.51,.59],[-.287,.91,.93],[-.138,1,1],[.088,.93,.88],[.292,.66,.62],[.462,.40,.44]];
  const shell=[];
  for(const [z,r,rh] of rings){
    const ring=[];
    for(let i=0;i<20;i++){const a=Math.PI*i/10;ring.push([rad*r*Math.sin(a),y+rad*rh*Math.cos(a),z*l]);}
    shell.push(ring);
  }
  for(let j=0;j<shell.length-1;j++)for(let i=0;i<20;i++){
    const q=(i+1)%20;
    const above=Math.cos((i+.5)*Math.PI/10);
    const ink=j<1?orange:j<4&&above>.47?orange:j<4&&above>-.20?gold:navy;
    panel(f,[shell[j][i],shell[j][q],shell[j+1][q],shell[j+1][i]],ink);
  }
  panel(f,shell.at(-1),iron);
  const cz=-l*.198;
  f.egg(0,y+.480,cz,.96,.83,l*.311,"glass");
  canopyFrame(f,{y:y+.48,z:cz,width:.96,height:.83,depth:l*.311},[-.38,.30,.76],orange);
  for(const side of sides){
    const sz=side*w;
    f.slab([[side*.43,-l*.124],[sz*.48,-l*.016],[sz*.5,l*.014],[sz*.47,l*.061],[side*.43,l*.123]],y-.15,.095,navy);
    f.slab([[side*.43,-l*.125],[sz*.48,-l*.017],[sz*.485,-l*.005],[side*.43,-l*.092]],y-.054,.015,orange);
    f.slab([[side*.19,l*.291],[sz*.196,l*.386],[sz*.202,l*.419],[side*.14,l*.444]],y+.042,.078,navy);
    // Flat lateral intakes follow the body under the rear seat, just ahead of the wing.
    f.egg(side*.57,y,-l*.012,.46,.60,l*.32,navy);
    f.egg(side*.575,y,-l*.150,.395,.51,.058,iron);
    f.rod([side*w*.113,y-.08,l*.046],[side*w*.144,.307,l*.054],.061,metalPaint);
    wheel(f,side*w*.145,.248,l*.053,.248);
  }
  fin(f,0,y+.15,l*.224,l*.205,h-y-.15,navy,.46);
  for(const side of sides)for(const [radius,ink,offset] of [[.246,orange,.050],[.166,gold,.055],[.078,navy,.061]]){
    f.rod([side*offset,2.85,l*.343],[side*(offset+.005),2.85,l*.343],radius,ink);
  }
  f.rod([0,y,-l*.475],[0,y,-l*.50],.036,metalPaint,.013);
  f.rod([0,y-.25,-l*.287],[0,.22,-l*.272],.048,metalPaint);wheel(f,0,.185,-l*.272,.185);
}
const metalPaint=0x949b95;

function iar80(f,{size:[w,l,h]}){
  const y=h*.47,green=0x66705b,light=0xc8ae78,r=.66;
  const stations=[[-.370,.95,1],[-.245,1,1],[-.085,.91,.93],[.101,.75,.78],[.288,.465,.52],[.469,.147,.22]];
  f.hull(stations.map(([z,width,height])=>[z*l,width*r,y,height*r]),green,18);
  f.rod([0,y,-l*.432],[0,y,-l*.369],r*.97,light,r*.99);
  f.rod([0,y,-l*.433],[0,y,-l*.436],r*.76,iron);
  f.rod([0,y,-l*.429],[0,y,-l*.486],r*.51,light,r*.071);
  blades(f,0,y,-l*.435,w*.133,3,"prop",iron);
  f.egg(0,y+.476,l*.048,.79,.64,l*.154,"glass");
  canopyFrame(f,{y:y+.476,z:l*.048,width:.79,height:.64,depth:l*.154},[-.55,.68],green);
  for(const s of sides){
    f.slab([[s*.56,-l*.19],[s*w*.38,-l*.143],[s*w*.497,-l*.054],[s*w*.499,l*.022],[s*w*.378,l*.078],[s*.50,l*.102]],y-.29,.097,green);
    f.slab([[s*.13,l*.304],[s*w*.169,l*.346],[s*w*.182,l*.399],[s*w*.156,l*.445],[s*.13,l*.457]],y+.039,.065,green);
    f.rod([s*w*.106,y-.30,-l*.098],[s*w*.154,.318,-l*.13],.072,steel);
    wheel(f,s*w*.154,.303,-l*.13,.303);
  }
  f.hull([[l*.225,r*.56,y,r*.613],[l*.270,r*.509,y,r*.562]],light,18);
  for(const side of sides){
    const face=(dz,dy)=>{
      const z=l*.160+dz,along=(z/l-.101)/(.288-.101);
      const radiusX=r*(.75-.285*along),radiusY=r*(.78-.26*along);
      return [side*(radiusX*Math.sqrt(Math.max(.01,1-(dy/radiusY)**2))+.016),y+dy,z];
    };
    // Four flared arms lie on the curved fuselage skin ahead of the pale band.
    for(let j=0;j<4;j++){const a=j*Math.PI/2,rot=(u,v)=>face(u*Math.cos(a)-v*Math.sin(a),u*Math.sin(a)+v*Math.cos(a));
      panel(f,[[0,-.063],[.157,-.070],[.265,-.119],[.265,.119],[.157,.070],[0,.063]].map(([u,v])=>rot(u,v)),0xc7a14e);}
    const disk=[];for(let i=0;i<16;i++)disk.push(face(.066*Math.cos(i*Math.PI/8),.066*Math.sin(i*Math.PI/8)));
    panel(f,disk.map(([x,yy,z])=>[x+side*.014,yy,z]),0x365471);
  }
  const points=[[0,0],[.041*l,h*.44],[.080*l,h*.51],[.132*l,h*.493],[.165*l,h*.179],[.165*l,.02]];
  for(const side of sides)panel(f,points.map(([z,yy])=>[side*.036,y+yy,l*.299+z]),green);
  for(let i=0;i<points.length;i++){
    const [z1,y1]=points[i],[z2,y2]=points[(i+1)%points.length];
    panel(f,[[-.036,y+y1,l*.299+z1],[.036,y+y1,l*.299+z1],[.036,y+y2,l*.299+z2],[-.036,y+y2,l*.299+z2]],green);
  }
  f.rod([0,y-.16,l*.393],[0,.12,l*.401],.038,steel);wheel(f,0,.106,l*.399,.106);
}

export function aircraft(f,row,k){
  const mark=()=>{},[w,l,h]=row.size;
  if(["airliner","regional","trijet"].includes(k))return passengerJet(f,row,k);
  if(["biplane","floatplane","glider"].includes(k))return historicalPlane(f,row,k);
  if(k==="mi8")return rotor(f,{...row,id:"mi171"},mark);
  if(k==="mi2")return rotary(f,{...row,id:"mi2"});
  if(k==="fastjet"){
    const y=h*.36,b=w*.085;
    f.hull([[-.5,.03,.05],[-.42,.49,.55],[-.24,.87,.97],[.02,1,1],[.22,.92,.84],[.44,.59,.55]].map(([z,x,r])=>[z*l,b*x,y,h*.135*r]),0x929b8b,16);
    f.egg(0,y+h*.117,-l*.212,b*1.09,h*.187,l*.167,"glass");
    canopyFrame(f,{y:y+h*.117,z:-l*.212,width:b*1.09,height:h*.187,depth:l*.167},[-.44,.73],0x67725f);
    for(const s of sides){
      f.egg(s*b*.65,y,-l*.01,b*.90,h*.20,l*.51,0x78877a);
      f.egg(s*b*.69,y,-l*.222,b*.63,h*.157,l*.029,iron);
      if(row.country==="RO")f.egg(s*b*.725,y,-l*.234,b*.53,h*.14,l*.014,0xaa5748);
      f.slab([[s*b*.58,-l*.131],[s*w*.497,l*.101],[s*w*.484,l*.155],[s*b*.59,l*.122]],y+h*.055,w*.012,0x929b8b);
      f.slab([[0,l*.281],[s*w*.201,l*.416],[s*w*.192,l*.452],[0,l*.389]],y+h*.035,w*.007,0x929b8b);
      f.rod([s*b*.40,y+h*.018,l*.329],[s*b*.40,y+h*.027,l*.448],b*.396,steel,b*.355);
      f.rod([s*b*.40,y+h*.027,l*.448],[s*b*.40,y+h*.027,l*.452],b*.291,iron);
      f.rod([s*b*.78,y-.11,l*.054],[s*w*.14,h*.061,l*.065],.040,steel);
      wheel(f,s*w*.14,h*.055,l*.065,h*.055);
    }
    fin(f,0,y+h*.03,l*.21,l*.241,h*.57,0x829183,.54);
    f.rod([0,y-.17,-l*.246],[0,h*.052,-l*.263],.043,steel);wheel(f,0,h*.047,-l*.263,h*.047);
    if(row.country==="RO")f.rod([0,y,-l*.495],[0,y,-l*.555],.036,iron,.014);
    const c=new Color();
    for(const g of f.parts){const colours=g.getAttribute("color"),pos=g.getAttribute("position");
      const original=c.fromBufferAttribute(colours,0).getHex();
      if(![0x929b8b,0x78877a,0x829183].includes(original))continue;
      for(let i=0;i<pos.count;i++){const z=pos.getZ(i)/l,x=pos.getX(i)/w,yy=pos.getY(i);
        c.setHex(yy<y-h*.074?0x7a9ba8:Math.sin(38*z+x*10)>.16?0x6d765f:0x8b8779);
        colours.setXYZ(i,c.r,c.g,c.b);}}
    return;
  }
  if(k==="jettrain")return row.country==="RO"?soim(f,row):jet(f,{...row,id:"albatros"},mark);
  if(k==="trainer"){
    if(row.name.includes("IAR 80"))return iar80(f,row);
    trainer(f,row,mark,row.name.includes("PC-9")?3:2);
    return;
  }
  if(k==="turboprop")return commuter(f,row,mark,row.name.includes("ATR")?6:4,cream);
  if(k==="light"){
    plane(f,{...row,family:"highprop"},mark);
    if(row.country==="LT"){
      paint(f,{[0x586049]:0xcf8040,[0x778168]:0xca793d});
      for(const s of sides){f.rod([s*w*.045,h*.39,-l*.045],[s*w*.34,h*.71,-l*.095],.048,0x98623d);}
    }
    return;
  }
  if(k==="heavyjet")return plane(f,{...row,family:"fan"},mark,4,null,[.195,.34]);
  if(k==="overwing"){
    plane(f,{...row,family:"fan"},mark,4,null,[]);for(const s of sides){
      const x=s*w*.105,y=h*.65,z=-l*.067;f.egg(x,y,z,w*.079,h*.23,l*.224,steel);
      f.rod([x,y,z-l*.093],[x,y,z-l*.106],w*.031,iron);}
    return;
  }
  if(k==="balloon"){
    const inks=flags[row.country];
    for(let i=0;i<16;i++){
      const a=i*Math.PI/8;f.egg(Math.sin(a)*w*.236,h*.625,Math.cos(a)*l*.236,w*.53,h*.735,l*.53,inks[Math.floor(i/3)%inks.length]);
      f.rod([Math.sin(a)*w*.17,h*.345,Math.cos(a)*l*.17],[Math.sin(a)*w*.06,h*.121,Math.cos(a)*l*.06],w*.0017,wood);
    }
    f.box(0,h*.073,0,w*.119,h*.114,l*.108,wood);f.box(0,h*.177,0,w*.069,h*.048,l*.06,iron);return;
  }
  throw Error("Unknown aircraft profile: "+k);
}

