import {figure,building} from "../bundesheer/gebaeude-figuren.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {parkedWiper,seam} from "../bundesheer/modelloberflaechen.mjs";
import {TorusGeometry,Shape,ExtrudeGeometry} from "three";

export function boat(f){
  const paint=0x58614d;
  f.hull([[-3.48,1.13,.68,.32],[-2.92,1.53,.60,.54],[-1.85,1.63,.58,.56],
    [2.78,1.60,.57,.55],[3.48,1.41,.60,.48]],paint,8);
  f.slab([[-1.10,-3.44],[1.10,-3.44],[1.47,-2.75],[1.47,2.85],[1.32,3.41],[-1.32,3.41],[-1.47,2.85],[-1.47,-2.75]],1.05,.084,paint);
  for(const s of [-1,1]){
    seam(f,[[s*1.05,.89,-3.47],[s*1.51,.91,-2.84],[s*1.56,.90,2.78],[s*1.41,.87,3.40]],.082,"rubber");
    f.box(s*.94,1.44,-3.31,.24,1.03,.25,"rubber",-.08);
    f.box(s*.82,1.25,1.81,.89,.26,1.60,0x657061);
    for(let i=0;i<8;i++)f.box(s*.82,1.392,1.25+i*.15,.67,.018,.046,"dark");
    f.rod([s*.84-.21,1.26,-1.83],[s*.84+.21,1.26,-1.83],.178,"metal");
    for(const dx of [-.21,.21])f.rod([s*.84+dx,1.26,-1.83],[s*.84+dx+.029,1.26,-1.83],.212,"dark");
  }
  panelBody(f,1.48,-.76,.48,1.13,1.74,1.65,.07,.03,paint);
  f.box(0,2.03,-.68,1.39,.81,.065,"frame",.13);
  f.box(0,2.04,-.721,1.26,.66,.03,"glass",.13);
  parkedWiper(f,0,1.12,2.04-.33*Math.cos(.13),y=>-.721+(y-2.04)*Math.tan(.13)-.016);
  for(const s of [-1,1])f.rod([s*.67,1.64,.49],[s*.67,2.48,.49],.037,paint);
  f.box(0,2.49,-.11,1.61,.10,1.45,paint);
  f.part(new TorusGeometry(.225,.058,8,20),"orange",.78,1.65,.23,0,Math.PI/2);
}

export function crew(f,row){
  const firefighter=row.id==="feuerwehrkraft";
  const navy=0x29353e,tape=0xe1dc6a;
  figure(f,firefighter?{family:"pilot",headwear:"bare",suitColour:navy}:row);
  if(row.id==="feuerwehrkraft"){
    const coatBand=(low,high,width,depth,colour)=>{
      f.hull([[low,width,0,depth],[high,width*.97,0,depth*.97]],colour,16);
      f.parts.at(-1).rotateX(-Math.PI/2);
    };
    coatBand(.82,1.35,.261,.215,navy);
    coatBand(.86,.90,.265,.219,tape);
    coatBand(1.065,1.098,.258,.214,tape);
    for(const s of [-1,1])f.rod([s*.145,1.31,-.16],[s*.147,1.11,-.177],.017,tape);
    f.egg(0,1.709,-.006,.321,.22,.34,0xe1d9a6);
    f.egg(0,1.673,-.022,.349,.055,.359,0xe1d9a6);
    for(const s of [-1,1]){
      f.rod([s*.220,1.34,.004],[s*.29,1.115,.004],.087,navy,.080);
      f.rod([s*.277,1.16,.004],[s*.285,1.138,.004],.083,tape);
      f.rod([s*.121,.25,s*.041],[s*.124,.48,s*.041],.10,navy);
      f.rod([s*.122,.269,s*.041],[s*.122,.299,s*.041],.104,tape);
      f.rod([s*.121,.325,s*.041],[s*.121,.351,s*.041],.105,tape);
      f.rod([s*.097,1.02,.281],[s*.097,1.42,.281],.091,0x9d9c75);
    }
  }
  for(const s of [-1,1])for(const [i,colour] of [0x343737,0xae443b,0xcea954].entries())
    f.box(s*.316,1.320-i*.020,.002,.020,.020,.092,colour);
}

export function shelter(f,x,z,width,length){
  const profile=[[-width/2,0],[-width/2,1.73],[-width*.39,2.53],[-width*.14,3.02],
    [width*.14,3.02],[width*.39,2.53],[width/2,1.73],[width/2,0]];
  const canvas=new Shape(); profile.forEach(([u,v],i)=>i?canvas.lineTo(u,v):canvas.moveTo(u,v)); canvas.closePath();
  f.part(new ExtrudeGeometry(canvas,{depth:length,bevelEnabled:false}),0x747b64,x,0,z-length/2);
  for(let i=0;i<5;i++){
    const station=z+length*(i/4-.5);
    seam(f,profile.map(([u,v])=>[x+u,v,station]),.064,0x555f51);
  }
  for(const side of [-1,1])for(const t of [-.23,.23]){
    f.box(x+side*width*.5,1.22,z+t*length,.041,.60,length*.25,"frame");
    f.box(x+side*(width*.5+.027),1.22,z+t*length,.022,.48,length*.22,"glass");
  }
  for(const sign of [-1,1]){
    f.box(x,1.05,z+sign*(length*.5+.03),1.79,2.10,.075,0x505a4e);
    f.box(x,1.03,z+sign*(length*.5+.076),.041,2.02,.02,"canvas");
  }
}

export function station(f,row){
  if(row.id==="rettungszelt"){
    shelter(f,0,0,5.45,8.0);
    f.box(1.82,1.47,-4.06,.66,.66,.032,"white");
    f.box(1.82,1.47,-4.088,.41,.13,.025,"red");f.box(1.82,1.47,-4.089,.13,.41,.025,"red");
    return;
  }
  building(f,row);
  const firstAddition=f.parts.length;
  const [w,d,h]=row.size;
  if(row.family==="hangar"){
    for(let i=0;i<5;i++)f.box(-w*.43+i*w*.17,.058,d*.50+.6,w*.11,.015,.12,0xc9ac52);
    // Three translucent clerestory bands on the long rear roof slope.
    for(const offset of [-.28,-.02,.24]){
      const x=w*offset;
      f.box(x,h-.96,-d*.23,w*.111,.12,d*.25,"glass",-.15);
    }
  }else{
    f.box(-w*.32,2.58,d*.5+.60,4.23,.18,1.69,"metal");
    for(const dx of [-1.75,1.75])f.box(-w*.32+dx,1.26,d*.5+1.27,.12,2.52,.12,"metal");
  }
  // Match the builder's final rotation from the draft elevation to the street.
  for(const part of f.parts.slice(firstAddition))part.rotateY(Math.PI);
}
