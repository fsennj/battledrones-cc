import {plane,blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {rotorcraft} from "../italien/luft.mjs";
import {aircraft as swiss,helicopter} from "../schweiz/luft.mjs";
import {jets} from "../polen/luft.mjs";
import {Color} from "three";
import {cargoluxFreighter} from "./west45-cargolux.mjs";
const sides=[-1,1],white=0xe3e4dc,red=0xb35245,blue=0x4b7189,grey=0x8a979a,green=0x667564;
const disks={BE:[red,0xd9b552,0x303637],DK:[red,white],FI:[blue,white,blue],SE:[blue,0xd8b557],ES:[red,0xdec451,red]};
function mark(c){return (f,x,y,z,r)=>{
  if(c==="LU")return;
  if(c==="PT"){f.rod([x,y,z],[x,y+.015,z],r,white);
    for(let i=0;i<4;i++){f.slab([[0,0],[-r*.13,-r*.41],[-r*.33,-r*.64],[r*.33,-r*.64],[r*.13,-r*.41]],0,.012,red);f.parts.at(-1).rotateY(i*Math.PI/2).translate(x,y+.015,z);}return;}
  if(c==="NL"||c==="IE"){const inks=c==="NL"?[red,white,blue]:[0x528369,white,0xcd8b4b];
    for(let i=0;i<3;i++){const outline=[[x,z]];for(let j=0;j<=7;j++){const a=(i+j/7)*2*Math.PI/3;outline.push([x+r*Math.cos(a),z+r*Math.sin(a)]);}f.slab(outline,y,.013,inks[i]);}
    if(c==="NL")f.rod([x,y+.014,z],[x,y+.019,z],r*.23,0xc59057);return;}
  if(c==="SE"){f.rod([x,y,z],[x,y+.01,z],r,blue);
    for(const [xx,zz] of [[-.36,-.22],[.36,-.22],[0,.38]])f.slab([[-.22,-.11],[-.13,.01],[0,-.13],[.13,.01],[.22,-.11],[.16,.14],[-.16,.14]].map(([a,b])=>[x+(a+xx)*r,z+(b+zz)*r]),y+.013,.01,0xe0b64a);return;}
  for(const [i,co] of disks[c].entries())f.rod([x,y+.011*i,z],[x,y+.011*(i+1),z],r*(1-i/disks[c].length),co);
};}
function tint(f,from,to){const col=new Color();for(const g of f.parts){const attr=g.attributes.color;if(!from.includes(col.fromBufferAttribute(attr,0).getHex()))continue;
  col.setHex(to);for(let i=0;i<attr.count;i++)attr.setXYZ(i,col.r,col.g,col.b);}}
function delta(f,r){
  const {recipe:k,country:c,size:[w,l,h]}=r,canard=k==="canard",glide=k==="glider",mid=h*.40,ink=glide?white:c==="DK"?green:grey,b=w*(glide?.022:.088),deep=h*(glide?.19:.125);
  f.hull([[-l*.496,b*.05,mid,deep*.11],[-l*.37,b*.55,mid,deep*.71],[-l*.19,b,mid,deep],[l*.04,b*1.09,mid,deep],[l*.31,b*.92,mid+deep*.05,deep*.90],[l*.46,b*(glide?.15:.59),mid+deep*.23,deep*(glide?.16:.61)]],ink,16);
  const glass={y:mid+deep*.72,z:-l*.22,width:b*1.34,height:deep*1.18,depth:l*.235};
  f.egg(0,glass.y,glass.z,glass.width,glass.height,glass.depth,"glass");canopyFrame(f,glass,[.52],ink);
  for(const s of sides){
    const points=glide?[[.01,-.12],[.42,.00],[.50,.055],[.495,.081],[.32,.063],[.01,.035]]:canard?[[.045,-.15],[.50,.252],[.45,.294],[.09,.267]]:[[.05,-.32],[.24,.011],[.485,.122],[.50,.205],[.08,.249]];
    f.slab(points.map(([x,z])=>[s*x*w,z*l]),mid,.009*w,ink);
    if(canard)f.slab([[s*.04*w,-l*.27],[s*.23*w,-l*.15],[s*.24*w,-l*.115],[s*.04*w,-l*.12]],mid+h*.075,.009*w,ink);
    if(glide){f.slab([[0,.34*l],[s*.11*w,.397*l],[s*.11*w,.43*l],[0,.41*l]],mid+h*.37,.042,white);}
    else{f.egg(s*b*.95,mid,-l*.055,b*.82,deep*1.25,l*.42,ink);f.egg(s*b*.99,mid,-l*.237,b*.58,deep*.99,l*.045,"frame");wheel(f,s*w*.125,h*.054,l*.12,h*.054);}
  }
  fin(f,0,mid,l*.19,l*.28,h*.57,ink,.61);wheel(f,0,h*.06,-l*(glide?.08:.25),h*.063);
  if(!glide){mark(c)(f,-w*.327,mid+w*.01,l*.13,w*.027);f.rod([0,mid,l*.41],[0,mid,l*.47],b*.59,0x495055);}
}
function civilJet(f,r){
  const {recipe:k,country:c,size:[w,l,h]}=r,small=k==="business",b=w*(small?.068:.054),deep=h*(small?.18:.159),y=h*.37,ink=c==="DK"?grey:white,fy=y+deep*.21;
  f.hull([[-l*.5,.04,y,.04],[-l*.463,b*.57,y+.04,deep*.52],[-l*.39,b*.96,y,deep*.95],[-l*.25,b,y,deep],[.20*l,b,y,deep],[.40*l,b*.66,y+deep*.33,deep*.61],[.49*l,.09,y+deep*.77,.11]],ink,20);
  for(const s of sides){
    const z0=-.434,y0=y+deep*.53;
    panel(f,[[0,y0,l*z0],[s*b*.70,y0-.10,l*(z0+.026)],[s*b*.80,y0+deep*.29,l*(z0+.046)],[s*b*.16,y0+deep*.33,l*(z0+.020)]],"glass");
    f.slab([[s*b*.65,-l*.145],[s*w*.495,l*.128],[s*w*.499,l*.166],[s*w*.204,l*.126],[s*b*.7,l*.19]],y-deep*.39,.009*w,ink);
    if(k==="jetliner"){f.slab([[0,0],[.25,.69],[.20,1.39],[.06,1.46]],0,.09,blue);f.parts.at(-1).rotateZ(-s*1.19).translate(s*w*.486,y-deep*.34,l*.125);}
    for(const a of [small?.088:.20]){const zz=l*(small?.237:a*.42-.113),yy=small?fy:y-deep*.84;
      f.egg(s*w*a,yy,zz,w*(small?.085:.073),deep*.92,l*(small?.18:.13),ink);
      f.rod([s*w*a,yy,zz-l*.057],[s*w*a,yy,zz-l*.065],w*.028,0x414d55);}
    const n=small?6:23;for(let i=0;i<n;i++)f.box(s*b*1.004,y+deep*.26,l*(-.306+i*.563/(n-1)),.045,deep*.23,l*.011,"glass");
    if(c==="LU")f.box(s*b*.987,y-deep*.10,0,.036,deep*.12,l*.57,0x4b98a1);
    const ty=small?h*.86:y+deep*.57;f.slab([[0,l*.29],[s*w*.19,l*.407],[s*w*.175,l*.449],[0,l*.416]],ty,.006*w,ink);
    wheel(f,s*w*.095,h*.052,l*.06,h*.052);
  }
  fin(f,0,y+deep*.36,l*.235,l*.258,h-(y+deep*.36),c==="LU"?0x508c9f:ink,.43);
  wheel(f,0,h*.039,-l*.30,h*.039);
}
function biplane(f,r){
  const {size:[w,l,h],country:c}=r,y=h*.48,col=c==="BE"?0xccbd83:0x87978b;
  f.hull([[-l*.465,.25,y,.32],[-l*.30,.43,y,.46],[l*.04,.43,y,.42],[l*.42,.10,y+.084,.11]],col);
  for(const z of [-.17,.02]){f.egg(0,y+.36,l*z,.61,.14,.89,"frame");f.egg(0,y+.45,l*(z-.037),.47,.18,.15,"glass");}
  for(const s of sides){for(const sy of [.39,.81]){f.slab([[s*.08,-l*.16],[s*w*.45,-l*.16],[s*w*.5,-l*.11],[s*w*.49,l*.034],[s*.08,l*.047]],h*sy,.064,col);}
    for(const z of [-.14,.024]){f.rod([s*w*.29,h*.40,l*z],[s*w*.34,h*.81,l*z-.1],.032,green);f.rod([s*.34,y+.2,l*z],[s*w*.15,h*.81,l*z],.025,green);}
    f.rod([s*w*.34,h*.8,-l*.14],[s*w*.29,h*.40,l*.024],.015,grey);
    f.slab([[0,l*.28],[s*w*.16,l*.35],[s*w*.15,l*.42],[0,l*.39]],y+.09,.049,col);wheel(f,s*.68,.29,-l*.21,.28);}
  fin(f,0,y,l*.23,l*.21,h*.39,col);blades(f,0,y,-l*.47,w*.112,2,"prop","wood");mark(c)(f,w*.37,h*.81+.069,-l*.05,w*.052);
}
function apache(f,r){
  const [w,l,h]=r.size,y=h*.43,ink=0x5a6551;
  f.hull([[-4.95,.24,y-.29,.31],[-3.9,.55,y-.15,.54],[-2.4,.69,y+.05,.75],[-1,.81,y+.13,.86],[1.28,.82,y,.72],[3.67,.41,y+.19,.41],[7.33,.14,y+.74,.15]],ink,12);
  for(const [cz,yy,d] of [[-3.46,y+.29,1.79],[-1.78,y+.72,1.56]]){const p={width:1.10,depth:d,height:.81,y:yy,z:cz};f.egg(0,yy,cz,1.10,.81,d,"glass");canopyFrame(f,p,[-.55,.51],ink);}
  for(const s of sides){f.egg(s*.91,y+.32,.57,.64,.86,2.67,ink);f.rod([s*.93,y+.29,1.53],[s*.95,y+.38,1.94],.245,"frame");
    f.slab([[s*.55,-.55],[s*2.54,.13],[s*2.46,.71],[s*.65,.56]],y-.15,.13,ink);wheel(f,s*1.15,.33,-1.89,.33);}
  fin(f,0,y+.57,5.65,1.68,1.42,ink,.59);blades(f,.17,y+1.66,6.92,.91,4,"tail","rubber");wheel(f,0,.19,5.28,.17);
  f.rod([0,y+.71,.02],[0,h*.94,.02],.13,steel);blades(f,0,h*.94,.02,w*.5,4,"rotor","rubber");
}
const steel=0x687678;
function a109(f,{size:[diam,l,h]}){
  const y=1.40,ink=0x5c685a,end=l-diam*.5-.55;
  f.hull([[-3.14,.19,y-.30,.23],[-2.66,.61,y-.19,.57],[-1.55,.87,y,.83],[.38,.85,y,.82],[1.8,.52,y+.14,.49],[end*.75,.17,y+.63,.21],[end,.07,y+.74,.11]],ink,16);
  for(const s of sides){
    const pane=[[s*.045,y-.08,-3.03],[s*.67,y-.06,-2.60],[s*.74,y+.56,-1.61],[s*.06,y+.71,-1.69]];
    panel(f,pane,"glass");seam(f,[...pane,pane[0]],.028,ink);
    for(const [zz,dd] of [[-1.23,.81],[-.20,.93],[.70,.58]]){f.box(s*.842,y+.16,zz,.045,.59,dd,"frame");f.box(s*.871,y+.17,zz,.036,.52,dd-.07,"glass");}
    f.egg(s*.45,2.17,.44,.59,.68,1.67,ink);f.rod([s*.48,2.16,.89],[s*.49,2.18,1.49],.169,steel);
    f.rod([s*.68,.92,.94],[s*.87,.23,1.05],.057,steel);wheel(f,s*.87,.215,1.05,.215);
  }
  fin(f,0,y+.56,end-.89,1.09,1.08,ink,.66);blades(f,.12,y+1.31,end-.23,.70,2,"tail","rubber");
  f.slab([[-1.28,end-1.73],[1.28,end-1.73],[1.24,end-1.37],[-1.24,end-1.37]],y+.50,.08,ink);
  f.rod([0,2.27,-.2],[0,h*.93,-.2],.098,steel);blades(f,0,h*.93,-.2,diam*.50,4,"main","rubber");wheel(f,0,.17,-2.11,.17);
}
function pc12(f,row){
  const [w,l,h]=row.size,y=h*.41,b=.77,ink=0xa0aaa8;
  f.hull([[-l*.48,.13,y,.16],[-l*.405,.44,y,.48],[-l*.23,.72,y+.13,.77],[-l*.12,b,y+.16,.83],[l*.155,b,y+.16,.81],[l*.337,.37,y+.33,.41],[l*.47,.09,y+.55,.11]],ink,16);
  for(const s of sides){panel(f,[[s*.06,y+.43,-l*.29],[s*.62,y+.32,-l*.255],[s*.67,y+.70,-l*.185],[s*.05,y+.84,-l*.197]],"glass");
    for(let j=0;j<5;j++)f.box(s*b,y+.38,l*(-.116+j*.060),.042,.39,.49,"glass");
    f.slab([[s*.51,-l*.07],[s*w*.478,-l*.017],[s*w*.50,l*.052],[s*w*.471,l*.099],[s*.55,l*.139]],y-.50,.13,ink);
    f.slab([[0,l*.298],[s*w*.17,l*.379],[s*w*.16,l*.432],[0,l*.402]],h*.891,.082,ink);wheel(f,s*1.34,.26,l*.02,.26);}
  fin(f,0,y+.41,l*.225,l*.247,h*.54,ink,.62);blades(f,0,y,-l*.485,w*.096,5,"prop","rubber");wheel(f,0,.205,-l*.30,.205);
  mark("IE")(f,-w*.345,y-.353,l*.043,.36);
}
export function air(f,row){
  const {recipe:k,country:c,size:[w,l,h]}=row;
  if(["delta","canard","glider"].includes(k))return delta(f,row);
  if(k==="jumbo")return cargoluxFreighter(f);
  if(["business","jetliner"].includes(k))return civilJet(f,row);
  if(k==="biplane")return biplane(f,row);
  if(k==="single"&&c==="IE")return pc12(f,row);
  if(k==="single"&&c==="ES"||k==="trainer"&&c==="NL"){
    swiss(f,{...row,id:c==="ES"?"pc21":"pc7"});f.parts.splice(-3);
    if(c==="NL"){tint(f,[0xb74042,0xe6e2d4],0x454a49);
      for(const s of sides)f.slab([[s*w*.449,-l*.028],[s*w*.482,l*.003],[s*w*.475,l*.075],[s*w*.446,l*.078]],h*.42-.145,.014,0xd5b94c);}
    mark(c)(f,-w*.301,h*.42-.129,l*.034,w*.025);return;}
  if(k==="jet16")return jets(f,{...row,id:"f16"},mark(c),false);
  if(k==="attackhelo")return apache(f,row);
  if(k==="fenestron"){
    if(c==="SE")return a109(f,row);
    helicopter(f,{...row,id:"ec635"},()=>{});tint(f,[0x7a8176],green);return;}
  if(k==="helo"){rotorcraft(f,{...row,id:c==="ES"?"nh90":"hh139"});
    if(c!=="ES"){const merlin=c==="DK"||c==="PT";f.egg(0,h*.66,.92,1.17,1.13,2.47,green);
      if(merlin)f.rod([0,h*.71,.97],[0,h*.71,1.97],.27,steel);
      for(const s of sides){f.egg(s*1.52,h*.27,.98,.75,.74,merlin?3.12:2.28,green);f.rod([s*.68,h*.25,1.2],[s*1.38,h*.27,1.1],.13,steel);}
      tint(f,[0x586b67],c==="BE"?0x80856a:green);
      if(c==="BE"){f.egg(0,h*.345,-3.54,1.74,.89,1.27,0xabb06c);f.egg(0,h*.72,2.25,.81,.88,1.04,0x4a514a);
        f.rod([0,h*.30,-2.86],[0,h*.23,.59],.26,0x74826e);}
      else if(c==="PT")for(const s of sides)f.box(s*1.15,h*.45,1.05,.038,.13,2.72,0xb69d4f);
    }
    return;}
  if(k==="jet"&&c==="ES"){swiss(f,{...row,id:"hornetc"});f.parts.splice(-3);mark(c)(f,-w*.31,h*.402+.067,l*.146,w*.028);return;}
  if(k==="jet"&&c==="BE"){
    plane(f,{...row,family:"twinjet"},mark(c));for(const s of sides){f.egg(s*w*.197,h*.31,-l*.012,w*.093,h*.26,l*.37,grey);
      f.rod([s*w*.197,h*.31,-l*.17],[s*w*.197,h*.31,-l*.185],w*.032,"frame");}return;}
  if(["quad","twinprop","twinhigh","radar","fourpatrol","dash"].includes(k)){
    const four=k==="quad"||k==="fourpatrol";plane(f,{...row,family:"fourprop"},mark(c),k==="dash"||k==="twinprop"?6:k==="twinhigh"?3:4,c==="LU"?white:grey,four?[.205,.355]:[.205]);
    if(k==="radar"){f.box(0,h*.87,-l*.014,w*.034,h*.115,l*.48,grey);for(const z of [-.16,.12])f.box(0,h*.73,l*z,.19,h*.23,.39,steel);}
    if(k==="fourpatrol")f.rod([0,h*.47,l*.38],[0,h*.49,l*.55],w*.017,grey,w*.007);
    if(k==="dash"){for(const s of sides)f.slab([[0,l*.29],[s*w*.17,l*.40],[s*w*.16,l*.43],[0,l*.41]],h*.93,.09,white);}
    return;}
  const family=k==="jettrainer"?"twinjet":c==="DK"&&k==="high"?"highprop":"trainer";
  plane(f,{...row,family},mark(c),k==="single"?5:3);
  if(c==="BE"&&k==="trainer"){
    tint(f,[0x586049],0xb69f52);for(const s of sides)f.egg(s*w*.477,h*.39,l*.035,.26,.28,l*.24,0xc99949);
  }
  if(k==="trainer"&&(c==="FI"||c==="DK"||c==="SE")){
    const canopy={y:h*.63,z:-l*.111,width:w*(c==="FI"?.157:.148),height:h*.237,depth:l*.237};
    f.egg(0,canopy.y,canopy.z,canopy.width,canopy.height,canopy.depth,"glass");canopyFrame(f,canopy,[-.46,.45],green);
  }
  if(c==="PT"&&k==="jettrainer")tint(f,[0x98a2a5],0xa04c43);
}
