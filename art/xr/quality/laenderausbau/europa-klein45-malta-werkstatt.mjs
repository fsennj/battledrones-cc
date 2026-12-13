import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {blades,fin} from "../bundesheer/luftfahrt.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {sides,wheels,dark,light,metal,glass,ring} from "./europa-klein45-form.mjs";
const silver=0xa9aeb0,signal=0xe95836;

function museumJet(f,row){
  const meteor=row.id==="meteor",length=row.size[1],span=row.size[0];
  const z=(t)=>length*t, mainY=meteor?1.64:1.18;
  const body=meteor?[[-.50,.045,-.06,.06],[-.47,.39,-.026,.33],[-.38,.66,0,.63],[-.20,.68,.054,.70],[.10,.59,.055,.61],[.32,.34,.40,.37],[.491,.08,.80,.096]]:[[-.50,.047,-.08,.071],[-.461,.47,0,.41],[-.349,.79,.02,.64],[-.201,.81,.038,.70],[-.048,.72,-.009,.57],[.113,.40,-.032,.36],[.168,.29,-.028,.28]];
  f.hull(body.map(([station,b,dy,h])=>[z(station),b,mainY+dy,h]),silver,24);
  if(!meteor)f.hull(body.slice(0,2).concat([[-.433,.605,0,.497]]).map(([station,b,dy,h])=>[z(station)-.012,b+.018,mainY+dy,h+.018]),signal,24);
  const cockZ=z(meteor?-.245:-.292);
  f.egg(0,mainY+.55,cockZ,meteor?.97:1.43,meteor?.82:.69,z(meteor?.16:.219),glass);
  for(const offset of [-.36,.30])f.rod([-.43,mainY+.64,cockZ+offset],[.43,mainY+.64,cockZ+offset],.034,silver);
  for(const sign of sides){
    const b=span/2,lead=meteor?-.110:-.180;
    f.slab([[0,z(lead)],[sign*b*.53,z(lead+.051)],[sign*b*.94,z(.04)],[sign*b,z(.080)],[sign*b*.975,z(.132)],[sign*b*.79,z(.15)],[0,z(.147)]],mainY-.09,.18,silver);
    if(meteor){
      const ex=sign*2.31;
      f.hull([[-2.05,.37,mainY+.006,.38],[-1.53,.57,mainY,.58],[-.19,.61,mainY,.60],[1.63,.46,mainY+.02,.45],[2.48,.29,mainY+.032,.29]],silver,20);
      f.parts.at(-1).translate(ex,0,0);
      f.rod([ex,mainY,-2.053],[ex,mainY,-2.084],.32,dark);
      f.rod([ex,mainY+.03,2.49],[ex,mainY+.03,2.52],.239,dark);
      f.slab([[0,z(.273)],[sign*2.45,z(.350)],[sign*2.40,z(.410)],[0,z(.404)]],mainY+.87,.10,silver);
      for(const [r,c] of [[.41,0x354a72],[.27,light],[.14,0xa23a38]])f.rod([sign*4.30,mainY+.10,z(.081)],[sign*4.30,mainY+.115+(.41-r)*.053,z(.081)],r,c);
    }else{
      f.slab([[sign*b*.55,z(-.067)],[sign*b*.943,z(.044)],[sign*b,z(.081)],[sign*b*.972,z(.131)],[sign*b*.77,z(.148)],[sign*b*.55,z(.145)]],mainY+.104,.036,signal);
      const x=sign*1.62;
      f.rod([x,mainY+.011,z(-.03)],[x,mainY+.19,z(.37)],.25,silver,.13);
      f.rod([x,mainY+.16,z(.235)],[x,mainY+.21,z(.429)],.191,signal,.115);
      fin(f,x,mainY+.15,z(.29),z(.18),1.13,signal,.31);
    }
    const wx=sign*(meteor?1.85:1.56);
    f.rod([wx,mainY,0],[wx,.28,z(.027)],.078,metal);f.wheel(wx,.27,z(.027),.27,.18);
  }
  if(meteor)fin(f,0,mainY+.22,z(.278),z(.20),2.17,silver,.40);
  else f.box(0,mainY+.30,z(.402),3.46,.145,z(.115),silver);
  f.rod([0,mainY-.32,z(-.355)],[0,.219,z(-.35)],.066,metal);f.wheel(0,.218,z(-.35),.218,.15);
}
function apronTug(f){
  const body=0xd8b349;
  for(const z of [-1.12,.92])wheels(f,.82,.34,z,.34,.22);
  f.box(0,.49,0,1.87,.54,3.38,body);
  f.box(0,.85,.63,1.77,.26,1.84,body);
  f.box(-.24,1.49,-.78,1.05,.093,1.09,body);
  for(const s of sides)for(const e of sides)f.rod([-.24+s*.48,.37,-.78+e*.46],[-.24+s*.47,1.47,-.78+e*.46],.041,metal);
  f.box(-.24,1.20,-1.25,.89,.43,.043,glass);f.box(-.24,.74,-.65,.58,.16,.59,dark);f.box(-.24,.99,-.36,.58,.48,.076,dark);
  for(const s of sides)f.box(s*.73,.65,-1.71,.27,.13,.054,light);
  f.rod([0,.43,1.72],[0,.43,1.94],.111,metal);f.box(0,.51,1.93,.29,.124,.18,dark);
}
function forklift(f){
  const ochre=0xb9954d;
  wheels(f,.71,.41,-.55,.41,.30);wheels(f,.66,.29,.88,.29,.25);
  f.box(0,.48,.17,1.44,.38,2.31,ochre);f.box(0,.76,.80,1.40,.53,.97,ochre);
  for(const s of sides)for(const e of sides)f.rod([s*.56,.66,-.13+e*.57],[s*.56,2.05,-.13+e*.57],.049,dark);
  f.box(0,2.08,-.12,1.30,.108,1.43,ochre);f.box(0,.86,-.14,.68,.16,.57,dark);f.box(0,1.16,.09,.66,.53,.084,dark);
  f.rod([0,.72,-.52],[0,1.16,-.46],.052,metal);ring(f,0,1.17,-.46,.17,.029,dark,"y");
  for(const s of sides){f.box(s*.35,1.21,-1.21,.118,2.32,.14,metal);f.box(s*.34,.69,-1.35,.10,1.29,.094,dark);
    f.box(s*.36,.108,-1.90,.135,.095,1.28,metal);}
  for(const y of [.24,1.03,2.29])f.box(0,y,-1.22,.84,.113,.12,metal);
}
function deliveryScooter(f,row){
  const red=0xb94238;
  for(const z of [-.604,.62]){f.wheel(0,.215,z,.215,.120);f.rod([-.08,.215,z],[.08,.215,z],.105,light);}
  f.box(0,.28,-.039,.39,.085,.78,red);
  for(const s of sides)f.egg(s*.162,.485,.435,.25,.48,.747,red);
  f.box(0,.708,.268,.37,.115,.59,dark);
  panel(f,[[-.209,.304,-.44],[.209,.304,-.44],[.198,.758,-.59],[-.198,.758,-.59]],red);
  f.rod([0,.214,-.604],[0,.94,-.533],.058,red);f.rod([-.32,.933,-.54],[.32,.933,-.54],.025,metal);
  f.egg(0,.939,-.57,.155,.13,.15,light);f.egg(0,.393,-.605,.19,.104,.44,red);
  f.box(0,.77,.734,.47,.063,.38,metal);
  if(row?.id==="bizzilla")f.box(0,.924,.734,.44,.24,.35,0xb98351);
}
function museumHangar(f){
  const grey=0x949b9c,r=14,span=34,levels=24;
  for(let j=0;j<levels;j++){
    const a=j*Math.PI/levels,b=(j+1)*Math.PI/levels;
    const point=(angle,z)=>[r*Math.cos(angle),.20+9.24*Math.sin(angle),z];
    panel(f,[point(a,-span/2),point(b,-span/2),point(b,span/2),point(a,span/2)],j%3?grey:0x899296);
    if(j%2===0)for(let i=0;i<9;i++){const z=-span/2+i*span/8;f.rod(point(a,z),point(b,z),.087,metal);}
    for(const s of sides)panel(f,[[0,.18,s*span/2],point(a,s*span/2),point(b,s*span/2)],grey);
  }
  for(const s of sides){f.box(s*4.12,2.99,-17.09,8.10,5.78,.13,0x67747a);
    for(let j=0;j<4;j++)f.box(s*(.93+j*1.96),3.65,-17.168,1.68,2.10,.032,glass);}
  f.box(0,.09,0,27.99,.17,34.2,dark);
}
export function malteseSwimmer(f,row){
  const diver=row?.id==="ghaddas";
  figure(f,{family:"militia",headwear:"bare"});
  f.parts=f.parts.filter(p=>p.userData.joint==="head");
  const black=0x343940,suit=diver?0x344041:0xba4037,vest=diver?0x2c383a:suit,limbs=diver?suit:"skin";
  f.egg(0,1.17,0,.445,.53,.285,vest);
  f.box(0,.967,0,.383,.079,.292,black);f.box(0,1.15,-.104,.32,.064,.12,black);
  for(const s of sides){
    const x=s*.119;
    f.rod([x,.94,0],[x,.64,0],.106,suit,.089);f.rod([x,.64,0],[x,.163,.015],.082,limbs,.052);
    f.egg(x,.126,-.015,.174,.21,.259,black);f.slab([[x-.073,-.03],[x+.073,-.03],[x+.095,-.31],[x+.11,-.54],[x-.11,-.54],[x-.095,-.31]],.044,.031,black);
    f.rod([s*.186,1.35,0],[s*.249,1.19,-.01],.080,suit,.063);f.rod([s*.249,1.19,-.01],[s*.263,.965,-.088],.063,limbs,.045);
    f.egg(s*.263,.96,-.092,.091,.115,.098,limbs);
    f.egg(s*.114,1.238,-.116,.119,.31,.113,vest);f.box(s*.125,1.291,-.174,.044,.172,.036,black);
  }
  if(diver){
    f.egg(0,1.60,.016,.263,.34,.260,suit);
    for(const s of sides){
      const x=s*.094;
      f.rod([x,1.03,.232],[x,1.43,.232],.087,0xc5c6bd);
      f.egg(x,1.440,.232,.174,.139,.174,0xc5c6bd);f.rod([x,1.449,.232],[x,1.54,.232],.036,metal);
      f.rod([x,1.151,.232],[x,1.207,.232],.091,dark);
    }
    const hose=[[.093,1.51,.23],[.204,1.472,.13],[.215,1.41,-.04],[.140,1.42,-.145],[.037,1.51,-.17]];
    for(let i=1;i<hose.length;i++)f.rod(hose[i-1],hose[i],.018,black);
    f.egg(0,1.51,-.176,.111,.089,.079,metal);
  }
  f.egg(0,1.61,-.107,.248,.125,.094,black);f.egg(0,1.62,-.15,.190,.071,.043,glass);
  if(!diver)f.rod([-.121,1.54,-.095],[-.134,1.78,-.04],.014,0xd4a73e);
}
function bulldog(f){
  const cream=0xe5e4df,red=0xaf373b;
  const stations=[[-3.46,.08,1.28,.108],[-3.23,.36,1.26,.29],[-2.12,.55,1.26,.43],[-1.0,.618,1.31,.47],[.12,.59,1.40,.53],[1.38,.348,1.44,.31],[2.72,.156,1.40,.15],[3.53,.045,1.39,.048]];
  const point=([z,w,y,h],angle)=>[Math.sin(angle)*w,y+h*Math.cos(angle),z];
  for(let i=1;i<stations.length;i++)for(let j=0;j<20;j++){
    const a=j*Math.PI/10,b=(j+1)*Math.PI/10;
    const colour=j>=5&&j<15?red:i<=2&&(j<=3||j>=16)?dark:cream;
    panel(f,[point(stations[i-1],a),point(stations[i],a),point(stations[i],b),point(stations[i-1],b)],colour);
  }
  f.egg(0,1.64,-1.01,1.02,.65,1.72,glass);
  for(const s of sides){
    f.rod([s*.46,1.52,-1.71],[s*.38,1.87,-1.35],.029,cream);
    f.rod([s*.47,1.53,-.36],[s*.356,1.87,-.49],.029,cream);
    f.slab([[0,-1.25],[s*4.96,-.62],[s*5.03,-.418],[s*4.95,.57],[0,.62]],1.023,.130,cream);
    f.slab([[0,1.90],[s*1.64,2.39],[s*1.57,2.70],[0,2.70]],1.35,.080,red);
    f.rod([s*.73,1.05,-.22],[s*1.14,.219,-.1],.065,metal);f.wheel(s*1.14,.215,-.10,.215,.149);
    for(const [rad,fill] of [[.165,red],[.113,cream],[.078,0x3b4e69]])f.rod([s*.523,1.50,.54],[s*(.537+(.165-rad)*.04),1.50,.54],rad,fill);
  }
  fin(f,0,1.43,1.85,1.68,1.11,cream,.67);
  f.rod([0,1.28,-3.43],[0,1.28,-3.56],.18,dark,.04);blades(f,0,1.28,-3.448,.97,2,"prop",dark);
  f.rod([0,1.03,-2.53],[0,.18,-2.55],.054,metal);f.wheel(0,.19,-2.55,.19,.13);
}
function waterTanker(f){
  const white=0xe1e1d8,tank=0xc4c9c8;
  f.box(0,.75,.07,1.62,.33,7.33,metal);
  for(const z of [-2.65,1.85,2.99])wheels(f,1.01,.54,z,.54,.32);
  f.box(0,1.69,-2.69,2.17,1.62,1.72,white);
  f.box(0,1.96,-3.564,1.91,.64,.039,glass);
  for(const s of sides){
    f.box(s*1.091,1.98,-2.69,.031,.58,1.22,glass);
    f.box(s*.83,1.08,-3.57,.33,.17,.042,light);
    f.box(s*.94,.78,1.55,.22,.21,3.93,metal);
    f.rod([s*.97,.98,-.92],[s*.97,.98,3.49],.065,0x5e6865);
  }
  f.box(0,1.19,-3.572,.98,.29,.045,dark);
  f.rod([0,1.91,-1.64],[0,1.91,3.41],1.04,tank);
  for(const z of [-1.38,.11,1.61,3.13])ring(f,0,1.91,z,1.042,.036,metal);
  f.box(0,2.95,.13,.51,.065,3.95,metal);
  for(const z of [-.69,.82,1.98])f.rod([0,2.96,z],[0,3.05,z],.255,tank);
  f.box(0,.68,3.59,2.19,.21,.16,metal);
  f.rod([-.47,.97,3.48],[.47,.97,3.48],.114,dark);
  for(const x of [-.38,.38]){f.rod([x,.97,3.46],[x,.97,3.72],.087,metal);ring(f,x,.97,3.73,.095,.019,light);}
}
export const malteseWorkshop={meteor:museumJet,vampire:museumJet,bulldog,rampa:apronTug,moll:forklift,bizzilla:deliveryScooter,hangar:museumHangar,ilma:waterTanker,ghaddas:malteseSwimmer};

