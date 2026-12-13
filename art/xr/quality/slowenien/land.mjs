import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {pandur} from "../bundesheer/pandur.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

export const green=0x677456;
const edge=0x435044,light=0x86917a,sides=[-1,1];
function hatch(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.055,z],r,edge);f.rod([x,y+.05,z],[x,y+.085,z],r*.91,green);
  seam(f,[[x-.09,y+.08,z],[x-.09,y+.14,z],[x+.09,y+.14,z],[x+.09,y+.08,z]],.022,"metal");
}
function grille(f,x,y,z,w,d){
  f.box(x,y,z,w,.048,d,edge);
  for(let j=0;j<8;j++)f.box(x,y+.037,z+d*((j+.5)/8-.5),w*.94,.04,d*.053,light);
}
function foldedBridge(f){
  for(const upper of [false,true]){
    const y=upper?2.57:1.72;
    for(const s of sides){
      const x=s*1.08;
      f.box(x,y+.34,0,1.17,.18,9.76,light);
      for(const lip of [-.53,.53]){
        const side=x+lip;
        panel(f,[[side,y+.41,-4.86],[side,y+.41,4.86],[side,y-.31,4.28],[side,y-.23,-3.40]],green);
        for(let i=0;i<9;i++)f.box(side+Math.sign(lip)*.030,y+.043,-3.94+i*.97,.06,.54,.10,light);
      }
      for(let i=0;i<24;i++)f.box(x,y+.445,-4.70+i*.405,1.07,.04,.083,edge);
    }
    for(const z of [-4.37,-1.18,2.17,4.31])f.box(0,y+.05,z,2.10,.17,.19,edge);
  }
}
export function tracked(f,{id,size:[w]}){
  const m84=id==="m84",small=id==="m80",deck=small?1.56:1.36,l=m84?6.96:small?6.35:6.52;
  running(f,w*.94,l*.94,0,small?.34:m84?.37:.42,m84?6:5);
  panelBody(f,w*.955,-l*.50,l*.485,.64,deck-.09,deck,small?1.43:.94,.16,green);
  for(const s of sides){
    for(let j=0;j<(m84?6:5);j++){
      const n=m84?6:5,z=l*((j+.5)/n-.5)*.94;
      f.box(s*w*.462,deck-.22,z,.14,small?.21:.42,l*.92/n,green);
      f.box(s*w*.482,deck-.066,z,.04,.055,.10,"metal");
    }
    f.box(s*w*.34,deck-.21,-l*.438,.17,.12,.12,"cream");
    grille(f,s*w*.245,deck+.008,l*.33,w*.26,l*.20);
  }
  const dz=small?1.43:.94,front=-l*.50;
  const bow=(x,t)=>[x,.65+(deck-.09-.64)*t,front+dz*t-.034];
  const roofPanel=[bow(-.61,.19),bow(.61,.19),bow(.60,.86),bow(-.61,.86)];
  panel(f,roofPanel,light);seam(f,[...roofPanel,roofPanel[0]],.023,edge);
  for(const s of sides){
    const a=bow(s*w*.309,.49),b=bow(s*w*.309,.71);
    seam(f,[a,[a[0],a[1]+.071,a[2]-.031],[b[0],b[1]+.071,b[2]-.031],b],.029,edge);
  }
  if(id==="mt55"){
    for(const s of sides)f.rod([s*.85,1.03,-2.92],[s*.94,2.28,-3.93],.17,light);
    return foldedBridge(f);
  }
  if(id==="usp"){
    panelBody(f,2.29,-1.67,1.03,deck,2.21,2.27,.36,.15,green);
    const slope=.39;
    for(const s of sides){
      f.box(s*.52,1.97,-1.47,.90,.35,.08,"frame",slope);
      f.box(s*.52,1.98,-1.515,.80,.26,.037,"glass",slope);
      f.box(s*1.148,1.95,-.42,.05,.29,.79,"glass");
    }
    f.box(0,2.40,-.05,1.93,.18,1.49,green,-.09);
    for(const s of sides)f.rod([s*.83,2.22,.39],[s*.83,2.46,.39],.042,edge);
    return;
  }
  if(id==="jvbt"){
    panelBody(f,2.27,-1.78,1.04,deck,2.19,2.12,.40,.18,green);
    hatch(f,-.62,2.19,-.84,.27);
    f.box(0,.58,-3.75,3.38,.83,.18,light,-.18);
    for(const s of sides)f.rod([s*1.02,1.06,-2.36],[s*1.22,.48,-3.69],.13,edge);
    const x=1.05;
    f.box(x,1.96,-.45,.69,1.06,1.09,edge);
    f.box(x,2.48,1.09,.64,.53,4.36,green,-.046);
    f.box(x,2.57,3.96,.41,.32,1.54,light,-.046);
    f.rod([x,2.62,4.62],[x,1.42,4.62],.032,"metal");f.egg(x,1.40,4.62,.20,.27,.12,edge);
    return;
  }
  const cz=small?.28:-.28,y=deck+.31,r=small?.54:1.27;
  f.egg(0,y,cz,r*2.28,small?.72:.94,r*2.34,green);
  f.egg(0,y+.05,cz-r*.97,r*.53,r*.36,r*.76,edge);
  f.rod([0,y+.06,cz-r],[0,y+.07,small?-2.24:-6.39],small?.054:.091,"metal");
  if(!small)f.rod([0,y+.06,cz-r],[0,y+.066,-3.70],.127,green,.115);
  hatch(f,-r*.39,y+(small?.28:.39),cz+.08,r*.236);
  if(!small)hatch(f,r*.40,y+.39,cz+.10,r*.23);
  if(id==="m55s")for(const s of sides)for(let j=0;j<5;j++){
    const a=(j+.25)*.29;
    f.box(s*r*Math.sin(a),y+.069,cz-r*Math.cos(a),.405,.45,.33,light,-.16,-s*a);
  }
  if(small)for(const s of sides){
    f.box(s*.52,1.13,l*.484,.94,.88,.11,edge);
    for(const z of [-.81,.02,.87])f.box(s*w*.467,1.38,z,.07,.088,.24,"frame");
  }
}
function roofStation(f,y){
  f.rod([0,y,0],[0,y+.15,0],.39,edge);
  f.box(0,y+.30,0,.51,.46,.69,green);
  f.box(.24,y+.56,.015,.30,.27,.38,edge);
  f.box(.24,y+.56,-.186,.20,.15,.03,"glass");
  f.rod([-.11,y+.47,-.28],[-.11,y+.47,-1.13],.056,"dark");
}
export function svarun(f,{size:[w,l]},station=roofStation){
  chassis(f,w,l,.52,[-.338,-.115,.12,.34]);
  panelBody(f,w*.95,-l*.49,l*.48,.83,2.12,2.21,1.32,.21,green);
  hatch(f,-.59,2.105,-2.10,.285);grille(f,.55,2.11,-1.75,.73,.89);
  for(const s of sides){
    for(let j=0;j<6;j++)f.box(s*w*.468,1.65,-2.68+j*1.04,.14,.57,.99,green,0,0,s*.11);
    f.box(s*w*.34,1.47,-3.15,.24,.14,.09,"cream");
  }
  f.box(0,1.57,l*.481,2.19,1.18,.12,edge);f.box(0,1.57,l*.494,1.98,1.08,.070,green);
  station(f,2.19);
}
function utility(f,{id,size:[w,l]}){
  const jerry=id==="jerry",nose=-l*.48,split=jerry?-l*.27:-l*.23;
  chassis(f,w,l,jerry?.51:.55,jerry?[-.34,.13,.346]:[-.32,.31]);
  panelBody(f,w*.76,nose,split+.11,1.01,1.47,1.72,.12,.04,green);
  cab(f,w*.84,split,jerry?-.035*l:.17*l,1.14,jerry?2.40:2.42,jerry?.14:.41,green);
  bonnetDetails(f,w,nose,1.52,green);
  const rear=jerry?.465*l:.45*l,front=jerry?0:l*.177,top=jerry?2.32:1.85;
  panelBody(f,w*.86,front,rear,1.12,top,top,.07,.12,green);
  for(const s of sides){
    for(let j=0;j<(jerry?3:2);j++){
      const z=front+(rear-front)*(j+.5)/(jerry?3:2);
      f.box(s*w*.434,top-.36,z,.045,.44,jerry?.76:.43,edge);
      f.box(s*w*.447,top-.36,z,.031,.37,jerry?.68:.36,green);
    }
    f.box(s*w*.399,1.23,-l*.32,w*.22,.15,1.31,green);
    f.box(s*w*.408,.86,-.42,.29,.12,.99,"metal");
    if(!jerry)for(const z of [-.46,.48]){
      f.box(s*w*.443,1.93,z,.062,.54,.73,edge);
      f.box(s*w*.458,1.95,z,.032,.37,.56,"glass");
    }
  }
  if(jerry)hatch(f,0,top,.79,.36);else roofStation(f,2.42);
}
function airfieldTruck(f,{id,size:[w,l,h]}){
  const fire=id==="flf",fuel=id==="trakker",paint=fire?0xb84336:green,front=-l*.483;
  chassis(f,w,l,fire?.59:.54,fire?[-.338,-.132,.19,.35]:fuel?[-.35,-.155,.18,.35]:[-.30,.305]);
  cab(f,w*.92,front,front+(fire?2.67:1.93),1.16,fire?3.16:2.92,fire?.49:.21,paint);
  const bumper=front+.024,cabWidth=w*.92;
  f.box(0,1.21,bumper,cabWidth,.28,.24,fire?light:edge);
  lamps(f,cabWidth,1.26,bumper-.135);
  const slope=(fire?.49:.21)/((fire?3.16:2.92)-1.16);
  for(let j=0;j<4;j++){
    const y=1.45+j*.107;
    f.box(0,y,front+slope*(y-1.16)-.066,cabWidth*.62,.061,.062,edge);
  }
  for(const s of sides){
    f.box(s*w*.427,.94,front+1.21,.33,.095,.84,light);
    f.box(s*w*.434,.73,front+1.32,.28,.086,.57,"metal");
  }
  if(fuel){
    const z=l*.094,r=w*.45;
    f.hull([[-l*.243,r*.84,2.21,.79],[-l*.209,r,2.21,.93],[l*.432,r,2.21,.93],[l*.473,r*.82,2.21,.77]],green,22);
    f.box(0,3.15,z,.68,.09,l*.68,light);
    for(const s of sides){
      f.box(s*w*.42,1.10,z,.37,.66,1.46,green);
      for(let j=0;j<5;j++)f.box(s*.53,1.30+j*.32,l*.475,.69,.052,.069,"metal");
    }
  }else if(fire){
    const depth=l*.72,z=l*.108;
    panelBody(f,w*.94,-l*.246,l*.471,1.16,3.11,3.13,.14,.33,paint);
    for(const s of sides){
      f.box(s*w*.473,1.55,z,.046,.11,depth*.96,0xddc856);
      for(const zz of [-1.57,.47,2.80]){
        f.box(s*w*.473,2.25,zz,.061,.93,1.43,edge);
        for(let j=0;j<6;j++)f.box(s*w*.49,1.88+j*.14,zz,.029,.035,1.36,"metal");
      }
      f.box(s*w*.38,3.26,front+.89,.18,.15,.30,0x437b9c);
    }
    f.rod([0,3.14,-.46],[0,3.56,-.46],.17,light);
    f.rod([0,3.55,-.46],[0,3.61,-4.75],.13,"cream",.093);
    f.rod([0,3.62,-4.61],[0,3.43,-5.02],.14,"metal");
  }else{
    panelBody(f,w*.86,-1.59,l*.48,1.33,h*.84,h*.87,.28,.16,green);
    f.box(0,.74,.33,w*.92,.12,2.35,0xa75139);
    f.rod([-w*.50,.46,.31],[w*.50,.46,.31],.31,0x844934);
    for(let j=0;j<24;j++){
      const x=w*((j+.5)/24-.5);
      f.rod([x-.025,.46,.31],[x+.025,.46,.31],.334,0x9b5340);
    }
    f.box(0,.69,l*.456,w*.94,.40,.67,0x96503d);
  }
}
function bonnetDetails(f,w,nose,top,paint){
  f.box(0,top-.19,nose+.025,w*.75,.31,.115,paint);
  for(let i=0;i<6;i++)f.box((i-2.5)*w*.070,top-.15,nose-.042,w*.042,.20,.034,"frame");
  for(const s of sides){
    f.box(s*w*.365,top-.17,nose-.032,.26,.17,.079,edge);
    f.box(s*w*.365,top-.17,nose-.081,.17,.101,.030,"cream");
  }
  f.box(0,top-.41,nose-.04,w*.93,.175,.185,edge);
}
function valuk(f,row){
  const medical=row.id==="valukmed";
  pandur(f,medical?"ambulance":"classic",row.size);
  if(!medical)return;
  const [,l,h]=row.size,deck=h*.64;
  const z=-l*.366,cy=deck*.924+.053,tilt=-Math.atan(deck*.2/(l*.265));
  const start=f.parts.length;
  f.rod([0,0,0],[0,.018,0],.48,"white");
  f.box(0,.022,0,.16,.016,.61,"red");f.box(0,.023,0,.60,.016,.16,"red");
  for(const p of f.parts.slice(start))p.rotateX(tilt).translate(0,cy,z);
}
export function wheeled(f,row){
  if(row.id.startsWith("valuk"))return valuk(f,row);
  if(row.id==="svarun")return svarun(f,row);
  if(["perun","jerry"].includes(row.id))return utility(f,row);
  airfieldTruck(f,row);
}
