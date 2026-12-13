import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";
import {crossSection,gable,opening,gate,shell} from "../tschechien/standort.mjs";
import {person as fieldFigure} from "../slowakei/standort.mjs";

const sides=[-1,1],ochre=0xd6b37c,cream=0xe7d9bb,brick=0x9b6851,tile=0x995d48,wood=0x7c604c;
function place(f,x,z,rotation,build){
  const start=f.parts.length;build();
  for(const part of f.parts.slice(start))part.rotateY(rotation).translate(x,0,z);
}
function range(f,w,d,h,rise,wall){
  shell(f,w,d,h,wall);gable(f,0,0,w,d,h,rise,tile,wall);
}
function barracks(f){
  place(f,0,-5.48,Math.PI/2,()=>range(f,7.77,30.3,7.86,2.94,ochre));
  for(let i=-5;i<=5;i++){
    const x=i*2.53;
    if(i!==0)opening(f,x,1.89,-9.39,1.18,1.78);
    opening(f,x,5.64,-9.39,1.23,1.71);
    opening(f,x,5.64,-1.56,1.19,1.60,Math.PI);
  }
  gate(f,0,-9.43,2.19,3.12);
  f.box(0,4.11,-9.46,30.32,.24,.30,cream);
  for(const s of sides){
    const x=s*11.64;
    place(f,x,4.20,0,()=>range(f,6.98,11.60,6.63,2.45,ochre));
    for(const z of [.29,3.98,7.71])for(const y of [1.79,4.75]){
      opening(f,x+s*3.52,y,z,1.15,1.46,-s*Math.PI/2);
      opening(f,x-s*3.52,y,z,1.15,1.46,s*Math.PI/2);
    }
    for(const xx of [-1.62,1.62])opening(f,x+xx,4.73,10.02,1.08,1.51,Math.PI);
  }
}
function ridingHall(f){
  const w=16.45,d=29.4,eave=5.45;
  shell(f,w,d,eave,cream);gable(f,0,0,w,d,eave,3.27,tile,cream);
  for(const s of sides)for(let i=-3;i<=3;i++){
    const z=i*4.04;
    opening(f,s*w*.502,3.15,z,1.35,1.90,-s*Math.PI/2,true);
    f.box(s*w*.504,2.80,z+1.82,.32,5.60,.45,0xe8e1ce);
  }
  for(const s of sides){
    const z=s*(d/2+.10),turn=s<0?0:Math.PI;
    for(const x of [-5.76,5.76])opening(f,x,3.79,z,1.50,1.63,turn,true);
    for(const x of [-.68,.68])opening(f,x,6.29,z,.75,1.71,turn,true);
    for(const x of [-7.93,-2.66,2.66,7.93]){
      const h=Math.abs(x)>5?5.73:8.16;
      f.box(x,h/2,z,.43,h,.38,0xeae1c9);f.box(x,h,z,.62,.22,.54,cream);
    }
    place(f,0,z,turn,()=>{f.box(0,1.36,-.16,2.14,2.72,.13,0x3a645a);f.box(0,1.38,-.24,.055,2.68,.045,0x274844);});
  }
}
function stable(f){
  const w=10.5,d=23.3;
  shell(f,w,d,3.45,cream);gable(f,0,0,w,d,3.45,3.36,tile,cream);
  for(const s of sides)for(const j of [-2,-1,0,1,2]){
    const z=j*4.35,angle=-s*Math.PI/2;
    if(j%2===0){
      place(f,s*5.28,z,angle,()=>{gate(f,0,0,1.56,2.6);for(const side of sides)f.box(side*1.02,1.33,-.23,.46,2.48,.10,wood,0,side*.20);});
    }else opening(f,s*5.30,2.17,z,1.46,1.05,angle);
  }
  for(const x of [-2.85,0,2.85])opening(f,x,2.22,-11.68,1.14,1.02);
  opening(f,0,4.58,-11.68,.82,.87);
}
function workshop(f){
  for(const s of sides){
    const x=s*5.11;
    place(f,x,0,0,()=>range(f,10.11,13.43,4.79,2.36,0xb4987d));
    gate(f,x,-6.78,5.45,3.55,true);
    opening(f,x,5.07,-6.80,2.12,.69,0,true);
    for(const z of [-4.18,0,4.18]){
      opening(f,s*10.19,2.89,z,2.18,1.74,-s*Math.PI/2,true);
      f.box(s*10.23,2.39,z+1.83,.36,4.78,.32,0xd1bba2);
    }
  }
}
function hangar(f){
  const wall=0xc5c4b6,door=0x416f86,w=22,d=23;
  place(f,4.05,0,0,()=>{shell(f,w,d,6.39,wall);gable(f,0,0,w,d,6.39,2.34,0x717778,wall);});
  for(let i=0;i<6;i++){
    const x=-4.98+i*3.56;
    f.box(x,2.98,-11.64,3.52,5.80,.19,door);f.box(x-1.61,2.96,-11.77,.095,5.69,.07,0x324e59);
  }
  f.box(4.15,6.01,-11.78,21.8,.14,.41,0x667070);
  f.box(-10.94,2.58,1.16,7.88,5.16,20.70,wall);f.box(-10.94,5.23,1.16,8.13,.23,20.98,0x6f7572);
  for(const z of [-5.53,.95,7.43])opening(f,-14.91,2.92,z,2.79,1.79,Math.PI/2);
  gate(f,-11.87,-9.24,1.68,2.59);
}
function boathouse(f){
  const lengths=[16.4,13.6],wall=0xd5cfc1,roof=0x575d60,timber=0x55483e;
  for(let i=0;i<2;i++){
    const x=i===0?2.02:-3.70,w=i===0?7.38:3.87,d=lengths[i],h=i===0?3.62:3.09;
    place(f,x,(16.4-d)/2,0,()=>{
      shell(f,w,d,h,wall);gable(f,0,0,w,d,h,w*.38,roof,timber);
      const face=-d/2-.12;
      for(const xx of (i===0?[-1.84,1.84]:[0]))gate(f,xx,face,1.74,2.61);
      f.box(0,h+.58,face,.79,.89,.11,"dark");
      for(const z of [-d*.27,d*.12,d*.35])opening(f,(i===0?1:-1)*w*.503,2.19,z,1.06,.88,i===0?-Math.PI/2:Math.PI/2);
    });
  }
  f.box(0,.058,-8.36,11.48,.116,1.24,"stone");
}
function storehouse(f){
  const white=0xd8d5c9,stone=0xb8b3a2,w=11.48,d=18.2,eave=5.75;
  shell(f,w,d,eave,white);gable(f,0,0,w,d,eave,3.69,0x837970,white);
  for(const s of sides){
    const z=s*(d/2+.09);
    for(const y of [1.24,3.38,5.16,6.77]){
      const centers=y>6?[-1.78,0,1.78]:[-3.53,0,3.53];
      for(const x of centers){
        if(y===1.24&&x===0)continue;
        f.box(x,y,z,.79,.56,.11,stone);f.box(x,y,z+s*.078,.59,.37,.07,"dark");
      }
    }
    for(const y of [2.23,4.33])f.box(0,y,z,w+.12,.13,.21,stone);
    place(f,0,z,s<0?0:Math.PI,()=>gate(f,0,0,1.79,1.98));
    for(let j=-2;j<=2;j++)for(const y of [1.46,3.53,5.19]){
      f.box(s*(w/2+.05),y,j*3.39,.13,.52,.77,stone);f.box(s*(w/2+.14),y,j*3.39,.06,.32,.57,"dark");
    }
  }
}
function guardhouse(f){
  place(f,0,1.16,Math.PI/2,()=>range(f,4.60,9.46,3.40,2.16,ochre));
  gate(f,0,-1.17,1.26,2.39);
  for(const x of [-3.13,3.13])opening(f,x,1.83,-1.18,1.13,1.16);
  const span=2.91;
  for(let j=0;j<3;j++){
    const x=(j-1)*span,r=span*.446;
    const section=[[-span/2,3.38],[span/2,3.38],[span/2,2.03]];
    for(let k=0;k<=16;k++){const a=k*Math.PI/16;section.push([r*Math.cos(a),2.03+r*.82*Math.sin(a)]);}
    section.push([-span/2,2.03]);crossSection(f,section,x,-3.11,.43,cream);
  }
  for(let j=0;j<4;j++)f.box((j-1.5)*span,1.02,-3.11,.34,2.04,.43,cream);
  f.box(0,3.54,-2.20,9.23,.17,2.93,tile,-.14);
}
export function site(f,row){
  if(row.id==="hangar")return hangar(f);
  ({laktanya:barracks,lovarda:ridingHall,istallo:stable,muhely:workshop,csonak:boathouse,raktar:storehouse,orhaz:guardhouse})[row.id](f);
}
function mounted(f){
  const bay=0x895f43,mane=0x453b34,coat=0x3d625b,gold=0xb69c54;
  f.egg(0,1.17,.17,.62,.67,1.44,bay);f.egg(0,1.22,.62,.61,.67,.75,bay);
  f.rod([0,1.30,-.32],[0,1.85,-.72],.262,bay,.172);
  f.rod([0,1.86,-.72],[0,1.68,-1.10],.183,bay,.119);
  for(let i=0;i<5;i++)f.egg(0,1.46+i*.097,-.25-i*.085,.12,.25,.21,mane);
  for(const s of sides){
    f.rod([s*.089,1.93,-.77],[s*.112,2.093,-.74],.052,bay,.015);
    f.egg(s*.154,1.865,-.83,.034,.041,.043,"dark");
    for(const z of [-.36,.65]){
      const x=s*.175,offset=s*.077,back=z>0;
      const knee=[x,.55,z+offset+(back?.126:-.028)],hoof=[x,.106,z+offset+.012];
      f.rod([x,1.16,z],knee,.103,bay,.060);f.rod(knee,hoof,.063,bay,.043);
      f.egg(x,.071,hoof[2]-.025,.125,.127,.161,mane);
    }
    seam(f,[[s*.124,1.735,-1.015],[s*.154,1.68,-.92],[s*.235,1.65,-.51],[s*.166,1.89,-.25]],.013,mane);
  }
  f.rod([0,1.38,.88],[0,.64,1.11],.110,mane,.040);
  f.egg(0,1.46,.12,.68,.26,.69,0x9a4843);f.egg(0,1.55,.12,.48,.21,.51,wood);
  for(const s of sides){
    f.rod([s*.099,1.57,.11],[s*.31,1.36,-.126],.102,0x536c80,.088);
    f.rod([s*.31,1.36,-.126],[s*.31,1.01,-.025],.080,"rubber",.064);
    f.egg(s*.31,.99,-.093,.138,.124,.242,"rubber");
    f.rod([s*.19,1.98,.11],[s*.24,1.78,-.036],.070,coat);
    f.rod([s*.24,1.78,-.036],[s*.164,1.88,-.239],.062,coat,.041);
    f.egg(s*.164,1.88,-.251,.087,.092,.090,"skin");
  }
  f.egg(0,1.82,.115,.43,.58,.32,coat);
  for(let j=0;j<5;j++)seam(f,[[-.137,1.75+j*.054,-.012],[0,1.72+j*.054,-.047],[.137,1.75+j*.054,-.012]],.009,gold);
  f.egg(0,2.19,.10,.227,.28,.221,"skin");f.egg(0,2.19,-.013,.054,.060,.052,"skin");
  f.egg(0,2.30,.071,.287,.045,.28,mane);f.rod([0,2.30,.10],[0,2.54,.104],.127,0x455466,.145);
  f.rod([0,2.36,.10],[0,2.382,.10],.136,gold);
  f.egg(.096,2.58,.104,.077,.22,.07,"white");
}
export function person(f,{id}){
  if(id==="huszar")return mounted(f);
  if(id==="matroz"){
    const cloth=0x364854;
    figure(f,{family:"pilot",headwear:"bare",fieldEquipment:false,suitColour:cloth});
    f.egg(0,1.717,.003,.323,.076,.306,0xdcdacf);
    f.rod([0,1.664,0],[0,1.701,0],.142,0x343c42);
    f.box(0,1.327,.159,.305,.153,.036,0x637384);
    for(const s of sides){
      f.rod([s*.153,1.398,-.069],[0,1.223,-.176],.038,0x667588);
      f.rod([s*.146,1.389,-.097],[s*.018,1.245,-.179],.008,0xcac7b8);
      f.box(s*.038,1.641,.133,.036,.097,.019,0x333b40,-.22,0,-s*.14);
    }
  }else if(id==="pilot"){
    figure(f,{family:"pilot",headwear:"bare",fieldEquipment:false,suitColour:0x626e60});
    seam(f,[[0,1.388,-.100],[0,1.307,-.148],[0,1.155,-.158],[0,1.024,-.153]],.008,0x474e48);
    f.egg(-.087,1.265,-.153,.064,.073,.014,0x555f50);
    f.box(.099,1.262,-.158,.082,.043,.014,0x555c4c);
    f.egg(0,1.69,.008,.306,.222,.31,0x55605b);
    f.egg(0,1.724,-.082,.282,.140,.217,0x373b3a);
    for(const s of sides)f.egg(s*.132,1.61,.005,.064,.134,.132,0x48504d);
    seam(f,[[.128,1.606,-.036],[.128,1.575,-.094],[.088,1.561,-.133]],.012,"dark");
  }else{
    fieldFigure(f,{id:({lovesz:"strelec",medic:"zdravotnik",szerelo:"mechanik"})[id]});
    for(const [j,col] of [0x9e5046,0xd1cfc1,0x526d4f].entries())f.box(.314,1.31-j*.019,.008,.015,.018,.093,col);
  }
}
export function vessel(f){
  const hull=0x616f70,deck=0x838d83,house=0xa5b0aa;
  const outline=[[-.09,-13.5],[-2.08,-11.08],[-3.13,-7.77],[-3.22,7.61],[-2.72,12.76],[2.72,12.76],[3.22,7.61],[3.13,-7.77],[2.08,-11.08],[.09,-13.5]];
  const stations=[[-13.5,.09,1.49,.37],[-10.8,2.19,1.10,.77],[-7.65,3.16,1.00,.85],[7.68,3.23,1.00,.85],[12.75,2.72,1.07,.78]];
  f.hull(stations,hull,8);f.slab(outline,1.80,.095,deck);
  f.box(0,2.48,-2.24,4.36,1.22,8.93,house);
  f.box(0,3.56,-3.72,3.88,1.07,3.58,house);f.box(0,4.14,-3.72,4.16,.15,3.89,deck);
  for(const s of sides){
    for(let j=0;j<4;j++)f.box(s*1.951,3.69,-4.94+j*.79,.06,.62,.61,"glass");
    for(let j=0;j<6;j++)f.egg(s*2.19,2.56,-5.66+j*1.26,.074,.40,.40,"frame");
    const rail=[[-12.30,1.03],[-10.80,2.10],[-7.70,3.03],[.1,3.13],[7.57,3.12],[12.60,2.67]];
    for(const y of [2.25,2.62])seam(f,rail.map(([z,x])=>[s*x,y,z]),.035,hull);
    for(let j=1;j<rail.length;j++){
      const [z0,x0]=rail[j-1],[z1,x1]=rail[j],n=Math.ceil((z1-z0)/1.8);
      for(let k=0;k<n;k++){const t=k/n,x=s*(x0+(x1-x0)*t),z=z0+(z1-z0)*t;f.rod([x,1.89,z],[x,2.62,z],.036,hull);}
    }
    f.rod([s*.80,3.09,-.82],[s*.16,7.86,-.77],.093,hull);
    for(let j=0;j<4;j++)f.rod([s*(.77-j*.15),3.33+j,-.80],[-s*(.62-j*.15),4.33+j,-.80],.045,hull);
    for(const z of [6.54,9.09])f.rod([s*1.60,1.93,z],[s*1.60,2.37,z],.15,hull);
  }
  for(let j=-1;j<=1;j++)f.box(j*1.19,3.69,-5.54,.99,.60,.064,"glass");
  f.rod([0,7.46,-.79],[0,8.57,-.79],.066,"metal");f.box(0,7.91,-.79,2.13,.105,.16,deck);
  f.rod([.68,1.92,4.70],[.68,3.58,4.70],.22,hull);f.rod([.68,3.45,4.70],[.68,4.13,7.25],.14,deck);
  f.rod([.68,4.11,7.18],[.68,2.64,7.18],.035,"metal");
  f.rod([-.99,2.26,8.06],[.99,2.26,8.06],.33,hull);
}
