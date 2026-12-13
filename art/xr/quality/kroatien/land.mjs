import {Color} from "three";
import {tracked as yugoslavTracked,wheeled as utility,svarun} from "../slowenien/land.mjs";
import {tracked as usTracked,wheeled as usWheeled} from "../usa/land.mjs";
import {tracked as heavyTracked} from "../ungarn/land.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],green=0x606b51,shadow=0x414b41,desert=0xb0a181,edge=0x7b735e;
function repaint(f,pairs){
  const substitutions=new Map(pairs.map(([from,to])=>[from,new Color(to)])),sample=new Color();
  for(const part of f.parts){
    const colours=part.attributes.color,ink=substitutions.get(sample.fromBufferAttribute(colours,0).getHex());
    if(ink)for(let i=0;i<colours.count;i++)colours.setXYZ(i,ink.r,ink.g,ink.b);
  }
}
export function tracked(f,row){
  if(row.id==="bradley"){
    usTracked(f,row);
    repaint(f,[[0xaaa080,green],[0xbeb18b,0x738066],[0x897f64,shadow]]);
  }else if(row.id==="pzh")heavyTracked(f,row);
  else yugoslavTracked(f,row);
}
function fullTurret(f,y){
  f.rod([0,y,0],[0,y+.12,0],.79,shadow);
  panelBody(f,1.67,-.76,.90,y+.10,y+.72,y+.82,.32,.21,green);
  f.egg(-.12,y+.42,-.58,.50,.43,.67,green);
  f.rod([-.12,y+.47,-.72],[-.12,y+.47,-2.84],.077,shadow,.048);
  f.box(.48,y+.79,.13,.43,.39,.41,shadow);
  f.box(.48,y+.82,-.084,.32,.19,.032,"glass");
  for(const s of sides)f.box(s*.76,y+.46,.29,.22,.36,.88,green);
}
function protectedTruck(f,{id,size:[w,l]}){
  const short=id==="matv",medical=id==="haga",ink=short?green:desert,trim=short?shadow:edge;
  const front=-l*.48,end=l*.47,r=medical?.52:.55;
  chassis(f,w,l,r,medical?[-.33,.11,.335]:[-.30,.31]);
  const wind=front+l*(short?.259:.257),back=short?l*.21:end-.075,roof=short?2.63:medical?2.97:2.91;
  panelBody(f,w*.72,front,wind+.19,1.01,1.32,1.68,.13,.025,ink);
  panelBody(f,w*.91,wind-.22,back,.94,1.72,1.78,.16,.11,trim);
  cab(f,w*.87,wind,short?back:wind+1.68,1.46,roof,short?.49:.36,ink);
  if(!short){
    const z=wind+1.59;
    panelBody(f,w*.934,z,back,1.31,roof-.065,roof,.048,.071,ink);
    for(const s of sides){
      for(let j=0;j<(medical?2:3);j++){
        const p=z+.55+j*.79;
        f.box(s*w*.467,2.16,p,.054,.46,.60,trim);
        f.box(s*w*.480,2.17,p,.034,.34,.48,"glass");
      }
      if(medical)f.cross(s*w*.483,2.24,back-.74,.55);
    }
    for(const s of sides){
      f.box(s*.45,2.02,back+.026,.84,1.34,.076,ink);
      f.box(s*.45,2.30,back+.071,.48,.36,.048,"glass");
      f.box(s*.12,1.89,back+.077,.048,.19,.052,trim);
      for(let j=0;j<3;j++)f.box(s*.51,.57+j*.20,back+.24-j*.052,.93,.068,.18,trim);
    }
  }else{
    const mid=(end+back)/2;
    f.box(0,1.23,mid,w*.86,.16,end-back,green);
    for(const s of sides){
      const x=s*w*.423;
      seam(f,[[x,1.30,back],[x,1.85,back],[x,1.85,end],[x,1.30,end]],.041,green);
      f.box(x,1.51,mid,.047,.38,end-back,trim);
      f.box(s*w*.441,1.99,(wind+back)/2+.55,.05,.41,.54,"glass");
    }
    f.rod([0,roof,0],[0,roof+.12,0],.41,trim);
  }
  for(const s of sides){
    for(let j=0;j<2;j++)f.box(s*w*.438,.72+j*.18,wind+.90,.23,.074,1.03,trim);
    f.box(s*w*.37,1.30,front+.33,.32,.14,.88,ink);
  }
  const z=front-.032;
  f.box(0,1.26,z,w*.56,.39,.061,trim);
  for(let j=-4;j<=4;j++)f.box(j*w*.052,1.26,z-.046,.040,.34,.026,ink);
  f.box(0,.87,z,w*.93,.19,.19,trim);lamps(f,w,1.20,z-.048);
}
function cargo(f,row){
  if(row.id==="cisterna")return utility(f,{...row,id:"trakker"});
  const [w,l,h]=row.size;
  chassis(f,w,l,.51,[-.35,.13,.33]);cab(f,w*.88,-l*.485,-l*.195,1.09,2.81,.28,green);
  lamps(f,w,1.19,-l*.485);f.box(0,.91,-l*.48,w*.93,.20,.18,shadow);
  f.box(0,1.26,l*.157,w*.92,.17,l*.63,green);
  for(const s of sides)f.box(s*w*.453,1.50,l*.157,.09,.42,l*.63,green);
  canvasBody(f,w,l,h,1.26);
}
export function wheeled(f,row){
  switch(row.id){
    case "patria":return svarun(f,row);
    case "patria30":return svarun(f,row,fullTurret);
    case "humvee":return usWheeled(f,row);
    case "teretni":case "cisterna":return cargo(f,row);
    default:return protectedTruck(f,row);
  }
}
