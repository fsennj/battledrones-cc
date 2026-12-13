import {CylinderGeometry,TorusGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";
import {gate,gable,opening,crossSection} from "../tschechien/standort.mjs";
import {person as rescue} from "../liechtenstein/figuren.mjs";
import {person as naval} from "../serbien/ljudi.mjs";
import {equipment as rescueKit} from "../liechtenstein/geraete.mjs";
import {equipment as apronKit} from "../griechenland/ausruestung.mjs";
import {site} from "../slowakei/standort.mjs";
import {building as greekBuilding} from "../griechenland/bauten.mjs";
import {flags,paint} from "./europa-ost45-wasser.mjs";
const sides=[-1,1],iron=0x485158,steel=0x818c8c,slate=0x657073,wood=0x886645,darkWood=0x664b38,stone=0xa59b87,brick=0xad7157,cream=0xe0d5b8;
const stoneByCountry={BG:0xac8e75,BY:0xb86b57,EE:0xb3ab94,LT:0xa35745,LV:0x9e6350,MD:0xb9ab8b,RO:0xc5b499,RU:0x975b4b,UA:0xad6653,KZ:0xc1a171,AM:0x9f8378,AZ:0xbda98c,GE:0x9c978a};
function drum(f,x,z,base,height,lo,hi,sides,ink){f.part(new CylinderGeometry(hi,lo,height,sides,1,false),ink,x,base+height*.5,z);}
function torus(f,x,y,z,r,t,ink,angle=0){f.part(new TorusGeometry(r,t,8,24),ink,x,y,z,angle);}
function tower(f,row,kind){
  const [w,l,h]=row.size,co=row.country,ink=stoneByCountry[co],round=["LT","EE","LV","AZ"].includes(co)&&kind==="keep",svan=co==="GE",base=round?.77:.83;
  if(round){
    const r=w*.475,n=co==="LT"?8:32,body=co==="AZ"?h*.98:h*.74;
    drum(f,0,l*(co==="AZ"?-.17:0),0,body,r,r*.97,n,ink);
    const zc=co==="AZ"?-l*.17:0;
    const bands=co==="AZ"?18:co==="LV"?3:4;
    for(let j=0;j<bands;j++){
      const y=body*(co==="AZ"?.51+j*.47/bands:.07+.83*j/bands);
      drum(f,0,zc,y,body*(co==="AZ"?.015:.012),r*(co==="AZ"?1.027:1.008),r*(co==="AZ"?1.027:1.008),n,ink);
    }
    if(co==="AZ"){
      f.slab([[-w*.42,zc],[-w*.17,l*.48],[w*.09,l*.48],[w*.35,zc]],0,body,ink);
      for(let j=0;j<8;j++)f.box(-w*.049,body*(.10+j*.112),zc-r,.085*w,h*.036,.16,iron);
      for(let j=0;j<18;j++){
        const y=body*(.51+j*.47/18);
        f.slab([[-w*.425,zc],[-w*.176,l*.482],[w*.094,l*.482],[w*.356,zc]],y,body*.012,0xb19877);
      }
    }
    else {
      if(co!=="LT")for(let j=0;j<(co==="LV"?7:12);j++){const a=j*Math.PI*2/(co==="LV"?7:12);
        for(const yy of [.31,.59]){if(co==="LV"&&(j+Math.round(yy*10))%3===0)continue;
          f.box(Math.sin(a)*r*.986,h*yy,Math.cos(a)*r*.986,w*(co==="LV"?.04:.053),h*.064,.10,iron,0,a);}}
      if(co==="EE"){
        drum(f,0,zc,body,h*.043,r*1.006,r*1.006,32,stone);
        for(let j=0;j<32;j++){const a=j*Math.PI/16;f.rod([r*.944*Math.sin(a),body+h*.045,zc+r*.944*Math.cos(a)],[r*.944*Math.sin(a),body+h*.104,zc+r*.944*Math.cos(a)],w*.003,iron);}
        torus(f,0,body+h*.106,zc,r*.944,w*.003,iron,Math.PI/2);
        f.box(-w*.10,h*.837,zc+l*.14,w*.44,h*.105,l*.21,0x6f7775);
      }else if(co==="LV"){
        drum(f,0,0,0,h*.117,r*1.012,r*1.006,32,0x968c76);
        for(let j=0;j<3;j++)drum(f,0,0,h*(.011+j*.036),h*.008,r*1.013,r*1.012,32,0xa79b80);
        drum(f,0,zc,body,h*.19,r*1.045,r*.045,28,0x697760);
        for(let j=0;j<29;j++){const a=j*Math.PI*2/29;f.box(Math.sin(a)*r,h*.714,Math.cos(a)*r,w*.041,h*.022,w*.032,0xb58267,0,a);}
        f.rod([0,h*.916,0],[0,h*.963,0],w*.006,iron);
      }
      else {
        drum(f,0,zc,body,h*.065,r*1.035,r*1.035,n,ink);
        drum(f,0,zc,0,h*.166,r*1.01,r*.998,n,0x857c6b);
        for(const yy of [.26,.48,.697])for(let j=0;j<8;j++){
          const a=(j+.5)*Math.PI/4,off=r*.926;
          const start=f.parts.length;
          crossSection(f,[[-.34,0],[.34,0],[.34,1.12],[.25,1.45],[0,1.60],[-.25,1.45],[-.34,1.12]],0,off,.12,0x4d4942);
          f.parts[start].rotateY(a).translate(0,h*yy-.78,zc);
        }
        drum(f,0,zc,body+h*.065,h*.008,r*.944,r*.944,n,slate);
        const roof=h*.813;
        for(let j=0;j<8;j++){
          const a=j*Math.PI/4,b=(j+1)*Math.PI/4;
          const px=r*.93*Math.sin(a),pz=r*.93*Math.cos(a),qx=r*.93*Math.sin(b),qz=r*.93*Math.cos(b);
          f.rod([px,roof,pz],[px,roof+.64,pz],.049,iron);
          f.rod([px,roof+.64,pz],[qx,roof+.64,qz],.043,iron);
        }
        gable(f,-r*.42,-r*.35,w*.22,l*.18,roof+.32,.53,slate,cream);
        f.rod([0,h*.78,zc],[0,h,zc],w*.008,iron);
        for(const [i,colour] of flags.LT.entries())f.box(0,h*(.975-.027*i),zc+w*.118,.035,h*.027,w*.235,colour);
      }
    }
    return;
  }
  const floors=svan?5:4;
  for(let j=0;j<floors;j++){const ww=w*(.9-.13*j/floors),dd=l*(.91-.11*j/floors),hh=h*base/floors;
    f.box(0,hh*(j+.5),0,ww,hh,dd,ink);
    if(!svan||j>0)for(const s of sides){f.box(s*ww*.306,hh*(j+.63),-dd*.502,ww*.067,hh*.24,.14,iron);f.box(s*ww*.504,hh*(j+.63),0,.12,hh*.21,dd*.07,iron);}
    if(svan&&j===1)f.box(0,hh*1.39,-dd*.505,ww*.19,hh*.61,.14,iron);
    if(co==="BG")f.box(0,hh*(j+1),0,ww*1.015,h*.009,dd*1.012,brick);}
  f.box(0,h*(base+.027),0,w,h*.075,l,ink);
  for(let j=0;j<4;j++)for(const s of sides){const t=-.36+j*.24;f.box(t*w,h*(base+.048),s*l*.502,w*.086,h*.068,.14,iron);f.box(s*w*.502,h*(base+.048),t*l,.14,h*.068,l*.086,iron);}
  if(svan||co==="BG")gable(f,0,0,w,l,h*.90,h*.09,slate,ink);
  else for(let j=-2;j<=2;j++)for(const s of sides){f.box(j*w*.205,h*.956,s*l*.46,w*.116,h*.087,l*.08,ink);f.box(s*w*.46,h*.956,j*l*.205,w*.08,h*.087,l*.116,ink);}
  if(co==="UA"){f.box(0,h*.167,-l*.46,w*.27,h*.334,.21,iron);opening(f,0,h*.477,-l*.46,w*.14,h*.07,0,true);}
  if(svan)for(const s of sides)for(let j=-2;j<=2;j++)f.box(j*w*.19,h*.800,s*l*.445,w*.081,h*.083,l*.093,ink);
}
function fortress(f,row){
  const [w,l,h]=row.size,round=row.country==="MD",count=round?5:4,ink=stoneByCountry[row.country],r=w*.105;
  const vertices=Array.from({length:count},(_,j)=>{const a=(j+.5)*2*Math.PI/count;return [w*.402*Math.sin(a),l*.402*Math.cos(a)];});
  for(let j=0;j<count;j++){
    const [x,z]=vertices[j],[xx,zz]=vertices[(j+1)%count],dx=xx-x,dz=zz-z,span=Math.hypot(dx,dz),ang=Math.atan2(dx,dz);
    if(round){for(let q=0;q<5;q++){
      const a1=(j+.5+q/5)*2*Math.PI/count,a2=(j+.5+(q+1)/5)*2*Math.PI/count;
      const x1=w*.401*Math.sin(a1),z1=l*.401*Math.cos(a1),x2=w*.401*Math.sin(a2),z2=l*.401*Math.cos(a2);
      if(j===0&&q===0||j===count-1&&q===4)continue;
      f.box((x1+x2)/2,h*.332,(z1+z2)/2,3.05,h*.664,Math.hypot(x1-x2,z1-z2)+w*.008,ink,0,Math.atan2(x2-x1,z2-z1));
      f.box(x1,h*.690,z1,3.05,h*.056,l*.054,ink,0,a1);
    }}else{
      f.box((x+xx)/2,h*.304,(z+zz)/2,w*.059,h*.609,span,ink,0,ang);
      for(let q=1;q<10;q++)f.box(x+dx*q/10,h*.632,z+dz*q/10,w*.063,h*.05,span*.053,ink,0,ang);
    }
    const gateTower=round&&j===0;
    if(gateTower){
      const start=f.parts.length,half=r*.89,arch=r*.40,spring=h*.16,outline=[[-half,0],[-arch,0],[-arch,spring]];
      for(let i=1;i<=12;i++){const a=Math.PI-i*Math.PI/12;outline.push([arch*Math.cos(a),spring+arch*Math.sin(a)]);}
      outline.push([arch,0],[half,0],[half,h*.8],[-half,h*.8]);
      crossSection(f,outline,0,0,r*1.79,ink);
      gable(f,0,0,r*1.97,r*1.96,h*.80,h*.18,slate,ink);
      for(const g of f.parts.slice(start))g.rotateY(Math.atan2(x,z)).translate(x,0,z);
    }
    else {drum(f,x,z,0,h*.79,r,r*.94,round?18:8,row.country==="BY"&&j===2?cream:ink);drum(f,x,z,h*.79,h*.20,r*1.15,r*.067,round?14:row.country==="BY"?8:4,row.country==="BY"?0x8e483d:slate);}
    if(row.country==="BY"){
      for(const y of [.25,.45,.67,.782])drum(f,x,z,h*y,h*.012,r*(1.01-y*.06),r*(1.01-y*.06),8,cream);
      for(let q=0;q<8;q++)for(const y of [.352,.558,.727]){
        const a=(q+.5)*Math.PI/4,off=r*(.928-y*.061),dx=Math.sin(a),dz=Math.cos(a);
        f.box(x+dx*off,h*y,z+dz*off,r*.295,h*.121,.15,j===2?0x976a57:cream,0,a);
        f.box(x+dx*(off+.099),h*(y+.008),z+dz*(off+.099),r*.118,h*.084,.13,iron,0,a);
      }
    }
    for(let k=0;k<8;k++){const a=k*Math.PI/4;f.box(x+Math.sin(a)*r*.947,h*.55,z+Math.cos(a)*r*.947,r*.15,h*.084,.11,iron,0,a);}
  }
  if(row.country==="BY"){
    for(const dir of [0,Math.PI/2]){
      const start=f.parts.length;
      f.box(w*.258,h*.351,0,w*.136,h*.702,l*.49,cream);
      gable(f,w*.258,0,w*.149,l*.506,h*.702,h*.15,0x9f5a46,cream);
      for(const side of sides)for(let j=0;j<7;j++)for(const y of [.24,.47,.606])
        f.box(w*(.258+side*.069),h*y,l*(-.205+j*.068),.13,h*.079,l*.025,iron);
      for(const g of f.parts.slice(start))g.rotateY(dir);
    }
    const x=-w*.286;f.box(x,h*.265,0,r*1.70,h*.53,r*1.77,ink);drum(f,x,0,h*.53,h*.34,r*.86,r*.80,8,ink);drum(f,x,0,h*.87,h*.13,r*.94,r*.043,8,0x8e483d);
    for(const y of [.23,.49,.71])f.box(x-r*.878,h*y,0,.14,h*.06,r*.57,cream);
    f.box(x-r*.87,h*.094,0,.23,h*.19,r*.64,iron);
  }
}
function sanctuary(f,row,k){
  const [w,l,h]=row.size,c=row.country,ink=stoneByCountry[c],roof=c==="KZ"?0x498b94:c==="UA"||c==="RU"||c==="RO"?0x796a57:slate;
  if(c==="BG"&&k==="chapel"){
    const tile=0xa36950,limestone=0x998d79,baked=0xb28367;
    // Two-storey middle church, stone western vestibule and lower eastern apse.
    for(const [z,ww,ll,eave,wall] of [[-.328,.81,.331,.524,limestone],[0,.76,.356,.635,baked],[.278,.628,.240,.378,baked]]){
      f.box(0,h*eave/2,l*z,w*ww,h*eave,l*ll,wall);
      gable(f,0,l*z,w*(ww+.035),l*(ll+.023),h*eave,h*.099,tile,wall);
    }
    drum(f,0,l*.391,0,h*.34,w*.223,w*.223,10,baked);
    drum(f,0,l*.391,h*.34,h*.093,w*.244,w*.038,10,tile);
    drum(f,0,l*.035,h*.62,h*.256,w*.203,w*.182,8,baked);
    drum(f,0,l*.035,h*.87,h*.041,w*.235,w*.235,8,limestone);
    drum(f,0,l*.035,h*.91,h*.089,w*.25,w*.028,8,tile);
    for(let j=0;j<8;j++){const a=(j+.5)*Math.PI/4;
      f.box(w*.181*Math.sin(a),h*.776,l*.035+w*.181*Math.cos(a),w*.042,h*.119,.067,iron,0,a);}
    for(const s of sides){
      for(const [zz,wx,y] of [[-.108,.38,.40],[.001,.38,.40],[.109,.38,.40],[.238,.315,.094],[.345,.315,.094]]){
        const x=s*w*wx,z=l*zz,base=h*y,r=.45;
        f.box(x+s*.037,base+.57,z,.09,1.14,r*1.80,0x815f4f);
        const near=[x+s*.117,base,z-r],left=[x+s*.117,base+1.12,z-r];
        const arch=[near,left];
        for(let j=1;j<=9;j++)arch.push([x+s*.117,base+1.12+r*Math.sin(j*Math.PI/9),z-r*Math.cos(j*Math.PI/9)]);
        arch.push([x+s*.117,base,z+r]);seam(f,arch,.091,0xb78c71);
      }
      for(const z of [-.376,-.273])opening(f,s*w*.407,h*.32,l*z,w*.075,h*.128,-s*Math.PI/2);
    }
    const x=w*.433,z=-l*.121;
    for(let j=0;j<12;j++){const hStep=(j+1)*.298;f.box(x,hStep-.081,z+(11-j)*.272,.83,.161,.30,wood);}
    f.box(x,3.59,z-.18,1.04,.148,.74,wood);
    f.rod([x+.42,.85,z+3.03],[x+.42,4.37,z],.034,iron);return;
  }
  if(k==="temple"){
    const basalt=0x858480,edge=0xaaa69b;
    f.box(0,h*.094,l*.024,w*.846,h*.188,l*.805,basalt);
    f.box(0,h*.183,l*.024,w*.887,h*.037,l*.83,edge);
    for(let j=0;j<9;j++){const hh=h*.201*(j+1)/9;
      f.box(0,hh/2,l*(-.528+j*.018),w*.657,hh,l*.019,basalt);}
    f.box(0,h*.465,l*.035,w*.47,h*.53,l*.50,basalt);
    f.box(0,h*.403,-l*.218,w*.173,h*.393,.15,iron);
    function column(x,z){
      drum(f,x,z,h*.196,h*.032,w*.044,w*.044,18,edge);
      drum(f,x,z,h*.223,h*.475,w*.032,w*.027,18,basalt);
      f.box(x,h*.704,z,w*.083,h*.025,w*.073,edge);
      for(const side of sides)f.rod([x+side*w*.030,h*.69,z-w*.034],[x+side*w*.030,h*.69,z+w*.034],w*.015,edge);
    }
    for(const s of sides){for(let i=0;i<8;i++)column(s*w*.358,l*(-.352+i*.10));
      for(const x of [-.216,-.072,.072,.216])column(w*x,s*l*.352);}
    f.box(0,h*.748,0,w*.835,h*.072,l*.815,basalt);
    f.box(0,h*.794,0,w*.868,h*.029,l*.838,edge);
    gable(f,0,0,w*.876,l*.85,h*.81,h*.14,slate,basalt);return;
  }
  if(c==="RU"&&k==="church"){
    f.box(0,h*.192,0,w*.68,h*.384,l*.68,wood);
    drum(f,0,0,h*.38,h*.30,w*.38,w*.37,8,wood);
    for(let i=0;i<8;i++){const a=Math.PI*i/4;f.rod([Math.sin(a)*w*.38,h*.67,Math.cos(a)*l*.38],[Math.sin(a)*w*.38,h*.78,Math.cos(a)*l*.38],w*.029,wood);}
    drum(f,0,0,h*.78,h*.18,w*.51,w*.025,8,slate);f.egg(0,h*.963,0,w*.12,h*.073,l*.12,slate);return;
  }
  if(k==="dome"){
    const mosque=c==="KZ";f.box(0,h*.238,0,w*.78,h*.476,l*.78,ink);
    f.box(0,h*.34,-l*.34,w*(mosque?.87:.59),h*.66,l*.18,ink);
    if(mosque){
      const arch=[[-w*.175,h*.01],[-w*.175,h*.345],[-w*.130,h*.439],[0,h*.533],[w*.13,h*.439],[w*.175,h*.345],[w*.175,h*.01]];
      for(const [scale,off,paint] of [[1.17,-.433,0x517f86],[1.07,-.436,0xb49975],[1,-.439,0x494741]]){
        crossSection(f,arch.map(([xx,yy])=>[xx*scale,yy*scale]),0,l*off,.15,paint);
      }
      for(const s of sides)for(let j=0;j<5;j++)for(let i=0;i<4;i++){
        f.box(s*w*(.249+j*.032),h*(.139+i*.103),-l*.437,.48,h*.038,.12,0x829791,0,0,.73);
      }
    }else f.box(0,h*.28,-l*.434,w*.39,h*.49,.11,iron);
    for(const s of sides)for(let j=0;j<4;j++)opening(f,s*w*.392,h*.235,l*(-.18+j*.133),w*.067,h*.16,-s*Math.PI/2,true);
    drum(f,0,l*.099,h*.42,h*.19,w*.26,w*.26,20,ink);
    if(mosque){for(const s of sides){
      f.box(s*w*.42,h*.40,-l*.42,w*.036,h*.68,l*.013,0x498b94);
      for(let j=0;j<7;j++)f.box(s*w*.395,h*(.13+j*.077),-l*.43,w*.020,h*.030,.10,0x578e92,0,0,.77);
    }}
    f.egg(0,h*.628,l*.099,w*.55,h*.50,w*.55,roof);
    if(mosque)for(let j=0;j<25;j++){
      const a=2*Math.PI*j/25,points=[0,.28,.53,.78,1].map(t=>[w*.282*Math.cos(t*Math.PI*.48)*Math.sin(a),h*(.63+.247*Math.sin(t*Math.PI*.48)),l*.099+w*.282*Math.cos(t*Math.PI*.48)*Math.cos(a)]);
      seam(f,points,w*.0038,0x579592);}
    drum(f,0,l*.099,h*.855,h*.13,w*.047,.02,10,roof);
    if(mosque){
      const north=l*.394;
      f.box(0,h*.257,north,w*.302,h*.512,l*.034,ink);
      const door=[[-w*.077,h*.008],[-w*.077,h*.230],[-w*.051,h*.285],[0,h*.326],[w*.051,h*.285],[w*.077,h*.23],[w*.077,h*.008]];
      for(const [dy,dz,colour] of [[1.15,.022,0x5b8184],[1.07,.024,0xcfb587],[1,.026,0x554f48]]){
        crossSection(f,door.map(([xx,yy])=>[xx*dy,yy*dy]),0,north+l*dz,.11,colour);
      }
      for(const s of sides)for(let i=0;i<7;i++)for(let j=0;j<5;j++){
        f.box(s*w*(.167+i*.032),h*(.086+j*.073),l*.394,.305,1.44,.105,0x759891,0,0,.74);
      }
      drum(f,0,-l*.106,h*.466,h*.092,w*.270,w*.270,28,0xaa9a79);
      f.egg(0,h*.559,-l*.106,w*.556,h*.379,w*.556,0x528b98);
      drum(f,w*.272,l*.23,h*.455,h*.031,w*.115,w*.115,18,ink);
      f.egg(w*.272,h*.483,l*.23,w*.229,h*.156,w*.229,0xac9273);
    }
    return;
  }
  const timber=c==="RO"||c==="UA",tone=timber?wood:ink;
  f.box(0,h*.156,l*.015,w*.69,h*.312,l*.76,tone);gable(f,0,l*.012,w*.73,l*.78,h*.31,h*.159,roof,tone);
  const apseZ=l*.345;drum(f,0,apseZ,0,h*.31,w*.259,w*.259,10,tone);drum(f,0,apseZ,h*.31,h*.11,w*.279,w*.035,10,roof);
  for(const s of sides)for(const zz of [-.20,.03,.23])opening(f,s*w*.35,h*.19,l*zz,w*.072,h*.085,-s*Math.PI/2,true);
  if(c==="RO"){
    f.box(0,h*.36,-l*.27,w*.38,h*.57,l*.18,wood);
    drum(f,0,-l*.27,h*.63,h*.35,w*.31,.03,4,roof);
  }else{
    const count=c==="UA"?3:1;
    for(let j=0;j<count;j++){const z=count===1?-.03*l:(j-1)*l*.225,hh=h*(count===1||j===1?.99:.76),r=w*(c==="BG"?.22:.24);
      drum(f,0,z,h*.34,hh*.26,r,r*.91,12,tone);
      for(let i=0;i<8;i++){const a=i*Math.PI/4;f.box(Math.sin(a)*r*.916,h*.34+hh*.145,z+Math.cos(a)*r*.916,r*.147,hh*.105,.09,iron,0,a);}
      if(c==="AM"||c==="GE")drum(f,0,z,h*.34+hh*.26,hh*.32,r*1.22,r*.027,12,roof);
      else {f.egg(0,h*.38+hh*.27,z,r*2.1,hh*.30,r*2.1,roof);drum(f,0,z,h*.39+hh*.38,hh*.09,r*.17,.018,10,roof);}
    }
  }
}
function rural(f,row,k){
  const [w,l,h]=row.size,c=row.country,ink=c==="UA"||c==="MD"?cream:wood;
  if(k==="bridge"){
    f.box(0,h*.26,0,w*.95,h*.155,l,slate);
    for(const z of [-.44,.44])f.box(0,h*.155,l*z,w,h*.31,l*.09,stone);
    for(const s of sides){const x=s*w*.48;for(const yy of [.345,.91])f.rod([x,h*yy,-l*.455],[x,h*yy,l*.455],w*.021,iron);
      for(let j=0;j<=8;j++){const z=l*(-.455+.91*j/8);f.rod([x,h*.34,z],[x,h*.92,z],w*.019,iron);
        if(j<8)f.rod([x,h*(j%2?.91:.345),z],[x,h*(j%2?.345:.91),z+l*.91/8],w*.022,iron);
        if(j%2===0)f.rod([-x,h*.92,z],[x,h*.92,z],w*.017,iron);}}
    return;
  }
  if(k==="yurt"){
    drum(f,0,0,.02,h*.54,w*.48,w*.48,32,cream);drum(f,0,0,h*.55,h*.35,w*.495,w*.15,32,cream);
    for(const y of [.13,.47,.55])drum(f,0,0,h*y,h*.028,w*.485,w*.485,32,darkWood);
    torus(f,0,h*.92,0,w*.145,w*.017,wood,Math.PI/2);gate(f,0,-w*.484,w*.18,h*.46);return;
  }
  if(k==="windmill"){
    const post=c==="UA"||c==="EE"||c==="LV"||c==="BY",hubY=h*.60;
    if(post){for(const s of sides)f.rod([s*w*.27,0,l*.08],[0,h*.31,l*.08],w*.053,darkWood);f.box(0,h*.37,l*.07,w*.45,h*.45,l*.45,wood);gable(f,0,l*.07,w*.47,l*.48,h*.59,h*.12,slate,wood);}
    else if(c==="LT"){
      drum(f,0,l*.06,0,h*.06,l*.36,l*.35,8,slate);
      drum(f,0,l*.06,h*.06,h*.56,l*.35,l*.205,8,0x735b49);
      for(let j=0;j<10;j++){const y=.09+j*.051,rr=l*(.352-(y-.06)*.257);drum(f,0,l*.06,h*y,h*.008,rr,rr,8,darkWood);}
      drum(f,0,l*.06,h*.62,h*.11,l*.232,l*.095,8,darkWood);
      f.box(0,h*.151,-l*.236,.83,h*.225,.14,darkWood);
      for(const s of sides)f.rod([s*l*.17,h*.65,l*.17],[0,h*.08,l*.64],.097,darkWood);
    }else {drum(f,0,l*.06,0,h*.58,w*.33,w*.205,12,stone);drum(f,0,l*.06,h*.58,h*.15,w*.25,.05,12,darkWood);}
    const z=-l*.24;for(let j=0;j<4;j++){const a=j*Math.PI/2+(c==="LT"?.73:.34),dx=Math.sin(a),dy=Math.cos(a),extent=h*(c==="LT"?.49:.40),t=w*(c==="LT"?.083:.105);
      f.rod([0,hubY,z],[dx*extent,hubY+dy*extent,z],w*.020,wood);
      const outer=[dx*extent+dy*t,hubY+dy*extent-dx*t,z];
      f.rod([dx*extent*.22+dy*t,hubY+dy*extent*.22-dx*t,z],outer,w*.011,darkWood);
      for(let q=2;q<=8;q++){const rr=extent*q/8;f.rod([dx*rr,hubY+dy*rr,z],[dx*rr+dy*t,hubY+dy*rr-dx*t,z],w*.0085,darkWood);}
    }
    return;
  }
  const grain=k==="granary",box=k==="signalbox",station=k==="stationhouse",oda=k==="timber"&&c==="GE",base=grain||oda?h*.14:h*.044,body=box?.73:station?.61:.55;
  if(grain)for(const s of sides)for(const z of [-.35,0,.35])f.box(s*w*.35,base/2,l*z,w*.08,base,l*.064,stone);
  f.box(0,base/2,0,w*.87,base,l*.88,stone);
  f.box(0,base+h*body*.5,0,w*.84,h*body,l*.85,station||box?stone:ink);
  gable(f,0,0,w*.89,l*.89,base+h*body,h*(box?.17:.31),c==="LV"||c==="LT"||c==="MD"?0x925d48:slate,ink);
  for(const s of sides){for(let j=0;j<(box?6:4);j++){const n=box?6:4,z=l*(-.31+j*.62/(n-1));
      if(grain){for(let i=0;i<3;i++)f.box(s*w*.423,base+h*.33+i*h*.032,z,.08,h*.012,l*.062,iron);}
      else opening(f,s*w*.422,h*(box?.63:.34),z,l*(box?.087:.084),h*(box?.23:.19),-s*Math.PI/2);}
    if(!station&&!box)for(let j=0;j<6;j++)f.box(s*w*.419,base+h*(.06+j*.081),0,.057,.042,l*.85,darkWood);
  }
  gate(f,0,-l*.427,w*.19,h*.32,false,base);
  if(oda){
    f.box(0,base,-l*.48,w*.86,.15,l*.14,wood);f.box(0,h*.56,-l*.48,w*.90,.13,l*.16,slate,-.11);
    for(let j=-3;j<=3;j++)f.rod([w*j*.13,base,-l*.541],[w*j*.13,h*.55,-l*.541],w*.012,wood);
    for(const y of [.28,.32])f.box(0,h*y,-l*.541,w*.84,h*.017,.055,wood);
  }
  if(station){f.box(w*.48,h*.52,0,w*.29,.18,l*.94,slate,0,0,-.11);for(const zz of [-.41,-.18,.08,.37])f.box(w*.58,h*.267,l*zz,.14,h*.51,.14,iron);}
  if(k==="mill"){const x=w*.45,z=l*.15,r=h*.32;
    for(const s of sides){f.part(new TorusGeometry(r,r*.079,6,24),wood,x+s*w*.06,r,z,0,Math.PI/2);
      for(let j=0;j<10;j++){const a=j*Math.PI/5;f.rod([x+s*w*.06,r,z],[x+s*w*.06,r+r*Math.cos(a),z+r*Math.sin(a)],w*.012,wood);}}
    for(let j=0;j<16;j++){const a=j*Math.PI/8;f.box(x,r+r*Math.cos(a),z+r*Math.sin(a),w*.16,r*.19,r*.17,wood,-a);}}
  if(box)for(let i=0;i<8;i++)f.box(w*.498,h*(.035+i*.060),l*(-.28+i*.052),w*.14,h*.029,l*.063,slate);
}
export function architecture(f,row,k){
  if(["tower","keep"].includes(k))return tower(f,row,k);
  if(k==="fort")return fortress(f,row);
  if(["church","chapel","temple","dome"].includes(k))return sanctuary(f,row,k);
  if(k==="lodge")return site(f,{id:"chata"});
  if(k==="lighttower"){
    const [w,l,h]=row.size,ink=row.country==="LT"?0xa94d3f:cream;
    if(row.country==="EE"){
      f.box(0,h*.40,0,w*.47,h*.80,w*.47,cream);
      for(let j=0;j<4;j++){
        crossSection(f,[[w*.20,0],[w*.50,0],[w*.27,h*.59],[w*.20,h*.615]],0,0,w*.216,cream);
        f.parts.at(-1).rotateY(j*Math.PI/2);
      }
      f.box(0,h*.757,0,w*.59,h*.031,w*.59,cream);f.box(0,h*.796,0,w*.62,h*.034,w*.62,stone);
    }else if(row.country==="LT"){
      // Cast each stripe as its own cylinder. Overlapping the old shaft caused z-fighting.
      drum(f,0,0,0,h*.152,w*.48,w*.48,32,0x955744);
      drum(f,0,0,h*.15,h*.030,w*.50,w*.50,32,0xa25a47);
      for(let j=0;j<5;j++)drum(f,0,0,h*(.18+j*.123),h*.123,w*.34,w*.34,32,j%2===0?0xe3dfcf:ink);
      f.box(0,h*.071,-w*.478,w*.129,h*.14,.085,iron);
    }else if(row.country==="UA"){
      drum(f,0,0,0,h*.80,w*.345,w*.243,32,0xe4e2d9);
      for(const z of [-1,1])f.box(0,h*.036,z*w*.28,w*.47,h*.072,w*.35,0xe4e2d9);
    }else drum(f,0,0,0,h*.80,w*.36,w*.226,20,ink);
    if(row.country==="LV")for(let j=0;j<3;j++)drum(f,0,0,h*(.09+j*.24),h*.12,w*(.35-j*.043),w*(.329-j*.043),20,cream);
    for(let j=0;j<4;j++){
      const y=.133+j*.16;
      const face=row.country==="EE"?w*.235:row.country==="LT"?w*(j===0?.478:.34):row.country==="UA"?w*(.345-y*.102/.8):w*(.348-j*.026);
      if(row.country!=="EE")f.box(0,h*y,-face,w*.073,h*(["LT","UA"].includes(row.country)?.062:.075),.11,iron);
      else if(j>1)f.box(w*.16,h*y,-face,w*.071,h*.051,.115,iron);
    }
    const lanternTrim=["LT","UA","EE"].includes(row.country)?0xb84c3f:slate;
    drum(f,0,0,h*.795,h*.031,w*.31,w*.31,20,lanternTrim);drum(f,0,0,h*.826,h*.109,w*.193,w*.193,16,"glass");
    for(let j=0;j<12;j++){const a=j*Math.PI/6,x=w*.193*Math.sin(a),z=w*.193*Math.cos(a);
      f.rod([x,h*.82,z],[x,h*.94,z],w*.009,lanternTrim===slate?iron:lanternTrim);f.rod([x*1.5,h*.82,z*1.5],[x*1.5,h*.856,z*1.5],w*.006,iron);}
    torus(f,0,h*.857,0,w*.29,w*.006,iron,Math.PI/2);drum(f,0,0,h*.937,h*.063,w*.232,.04,16,0xb34e42);return;
  }
  if(k==="airhall"||k==="slip")return greekBuilding(f,{id:k==="airhall"?"hangar":"boathouse"});
  if(["stationhouse","windmill","signalbox","timber","mill","granary","bridge","yurt"].includes(k))return rural(f,row,k);
  throw Error("Unknown building: "+k);
}
export function personnel(f,row,k){
  const mapped={climber:"bergretter",skier:"skiretter",breather:"atemschutz",medic:"samariterin",firefighter:"feuerwehr",surveyor:"gemeindeschutz",scientist:"gemeindeschutz",marshaller:"flugretter",watercrew:"flugretter"};
  if(k==="sailor")naval(f,{id:"mornar"});else if(k==="pilot")figure(f,{family:"pilot"});else rescue(f,{id:mapped[k]});
  const stripe=flags[row.country],t=0.045/stripe.length;
  for(let j=0;j<stripe.length;j++)f.box(.285,1.294-j*t,-.012,.016,t,.061,stripe[j]);
  if(k==="surveyor"){for(let j=0;j<10;j++)f.rod([.3,.06+j*.17,-.11],[.3,.23+j*.17,-.11],.015,j%2?cream:0xc35640);}
  if(k==="scientist"){paint(f,{[0xda8242]:0x7e8471});f.egg(0,1.22,.174,.32,.38,.18,0x9e8d70);for(const s of sides)f.rod([s*.14,1.39,.04],[s*.13,1.13,-.14],.017,wood);}
  if(k==="watercrew"){for(const s of sides){f.egg(s*.11,1.235,-.141,.143,.34,.10,0xdd8945);f.box(s*.112,1.30,-.198,.076,.062,.023,cream);}}
  if(k==="marshaller"){for(const s of sides){f.rod([s*.268,.975,-.092],[s*.38,1.38,-.13],.019,0xe68f46);f.egg(s*.147,1.637,0,.07,.13,.12,iron);}}
}
export function fieldKit(f,row,k){
  const mapping={reel:"haspel",fan:"luefter",rope:"seilsack",snowlitter:"akja",tent:"zelt",dam:"schutzdamm",pump:"pumpe",basket:"gebirgstrage",flood:"licht"};
  if(mapping[k])return rescueKit(f,{id:mapping[k]});
  if(["cart","boarding","buoy"].includes(k))return apronKit(f,{id:({cart:"powercart",boarding:"stairs",buoy:"buoy"})[k]});
  if(k==="windsock"){
    f.box(0,.05,0,.39,.10,.39,stone);f.rod([0,.09,0],[0,4.58,0],.043,steel,.026);const a=[0,4.49,0];
    for(let i=0;i<5;i++)f.rod([a[0]+i*.43,a[1]-i*.062,0],[a[0]+(i+1)*.43,a[1]-(i+1)*.062,0],.287-i*.041,i%2?cream:0xd36644,.246-i*.041);
    f.rod([-.19,4.53,0],[0,4.72,0],.017,iron);return;}
  if(k==="screen"){for(const s of sides)for(const t of sides)f.box(s*.53,.53,t*.39,.062,1.05,.062,cream);
    f.box(0,1.10,0,1.25,.11,.94,cream);f.box(0,1.47,0,1.07,.61,.77,iron);
    for(let j=0;j<9;j++)for(const s of sides){f.box(0,1.20+j*.066,s*.408,1.13,.051,.073,cream,s*.31);f.box(s*.565,1.20+j*.066,0,.072,.051,.81,cream,0,0,-s*.30);}
    for(const y of [1.80,1.92])f.box(0,y,0,1.37,.064,1.04,cream);return;}
  if(k==="beacon"){for(let j=0;j<3;j++){const a=j*2*Math.PI/3,x=.41*Math.sin(a),z=.41*Math.cos(a);
    f.rod([x,.016,z],[x*.17,1.37,z*.17],.035,0xb39251);f.rod([x,.016,z],[x*.64,.64,z*.64],.020,steel);}
    f.rod([0,1.36,0],[0,1.46,0],.146,steel);f.box(0,1.57,0,.22,.20,.17,0xc6a64d);
    f.rod([0,1.657,-.144],[0,1.657,.12],.063,iron);f.rod([0,1.657,-.145],[0,1.657,-.152],.041,"glass");return;}
  if(k==="lifering"){f.box(0,.035,0,.45,.07,.29,stone);f.box(0,.66,0,.083,1.25,.074,wood);f.box(0,1.27,-.028,.65,.08,.12,wood);
    torus(f,0,1.04,-.11,.33,.072,0xd86c42);
    for(let j=0;j<4;j++)f.part(new TorusGeometry(.33,.074,7,9,.37),cream,0,1.04,-.11,0,0,j*Math.PI/2+.48);
    torus(f,0,1.04,-.114,.425,.009,cream);return;}
  if(k==="anchor"){f.rod([0,.13,0],[0,1.97,0],.072,iron,.052);torus(f,0,2.083,0,.122,.025,steel);
    if(row.country==="LT"||row.country==="EE"){
      seam(f,[[0,1.51,-.59],[0,1.65,-.46],[0,1.68,.54]],.046,iron);
      for(const [y,z] of [[1.51,-.59],[1.68,.54]])f.egg(0,y,z,.12,.12,.12,iron);
    }else f.rod([-.53,1.68,0],[.53,1.68,0],.052,wood);
    for(const s of sides){seam(f,[[0,.13,0],[s*.22,.16,0],[s*.51,.31,0],[s*.62,.55,0]],.053,iron);
      f.box(s*.598,.50,0,.178,.29,.13,iron,0,0,-s*.34);}return;}
  if(k==="gangway"){for(const s of sides){const x=s*.45;f.box(x,.16,0,.085,.16,4,steel);
    for(const z of [-1.9,-.7,.7,1.9])f.rod([x,.18,z],[x,1.13,z],.024,steel);f.rod([x,1.13,-1.93],[x,1.13,1.93],.029,steel);}
    for(let j=0;j<24;j++)f.box(0,.21,-1.91+j*.166,.87,.055,.146,wood);return;}
  throw Error("Unknown equipment: "+k);
}

