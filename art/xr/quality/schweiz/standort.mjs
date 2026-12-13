import {archive,barracks,alpineHut,clinic} from "./hochbau.mjs";
import {Shape,ExtrudeGeometry,TorusGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],render=0xc6beaa,stone=0x918e81,timber=0x826b54,trim=0xd9ceaf,slate=0x5e6969,green=0x66715e;
function face(f,points,x,z,d,ink){
  const shape=new Shape();points.forEach(([xx,y],i)=>i?shape.lineTo(xx,y):shape.moveTo(xx,y));shape.closePath();
  f.part(new ExtrudeGeometry(shape,{depth:d,bevelEnabled:false}),ink,x,0,z-d/2);
}
function roof(f,x,z,w,d,eave,rise,ink,wall,over=.32){
  face(f,[[-w/2,eave],[0,eave+rise],[w/2,eave]],x,z,d,wall);
  const a=Math.atan2(rise,w*.5);
  for(const s of sides){
    f.box(x+s*w*.25,eave+rise*.5,z,Math.hypot(w/2,rise)+over*2,.15,d+over*2,ink,0,0,-s*a);
    f.rod([x+s*(w/2+over*.79),eave-over*.35,z-d/2-over],[x+s*(w/2+over*.79),eave-over*.35,z+d/2+over],.072,slate);
  }
}
function window(f,x,y,z,w,h,lateral=false,shutter=false){
  const i=f.parts.length;
  f.box(0,0,0,w+.14,h+.16,.113,trim);f.box(0,0,-.071,w,h,.042,"glass");
  f.box(0,0,-.104,.052,h,.032,timber);f.box(0,h*.081,-.105,w,.051,.033,timber);
  f.box(0,-h*.548,-.042,w+.20,.10,.21,stone);
  if(shutter)for(const s of sides){f.box(s*w*.78,0,0,w*.41,h+.04,.095,green);for(let j=0;j<5;j++)f.box(s*w*.78,h*(-.36+j*.169),-.063,w*.34,.035,.031,0x49594c);}
  const angle=lateral?(x<0?Math.PI/2:-Math.PI/2):z>0?Math.PI:0;
  for(const p of f.parts.slice(i))p.rotateY(angle).translate(x,y,z);
}
function door(f,x,y,z,w,h,ink=timber){
  const s=Math.sign(z);f.box(x,y,z,w+.17,h+.14,.134,stone);
  for(const t of sides){
    f.box(x+t*w*.245,y,z+s*.083,w*.47,h,.087,ink);
    for(let j=0;j<4;j++)f.box(x+t*w*.245+(j-1.5)*w*.105,y,z+s*.135,.019,h*.95,.022,0x5b5b51);
    f.box(x+t*.11,y,z+s*.145,.067,.143,.039,"metal");
  }
}
function walls(f,w,d,h,ink){
  f.box(0,h*.5,0,w,h,d,ink);
  f.box(0,.234,0,w+.116,.468,d+.116,stone);
}
function lengthwise(f,w,d,height,count,levels,shutters){
  for(const s of sides)for(let j=0;j<count;j++)for(const y of levels){
    window(f,s*(w*.5+.035),y,d*((j+.5)/count-.5)*.91,1.12,height,true,shutters);
  }
}
function boards(f,w,d,base,h){
  for(const s of sides)for(let j=0;j<Math.floor(h/.22);j++){
    f.box(s*w*.502,base+j*.22,0,.044,.037,d,0x6f604e);
    f.box(0,base+j*.22,s*d*.501,w,.037,.044,0x6f604e);
  }
}
function hall(f,garage){
  const w=garage?17.9:29.3,d=garage?12.1:23,eave=garage?4.81:6.78,rise=garage?.93:2.39;
  walls(f,w,d,eave,garage?render:0xb2b4a6);
  if(garage)roof(f,0,0,w,d,eave,rise,slate,render);
  else for(const offset of [-w/3,0,w/3])roof(f,offset,0,w/3,d,eave,rise,slate,0xb2b4a6,.16);
  const n=garage?3:6,extent=w*(garage?.73:.91);
  for(let j=0;j<n;j++){
    const x=(j+.5-n/2)*extent/n-(garage?w*.102:0),ww=extent/n-.09,h=eave-.43;
    f.box(x,h*.5+.11,-d*.503,ww,h,.14,0x65776d);
    if(garage){
      for(let k=1;k<8;k++)f.box(x,h*k/8,-d*.504-.095,ww*.98,.042,.035,0xa5aca7);
      for(const y of [.49,.65,.81])for(const offset of [-.24,.24]){
        f.box(x+ww*offset,h*y,-d*.505-.17,ww*.443,h*.124,.055,"glass");
      }
    }
    else{for(let k=-2;k<=2;k++)f.box(x+ww*k*.18,h*.50,-d*.504-.095,.047,h*.91,.054,0x85948a);}
    f.box(x,h*.78,-d*.505-.099,ww*.87,.52,.034,"glass");
    for(const s of sides)f.box(x+s*ww*.21,h*.78,-d*.505-.122,.053,.51,.036,slate);
  }
  lengthwise(f,w,d,.96,garage?3:6,[eave-.93],false);
  if(garage){window(f,w*.384,2.52,-d*.506,1.69,1.08);door(f,w*.388,1.02,d*.505,1.04,2.00);}
  else{
    f.box(0,eave-.15,-d*.507,w*.96,.28,.48,slate);
    for(const center of [-w/3,0,w/3]){
      for(let i=-3;i<=3;i++){
        const x=center+i*.80,h=1.60-Math.abs(i)*.32;
        f.box(x,eave+.18+h*.5,-d*.506,.68,h,.12,"glass");
      }
    }
    for(const x of [-w/6,w/6])f.box(x,eave*.50,-d*.518,.30,eave,.26,trim);
  }
}
function stable(f){
  walls(f,10.51,25.17,3.93,render);roof(f,0,0,10.51,25.17,3.94,2.27,0x88614d,timber);
  for(const s of sides){
    door(f,0,1.58,s*12.63,3.00,3.08);door(f,0,4.60,s*12.63,1.37,1.12);
    f.box(0,6.22,s*6.81,.90,.68,1.37,timber);f.box(0,6.58,s*6.81,1.12,.15,1.62,slate);
    for(let j=0;j<7;j++){
      const z=(j-3)*3.28,x=s*5.30;
      if(j%2===1){
        f.box(x,1.40,z,.106,2.59,1.80,timber);
        f.box(x+s*.071,1.42,z,.053,.11,1.82,slate);
        f.box(x+s*.095,2.15,z,.044,.83,1.37,0x55483c);
      }else window(f,x,2.10,z,1.39,.89,true);
      const spring=j%2===1?2.72:2.57;
      for(let k=-3;k<=3;k++){
        const dz=k*.24;
        f.box(x+s*.10,spring+.16*(1-(dz/.78)**2),z+dz,.15,.14,.25,0x945f47,-dz*.42);
      }
      f.rod([x,3.05,z+1.15],[x+s*.42,3.91,z+1.15],.080,timber);
    }
  }
}
function boathouse(f){
  const w=7.63,d=15.30,wall=3.91;
  // The slip opening looks through the shell down to the jetty.
  for(const s of sides){f.box(s*w*.50,wall/2,0,.19,wall,d,timber);lengthPosts(s);}
  function lengthPosts(s){for(let j=0;j<11;j++)f.box(s*w*.517,wall/2,(j-5)*1.43,.07,wall,.068,0x685c4d);}
  f.box(0,wall/2,d*.50,w,wall,.18,timber);f.box(0,wall-.31,-d*.50,w,.62,.21,timber);
  roof(f,0,0,w,d,wall,1.69,slate,timber);
  for(const s of sides)f.box(s*w*.438,1.73,-d*.498,.78,3.47,.21,timber);
  for(let j=0;j<20;j++){const z=(j-9.5)*.83;f.box(w*.588,.32,z,1.33,.19,.79,woodDeck);}
  for(const z of [-7.34,-3.70,0,3.70,7.34])for(const x of [w*.52,w*.66])f.rod([x,.01,z],[x,.67,z],.089,timber);
  lengthwise(f,w,d,.90,4,[2.45],false);
}
const woodDeck=0x9b8369;
export function site(f,{id}){const build={zeug:archive,kaserne:barracks,huette:alpineHut,hangar:()=>hall(f,false),garage:()=>hall(f,true),stall:stable,sanihaus:clinic,bootshaus:boathouse};build[id](f);}
function beret(f,col){
  f.rod([0,1.657,0],[0,1.689,0],.133,0x424b42);
  f.egg(0,0,0,.324,.122,.284,col);f.parts.at(-1).rotateZ(-.16).translate(.022,1.710,.004);
  f.egg(-.093,1.705,-.111,.045,.053,.021,"metal");
}
function service(f){
  figure(f,{family:"militia",headwear:"bare"});f.parts=f.parts.filter(p=>p.userData.joint==="head");
  const grey=0x6e736d;
  for(const s of sides){
    f.egg(s*.104,.084,-.044,.177,.164,.288,"rubber");
    f.rod([s*.104,.128,0],[s*.101,.55,0],.078,grey,.094);f.rod([s*.101,.54,0],[s*.09,.95,0],.096,grey,.108);
    f.rod([s*.205,1.345,0],[s*.240,1.111,.010],.080,grey,.067);f.rod([s*.240,1.111,.010],[s*.248,.962,-.018],.067,grey,.056);
    f.egg(s*.248,.935,-.015,.095,.125,.098,"skin");
  }
  f.hull([[.91,.207,0,.141],[1.046,.183,0,.134],[1.329,.233,0,.155],[1.410,.137,0,.104]],grey,12);f.parts.at(-1).rotateX(-Math.PI/2);
  panel(f,[[-.089,1.39,-.094],[.089,1.39,-.094],[0,1.238,-.145]],trim);
  panel(f,[[-.022,1.376,-.115],[.022,1.376,-.115],[.017,1.285,-.15],[0,1.25,-.16],[-.017,1.285,-.15]],"dark");
  for(const s of sides){seam(f,[[s*.137,1.384,-.093],[s*.095,1.323,-.14],[s*.13,1.301,-.143],[0,1.22,-.162]],.009,0x505a53);f.box(s*.112,1.19,-.146,.097,.037,.018,grey);}
  for(let i=0;i<3;i++)f.egg(0,1.08+i*.061,-.151,.024,.024,.017,"metal");
  beret(f,0x35483c);
}
export function person(f,{id}){
  if(id==="tenue")return service(f);
  const family={gebirge:"alpine",medic:"medic",pilot:"pilot"}[id]??"militia";
  figure(f,{family,headwear:id==="train"?"bare":"standard"});
  if(id==="train"){
    beret(f,0x53614a);
    for(const s of sides)f.rod([s*.122,.143,s*.041],[s*.112,.405,s*.027],.089,0x575247,.097);
    f.part(new TorusGeometry(.116,.016,7,24),timber,.269,.904,-.117,.18,.49,.23);
  }
  if(id==="gebirge")for(let j=0;j<3;j++)f.part(new TorusGeometry(.123,.014,7,24),0xb69164,-.120,1.216,.241+j*.021,.07,.16,.12);
  if(id==="pilot"){
    f.egg(0,1.553,-.139,.151,.141,.099,"frame");
    f.egg(0,1.641,-.125,.251,.114,.109,0x353c40);
    for(const s of sides){
      f.egg(s*.129,1.622,-.018,.056,.128,.119,0x757768);
      seam(f,[[s*.115,1.602,-.097],[s*.085,1.57,-.156],[s*.052,1.553,-.173]],.009,"frame");
    }
    seam(f,[[.039,1.539,-.169],[.074,1.454,-.202],[.108,1.399,-.188],[.142,1.33,-.164]],.022,"rubber");
  }
  f.box(.326,1.300,.008,.016,.070,.072,0xa44441);f.box(.337,1.30,.008,.012,.046,.015,"white");f.box(.338,1.30,.008,.012,.016,.047,"white");
}
export function boat(f){
  const hull=0x646e66,rubber=0x434a48;
  const stations=[[-6.52,.09,1.36,.13],[-5.45,.99,1.07,.53],[-3.92,1.73,.94,.77],[-1.63,1.98,.87,.83],[3.85,1.96,.85,.79],[6.47,1.72,.89,.73]];
  f.hull(stations,hull,8);
  const outline=stations.map(([z,b,y,h])=>[b*.94,z]);
  f.slab([...outline,...outline.slice().reverse().map(([x,z])=>[-x,z])],1.53,.14,0x858e80);
  for(const s of sides){
    const rub=stations.map(([z,b,y,h])=>[s*b*.961,y+h*.43,z]);seam(f,rub,.103,rubber);
    const rail=[[-5.89,.56],[-4.99,1.10],[-3.86,1.56],[-2.68,1.78],[2.39,1.80],[5.89,1.62]];
    for(const [z,x] of rail)f.rod([s*x,1.65,z],[s*x,2.24,z],.037,"metal");
    seam(f,rail.map(([z,x])=>[s*x,2.24,z]),.040,"metal");
  }
  f.box(0,2.19,.04,2.80,1.02,5.87,hull);
  f.hull([[-2.91,1.47,2.56,.34],[-2.21,1.40,2.81,.62],[2.21,1.40,2.81,.62],[2.78,1.40,2.76,.57]],green,8);
  f.box(0,3.42,.21,2.89,.175,5.02,slate);
  for(const s of sides){
    const pane=[[s*.055,2.66,-2.97],[s*1.21,2.66,-2.95],[s*1.19,3.32,-2.24],[s*.055,3.32,-2.25]];
    panel(f,pane,"glass");seam(f,[...pane,pane[0]],.033,slate);
    for(let i=0;i<4;i++){const z=-1.65+i*1.04;f.box(s*1.327,2.99,z,.064,.59,.92,slate);f.box(s*1.368,2.99,z,.03,.50,.82,"glass");}
    f.rod([s*.62,3.48,.76],[s*.27,4.61,.89],.078,slate);
    f.rod([s*1.29,1.68,4.66],[s*1.29,1.95,4.66],.09,"metal");
  }
  f.box(0,4.59,.90,1.43,.11,.24,"metal");f.egg(0,4.77,.90,.66,.25,.49,trim);
  f.rod([0,3.47,1.36],[0,5.09,1.52],.047,"metal");
  f.box(0,1.75,4.39,1.30,.17,1.91,green);
}
