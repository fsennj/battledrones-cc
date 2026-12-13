import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

export const green=0x616e52;
const sides=[-1,1],rim=0x455044, trim=0x81846b;

function hatch(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.055,z],r,rim);
  f.rod([x,y+.055,z],[x,y+.09,z],r*.91,green);
  seam(f,[[x-.07,y+.09,z],[x-.07,y+.14,z],[x+.07,y+.14,z],[x+.07,y+.09,z]],.018,"metal");
}
function ports(f,x,y,z){
  f.box(x,y,z,.25,.15,.22,rim);
  f.box(x,y+.008,z-.115,.19,.067,.022,"glass");
}
function turretTube(f,y,from,to,r){
  f.egg(0,y,from,r*4.4,r*3.6,r*5,green);
  f.rod([0,y,from],[0,y,to],r*.80,"metal",r*.61);
  f.rod([0,y,from],[0,y,from+(to-from)*.49],r,green,r*.92);
}
function rearDoors(f,w,z,base,height){
  for(const s of sides){
    f.box(s*w*.211,base+height/2,z,w*.406,height,.08,rim);
    f.box(s*w*.211,base+height/2,z+.046,w*.374,height-.09,.047,green);
    for(const t of sides)f.box(s*w*.384,base+height*(.50+t*.31),z+.08,.13,.056,.045,"metal");
  }
}
export function tracked(f,{id,size:[w,total,h],catalogueProfile=false}){
  const leo=id==="leo",bvp=id==="bvp",recovery=id==="vt72";
  const l=leo?7.74:bvp?6.72:7.13,deck=bvp?1.68:1.46;
  running(f,w*.96,l*.91,0,bvp?.31:.38,leo?7:6);
  panelBody(f,w*.95,-l*.50,l*.48,.66,deck-(bvp&&catalogueProfile?.38:.08),deck,l*(bvp?(catalogueProfile?.32:.23):.15),.09,green);
  for(const s of sides){
    for(let j=0;j<6;j++){
      const z=l*(-.37+j*.148);
      f.box(s*w*.467,deck-.25,z,.12,bvp?.20:.43,l*.139,j%3===1?trim:green);
      f.box(s*w*.489,deck-.12,z,.04,.054,.13,"metal");
    }
    for(let j=0;j<9;j++)f.box(s*w*.24,deck+.015,l*.29+j*.09,w*.31,.032,.044,rim);
    f.box(s*w*.355,deck-.20,-l*.427,.22,.14,.14,"cream");
  }
  hatch(f,-w*.20,deck-.055,-l*.244,.24);ports(f,-w*.20,deck+.06,-l*.28);
  if(recovery){
    panelBody(f,w*.73,-2.04,1.23,deck,2.13,1.99,.40,.13,green);
    f.box(0,.68,-3.61,w,.70,.19,trim,-.32);
    f.box(0,.33,-3.78,w*.98,.10,.23,0x5e6052);
    f.box(1.05,2.13,-1.56,.57,.61,.72,green);
    f.box(1.05,2.37,.60,.39,.29,4.50,green);
    f.box(1.05,2.27,2.91,.31,.22,.49,trim);
    f.rod([.77,2.18,-1.61],[1.32,2.18,-1.61],.19,rim);
    for(const x of [-.82,.79]){
      f.rod([x-.39,1.71,3.22],[x+.39,1.71,3.22],.36,green);
      for(const dx of [-.29,.29])f.rod([x+dx,1.71,3.22],[x+dx+.046,1.71,3.22],.38,trim);
    }
    for(let i=0;i<6;i++)f.box(-.43,2.12,.16+i*.14,.87,.04,.07,rim);
    hatch(f,-.74,2.10,-1.20,.29);ports(f,-.75,2.21,-1.59);
    return;
  }
  const center=bvp?.69:.04, tw=w*(bvp?.49:.79),y=deck+(h-deck)*.46;
  if(leo)panelBody(f,tw,-1.37,2.03,deck,h-.25,h-.13,.11,.08,green);
  else f.egg(0,y,center,tw,h-deck,bvp?1.66:2.94,green);
  if(id==="t72")for(const s of sides)for(let j=0;j<5;j++){
    const a=.21+j*.22;
    f.box(s*tw*.46*Math.sin(a),y+.09,-1.36*Math.cos(a),.32,.27,.36,trim,-.20,-s*a);
  }
  if(leo)for(let j=0;j<7;j++)f.box((j-3)*.33,h-.52,2.08,.27,.36,.21,rim);
  if(bvp)rearDoors(f,w,l*.481,.70,.90);
  turretTube(f,y,bvp?-.03:leo?-1.35:-1.25,bvp?-3.27:leo?-5.95:-6.18,bvp?.065:.12);
  hatch(f,-tw*.17,h-.18,center,.23);ports(f,tw*.17,h-.12,center-.15);
}
function carrier(f,{id,size:[w,l,h]}){
  const radio=id==="kovs",deck=2.02;
  chassis(f,w,l,.51,[-.339,-.132,.144,.345]);
  panelBody(f,w*.96,-l*.498,l*.485,.85,deck-.08,deck,.95,.14,green);
  for(const s of sides){
    f.box(s*w*.479,1.78,.17,.073,.22,l*.67,rim);
    for(let j=0;j<4;j++)f.box(s*w*.492,1.82,-1.64+j*1.12,.076,.25,.89,green);
    f.box(s*w*.355,1.43,-l*.429,.20,.11,.11,"cream");
  }
  rearDoors(f,w,l*.48,.90,1.05);
  hatch(f,-.59,deck-.07,-1.70,.27);ports(f,-.59,deck+.041,-2);
  if(radio){
    panelBody(f,w*.88,-.52,3.14,deck-.04,2.69,2.69,.28,.08,green);
    hatch(f,0,2.69,1.04,.30);
    for(const s of sides){
      f.rod([s*.96,2.62,-.11],[s*.98,2.98,2.67],.028,"metal");
      f.box(s*1.16,2.36,1.36,.05,.23,1.26,rim);
    }
  }else{
    panelBody(f,1.18,-.49,.72,deck+.13,2.72,2.65,.19,.12,green);
    turretTube(f,2.50,-.47,-2.38,.054);
    f.box(-.67,2.54,.26,.35,.42,.66,trim);ports(f,.46,2.77,.11);
  }
}
function flatbed(f,w,front,rear,deck,height){
  const l=rear-front,z=(rear+front)/2;
  f.box(0,deck,z,w*.92,.16,l,"wood");
  for(const s of sides){
    f.box(s*w*.46,deck+height/2,z,.085,height,l,green);
    for(let i=0;i<5;i++)f.box(s*w*.475,deck+height/2,front+(i+.3)*l/5,.073,height+.06,.066,rim);
  }
  for(const zz of [front,rear])f.box(0,deck+height/2,zz,w*.93,height,.08,green);
}
function truck(f,{id,size:[w,l,h],catalogueProfile=false}){
  const praga=id==="praga",short=id==="t810"||praga,tank=id==="cisterna",r=short?.48:.56;
  chassis(f,w,l,r,short?[-.33,.185,.36]:[-.33,-.13,.17,.365]);
  const front=-l*.48,cabFront=praga?front+1.07:front;
  cab(f,w*(praga?.85:.95),cabFront,-l*.17,r*1.57,h*(id==="t810"?.90:short?.84:tank?.81:.93),praga?.13:.24,green);
  if(id==="t810"){
    for(const s of sides){
      f.box(s*w*.32,1.49,front-.046,w*.155,.21,.066,"frame");
      f.box(s*w*.32,1.50,front-.090,w*.128,.125,.035,"cream");
      f.box(s*w*.466,1.08,-l*.20,.17,.095,.61,"metal");
    }
    for(let i=0;i<3;i++)f.box(0,1.49+i*.082,front+.061,w*.49,.039,.12,rim);
  }
  if(praga)panelBody(f,w*.63,front,cabFront+.14,.84,1.62,1.68,.14,.02,green);
  for(let j=-4;j<=4;j++)f.box(j*w*.053,praga?1.29:r*2.40,front-.027,w*.029,.30,.038,rim);
  lamps(f,w,r*1.93,front-.045);f.box(0,r*1.48,front,w*.98,.15,.22,rim);
  const deck=r*2.44;
  if(tank&&catalogueProfile){
    const y=2.13,front=-l*.108,back=l*.237;
    f.hull([[front,1.01,y,.76],[front+.25,1.20,y,.88],[back,1.20,y,.88],[back+.09,1.10,y,.85]],green,18);
    for(const z of [front+.27,back-.25])f.hull([[z,1.218,y,.89],[z+.064,1.218,y,.89]],rim,18);
    panelBody(f,w*.96,back-.012,l*.477,1.19,3.05,3.05,.035,.045,green);
    for(const s of sides){
      for(const zz of [back+.14,l*.447])f.box(s*w*.478,2.02,zz,.025,1.4,.039,rim);
      f.box(s*w*.47,2.32,back+.67,.036,.054,.12,"metal");
    }
    f.box(0,2.16,l*.477,w*.89,1.54,.07,rim);
    f.box(0,2.16,l*.483,w*.86,1.48,.045,green);
    for(const s of sides)f.box(s*.70,1.40,l*.489,.18,.13,.046,"red");
  }else if(tank){
    const cy=deck+.88,rad=w*.449;
    f.hull([[-l*.115,rad*.76,cy,.69],[-l*.081,rad,cy,.87],[l*.427,rad,cy,.87],[l*.46,rad*.77,cy,.66]],green,16);
    for(const z of [-.03,.135,.30])f.hull([[l*z,rad+.026,cy,.90],[l*z+.08,rad+.026,cy,.90]],trim,16);
    f.box(.37,cy+.86,l*.16,.47,.075,l*.50,"metal");
    for(const x of [.13,.53])f.rod([x,deck,l*.46],[x,cy+.92,l*.46],.026,"metal");
    for(let j=0;j<6;j++)f.box(.33,deck+j*.30,l*.463,.42,.04,.054,"metal");
  }else{
    flatbed(f,w,-l*.142,l*.47,deck,short?.50:.59);
    if(short)canvasBody(f,w,l,h,deck);
  }
}
function lightTruck(f,{id,size:[w,l,h]}){
  const pickup=id==="hilux",rover=id==="defender",r=rover?.37:.36;
  const axles=rover?[-.302,.305]:[-.318,.312];
  chassis(f,w,l,r,axles);
  f.box(0,.74,0,w*.89,.35,l*.92,green);
  const z0=-l*.236,z1=pickup?l*.135:rover?l*.44:l*.20;
  cab(f,w*.86,z0,z1,.85,h-.06,pickup?.46:rover?.11:.34,green);
  const hood=rover?1.05:1.15;
  panelBody(f,w*.86,-l*.472,z0+.16,.73,hood,hood+.08,.08,.02,green);
  if(pickup)flatbed(f,w,z1+.09,l*.467,.87,.36);
  if(!rover&&!pickup)panelBody(f,w*.83,z1+.03,l*.468,.81,1.67,1.65,.01,.035,green);
  for(const s of sides){
    const x=s*w*.448, post=(z0+z1)/2+(rover?.19:.03);
    const sill=.85+(h-.91)*.51;
    f.box(x,(sill+h-.08)/2,post,.065,h-.08-sill,.085,green);
    if(rover)f.box(x,(sill+h-.08)/2,post+.51,.065,h-.08-sill,.09,green);
    for(const doorZ of [z0+.33,post,z1-.10]){
      seam(f,[[x,.85,doorZ],[x,sill,doorZ]],.012,rim);
    }
    f.box(x,sill-.068,post-.15,.046,.043,.14,"metal");
    f.box(x,sill-.068,z1-.20,.046,.043,.14,"metal");
    f.box(s*w*.446,.59,.03,.125,.082,l*.41,rim);
    if(rover){
      const x=s*w*.355,z=-l*.474;
      f.box(x,hood-.055,z,.31,.29,.07,rim);
      f.rod([x,hood-.042,z-.044],[x,hood-.042,z-.082],.087,"cream");
      f.rod([x+s*.115,hood+.052,z-.043],[x+s*.115,hood+.052,z-.077],.031,"orange");
    }else f.box(s*w*.36,hood-.115,-l*.472,.24,.14,.049,"cream");
    for(const a of axles){
      const z=l*a, xf=s*w*.452, ink=rover?green:rim;
      const arch=[[-1.16,.94],[-.83,1.82],[-.53,2.09],[.56,2.09],[.90,1.80],[1.16,.94]];
      seam(f,arch.map(([dz,dy])=>[xf,r*dy,z+dz*r]),.055,ink);
      f.box(s*w*.416,r*2+.045,z,w*.17,.085,r*1.38,ink);
    }
  }
  for(let j=0;j<4;j++)f.box(0,hood-.10-j*.053,-l*.476,w*.44,.026,.041,rim);
  if(rover){
    f.box(0,.647,-l*.475,w*.98,.135,.16,rim);
    for(const s of sides){
      f.rod([s*w*.432,h-.040,l*.35],[s*w*.432,h+.10,l*.35],.026,rim);
      f.rod([s*w*.432,h-.040,z0+.33],[s*w*.432,h+.10,z0+.33],.026,rim);
      f.rod([s*w*.432,h+.10,z0+.25],[s*w*.432,h+.10,l*.37],.031,rim);
    }
    for(let j=0;j<5;j++){
      const z=z0+.25+j*(l*.37-z0-.25)/4;
      f.rod([-w*.432,h+.10,z],[w*.432,h+.10,z],.026,rim);
    }
    f.rod([.07,1.20,l*.44],[.07,1.20,l*.50],.36,"rubber");
    f.rod([.07,1.20,l*.50],[.07,1.20,l*.507],.197,green);
  }
}
function dana(f,{size:[w,l],catalogueProfile=false}){
  const body=8.75;chassis(f,w,body,.57,[-.36,-.17,.18,.365]);
  f.box(0,1.27,.14,w*.92,.45,body*.90,green);
  for(const s of sides){
    const start=f.parts.length;
    cab(f,1.03,-4.05,-2.28,1.19,2.54,.39,green);
    for(const p of f.parts.slice(start))p.translate(s*.77,0,0);
    panelBody(f,catalogueProfile?1.04:1.11,catalogueProfile?-.98:-.89,1.87,1.53,catalogueProfile?3.26:3.1,3.17,catalogueProfile?.70:.36,.17,green);
    f.parts.at(-1).translate(s*(catalogueProfile?.90:.76),0,0);
    f.box(s*w*.35,1.84,2.93,.75,.61,1.45,rim);
    hatch(f,s*.73,3.15,.82,.25);
  }
  turretTube(f,2.54,-.54,-l*.60,.105);
}
export function wheeled(f,row){
  if(["pandur","kovs"].includes(row.id))return carrier(f,row);
  if(row.id==="dana")return dana(f,row);
  if(["hilux","defender","iveco"].includes(row.id))return lightTruck(f,row);
  return truck(f,row);
}
