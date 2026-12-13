import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],bronze=0x83765b,olive=0x617057,shadow=0x465142;
export const coatings=new Set([olive,shadow]);
function hatch(f,x,y,z,r,ink){
  f.rod([x,y-.034,z],[x,y+.041,z],r,"dark");
  f.rod([x,y+.041,z],[x,y+.084,z],r*.94,ink);
  seam(f,[[x-.065,y+.08,z],[x-.065,y+.121,z],[x+.065,y+.121,z],[x+.065,y+.08,z]],.016,"metal");
}
function vents(f,x,y,z,w,n){
  for(let i=0;i<n;i++)f.box(x,y,z+i*.093,w,.032,.046,"dark");
}
function fittings(f,w,l,y){
  for(const s of sides){
    f.box(s*w*.37,y,l*.478,.16,.098,.065,"red");
    seam(f,[[s*w*.34,y-.06,l*.475],[s*w*.34,y-.15,l*.50],[s*w*.28,y-.15,l*.50],[s*w*.28,y-.055,l*.475]],.03,"metal");
  }
}
function turret(f,{id,w,l,y,ink}){
  const tank=id==="leclerc",large=tank||id==="jaguar",tw=w*(tank?.82:large?.67:.43);
  const td=l*(tank?.46:large?.35:.23),tz=l*(tank?.045:large?.035:-.063),rise=tank?.66:large?.81:.55;
  f.rod([0,y-.035,tz],[0,y+.075,tz],tw*.38,shadow);
  panelBody(f,tw,tz-td*.5,tz+td*.49,y+.071,y+rise,y+rise*.98,td*.21,.13,ink);
  for(const s of sides){
    const z=tz-td*.26;
    const first=f.parts.length;
    panelBody(f,tw*.35,-td*.26,td*.25,y+.14,y+rise*.77,y+rise*.995,td*.105,.04,tank?0x657159:ink);
    f.parts[first].rotateY(-s*.17).translate(s*tw*.325,0,z);
    f.box(s*tw*.32,y+rise*.63,tz+td*.27,tw*.25,rise*.51,td*.39,shadow);
    for(const dz of [-.11,.11])f.box(s*tw*.454,y+rise*.59,tz+td*(.26+dz),.03,.12,.055,"metal");
  }
  const by=y+rise*.51,front=tz-td*.478,bore=tank?.106:large?.073:.048,end=-l*(tank?.79:large?.55:.434);
  f.egg(0,by,front,tw*.31,rise*.62,.47,ink);
  f.rod([0,by,front],[0,by+.035,end],bore,shadow,bore*.83);
  f.rod([0,by,front-.14],[0,by+.018,(front+end)*.53],bore*1.45,ink,bore*1.27);
  hatch(f,-tw*.21,y+rise,tz+.04,tw*.127,ink);
  f.box(tw*.22,y+rise+.14,tz-.16,tw*.217,.29,.31,ink);
  f.box(tw*.22,y+rise+.152,tz-.323,tw*.166,.122,.037,"glass");
  if(large){
    f.box(0,y+rise*.58,tz+td*.52,tw*.74,rise*.67,.36,ink);
    for(const s of sides)f.rod([s*tw*.345,y+rise*.84,tz+td*.56],[s*tw*.345,y+rise*.84,tz+td*.36],.033,"metal");
  }
}
export function fighting(f,{id,size:[w,total,h]}){
  const tank=id==="leclerc",jaguar=id==="jaguar",l=tank?6.88:jaguar?7.12:total,ink=jaguar?bronze:olive;
  const top=tank?1.42:jaguar?1.87:2.32;
  if(tank)running(f,w*.96,l*.95,0,.405,6);
  else chassis(f,w,l,jaguar?.604:.55,jaguar?[-.331,.004,.348]:[-.334,-.111,.134,.344]);
  panelBody(f,w*.934,-l*.499,l*.473,.73,top-.10,top,l*(tank?.142:.165),.13,ink);
  for(const s of sides){
    const width=w*.21,xx=s*w*.388;
    f.box(xx,1.21,0,width,.115,l*.83,ink);
    if(tank)for(let i=0;i<6;i++)f.box(s*w*.481,1.004,l*(-.335+i*.132),.105,.45,l*.126,i%3===0?shadow:ink);
    else for(let i=0;i<3;i++) {
      const z=l*(-.032+i*.162);
      f.box(s*w*.462,top*.84,z,.113,.35,l*.14,shadow);
      f.box(s*w*.483,top*.854,z,.049,.30,l*.131,ink);
      f.box(s*w*.497,top*.89,z,.027,.038,.12,"metal");
    }
    const t=.62,z=-l*.499+l*(tank?.142:.165)*t,y=.73+(top-.10-.73)*t;
    f.box(s*w*.337,y,z,.27,.16,.18,shadow);f.box(s*w*.337,y,z-.102,.183,.086,.04,"cream");
  }
  hatch(f,jaguar?0:-w*.24,top-.067,-l*.275,jaguar?.28:.225,ink);
  for(let i=-1;i<=1;i++)f.box((jaguar?0:-w*.24)+i*.128,top+.02,-l*.307,.109,.072,.085,"glass");
  turret(f,{id,w,l,y:top-.025,ink});
  for(const s of sides)vents(f,s*w*.267,top+.014,l*.295,w*.25,7);
  if(id==="vbci"){
    f.box(0,1.47,l*.474,w*.58,1.32,.093,shadow);f.box(0,1.47,l*.483,w*.55,1.24,.046,ink);
    hatch(f,-.49,top+.015,l*.207,.25,ink);hatch(f,.49,top+.015,l*.207,.25,ink);
  }
  // Fit forward access covers to the glacis, including its slope at the driver's position.
  const onSlope=(x,t)=>[x,.73+(top-.10-.73)*t,-l*.499+l*(tank?.142:.165)*t-.021];
  const lid=[onSlope(-w*.28,.23),onSlope(w*.21,.23),onSlope(w*.18,.79),onSlope(-w*.25,.79)];
  panel(f,lid,jaguar?0x8e8166:0x65735b);seam(f,[...lid,lid[0]],.014,shadow);
  for(const s of sides){
    const [x,y,z]=onSlope(s*w*.314,.22);
    seam(f,[[x-.09,y,z],[x-.09,y-.08,z-.086],[x+.09,y-.08,z-.086],[x+.09,y,z]],.026,"metal");
    const tz=l*(tank?.045:jaguar?.035:-.063),rackZ=tz+l*(tank?.22:jaguar?.172:.109);
    for(const a of [-.21,0,.21]){
      const xx=w*(a+s*.045);
      seam(f,[[xx,top+.29,rackZ+.18],[xx,top+.34,rackZ+.31],[xx,top+.59,rackZ+.31]],.023,shadow);
    }
    f.rod([s*w*.26,top+.60,rackZ+.31],[0,top+.60,rackZ+.31],.025,shadow);
    if(jaguar){
      f.box(s*w*.37,top+.20,tz+.51,.29,.35,.88,ink);
      f.box(s*w*.37,top+.23,tz+.047,.20,.17,.038,"frame");
    }
    if(id==="vbci"){
      f.box(s*w*.472,top*.88,-l*.193,.043,.29,.60,shadow);
      for(let i=0;i<5;i++)f.box(s*w*.483,top*.88,-l*.225+i*.105,.035,.22,.040,ink);
    }
  }
  fittings(f,w,l,1.14);
}
function sideDoor(f,s,x,z,y,length,height,ink,glass=true){
  f.box(s*x,y,z,.060,height,length,"dark");
  f.box(s*(x+.029),y,z,.045,height-.063,length-.062,ink);
  if(glass){
    f.box(s*(x+.055),y+height*.185,z,.043,height*.38,length*.68,"frame");
    f.box(s*(x+.082),y+height*.185,z,.023,height*.315,length*.60,"glass");
  }
  f.box(s*(x+.075),y-.04,z+length*.28,.036,.046,.133,"rubber");
}
export function carrier(f,{id,size:[w,l,h]}){
  const griffon=id==="griffon",vab=id==="vab",vbl=id==="vbl",ink=vab||vbl?olive:bronze,r=vbl?.362:griffon?.575:.54;
  chassis(f,w,l,r,griffon?[-.329,.025,.341]:[-.325,.326]);
  const front=-l*(vab?.468:vbl?.211:.274),back=l*(vbl?.422:.465),deck=r*1.65,roof=h*(vab?.96:vbl?.975:.88);
  panelBody(f,w*.94,-l*.484,l*.474,deck*.82,vab?deck*1.33:deck*1.19,deck*1.28,.20,.11,ink);
  cab(f,w*.892,front,vbl?l*.081:front+l*.28,deck,roof,vab?.55:vbl?.31:.38,ink);
  const rearStart=vbl?l*.075:front+l*.273;
  panelBody(f,w*.896,rearStart,back,deck,roof,roof*(vbl?.865:1.0),.032,vbl?.38:.08,ink);
  if(!vab){
    const nose=-l*.477;
    panelBody(f,w*(vbl?.80:.805),nose,front+.17,deck*.85,h*(vbl?.486:.405),h*(vbl?.58:.52),.080,.04,ink);
    f.box(0,h*(vbl?.43:.372),nose+.034,w*.51,.21,.11,shadow);
    for(let i=0;i<6;i++)f.box(w*(i-2.5)*.066,h*(vbl?.43:.372),nose-.029,.033,.159,.022,ink);
    lamps(f,w,h*(vbl?.435:.385),nose+.025);
  }else lamps(f,w,deck*1.22,-l*.451);
  for(const s of sides){
    const n=griffon?3:vab?2:vbl?1:2,len=(back-rearStart-.19)/n;
    for(let i=0;i<n;i++)sideDoor(f,s,w*.448,rearStart+len*(i+.5),deck+(roof-deck)*.48,len*.85,(roof-deck)*(vbl?.68:.78),ink,!vab);
    f.box(s*w*.438,deck*.77,rearStart-.29,.21,.080,.83,"metal");
    if(vab){const x=s*w*.48;f.box(x,roof*.76,l*.165,.026,.75,.75,"white");f.box(x+s*.022,roof*.76,l*.165,.018,.55,.17,"red");f.box(x+s*.023,roof*.76,l*.165,.019,.17,.55,"red");}
    f.box(s*w*.205,deck+(roof-deck)*.5,back,w*.392,(roof-deck)*.90,.075,shadow);
    f.box(s*w*.205,deck+(roof-deck)*.5,back+.047,w*.37,(roof-deck)*.85,.046,ink);
  }
  // The door sill and wheel-arch shoulders break up the tall side walls.
  for(const s of sides){
    const xx=s*w*.463;
    for(const az of griffon?[-.329,.025,.341]:[-.325,.326]){
      const zz=l*az,ry=r*1.96;
      const brow=[[xx,ry-.19,zz-r*.94],[xx,ry+.097,zz-r*.61],[xx,ry+.097,zz+r*.60],[xx,ry-.15,zz+r*.93]];
      seam(f,brow,.068,ink);
    }
    if(griffon||id==="serval"){
      const cy=deck+(roof-deck)*.37,cz=front+l*.14,half=l*.106,sideX=s*w*.449;
      seam(f,[[sideX,cy+.10,cz-half],[sideX,deck+.085,cz-half+.07],[sideX,deck+.07,cz+half],[sideX,cy+.10,cz+half]],.016,shadow);
      const step=s*w*.471;
      seam(f,[[sideX,deck+.05,cz-.34],[step,deck-.20,cz-.34],[step,deck-.20,cz+.36],[sideX,deck+.05,cz+.36]],.037,"metal");
      f.box(s*w*.458,deck+.085,l*.24,.12,.28,.91,ink);
      f.box(s*w*.483,deck+.11,l*.24,.038,.18,.77,shadow);
      for(const dz of [-.22,.22])f.box(s*w*.495,deck+.15,l*.24+dz,.031,.066,.044,"metal");
    }
  }
  if(!vab){
    const hz=-l*.386,topZ=front+.13,near=-l*.477+.08;
    const hoodY=z=>h*(vbl?.486:.405)+(z-near)/(topZ-near)*h*(vbl?.094:.115);
    const yy=z=>hoodY(z)+.014;
    for(const s of sides){
      const x=s*w*.254;
      seam(f,[[x,yy(near+.07),near+.07],[x,yy(hz),hz],[x,yy(topZ-.12),topZ-.12]],.015,shadow);
      for(let j=0;j<4;j++){const z=hz+j*.061;f.box(s*w*.159,yy(z)+.006,z,w*.155,.028,.030,shadow);}
      f.box(s*w*.30,yy(near+.12),near+.12,.086,.040,.13,"metal");
    }
  }
  if(vab){f.box(0,roof*.73,back+.078,.55,.55,.037,"white");f.box(0,roof*.73,back+.10,.39,.12,.031,"red");f.box(0,roof*.73,back+.101,.12,.39,.031,"red");}
  hatch(f,0,roof+.015,rearStart+(back-rearStart)*.24,vbl?.205:.32,ink);
  if(griffon||id==="serval"){
    f.box(-.25,roof+.168,front+l*.16,.53,.30,.51,ink);f.box(-.25,roof+.19,front+l*.16-.27,.31,.13,.038,"glass");
    for(const s of sides)f.rod([s*w*.37,roof+.045,back-.17],[s*w*.37,roof+.32,back-.17],.021,shadow,.011);
  }
  fittings(f,w,l,deck);
}
export function utility(f,{id,size:[w,l,h]}){
  const cargo=id==="gbc",ink=cargo?olive:bronze,r=cargo?.51:.55;
  chassis(f,w,l,r,[-.322,.184,.353]);
  const nose=cargo?-.493:-.398,front=cargo?-.342:-.39,rear=cargo?-.124:-.19;
  cab(f,w*(cargo?.88:.81),l*front,l*rear,.85,cargo?2.73:2.63,cargo?.12:.22,ink);
  if(cargo){
    panelBody(f,w*.72,l*nose,l*front+.20,.98,1.58,1.76,.046,.028,ink);
    for(let i=0;i<5;i++)f.box(0,1.13+i*.082,l*nose+.017,w*.53,.049,.084,shadow);
    f.box(0,1.24,l*.17,w*.94,.18,l*.61,shadow);canvasBody(f,w,l,h,1.22);
    for(const s of sides){
      for(let i=0;i<6;i++)f.box(s*w*.36,1.47,-l*.44+i*.075,.034,.15,.036,shadow);
      f.box(s*w*.395,1.17,-l*.357,.42,.105,1.34,ink);
      f.box(s*w*.429,.77,-l*.221,.27,.09,.69,"metal");
    }
    for(const s of sides)f.box(s*w*.462,1.49,l*.174,.082,.42,l*.609,ink);
  }else{
    f.box(0,1.30,l*.125,w*.90,.195,l*.64,ink);
    for(const s of sides){
      f.box(s*w*.346,1.67,l*.14,w*.24,.54,l*.38,ink);
      for(let i=0;i<4;i++)sideDoor(f,s,w*.475,l*(.001+i*.085),1.67,l*.078,.43,ink,false);
      f.box(s*w*.33,1.16,l*.44,w*.25,.44,.57,"metal",-.26);
    }
    f.egg(0,2.04,l*.235,.96,.78,1.53,shadow);
    f.rod([0,2.21,l*.27],[0,3.06,-l*.50],.13,ink,.094);
    f.rod([0,2.20,l*.27],[0,2.54,-l*.043],.215,ink,.18);
  }
  lamps(f,w,cargo?1.10:1.15,l*nose);fittings(f,w,l,1.09);
}
