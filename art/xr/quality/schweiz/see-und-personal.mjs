import {TorusGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const both=[-1,1],olive=0x5c6350,canvas=0x767d64,wood=0x705e4b,white=0xe6e5dc,dark=0x36494e;

export function shoreCrew(f,{id}){
  if(id==="train"){
    figure(f,{family:"worker",suitColour:0x60645c,headwear:"bare",fieldEquipment:false});
    f.egg(0,1.688,0,.276,.145,.257,olive);
    f.box(0,1.702,-.126,.21,.025,.135,olive,.10);
    for(const s of both){
      f.rod([s*.282,1.17,0],[s*.263,.99,-.10],.067,"skin",.053);
      f.rod([s*.145,1.375,.083],[s*.148,1.048,-.146],.030,wood);
    }
    const lead=[[.268,.979,-.11],[.342,.82,-.10],[.396,.85,-.173],[.372,.98,-.225],[.292,1.011,-.14]];
    seam(f,lead,.011,wood);f.part(new TorusGeometry(.091,.012,6,16),wood,.292,.895,-.108,0,.48,0);
  } else {
    const medic=id==="medic";
    figure(f,{family:"militia",suitColour:0x586049,headwear:"standard",fieldEquipment:true});
    const depth=medic?.36:.29,width=medic?.45:.40,height=medic?.62:.49;
    f.box(0,1.19,.233,width,height,depth,canvas);
    for(const s of both){f.box(s*.114,1.19,.235+depth/2,.045,height+.024,.035,0x434b41);
      f.rod([s*.142,1.407,.20],[s*.145,1.36,-.104],.037,0x59604d);
      f.box(s*.165,.894,.08,.105,.148,.144,canvas);}
    if(medic){f.box(0,1.44,.423,.23,.10,.045,0x959680);
      f.box(.299,1.27,-.015,.035,.092,.090,0xa34b46);
      f.box(.321,1.27,-.015,.014,.053,.019,white);f.box(.322,1.27,-.015,.015,.019,.053,white);
    }else{
      for(let j=0;j<20;j++){const az=j*2.39996,r=.107+.041*(j%3)/2;
        const x=r*Math.cos(az),z=r*Math.sin(az);f.egg(x,1.699+.043*Math.sin(az*2),z,.071,.089,.060,[0x777e61,0x474f41,0x63664e][j%3]);}
      f.egg(0,1.38,.29,.45,.135,.21,canvas);
    }
  }
}
export function patrolRoof(f){
  for(const s of both){
    f.box(s*1.35,3.04,-.12,.09,.63,4.14,0x455353);
    for(let i=0;i<5;i++)f.box(s*1.405,3.07,-1.80+i*.83,.047,.51,.70,dark);
    f.rod([s*.72,3.39,.95],[s*.55,4.29,.71],.087,olive);
    f.rod([s*.65,3.42,-.75],[s*.52,4.26,-.59],.079,olive);
    f.rod([s*.54,4.31,-.62],[s*.54,4.31,.78],.072,olive);
    f.rod([s*.57,3.53,-.42],[s*.55,4.09,.61],.043,olive);
  }
  f.box(0,4.31,.14,1.29,.13,1.52,olive);f.egg(-.26,4.57,-.09,.52,.45,.47,0x424a42);
  f.box(0,4.78,.53,1.75,.071,.13,0x555c55);
}
function ringOutline(sections){
  return [...sections.map(([z,b])=>[b,z]),...sections.toReversed().map(([z,b])=>[-b,z])];
}
export function buergenstock(f){
  const stations=[[-18.99,.04,.47,.12],[-17.63,.93,.76,.62],[-13.55,1.46,1.14,.99],[-8.75,1.52,1.30,1.16],[12.31,1.51,1.33,1.21],[16.77,1.29,1.43,1.07],[18.78,1.02,1.46,.79]];
  for(const s of both){
    f.hull(stations,white,16);f.parts.at(-1).translate(s*3.59,0,0);
    const line=stations.slice(1).map(([z,b,y])=>[s*(3.59+b*.97),y+.22,z]);seam(f,line,.115,0x5b8590);
  }
  const main=[[-17.20,.76],[-15.46,3.57],[-12.36,4.88],[-6.50,5.08],[9.60,5.10],[14.78,4.88],[17.74,4.18]];
  f.slab(ringOutline(main),2.33,.27,white);
  // Sloping panoramic glazing between the broad lower deck and gently rounded roof.
  const floor=[[-14.64,.52],[-13.30,3.01],[-10.33,4.39],[-5.66,4.76],[8.93,4.78],[13.46,4.37],[15.51,3.23]],
        roof=[[-12.79,.45],[-11.93,2.77],[-9.55,4.03],[-5.41,4.43],[8.75,4.39],[12.78,3.94],[14.65,2.98]];
  for(const s of both)for(let k=1;k<floor.length;k++){
    const a=floor[k-1],b=floor[k],c=roof[k],d=roof[k-1];const p=[s*a[1],2.65,a[0]],q=[s*b[1],2.65,b[0]],r=[s*c[1],4.62,c[0]],t=[s*d[1],4.62,d[0]];
    panel(f,[p,q,r,t],dark);const count=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2.0);
    for(let j=0;j<count;j++){const u=j/count;f.rod([p[0]+(q[0]-p[0])*u,p[1],p[2]+(q[2]-p[2])*u],[t[0]+(r[0]-t[0])*u,t[1],t[2]+(r[2]-t[2])*u],.048,white);}
  }
  for(const k of [0,floor.length-1]){
    const [z,w]=floor[k],[rz,rw]=roof[k];panel(f,[[-w,2.65,z],[w,2.65,z],[rw,4.62,rz],[-rw,4.62,rz]],dark);
  }
  f.slab(ringOutline(roof),4.61,.27,white);f.egg(0,4.93,1.88,7.77,.56,22.94,white);
  for(const s of both){f.box(s*1.89,5.23,2.75,1.69,.13,12.41,0xa1abac);f.egg(s*1.29,5.18,8.52,.83,.44,1.12,white);}
}
