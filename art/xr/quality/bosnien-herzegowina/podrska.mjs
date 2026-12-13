import {TorusGeometry} from "three";
import {equipment} from "../liechtenstein/geraete.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {person as field} from "../slowakei/standort.mjs";
import {seam,panel} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],gold=0xbda264,navy=0x304056;
export function parade(f,band,jacket=navy,trousers=navy,cap=navy){
  figure(f,{family:"militia",headwear:"bare"});f.parts=f.parts.filter(p=>p.userData.joint==="head");
  f.hull([[.88,.216,.006,.146],[1.07,.185,0,.14],[1.33,.227,.004,.156],[1.41,.14,0,.111]],jacket,14);f.parts.at(-1).rotateX(-Math.PI/2);
  for(const s of sides){
    const x=s*.102;
    f.egg(x,.088,-.043,.172,.15,.273,"rubber");
    f.rod([x,.13,0],[x,.54,.009],.080,trousers,.092);f.rod([x,.52,.009],[x,.94,0],.093,trousers,.115);
    f.rod([s*.193,1.34,.012],[s*.247,1.12,0],.077,jacket,.064);
    const hand=[s*.228,band?1.045:.94,band?-.204:-.018];
    f.rod([s*.247,1.13,0],hand,.068,jacket,.050);f.egg(...hand,.099,.104,.103,"white");
    if(band)f.rod(hand,[s*.063,1.056,-.369],.011,"wood");
    f.box(s*.148,1.375,.008,.114,.026,.081,gold);
  }
  for(let j=0;j<5;j++)f.egg(0,1.05+j*.06,-.148,.018,.021,.018,gold);
  seam(f,[[.159,1.377,-.035],[.22,1.269,-.072],[.20,1.21,-.13],[.137,1.256,-.14],[.12,1.365,-.109]],.013,gold);
  f.egg(0,1.677,-.064,.291,.041,.319,"rubber");
  f.rod([0,1.676,0],[0,1.762,.013],.139,cap,.172);f.box(0,1.725,-.148,.045,.040,.016,gold);
  if(band){
    seam(f,[[-.16,1.37,-.094],[0,1.14,-.166],[.141,.931,-.172]],.027,"white");
    f.rod([0,.74,-.253],[0,.966,-.253],.173,0x765c4e);
    for(const y of [.742,.969])f.rod([0,y,-.253],[0,y+.017,-.253],.18,"white");
    for(let j=0;j<10;j++){const a=j*Math.PI/5,x=.172*Math.sin(a),z=-.253+.172*Math.cos(a);
      f.rod([x,.75,z],[x,.962,z],.009,"metal");}
  }
}
export function person(f,{id}){
  if(id==="garda"||id==="orkestar")return parade(f,id==="orkestar");
  if(id==="pilot"){
    figure(f,{family:"pilot"});
    seam(f,[[.143,1.615,.005],[.154,1.562,-.049],[.079,1.546,-.151]],.011,"rubber");
    f.egg(.069,1.547,-.151,.045,.027,.032,"frame");return;
  }
  field(f,{id:({pjesadija:"strelec",sanitet:"zdravotnik",mehanicar:"mechanik",deminer:"strelec"})[id]});
  f.box(.262,1.312,-.012,.026,.073,.079,0x435782);
  panel(f,[[.277,1.34,-.048],[.277,1.34,.022],[.277,1.276,.022]],gold);
  if(id==="deminer"){
    f.box(0,1.239,-.162,.39,.37,.088,0x747d64);f.egg(0,1.438,-.103,.319,.178,.205,0x777e64);
    f.egg(0,1.594,-.127,.286,.213,.096,0x678089);
    seam(f,[[-.139,1.681,-.133],[0,1.70,-.167],[.139,1.681,-.133]],.017,"frame");
  }
}
export function toolsModel(f,{id}){
  if(id==="vedro"){
    f.rod([0,.08,0],[0,1.18,0],.48,0xb85d36,.79);
    f.part(new TorusGeometry(.784,.033,8,32),0x454843,0,1.18,0,Math.PI/2);
    f.rod([0,1.181,0],[0,1.186,0],.75,0x795441);
    for(let j=0;j<12;j++){const a=j*Math.PI/6,point=(r,y)=>[r*Math.cos(a),y,r*Math.sin(a)];
      f.rod(point(.48,.08),point(.79,1.18),.022,0x776650);
      if(j%2===0)f.rod(point(.78,1.19),point(.07,1.89),.019,"canvas");
    }
    f.part(new TorusGeometry(.071,.018,8,16),"metal",0,1.956,0);return;
  }
  if(id==="nosila"){
    for(const s of sides){
      for(const k of sides){const z=k*.70;
        f.wheel(s*.243,.078,z,.074,.060);f.rod([s*.243,.096,z],[s*.243,.181,z],.025,"metal");
        f.rod([s*.23,.175,z],[s*.23,.68,-z],.031,0xd1a83e);}
      f.rod([s*.25,.70,-.94],[s*.25,.70,.97],.034,"metal");
      seam(f,[[s*.27,.77,-.36],[s*.27,.89,-.32],[s*.27,.89,.32],[s*.27,.77,.36]],.024,0xc9a43e);
    }
    f.box(0,.765,.24,.49,.103,1.26,0x353c3e);f.box(0,.861,-.63,.49,.105,.54,0x353c3e,.32);return;
  }
  if(id==="detektor"){
    f.part(new TorusGeometry(.119,.017,8,24).scale(1,1.35,1),"frame",0,.039,-.50,Math.PI/2);
    f.rod([0,.045,-.426],[0,.30,.56],.018,"metal");
    f.rod([0,.217,.233],[0,.334,.19],.028,"rubber");
    for(const s of sides)f.box(s*.055,.342,.52,.025,.104,.126,"frame",0,0,-s*.22);
    return;
  }
  if(id==="damm"){
    const sand=[0xc3b49a,0xb6a588,0xd1c3a9,0xaca08a];
    for(let layer=0;layer<3;layer++)for(let line=0;line<(layer===2?1:2);line++)for(let j=0;j<6-layer%2;j++){
      const phase=j*2.17+layer*.87+line*1.79,x=(j-2.55+layer%2*.50)*.48,y=.094+layer*.154,z=(line-.49)*.32+(layer===2?.16:0)+.034*Math.sin(phase);
      const start=f.parts.length;f.egg(0,0,0,.536+.037*Math.cos(phase),.21,.337,sand[(j+layer+line)%4]);
      f.box(.246,0,.026,.093,.087,.201,sand[(j+layer+line)%4]);
      for(const p of f.parts.slice(start))p.rotateY(.115*Math.sin(phase)).rotateZ(.039*Math.cos(phase)).translate(x,y,z);
    }return;
  }
  equipment(f,{id:({svjetlo:"licht",pumpa:"pumpe",damm:"schutzdamm",sator:"zelt"})[id]});
}
export function vessel(f,{id,size:[w,l]}){
  const soft=id==="camac",ink=soft?0x4e5c53:0x8a9999;
  const pairs=[[-.48,.06,.68],[-.37,.66,.57],[-.19,.96,.49],[.22,1,.48],[.43,.91,.49]].map(([z,b,h])=>[z*l,b*w*.47,h]);
  const floor=[];
  for(const s of sides){
    const line=pairs.map(([z,b,h])=>[s*b,h,z]);
    for(let j=1;j<pairs.length;j++){
      const [z,b,h]=pairs[j-1],[zz,bb,hh]=pairs[j];
      panel(f,[[s*b*.72,.12,z],[s*bb*.72,.12,zz],[s*bb,hh,zz],[s*b,h,z]],ink);
      if(soft){f.rod(line[j-1],line[j],.15,ink);f.egg(...line[j],.30,.30,.30,ink);}
    }
    seam(f,line,soft?.027:.035,soft?"rubber":"metal");
    if(soft)seam(f,line.map(([x,y,z])=>[x*1.06,y+.137,z]),.014,"canvas");
    floor.push(...(s===1?[...pairs].reverse():pairs).map(([z,b])=>[s*b*.73,z]));
  }
  f.slab(floor,.104,.058,soft?0x636c62:0x778581);f.box(0,.36,pairs.at(-1)[0],w*.83,.46,.08,ink);
  for(const z of [-.25,.12])f.box(0,.40,l*z,w*(z<0?.61:.86),.071,.29,soft?"wood":ink);
  if(!soft){f.box(.32,.559,-.16,.45,.69,.33,"metal");f.part(new TorusGeometry(.126,.017,8,18),"frame",.32,.91,-.01,-.48);}
  f.egg(0,.68,l*.453,.32,.37,.45,"frame");f.rod([0,.58,l*.455],[0,.056,l*.47],.079,"metal");
}
