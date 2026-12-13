import {gable,opening} from "../tschechien/standort.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const wood=0x786a56, endgrain=0x625746, rail=0x807461;
const sides=[-1,1];

export function granary(f,{size:[w,l,h]}) {
  const lower=w*.79, upper=w*.92, back=l*.45, front=-l*.21;
  for(const z of [-l*.17,l*.32]) {
    f.rod([-w*.47,.39,z],[w*.47,.39,z],.36,endgrain);
    f.box(0,.71,z,lower,.20,.63,wood);
  }
  function logs(width,z0,bottom,top) {
    const n=Math.ceil((top-bottom)/.245);
    for(let i=0;i<n;i++) {
      const dh=(top-bottom)/n,y=bottom+dh*(i+.5),c=[wood,0x726350,0x82745f,0x71624f][i%4];
      for(const s of sides) {
        f.box(s*width*.49,y,(back+z0)/2,.23,dh*.964,back-z0+(i%2?.35:.12),c);
        f.box(0,y,s<0?z0:back,width+(i%2?.04:.28),dh*.964,.23,c);
      }
    }
  }
  const floor=h*.495,eave=h*.765;
  logs(lower,front,.78,floor);
  logs(upper,front+.16,floor,eave);
  f.box(0,floor-.09,-l*.322,upper+.13,.23,l*.27,wood);
  const lip=-l*.453;
  for(const x of [-upper*.45,0,upper*.45]) {
    f.box(x,(floor+eave)/2,lip,.18,eave-floor,.18,wood);
    f.rod([x,floor-.17,lip],[x,floor-1.10,front],.10,endgrain);
  }
  for(const side of sides) {
    f.box(side*upper*.49,floor+.49,-l*.333,.12,.17,l*.245,rail);
    for(let j=0;j<5;j++)f.box(side*upper*.49,floor+.34,lip+.21+j*.40,.077,.63,.090,rail);
  }
  f.box(0,floor+.80,lip,upper,.14,.12,rail);
  f.box(0,floor+.16,lip,upper,.13,.12,rail);
  for(let i=-9;i<=9;i++)f.box(i*upper*.049,floor+.48,lip,.103,.58,.10,rail);
  for(const y of [1.73,floor+1.00]){
    const face=y<floor?front:front+.16;
    f.box(0,y,face-.135,1.15,1.78,.11,endgrain);
    f.box(-.25,y+.24,face-.21,.47,.093,.075,0x49443a);
  }
  gable(f,0,0,upper,l*.94,eave,h-eave-.10,0x77705e,wood);
}

export function warehouse(f,{size:[w,l,h]}) {
  const side=w*.28,eave=h*.686,stone=0x8c8981,boards=0xcbbbad,dark=0x635d53;
  f.box(side*.19,.33,0,w*.68,.66,l*.927,stone);
  f.box(side*.19,(eave+.63)/2,0,w*.68,eave-.63,l*.927,boards);
  gable(f,side*.19,0,w*.70,l*.926,eave,h-eave-.12,0x686b66,boards);
  for(const s of sides) {
    for(let j=0;j<19;j++)f.box(side*.19,.72+j*(eave-.74)/19,s*l*.468,w*.68,.024,.044,0xb6a596);
    for(const x of [-.135,.19])opening(f,side*.19+w*x,eave*.58,s*l*.47,.89,1.51,s<0?0:Math.PI);
    opening(f,side*.19,eave+.49,s*l*.469,.52,.57,s<0?0:Math.PI);
  }
  const wall=side*.19-w*.34, edge=-w*.552;
  f.box((edge+wall)/2,.81,0,Math.abs(wall-edge)+.14,.20,l*.945,dark);
  for(let j=0;j<10;j++) {
    const z=l*(-.431+.095*j);
    f.box(edge+.11,.39,z,.20,.74,.24,stone);
    f.box(wall-.04,2.01,z, .11,2.15,l*.063,j%3?0xaa9b8b:0x9d8e7c);
    f.rod([wall,eave-.78,z],[edge,eave-.26,z],.069,wood);
  }
  const low=eave-.27,high=eave+.15, dz=l*.473;
  panel(f,[[wall+.12,high,-dz],[edge-.09,low,-dz],[edge-.09,low,dz],[wall+.12,high,dz]],0x68706d);
  f.box(edge-.08,low-.055,0,.10,.14,l*.949,dark);
  for(const part of f.parts)part.rotateY(Math.PI);
}

export function verla(f,{size:[w,l,h]}) {
  const brick=0xa65d47,trim=0x8e4839,roof=0x646861,concrete=0x817e70,window=0x474e48;
  const x=-l*.367,z=.021*w,towerW=l*.142,towerD=w*.631,top=h*.956,front=z-towerD/2;
  f.box(x,top/2,z,towerW,top,towerD,brick);
  f.box(x,top+.05,z,towerW+.29,.20,towerD+.34,roof,0,0,.043);
  for(let n=0;n<4;n++)f.box(x+towerW*(-.315+.209*n),h*.807,front-.05,towerW*.139,h*.062,.11,0x726f61);
  opening(f,x+.15,h*.514,front-.074,towerW*.202,h*.326);
  for(const s of sides){
    f.box(x+s*towerW*.486,top*.487,front-.08,.21,top*.976,.20,trim);
    for(let n=0;n<4;n++)opening(f,x+s*towerW*.508,top*.59,z+towerD*(-.34+n*.23),.61,h*.198,-s*Math.PI/2);
  }
  const linkX=-l*.229;
  f.box(linkX,h*.240,-w*.113,l*.12,h*.457,w*.296,concrete);
  f.box(linkX,h*.506,-w*.109,l*.121,h*.242,w*.292,brick);
  for(let i=0;i<5;i++)f.box(linkX+l*(-.047+i*.023),h*.514,-w*.257,l*.013,h*.152,.08,window);
  for(const [t,b,share] of [[-.063,.062,.226],[.206,.105,.225]]){
    const xx=t*l,zz=b*w,width=share*l,depth=w*.646,eave=h*.598,rise=h*.125,face=zz-depth*.5;
    f.box(xx,eave*.50,zz,width,eave,depth,brick);gable(f,xx,zz,width,depth,eave,rise,roof,brick);
    for(let j=0;j<4;j++)opening(f,xx+width*(-.33+j*.224),h*.46,face-.063,width*.109,h*.112);
    for(let j=0;j<3;j++)opening(f,xx+width*(-.286+j*.285),h*.145,face-.061,width*.102,h*.133,0,true);
    f.rod([xx,h*.620,face-.041],[xx,h*.620,face-.106],width*.048,trim);
    f.rod([xx,h*.620,face-.112],[xx,h*.620,face-.133],width*.035,window);
    for(const k of [-.46,0,.46]){
      const ridge=eave+rise*(1-Math.abs(k)*2);
      f.box(xx+width*k,ridge+.267,face-.095,.33,.74,.28,trim);
      f.rod([xx+width*k,ridge+.61,face-.095],[xx+width*k,ridge+1.01,face-.095],.155,trim,.019);
    }
    for(const k of sides)for(let j=0;j<5;j++)opening(f,xx+k*width*.502,eave*.60,zz+depth*(-.37+j*.179),.61,eave*.288,-k*Math.PI/2);
    f.box(xx,h*.267,face-.133,width,.16,.27,concrete);
  }
  // The small pale-brick house stands forward of the long wall; the red shore shed is separate.
  for(const [t,b,ww,dd,eave,color] of [[.078,-.294,.129,.232,.311,0xb17c58],[.432,-.119,.092,.218,.204,0x9b443a]]){
    const xx=t*l,zz=b*w,bw=ww*l,bd=dd*w,ht=h*eave,face=zz-bd/2;
    f.box(xx,ht/2,zz,bw,ht,bd,color);
    gable(f,xx,zz,bw,bd,ht,h*.095,roof,color);
    for(const side of sides)opening(f,xx+bw*side*.229,ht*.52,face-.05,.53,ht*.45,0,true);
  }
  for(const part of f.parts)part.rotateY(-Math.PI/2);
}
