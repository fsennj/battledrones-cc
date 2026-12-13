import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {husar} from "../bundesheer/husar.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";

const paint=0x59634a, edge=0x454f40, sides=[-1,1];
function flag(f,x,y,z){
  for(const [i,c] of [0x37774f,"white","red"].entries()) f.box(x,y,z+(i-1)*.075,.018,.13,.077,c);
}
function hatch(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.053,z],r,"dark");
  f.rod([x,y+.051,z],[x,y+.095,z],r*.92,paint);
  f.box(x,y+.127,z+.05,.16,.063,.046,"metal");
}
export function armour(f,{id,size:[w,l,h]}){
  const heavy=id==="ariete", wheeled=id==="centauro"||id==="freccia", long=heavy||id==="centauro";
  const hull=heavy?7.45:id==="centauro"?7.4:id==="freccia"?8.1:l, roof=h*(heavy?.55:wheeled?.68:.66);
  if(wheeled)chassis(f,w,hull,.55,[-.334,-.110,.14,.353]);
  else running(f,w*.95,hull*.91,0,heavy?.39:.35,heavy?7:6);
  panelBody(f,w*.94,-hull*.5,hull*.485,.68,roof*.94,roof,hull*(long?.14:.13),.14,paint);
  const tz=hull*(heavy?.035:id==="centauro"?.15:-.045), tw=w*(heavy?.83:long?.71:.52);
  const td=hull*(heavy?.45:long?.37:.276);
  f.rod([0,roof-.046,tz],[0,roof+.085,tz],tw*.38,"dark");
  panelBody(f,tw,tz-td*.5,tz+td*.5,roof+.051,h*.906,h*.898,td*.20,td*.095,edge);
  panelBody(f,tw*.88,tz-td*.33,tz+td*.44,h*.877,h*.93,h*.934,.13,.09,paint);
  if(heavy){
    for(const side of sides){
      const x=side*tw*.205;
      const start=f.parts.length;
      panelBody(f,tw*.407,tz-td*.56,tz-td*.07,h*.664,h*.84,h*.916,td*.128,.036,0x677058);
      f.parts[start].rotateY(-side*.13).translate(x,0,0);
    }
  }else if(id==="centauro"){
    // The Centauro's basket projects aft of the turret.
    const z=tz+td*.495;
    f.box(0,h*.79,z+.19,tw*.84,.075,.49,edge);
    for(const t of [-.4,-.20,0,.20,.4])f.rod([tw*t,h*.79,z+.41],[tw*t,h*.919,z+.41],.026,edge);
    f.rod([-tw*.41,h*.919,z+.41],[tw*.41,h*.919,z+.41],.031,edge);
  }
  const bore=heavy?.112:long?.09:.054, muzzle=long?-l*.68:-hull*.49;
  const pivot=[0,h*.776,tz-td*.47];
  f.egg(...pivot,tw*.36,h*.22,.53,paint);
  f.rod(pivot,[0,h*.79,muzzle],bore,"dark",bore*.73);
  f.rod([0,h*.78,pivot[2]-.16],[0,h*.786,(muzzle+pivot[2])*.5],bore*1.46,paint,bore*1.17);
  hatch(f,-tw*.19,h*.931,tz+.08,tw*.115);
  f.box(tw*.19,h*.969,tz-.12,tw*.18,.14,.21,edge);
  f.box(tw*.19,h*.976,tz-.232,tw*.133,.075,.025,"glass");
  for(const s of sides){
    flag(f,s*w*.469,roof*.89,hull*.20);
    if(!wheeled)for(let i=0;i<6;i++)f.box(s*w*.477,roof*.76,hull*(-.328+i*.131),.075,roof*.29,hull*.123,i%3===1?edge:paint);
    for(let i=0;i<3;i++)f.box(s*tw*.29,h*.95,tz+td*(.09+i*.091),.20,.04,.05,"metal");
    for(let i=0;i<5;i++)f.box(s*w*.279,roof+.019,hull*(.28+i*.028),w*.27,.045,.060,"dark");
    // Rear lamps sit just outside the rear plate.
    f.box(s*w*.388,roof*.83,hull*.475,.13,.12,.08,"red");
  }
  // Trace the sloping nose itself so lamps, access plates and their seals sit flush.
  const glacisY=t=>.68+(roof*.94-.68)*t, glacisZ=t=>-hull*.50+hull*(long?.14:.13)*t-.024;
  const onNose=(x,t)=>[x,glacisY(t),glacisZ(t)];
  const frontPlate=[onNose(-w*.287,.21),onNose(w*.286,.21),onNose(w*.25,.81),onNose(-w*.25,.81)];
  panel(f,frontPlate,heavy?0x676e54:0x626b51);
  seam(f,[...frontPlate,frontPlate[0]],.016,edge);
  for(const s of sides){
    const lamp=onNose(s*w*.359,.69);
    f.box(...lamp,.30,.162,.18,edge);
    f.box(lamp[0],lamp[1]+.01,lamp[2]-.10,.177,.097,.032,"cream");
    f.box(lamp[0]+s*.105,lamp[1]+.01,lamp[2]-.10,.046,.09,.035,"orange");
    const tow=onNose(s*w*.318,.23);
    seam(f,[[tow[0]-.085,tow[1],tow[2]],[tow[0]-.085,tow[1]-.094,tow[2]-.071],[tow[0]+.085,tow[1]-.094,tow[2]-.071],[tow[0]+.085,tow[1],tow[2]]],.027,"metal");
    const y=roof*.90;
    for(let j=0;j<(wheeled?3:2);j++){
      const zz=hull*(.014+j*.124),len=hull*.106,xx=s*w*.474;
      f.box(xx,y,zz,.134,.236,len,edge);
      f.box(xx+s*.072,y+.013,zz,.030,.198,len-.041,paint);
      for(const k of [-1,1])f.box(xx+s*.094,y+.052,zz+k*len*.32,.021,.060,.047,"metal");
    }
    if(wheeled){
      for(const [a,b] of [[-.35,-.08],[.09,.39]]){
        const ax=s*w*.432,wt=w*.124;
        f.slab([[ax-wt/2,hull*a],[ax+wt/2,hull*a],[ax+wt/2,hull*b],[ax-wt/2,hull*b]],1.17,.086,paint);
      }
      for(let j=0;j<3;j++){
        const z=hull*(-.22+j*.22),x=s*w*.451;
        seam(f,[[x,1.14,z-.14],[x+s*.095,.89,z-.14],[x+s*.095,.89,z+.14],[x,1.14,z+.14]],.024,"metal");
      }
    }
    const basket=tz+td*.46,dx=s*tw*.37;
    seam(f,[[dx,h*.845,basket],[dx,h*.862,basket+.25],[dx,h*.969,basket+.25],[dx,h*.969,basket-.18]],.026,edge);
    f.box(dx,h*.906,basket+.026,tw*.152,.16,.38,0x687055);
  }
  const hoodZ=-hull*(heavy?.282:.30),hoodY=roof*.954;
  hatch(f,-w*.215,hoodY,hoodZ,.234);
  for(let i=0;i<6;i++)f.box(w*.19,hoodY+.022,hoodZ+i*.081-.17,w*.243,.041,.042,edge);
  f.box(-w*.21,hoodY+.122,hoodZ-.118,.25,.092,.088,edge);
  f.box(-w*.21,hoodY+.131,hoodZ-.168,.195,.045,.018,"glass");
  if(!long){
    f.box(0,roof*.69,hull*.488,w*.58,roof*.56,.064,"dark");
    f.box(0,roof*.69,hull*.494,w*.54,roof*.52,.048,paint);
    hatch(f,0,roof,hull*.21,.29);
  }
}
export function truck(f,{id,size:[w,l,h]}){
  if(id==="lince"){husar(f);flag(f,1.0,1.31,-.70);return;}
  const small=id==="vm90"||id==="ambulanza", hook=id==="aps95",r=small?.39:.53, deck=small?.90:1.23;
  chassis(f,w,l,r,small?[-.295,.30]:hook?[-.36,-.16,.214,.373]:[-.325,.188,.355]);
  const face=small?-l*.331:-l*.47, end=small?-l*.012:-l*.204;
  cab(f,w*.91,face,end,r*1.56,h*(small?.84:.92),small?.24:.19,paint);
  if(small)panelBody(f,w*.83,-l*.49,face+.04,.65,h*.47,h*.55,.048,.03,edge);
  f.box(0,deck*.82,-l*.488,w*.92,.16,.20,"dark");
  for(let i=0;i<5;i++)f.box(0,deck*(.98+i*.089),-l*(small?.49:.46),w*.43,.034,.04,"rubber");
  lamps(f,w,deck*1.06,-l*.49);
  const z0=end+.13,z1=l*.47, d=z1-z0,z=(z1+z0)*.5;
  f.box(0,deck,z,w*.93,.17,d,"dark");
  if(id==="vm90")canvasBody(f,w,l,h,deck);
  if(id==="ambulanza"){
    panelBody(f,w*.96,z0,z1,deck,h*.986,h,.04,.075,0x858b70);
    for(const s of sides){
      f.box(s*w*.483,h*.66,z,.022,.60,.61,"white");
      f.box(s*w*.49,h*.66,z,.019,.43,.15,"red");f.box(s*w*.49,h*.66,z,.019,.15,.43,"red");
      f.box(s*w*.236,h*.646,z1+.016,w*.45,h*.63,.039,edge);
      f.box(s*w*.236,h*.68,z1+.044,w*.423,h*.52,.024,paint);
      f.box(s*w*.236,h*.792,z1+.062,.30,.20,.025,"glass");
      f.egg(s*w*.33,h*.98,z0+.22,.13,.15,.13,0x467eb1);
    }
  }
  if(!small){
    const wall=hook?h*.465:.61, back=hook?z0+.50:z0;
    for(const s of sides){
      f.box(s*w*.46,deck+wall*.5,z+(back-z0)*.5,.085,wall,z1-back,paint);
      for(let i=0;i<9;i++)f.box(s*w*.484,deck+wall*.5,back+(z1-back)*(i+.5)/9,.035,wall*.97,.065,edge);
    }
    for(const endZ of [back,z1])f.box(0,deck+wall*.5,endZ,w*.90,wall,.095,paint);
    for(let i=0;i<7;i++)f.box(w*(-.37+i*.123),deck+.103,z,w*.115,.038,d*.97,"wood");
    if(hook){
      for(const s of sides)f.rod([s*.19,deck,z0+.56],[s*.19,h*.91,z0+.10],.104,"metal");
      f.rod([0,h*.90,z0+.10],[0,h*.90,z0+.48],.13,"dark");
    }
  }
  for(const s of sides){flag(f,s*w*.46,deck*1.17,end-.25);f.box(s*w*.36,deck-.06,z1+.076,.21,.11,.045,"red");}
}
