import {accommodation,logisticsHall} from "./gebaeudetypen-at.mjs";
import {alpinePack,reserveTrousers} from "./gepaeck-und-kleidung-at.mjs";
import {panel} from "./modelloberflaechen.mjs";

function wing(f,x,z,w,d,wall,rise,finish,hipped=false){
  f.box(x,.18,z,w,.36,d,"stone");f.box(x,(wall+.34)/2,z,w-.13,wall-.34,d-.13,finish);
  if(hipped){
    const halfW=(w+.39)/2,halfD=(d+.39)/2;
    const ridge=Math.max(halfW*.32,halfW-halfD*.62);
    const a=[x-halfW,wall,z-halfD],b=[x+halfW,wall,z-halfD],
      c=[x+halfW,wall,z+halfD],e=[x-halfW,wall,z+halfD],
      left=[x-ridge,wall+rise,z],right=[x+ridge,wall+rise,z];
    f.box(x,wall-.03,z,halfW*2,.09,halfD*2,0x745448);
    for(const face of [[a,b,right,left],[b,c,right],[c,e,left,right],[e,a,left]])panel(f,face,0xa26045);
    f.rod(left,right,.069,0x98583d);
  }else if(rise>.01){
    const half=d/2+.20,angle=Math.atan(rise/half),slope=Math.hypot(half,rise);
    // Solid gables close both ends. Roof boards extend beyond the plaster and share a ridge.
    for(const side of [-1,1]){
      f.box(x,wall+rise/2,z+side*half*.5,w+.4,.13,slope,"roof",side*angle);
    }
    const section=[[-d/2,0],[d/2,0],[0,rise]];
    f.slab(section,0,w-.13,finish);
    // horizontal coordinates (x,z) of the draft become (z,y) on the gable.
    const g=f.parts.at(-1);g.rotateZ(Math.PI/2);g.rotateX(-Math.PI/2);g.translate(x+w/2-.065,wall,z);
  }else{
    f.box(x,wall,z,w+.20,.20,d+.22,"metal");
    for(const side of [-1,1])f.box(x,wall+.14,z+side*d*.5,w+.16,.24,.13,"stone");
  }
}
function window(f,x,y,z,w,h){
  f.box(x,y,z,w+.14,h+.14,.13,"wood");f.box(x,y,z+.072,w,h,.045,"glass");
  f.box(x,y,z+.106,.06,h,.038,"cream");f.box(x,y-h*.51,z+.09,w+.23,.10,.20,"stone");
}
export function building(f,{family:k,size:[w,d,h],country}){
  if(country==="AT" && k==="barracks") return accommodation(f,{size:[w,d,h]});
  if(country==="AT" && (k==="workshop"||k==="store")) return logisticsHall(f,{family:k,size:[w,d,h]});
  const living=k==="barracks",hangar=k==="hangar",shop=k==="workshop",store=k==="store",hall=hangar||shop||store;
  const width=w*(living?.62:hangar?.91:hall?.77:.61),annex=w-width-1.45,mainX=-(w-width)*.5,sideX=w*.5-annex*.5;
  const portersLodge=country==="AT"&&k==="guard";
  const rise=living?Math.tan(21*Math.PI/180)*d*.5:hall?(hangar?2.0:1.4):portersLodge?1.18:0;
  const wall=h-rise-.18,annexD=d*(hangar?.71:.68),annexRise=living?annexD*.5*Math.tan(21*Math.PI/180):hall||portersLodge?rise*annexD/d:0;
  const az=-d*.12;
  wing(f,mainX,0,width,d,wall,rise,portersLodge?0xc9b291:hall?"light":"cream",portersLodge);
  wing(f,sideX,az,annex,annexD,living?wall-2.70:hall?wall*.65:wall-(portersLodge?.18:.48),annexRise,hall?"cream":"ochre",portersLodge);
  const linkX=(mainX+width/2+sideX-annex/2)/2;
  f.box(linkX,.17,az,2.1,.34,annexD*.47,"stone");
  f.box(linkX,1.57,az,2.0,2.5,annexD*.44,"glass");
  f.box(linkX,2.89,az,2.1,.18,annexD*.49,"metal");
  const front=d/2;
  if(hall){
    const gates=hangar?1:shop?3:2,gw=width*(hangar?.97:.82)/gates,gh=hangar?wall*.93:shop?4.5:3.4;
    for(let i=0;i<gates;i++){
      const gx=mainX+width*((i+.5)/gates-.5);
      f.box(gx,gh*.5,front,gw+.13,gh+.10,.16,"dark");
      f.box(gx,gh*.5,front+.085,gw-.13,gh-.16,.085,"metal");
      if(hangar){for(let j=1;j<8;j++)f.box(gx+gw*(j/8-.5),gh*.5,front+.15,.08,gh-.22,.03,"dark");}
      else for(let j=1;j<7;j++)f.box(gx,gh*j/7,front+.15,gw-.21,.045,.03,"light");
      for(let j=0;j<4;j++)f.box(gx+gw*((j+.5)/4-.5),gh*.66,front+.16,gw*.18,.38,.035,"glass");
    }
  }else{
    const bays=living?6:k==="clinic"?4:3;
    for(const sz of [1])for(let floor=0;floor<(living?2:1);floor++)for(let i=0;i<bays;i++){
      if(sz===1 && i===0 && floor===0)continue;
      const x=mainX+width*((i+.5)/bays-.5);
      window(f,x,1.75+floor*2.8,sz*(front-.015),Math.min(living?1.42:1.68,width/bays*.65),1.26);
    }
  }
  const entry=az+annexD*.5;
  f.box(sideX,1.08,entry,1.08,2.16,.17,"frame");
  f.box(sideX,1.48,entry+.10,.81,.87,.05,"glass");
  f.box(sideX,2.43,entry+.51,2.04,.13,1.18,"metal",-.04);
  for(const s of [-1,1])if(annex>4.1)window(f,sideX+s*annex*.31,1.63,entry,Math.min(annex*.20,1.38),1.12);
  if(k==="clinic"){f.box(sideX,3.14,entry+.07,1.03,.99,.085,"white");f.box(sideX,3.14,entry+.125,.21,.64,.045,"red");f.box(sideX,3.14,entry+.13,.64,.21,.045,"red");}
  // Clerestories and ribs give the long side elevations a scale one can read beside a truck.
  if(hall){
    const eave=wall-.58,cladding=hangar?"grey":"light";
    for(const side of [-1,1])for(let j=0;j<Math.floor(d/2.6);j++){
      const z=-d*.46+j*2.6;
      f.box(mainX+side*(width*.50-.03),wall*.50,z,.14,wall-.45,.11,cladding);
      f.box(mainX+side*width*.50,eave-.46,z+.92,.09,.88,1.59,"glass");
    }
    // Standing seams and ridge cap on a shallow sheet-metal roof.
    const angle=Math.atan(rise/(d*.5+.20));
    for(const s of [-1,1]){
      f.box(mainX,wall+rise*.5+.09,s*(d*.25+.1),width+.43,.10,Math.hypot(d*.5+.20,rise),hangar?"grey":"dark",s*angle);
      for(let j=1;j<width/1.65;j++)
        f.box(mainX-width*.5+j*1.65,wall+rise*.5+.16,s*(d*.25+.1),.045,.055,Math.hypot(d*.5+.20,rise),"metal",s*angle);
    }
    f.box(mainX,wall+rise+.19,0,width+.48,.15,.32,"metal");
  }else{
    for(let floor=0;floor<(living?2:1);floor++)for(const s of [-1,1])for(const z of [-.29,.03,.31]){
      f.box(mainX+s*width*.5,1.76+floor*2.8,d*z,.13,1.41,1.29,"wood");
      f.box(mainX+s*(width*.5+.07),1.76+floor*2.8,d*z,.05,1.23,1.12,"glass");
    }
    if(living)f.box(mainX+width*.31,wall+rise*.68,-d*.15,.77,2.15,.84,"stone");
  }
  if(k==="guard"){f.box(mainX,2.52,front+.40,width*.90,.12,1.04,"metal");}
  // Back elevation and rainwater pipes remain visible as the model is turned.
  for(const s of [-1,1]){
    const px=mainX+s*(width*.5-.19),pz=-front-.10;
    f.rod([px,.34,pz],[px,wall-.16,pz],.066,"grey");
    f.box(px,wall-.13,pz,.19,.18,.22,"metal");
    if(rise>0)f.rod([mainX-width*.5,wall-.01,s*(front+.21)],[mainX+width*.5,wall-.01,s*(front+.21)],.087,"metal");
  }
  if(living){
    for(let floor=0;floor<2;floor++)for(let i=0;i<6;i++){
      const begin=f.parts.length;
      window(f,-mainX-width*((i+.5)/6-.5),1.73+floor*2.80,front-.01,1.39,1.26);
      for(const part of f.parts.slice(begin))part.rotateY(Math.PI);
    }
    f.box(mainX-width*.40,1.13,front+.035,1.48,2.26,.12,"wood");
    f.box(mainX-width*.40,1.50,front+.106,1.15,1.06,.046,"glass");
    f.box(mainX-width*.40,2.47,front+.43,2.33,.17,.99,"metal");
  }else if(k==="guard"){
    f.box(mainX,1.64,front+.13,width*.87,1.31,.14,"frame");
    for(let i=0;i<4;i++)f.box(mainX+width*(i-1.5)*.21,1.64,front+.211,width*.203,1.15,.045,"glass");
    for(const x of [-.40,.40])f.rod([mainX+width*x,.22,front+.82],[mainX+width*x,2.47,front+.82],.063,"metal");
  }else if(k==="clinic"){
    f.box(sideX,.18,entry+.76,2.36,.36,1.66,"stone");
    f.box(sideX,2.54,entry+.83,2.80,.145,1.84,"light");
    for(const s of [-1,1])f.rod([sideX+s*1.15,.35,entry+1.52],[sideX+s*1.15,2.54,entry+1.52],.054,"metal");
  }else{
    const count=hangar?1:shop?3:2;
    for(let i=0;i<count;i++){
      const gx=mainX+width*((i+.5)/count-.5),gw=width*(hangar?.97:.82)/count;
      const gh=hangar?wall*.93:shop?4.5:3.4;
      f.box(gx,gh+.15,front+.20,gw+.27,.22,.38,"frame");
      for(const s of [-1,1])f.box(gx+s*(gw*.5+.03),gh*.5,front+.183,.15,gh,.17,"frame");
      if(hangar){
        for(let j=0;j<6;j++)f.box(gx+gw*((j+.5)/6-.5),gh*.28,front+.181,gw*.153,gh*.48,.069,0x426556);
      }else if(shop){
        for(const s of [-1,1]){const x=gx+s*gw*.495;f.rod([x,0,front+.51],[x,.92,front+.51],.075,"ochre");}
      }else{
        f.box(gx,gh+.46,front+.49,gw*1.07,.14,1.15,"metal",-.05);
      }
    }
  }
  for(const part of f.parts)part.rotateY(Math.PI);
}
export function figure(f,{family:k,headwear="standard",suitColour,fieldEquipment=true,country}){
  const alpine=k==="alpine",pilot=k==="pilot",med=k==="medic",special=k==="special";
  const suit=suitColour??(pilot?0x55604c:special?0x424844:k==="engineer"?"canvas":"olive");
  for(const s of [-1,1]){
    const x=s*.124,z=s*.041;
    f.joint=s<0?"shinL":"shinR";
    f.egg(x,.096,z-.045,.205,.195,.315,"rubber");
    f.box(x,.049,z-.055,.184,.061,.266,0x373834);
    for(const dz of [-.095,-.055])f.box(x,.154,z+dz,.088,.016,.021,"metal");
    f.rod([x,.14,z],[x*.90,.54,z-.014],.085,suit,.104);
    f.joint=s<0?"thighL":"thighR";
    f.rod([x*.90,.52,z-.014],[x*.79,.91,z+.02],.107,suit,.13);
    f.box(s*.214,.733,z+.022,.069,.158,.146,suit);
    f.box(s*.249,.789,z+.022,.021,.037,.152,k==="militia"?0x736f50:"canvas");
    if(fieldEquipment)f.box(x,.48,z-.068,.14,.17,.05,"dark");
  }
  f.joint="torso";
  f.hull([[.918,.165,0,.135],[1.025,.206,0,.154],[1.242,.245,.007,.168],
    [1.35,.239,.002,.154],[1.415,.130,0,.103]],suit,12);
  f.parts.at(-1).rotateX(-Math.PI/2);
  f.box(0,.98,0,.445,.10,.32,"dark");
  if(!pilot&&fieldEquipment){
    const armour=special?0x444c47:k==="militia"?0x6c7056:0x778164;
    f.hull([[1.025,.177,.102,.071],[1.25,.214,.101,.093],[1.355,.175,.079,.072]],armour,10);
    f.parts.at(-1).rotateX(-Math.PI/2);
    for(const x of [-.13,0,.13]){
      f.box(x,1.118,-.167,.109,.144,.075,armour);
      f.box(x,1.165,-.209,.113,.041,.022,"dark");
    }
  }
  for(const s of [-1,1])f.box(s*.074,1.387,-.10,.10,.053,.07,suit,-.22,0,s*.38);
  for(const s of [-1,1]){
    f.joint=s<0?"armL":"armR";
    const bent=(med&&s<0)||(pilot&&s>0)||alpine;
    const shoulder=[s*.219,1.35,.006],elbow=[s*.29,1.118,.004],hand=[s*(alpine?.31:bent?.217:.265),bent?1.103:.98,bent?-.212:-.110];
    f.rod(shoulder,elbow,.082,suit,.072);f.rod(elbow,hand,.070,suit,.054);
    f.egg(s*.244,1.297,.006,.166,.186,.172,suit);
    const cuff=hand.map((v,i)=>v+(elbow[i]-v)*.24);
    f.rod(cuff,hand,.059,pilot||special?"dark":suit);
    f.egg(...hand,.105,.136,.110,k==="engineer"?"ochre":"skin");
    if(alpine)f.rod([hand[0],.02,-.38],[hand[0],hand[1]+.055,hand[2]+.011],.014,"metal");
  }
  f.joint="head";
  f.rod([0,1.374,0],[0,1.505,0],.074,"skin");
  f.egg(0,1.569,0,.247,.305,.244,"skin");f.egg(0,1.574,-.117,.061,.068,.052,"skin");
  f.box(0,1.530,-.112,.061,.009,.010,0x997861);
  for(const s of [-1,1]){
    f.egg(s*.119,1.574,0,.041,.068,.043,"skin");
    f.box(s*.049,1.602,-.113,.031,.013,.014,0x54493d);
  }
  if(headwear==="standard"){
    if(k==="militia"||alpine||k==="engineer"){
      const finish=k==="engineer"?0xc46b3d:"olive";
      f.egg(0,1.683,.008,.296,.213,.294,finish);
      f.egg(0,1.651,-.020,.309,.048,.326,finish);
      if(alpine)f.box(0,1.683,-.143,.20,.057,.023,"frame");
    }else{f.egg(0,1.69,.006,.292,.211,.306,pilot?"cream":med&&country==="AT"?0x656e54:"dark");
      if(pilot||special||k==="crew")f.egg(0,1.635,-.115,.240,.092,.097,"frame");}
  }
  if(headwear==="standard"&&med&&country==="AT"){
    for(const s of [-1,1]){
      f.rod([s*.087,1.675,-.129],[s*.145,1.668,-.041],.016,0x40483d);
      f.rod([s*.145,1.668,-.041],[s*.127,1.674,.079],.014,0x40483d);
      f.egg(s*.053,1.677,-.124,.112,.072,.052,"dark");
      f.egg(s*.053,1.680,-.141,.095,.051,.037,0x8da4a6);
    }
    f.box(0,1.672,-.145,.035,.025,.026,"frame");
  }
  f.joint="torso";
  if(fieldEquipment)for(const s of [-1,1]){
    f.rod([s*.150,1.425,.016],[s*.121,1.183,-.172],.028,pilot?"canvas":"dark");
    f.box(s*.124,1.236,-.18,.054,.044,.019,"metal");
  }
  f.box(0,.986,-.168,.073,.054,.029,"metal");
  if(!pilot&&fieldEquipment){
    f.egg(0,1.19,.167,alpine?.41:.34,alpine?.49:.33,alpine?.29:.24,alpine?"canvas":"dark");
    for(const x of [-.153,.153])f.box(x,1.28,-.143,.046,.27,.04,"canvas");
  }
  if(med){f.box(-.215,.94,-.11,.21,.235,.18,"cream");f.box(-.215,.95,-.209,.047,.135,.017,"red");f.box(-.215,.95,-.210,.137,.045,.017,"red");f.box(.285,1.27,.012,.052,.137,.15,"white");f.cross(.314,1.27,.006,.116);}
  if(k==="crew"){f.box(.135,1.638,-.026,.055,.13,.13,"rubber");f.rod([.142,1.61,-.04],[.070,1.56,-.135],.018,"rubber");}
  if(k==="engineer"){f.box(.197,.925,.04,.148,.235,.165,"wood");f.rod([.20,.97,.045],[.22,1.12,.055],.030,"metal");}
  if(alpine && country==="AT"){
    alpinePack(f);
  }else if(alpine){
    f.egg(0,1.28,.218,.424,.53,.31,0x766e58);
    f.rod([-.235,1.48,.265],[.235,1.48,.265],.084,"canvas");
    for(const x of [-.138,.138])f.rod([x-.016,1.48,.265],[x+.016,1.48,.265],.088,"dark");
  }else if(med){
    f.egg(.07,1.20,.234,.31,.32,.19,0x73795c);
    f.box(.07,1.23,.332,.18,.15,.016,"white");
    f.box(.07,1.23,.345,.040,.112,.013,"red");f.box(.07,1.23,.346,.116,.040,.013,"red");
  }else if(pilot){
    for(const s of [-1,1])f.box(s*.15,1.12,-.14,.134,.207,.096,0x616a50);
    f.rod([0,1.04,-.159],[0,1.395,-.151],.010,"metal");
  }else if(k==="crew"||special){
    f.joint="head";
    for(const s of [-1,1])f.egg(s*.135,1.617,.014,.075,.138,.134,"dark");
    if(special)f.egg(0,1.554,-.096,.205,.135,.089,suit);
  }else if(k==="militia"){
    if(country==="AT") reserveTrousers(f);
    for(const s of [-1,1])f.box(s*.174,1.039,.141,.124,.177,.113,"canvas");
  }
  f.joint="torso";
}
