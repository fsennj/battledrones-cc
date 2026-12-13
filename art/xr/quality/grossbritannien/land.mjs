import {TorusGeometry} from "three";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";

const green=0x596651,edge=0x475449,sand=0x9c8968,pale=0xb19b77,sides=[-1,1];
function hatch(f,x,y,z,r,ink){
  f.rod([x,y-.035,z],[x,y+.041,z],r,edge);
  f.rod([x,y+.041,z],[x,y+.091,z],r*.93,ink);
  seam(f,[[x-.075,y+.088,z],[x-.075,y+.126,z],[x+.075,y+.126,z],[x+.075,y+.088,z]],.014,"metal");
}
function vents(f,x,y,z,w,n){
  for(let j=0;j<n;j++)f.box(x,y,z+j*.091,w,.039,.047,edge);
}
function tailLights(f,w,y,z){
  for(const s of sides){
    f.box(s*w*.35,y,z,.23,.134,.085,edge);
    f.box(s*w*.35,y+.012,z+.046,.145,.084,.034,"red");
  }
}
export function tracked(f,{id,size:[w,length,h]}){
  const tank=id.startsWith("challenger"),upgrade=id==="challenger3",ajax=id==="ajax";
  const l=tank?8.30:length, top=tank?1.41:ajax?1.93:1.82;
  running(f,w*.968,l*.91,.025,tank?.375:ajax?.339:.378,ajax?7:6);
  const front=-l*.49,back=l*.47,inset=tank?.99:.89,base=.68;
  panelBody(f,w*.945,front,back,base,top-.085,top,inset,.12,green);
  const onNose=(x,t)=>[x,base+(top-.085-base)*t,front+inset*t-.018];
  const lid=[onNose(-w*.30,.20),onNose(w*.26,.20),onNose(w*.20,.83),onNose(-w*.28,.83)];
  panel(f,lid,0x62705a);seam(f,[...lid,lid[0]],.014,edge);
  for(const s of sides){
    const n=ajax?7:6;
    for(let i=0;i<n;i++){
      const z=l*((i+.5)/n-.5)*.864, d=l*.844/n,xx=s*w*.465;
      f.box(xx,top*.77,z,.16,top*(tank?.39:.35),d,ajax||i%4===0?edge:green);
      f.box(xx+s*.088,top*.797,z,.036,top*.27,d-.045,green);
      for(const k of sides)f.box(xx+s*.109,top*.87,z+k*d*.31,.021,.048,.062,"metal");
    }
    const [x,y,z]=onNose(s*w*.36,.62);
    f.box(x,y,z,.29,.16,.15,edge);f.box(x,y,z-.085,.18,.094,.034,"cream");
    seam(f,[[x-.13,y-.086,z-.08],[x-.13,y+.12,z-.08],[x+.13,y+.12,z-.08],[x+.13,y-.086,z-.08]],.017,"metal");
    for(const k of [0,1])vents(f,s*w*.257,top+.018,l*(.287+k*.099),w*.32,5);
  }
  const tz=l*(tank?.018:ajax?.03:-.016),tw=w*(tank?.82:ajax?.66:.52);
  const td=l*(tank?.425:ajax?.325:.312),rise=h-top-.28;
  f.rod([0,top-.047,tz],[0,top+.072,tz],tw*.37,edge);
  panelBody(f,tw,tz-td*.5,tz+td*.50,top+.063,top+rise*.92,top+rise,td*(upgrade?.101:.21),.15,green);
  for(const s of sides){
    const first=f.parts.length;
    panelBody(f,tw*(upgrade?.33:.37),-td*.253,td*.24,top+.139,top+rise*(upgrade?.87:.71),top+rise*.964,td*(upgrade?.074:.17),.04,0x63705a);
    f.parts[first].rotateY(-s*(upgrade?.12:.22)).translate(s*tw*.308,0,tz-td*.233);
    f.box(s*tw*.416,top+rise*.60,tz+td*.247,tw*.22,rise*.47,td*.39,edge);
    for(let i=0;i<3;i++)f.box(s*tw*.526,top+rise*.59,tz+td*(.114+i*.12),.034,.095,.047,"metal");
  }
  const by=top+rise*.48,mz=tank?-length*.67:front+.13, start=tz-td*.49,r=tank?.102:ajax?.062:.050;
  f.egg(0,by,start,tw*.32,rise*.68,.48,green);
  f.rod([0,by,start],[0,by+.031,mz],r,edge,r*.84);
  f.rod([0,by,start-.08],[0,by+.014,(mz+start)*.51],r*1.44,green,r*1.23);
  hatch(f,-tw*.20,top+rise*.98,tz+.07,tw*.115,green);
  const px=tw*.213,py=top+rise;
  if(upgrade){
    f.rod([px,py,tz-.13],[px,py+.224,tz-.13],.143,edge);
    f.egg(px,py+.29,tz-.13,.39,.30,.35,green);
    f.box(px,py+.29,tz-.31,.192,.13,.039,"glass");
    f.box(0,top+rise*.60,tz+td*.55,tw*.82,rise*.64,.54,green);
  }else{
    f.box(px,py+.084,tz-.18,tw*.187,.207,.32,green);
    f.box(px,py+.096,tz-.352,tw*.133,.077,.028,"glass");
  }
  if(tank){
    const z=tz+td*.51;
    f.box(0,top+rise*.41,z+.21,tw*.91,.080,.55,edge);
    for(let i=-2;i<=2;i++)f.rod([tw*i*.207,top+rise*.44,z+.46],[tw*i*.207,top+rise*.81,z+.46],.030,edge);
    f.rod([-tw*.43,top+rise*.82,z+.46],[tw*.43,top+rise*.82,z+.46],.035,edge);
  }else{
    f.box(0,top*.655,back,w*.57,top*.70,.09,edge);
    f.box(0,top*.655,back+.052,w*.535,top*.66,.038,green);
    hatch(f,-w*.24,top,l*.234,.246,green);
  }
  hatch(f,tank?0:-w*.23,top-.072,-l*.294,.23,green);
  tailLights(f,w,top*.785,back);
}
function seat(f,x,y,z,ink){
  f.box(x,y,z,.46,.14,.43,ink);f.box(x,y+.27,z+.165,.46,.52,.091,ink,.11);
}
function openCarrier(f,{id,size:[w,l]}){
  const long=id==="coyote",base=.86,r=.489;
  chassis(f,w,l,r,long?[-.328,.099,.331]:[-.315,.305]);
  panelBody(f,w*.94,-l*.463,l*.466,.71,1.01,1.08,.13,.05,sand);
  f.box(0,base+.18,0,w*.87,.14,l*.819,edge);
  for(const s of sides){
    const x=s*w*.406;
    seat(f,s*w*.225,1.18,-l*.206,0x6f7158);seat(f,s*w*.226,1.23,l*.049,0x6f7158);
    panelBody(f,.18,-l*.399,l*.377,.98,1.31,1.43,.13,.09,sand);f.parts.at(-1).translate(x,0,0);
    for(const zz of [-l*.132,l*.126]){
      seam(f,[[x,1.2,zz],[x*.97,2.13,zz],[x*.86,2.22,zz]],.045,edge);
    }
    f.rod([x*.87,2.212,-l*.132],[x*.87,2.212,l*.126],.048,edge);
    for(const az of long?[-.325,.11,.337]:[-.316,.313]){
      const zz=l*az;
      seam(f,[[s*w*.478,1.00,zz-.44],[s*w*.48,1.17,zz-.32],[s*w*.48,1.17,zz+.32],[s*w*.478,1.00,zz+.44]],.081,sand);
    }
    if(long){
      f.box(x,1.30,l*.301,.095,.52,l*.282,sand);
      for(let i=0;i<4;i++)f.box(x+s*.06,1.30,l*(.175+i*.08),.032,.43,.063,pale);
    }else f.box(x,1.34,l*.317,.21,.48,.83,sand);
  }
  // The cab is open at the top; the fascia, seating and triangulated cage are visible from above.
  f.box(0,1.31,-l*.317,w*.76,.15,.19,edge);
  f.part(new TorusGeometry(.158,.022,7,16),edge,w*.217,1.44,-l*.28,-.41);
  for(const x of [-.26,0,.25])f.box(x,1.391,-l*.30,.14,.054,.027,"frame",-.3);
  for(const s of sides){
    const x=s*w*.402;
    f.rod([x,1.41,-l*.29],[x*.915,2.17,-l*.132],.044,edge);
    f.rod([x*.88,2.20,l*.125],[x,1.37,l*.237],.044,edge);
    seam(f,[[x,1.18,-l*.256],[x+s*.103,.86,-l*.248],[x+s*.103,.86,-l*.101],[x,1.17,-l*.095]],.033,"metal");
    f.box(x,1.21,l*.265,.28,.26,.46,0x827457);
    for(const dz of [-.154,.154])f.box(x+s*.154,1.20,l*.265+dz,.023,.234,.043,edge);
  }
  if(long){
    for(let i=0;i<7;i++)f.box((i-3)*w*.098,1.09,l*.285,w*.093,.046,l*.287,0x796d55);
    f.box(-.39,1.29,l*.323,.49,.34,.61,0x69705c);
    for(const z of [-.17,.17])f.box(-.39,1.474,l*.323+z,.51,.035,.046,edge);
  }
  f.box(0,1.37,-l*.36,w*.74,.22,.62,sand);
  for(const s of sides){
    f.box(s*.385,1.57,-l*.307,.72,.27,.055,"frame",.18);
    f.box(s*.385,1.57,-l*.307-.032,.629,.196,.021,"glass",.18);
  }
  for(const zz of [-l*.132,l*.126])f.rod([-w*.36,2.21,zz],[w*.36,2.21,zz],.046,edge);
  f.part(new TorusGeometry(.580,.051,8,32),sand,0,2.275,l*.015,Math.PI/2);
  f.box(0,1.30,l*.43,w*.83,.41,.099,sand);f.box(0,.77,-l*.48,w*.94,.15,.16,edge);
  lamps(f,w,1.04,-l*.452);tailLights(f,w,1.073,l*.46);
}
function enclosed(f,{id,size:[w,l,h]}){
  const mast=id==="mastiff",fox=id==="foxhound",ink=mast||fox?sand:green,r=mast?.533:fox?.461:.397;
  chassis(f,w,l,r,mast?[-.33,.146,.339]:[-.318,.294]);
  const base=mast?1.09:fox?.88:.76,front=l*(mast?-.245:fox?-.313:-.26),end=l*(mast?-.053:fox?-.033:.036),roof=h*(mast?.88:fox?.90:.76);
  panelBody(f,w*.87,-l*.47,l*.469,base*.82,base+.22,base+.27,.14,.06,ink);
  cab(f,w*(mast?.78:.84),front,end,base,roof,fox?.38:mast?.28:.24,ink);
  panelBody(f,w*(mast?.69:fox?.73:.71),-l*.481,front+.13,base*.89,h*(fox?.44:.41),h*(fox?.58:.49),.054,.035,ink);
  f.box(0,h*.358,-l*.47,w*.52,.265,.097,edge);
  for(let j=0;j<5;j++)f.box(0,h*.323+j*.046,-l*.478,w*.473,.025,.042,ink);
  if(fox||mast)lamps(f,w,h*.381,-l*.469);
  if(!fox&&!mast)for(const s of sides){
    f.box(s*w*.355,h*.375,-l*.449,.31,.254,.18,ink);
    f.rod([s*w*.355,h*.386,-l*.455],[s*w*.355,h*.386,-l*.477],.097,"cream");
  }
  const rw=w*(mast?.78:fox?.85:.97),ry=fox?roof:mast?h*.891:h*.965,back=l*.462;
  panelBody(f,rw,end+.023,back,base+.12,ry,ry,fox?.075:.036,.083,ink);
  for(const s of sides){
    const xx=s*rw*.502,cy=(base+ry)*.5;
    if(fox||mast)for(let i=0;i<(mast?4:3);i++){
      const count=mast?4:3,len=(back-end-.22)/count,z=end+.10+len*(i+.5);
      f.box(xx,cy+.06,z,.064,(ry-base)*.73,len*.94,edge);
      f.box(xx+s*.038,cy+.06,z,.032,(ry-base)*.70,len*.90,ink);
      f.box(xx+s*.066,cy+.254,z,.043,(ry-base)*.29,len*.62,"frame");
      f.box(xx+s*.095,cy+.254,z,.021,(ry-base)*.234,len*.54,"glass");
      f.box(xx+s*.071,cy-.06,z+len*.24,.035,.046,.14,edge);
    }else{
      f.box(xx,ry*.72,l*.237,.06,.59,.62,"white");
      f.box(xx+s*.038,ry*.72,l*.237,.025,.448,.149,"red");f.box(xx+s*.039,ry*.72,l*.237,.026,.149,.45,"red");
      f.egg(s*w*.302,ry+.060,end+.23,.122,.12,.122,0x415c9b);
    }
    f.box(s*w*.443,base-.145,(front+end)/2,.18,.074,end-front-.15,"metal");
    const z=(front+end)*.5;
    seam(f,[[s*w*.42,base+.09,z-.30],[s*w*.47,base-.20,z-.30],[s*w*.47,base-.20,z+.29],[s*w*.42,base+.09,z+.29]],.030,edge);
    const doorX=s*rw*.217;
    f.box(doorX,cy+.06,back,rw*.423,(ry-base)*.92,.095,edge);
    f.box(doorX,cy+.06,back+.056,rw*.393,(ry-base)*.875,.049,ink);
    f.box(doorX,cy+.29,back+.088,rw*.222,.256,.030,"glass");
    if(mast){
      const gx=s*w*.486,z0=end+.12,z1=back+.04;
      for(let j=0;j<9;j++)f.box(gx,base+.27+j*.123,(z0+z1)/2,.038,.039,z1-z0,edge);
      for(let j=0;j<5;j++)f.box(gx,base+.77,z0+j*(z1-z0)/4,.052,1.14,.046,ink);
    }
  }
  if(fox||mast)hatch(f,0,ry+.005,l*.122,mast?.387:.277,ink);
  else f.box(0,ry+.047,l*.23,w*.75,.085,l*.32,0x69745e);
  if(fox||mast){
    const near=-l*.481+.054,far=front+.09,hoodY=z=>h*(fox?.44:.41)+(z-near)/(far-near)*h*(fox?.14:.08);
    for(const s of sides){
      const x=s*w*.255;
      seam(f,[[x,hoodY(near+.096)+.03,near+.096],[x,hoodY(far-.065)+.032,far-.065]],.018,edge);
      for(let j=0;j<6;j++){
        const z=near+.18+j*.055;
        f.box(s*w*.139,hoodY(z)+.035,z,w*.134,.034,.030,edge);
      }
      for(const z of (mast?[-.33,.146,.339]:[-.318,.294])){
        const zz=z*l;
        seam(f,[[s*w*.469,1.57*r,zz-r*.99],[s*w*.48,2.16*r,zz-r*.68],[s*w*.48,2.16*r,zz+r*.66],[s*w*.469,1.66*r,zz+r*.97]],.071,ink);
      }
    }
  }
  if(fox){
    // Slope the entire pod above the waist, including its windows and frames.
    for(const geo of f.parts){
      const pos=geo.getAttribute("position");
      for(let i=0;i<pos.count;i++){
        const t=Math.max(0,Math.min(1,(pos.getY(i)-1.24)/(ry-1.24)));
        pos.setX(i,pos.getX(i)*(1-.185*t));
      }
      geo.computeVertexNormals();
    }
  }
  tailLights(f,w,base+.13,back+.05);
}
export function wheeled(f,row){
  if(["jackal","coyote"].includes(row.id))return openCarrier(f,row);
  if(row.id!=="man")return enclosed(f,row);
  const [w,l,h]=row.size;chassis(f,w,l,.52,[-.305,.305]);
  cab(f,w*.925,-l*.47,-l*.201,.97,h*.895,.13,green);
  f.box(0,1.06,-l*.472,w*.92,.26,.203,edge);
  f.box(0,1.46,-l*.463,w*.55,.39,.16,edge);
  for(let i=0;i<5;i++)f.box(0,1.31+i*.065,-l*.477,w*.48,.026,.033,green);
  lamps(f,w,1.16,-l*.486);
  f.wheel(-w*.353,1.78,-l*.142,.51,.285);
  f.box(0,1.26,l*.179,w*.93,.18,l*.603,edge);canvasBody(f,w,l,h,1.24);
  for(const s of sides){f.box(s*w*.468,1.50,l*.175,.081,.41,l*.605,green);for(let i=0;i<5;i++)f.box(s*w*.49,1.50,l*(-.075+i*.123),.030,.38,.052,edge);}
  tailLights(f,w,1.16,l*.474);
}
