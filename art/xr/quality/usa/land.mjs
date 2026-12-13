import {Color} from "three";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {cab,chassis} from "../bundeswehr/land.mjs";
import {seam,panel,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";
import {tracked as abramsHull} from "../polen/land.mjs";

const sides=[-1,1],olive=0x606a54,edge=0x475143,sand=0xaaa080,light=0xbeb18b;
function hatch(f,x,y,z,r,ink){
  f.rod([x,y-.03,z],[x,y+.052,z],r,edge);f.rod([x,y+.052,z],[x,y+.083,z],r*.92,ink);
  seam(f,[[x-.09,y+.08,z],[x-.09,y+.14,z],[x+.09,y+.14,z],[x+.09,y+.08,z]],.018,"metal");
}
function headlights(f,w,y,z,ink){
  for(const s of sides){
    const x=s*w*.354;
    f.box(x,y,z,.27,.171,.13,edge);
    f.rod([x,y,z-.056],[x,y,z-.082],.074,"cream");
    f.box(x+s*.105,y,z-.071,.047,.084,.028,"orange");
    seam(f,[[x-.149,y-.060,z-.072],[x-.149,y+.111,z-.101],[x+.149,y+.111,z-.101],[x+.149,y-.060,z-.072]],.018,ink);
  }
}
function rearRamp(f,w,y,z,h,ink){
  f.box(0,y,z,w*.673,h,.087,edge);f.box(0,y,z+.053,w*.645,h-.074,.047,ink);
  f.box(-w*.085,y,z+.086,w*.291,h*.79,.039,edge);f.box(-w*.085,y,z+.111,w*.266,h*.75,.023,ink);
  for(const s of sides){
    f.box(s*w*.30,y-h*.40,z+.124,.179,.09,.11,"metal");
    f.box(s*w*.382,y+.29*h,z,.168,.098,.09,"red");
  }
}
function vents(f,x,y,z,w,n){
  for(let i=0;i<n;i++)f.box(x,y,z+i*.079,w,.031,.039,edge);
}
function crossPanel(f,x,y,z,size){
  const s=Math.sign(x);
  f.box(x,y,z,.032,size,size,"white");
  f.box(x+s*.024,y,z,.021,size*.72,size*.235,"red");
  f.box(x+s*.026,y,z,.022,size*.235,size*.72,"red");
}
export function tracked(f,row){
  const {id,size:[w,l,h]}=row;
  if(id==="abrams"){
    abramsHull(f,row);
    const colours=[[0x59664e,sand],[0x708064,light],[0x414c40,0x897f64]].map(([a,b])=>[new Color(a),new Color(b)]);
    for(const part of f.parts){
      const a=part.attributes.color,from=colours.find(([c])=>Math.abs(c.r-a.getX(0))+Math.abs(c.g-a.getY(0))+Math.abs(c.b-a.getZ(0))<.00001);
      if(from)for(let i=0;i<a.count;i++)a.setXYZ(i,from[1].r,from[1].g,from[1].b);
    }
    return;
  }
  const bradley=id==="bradley",cp=id==="m577",ink=bradley?sand:olive,deck=bradley?1.83:1.69;
  const front=-l*.477,rear=l*.462,base=.53,inset=l*(bradley?.152:.12);
  running(f,w*.96,l*.91,0,bradley?.37:.31,bradley?6:5);
  panelBody(f,w*.945,front,rear,base,deck,deck+.055,inset,.055,ink);
  const p=(x,u)=>[x,base+(deck-base)*u+.01,front+inset*u-.016];
  const flap=[p(-w*.34,.14),p(w*.34,.14),p(w*.34,.73),p(-w*.34,.73)];
  panel(f,flap,bradley?light:0x727a61);seam(f,[...flap,flap[0]],.022,edge);
  headlights(f,w,deck-.10,front+inset*.9,ink);
  hatch(f,-w*.245,deck+.002,-l*.225,.242,ink);vents(f,w*.24,deck+.049,-l*.285,w*.27,9);
  if(bradley){
    for(const s of sides)for(let i=0;i<6;i++){
      const z=l*(-.358+i*.143);
      f.box(s*w*.464,1.23,z,.18,.57,l*.137,ink);f.box(s*w*.489,1.27,z,.052,.37,l*.121,light);
      for(const k of sides)f.box(s*w*.50,1.42,z+k*l*.042,.045,.058,.062,"metal");
    }
    const tz=.49,tx=.16;
    f.rod([tx,deck,tz],[tx,deck+.11,tz],.83,edge);
    const start=f.parts.length;
    panelBody(f,1.90,-.94,.97,deck+.09,2.65,2.74,.37,.17,ink);f.parts[start].translate(tx,0,tz);
    f.egg(tx,2.29,tz-.77,.82,.53,.50,sand);
    f.rod([tx,2.30,tz-.86],[tx,2.34,-2.97],.068,edge,.047);
    hatch(f,-.21,2.71,tz+.18,.28,ink);
    f.box(.64,2.77,tz-.19,.39,.37,.43,ink);f.box(.64,2.81,tz-.423,.29,.14,.025,"glass");
    f.box(-.88,2.33,tz-.085,.45,.44,1.42,light);
  }else if(cp){
    panelBody(f,w*.925,-l*.22,rear,deck-.08,h-.22,h-.22,.13,.04,olive);
    f.box(-w*.192,h-.41,-l*.256,.77,.65,.61,edge);f.box(-w*.192,h-.39,-l*.292,.66,.52,.31,olive);
    for(let j=0;j<6;j++)f.box(-w*.192,h-.53+j*.051,-l*.32,.44,.024,.035,edge);
    f.rod([-w*.434,h-.34,rear+.09],[w*.434,h-.34,rear+.09],.15,"canvas");hatch(f,.13,h-.22,.33,.28,olive);
    for(const s of sides)for(const z of [-.49,.47,1.43])f.box(s*w*.467,h-.29,z,.058,.103,.098,"metal");
  }else{
    hatch(f,0,deck+.06,-.19,.40,olive);f.box(0,deck+.11,1.02,1.25,.13,.74,olive);
    for(const s of sides)f.box(s*w*.398,1.13,rear+.04,.44,.92,.38,olive);
  }
  rearRamp(f,w,cp?1.43:1.11,rear+.007,cp?1.97:1.11,ink);
}
function stryker(f,{id,size:[w,l,h]}){
  const med=id==="mev",deck=1.92,front=-.495*l,rear=.468*l;
  chassis(f,w,l,.525,[-.324,-.107,.12,.337]);
  panelBody(f,w*.959,front,rear,.88,deck,deck+.06,1.27,.08,olive);
  const nose=(x,t)=>[x,.88+(deck-.88)*t+.013,front+1.27*t-.021];
  const lid=[nose(-w*.30,.24),nose(w*.14,.24),nose(w*.18,.82),nose(-w*.26,.82)];
  panel(f,lid,0x66715a);seam(f,[...lid,lid[0]],.016,edge);
  for(const s of sides){
    f.box(s*w*.450,1.20,.11,.17,.22,l*.79,edge);
    for(let i=0;i<4;i++){
      const z=l*(-.231+i*.157),x=s*w*.474;
      f.box(x,1.64,z,.091,.45,l*.141,olive);
      seam(f,[[x,1.46,z-.29],[x+s*.087,1.49,z-.29],[x+s*.087,1.89,z-.29],[x,1.92,z-.29]],.028,edge);
      f.rod([x+s*.094,1.74,z-.29],[x+s*.094,1.74,z+.30],.025,edge);
    }
    const x=s*w*.31,p=nose(x,.30);
    seam(f,[p,[x,p[1]+.074,p[2]-.089],[x+s*.12,p[1]+.074,p[2]-.089],nose(x+s*.12,.30)],.034,"metal");
  }
  hatch(f,-w*.225,deck+.018,-l*.254,.275,olive);
  for(const x of [-.80,-.64,-.48])f.box(x,deck+.103,-l*.29,.114,.096,.105,"glass");
  vents(f,w*.223,deck+.039,-l*.297,.72,9);
  headlights(f,w,1.72,front+1.01,olive);
  if(med){
    panelBody(f,w*.918,-l*.13,rear,deck-.07,h-.17,h-.15,.47,.055,olive);
    f.box(0,h-.117,l*.17,1.01,.10,1.32,edge);
    for(const s of sides)crossPanel(f,s*w*.462,2.42,l*.168,.68);
  }else{
    f.rod([.22,deck,.18],[.22,2.23,.18],.31,edge);
    f.box(.22,2.31,.16,.51,.30,.45,olive);f.box(.04,2.37,-.037,.17,.18,.084,"glass");
    f.rod([.32,2.42,.17],[.32,2.42,-.78],.038,edge);
    for(const s of sides)hatch(f,s*.49,deck+.065,l*.29,.246,olive);
  }
  rearRamp(f,w,med?1.84:1.36,rear+.012,med?1.91:1.16,olive);
}
function humvee(f,{id,size:[w,l,h]}){
  const med=id==="ambulance",ink=med?olive:sand,base=.84,deck=1.19;
  chassis(f,w,l,.414,[-.31,.30]);
  panelBody(f,w*.90,-l*.474,l*.444,.68,deck,deck+.012,.063,.042,ink);
  panelBody(f,w*.81,-l*.459,-l*.159,deck-.17,1.17,1.36,.047,.01,ink);
  for(let j=-3;j<=3;j++)f.box(j*.123,1.277,-l*.289,.072,.026,.44,edge,-.145);
  const front=-l*.206,back=med?-.02:l*.226,roof=med?2.05:2.01;
  cab(f,w*.802,front,back,base,roof,.31,ink);
  for(const s of sides){
    const x=s*w*.409;
    if(!med){
      // Separate front and rear glazing and outline both armoured doors.
      f.box(x,1.64,.06,.06,.54,1.69,ink);
      for(const z of [-.31,.54]){
        f.box(x+s*.039,1.69,z,.045,.408,.66,"frame");f.box(x+s*.064,1.69,z,.024,.33,.57,"glass");
        seam(f,[[x+s*.038,1.88,z-.35],[x+s*.038,1.04,z-.35],[x+s*.038,1.04,z+.34],[x+s*.038,1.89,z+.34]],.016,edge);
        f.box(x+s*.066,1.42,z+.22,.044,.054,.124,edge);
      }
    }
    f.box(s*w*.419,.77,.02,.23,.077,l*.45,edge);
  }
  f.box(0,1.054,-l*.466,w*.49,.205,.09,edge);
  for(let j=-4;j<=4;j++)f.box(j*.105,1.054,-l*.478,.037,.18,.033,ink);
  headlights(f,w,1.02,-l*.468,ink);f.box(0,.75,-l*.479,w*.91,.177,.18,edge);
  if(med){
    const z=l*.215,d=l*.46;
    f.box(0,1.78,z,w*.93,1.64,d,olive);f.box(0,h-.12,z,w*.95,.13,d+.07,edge);
    for(const s of sides){
      crossPanel(f,s*w*.475,1.93,z,.74);
      f.box(s*w*.19,1.72,z+d*.50+.036,w*.36,1.35,.10,edge);
      f.box(s*w*.19,1.72,z+d*.50+.095,w*.335,1.29,.031,olive);
    }
    f.box(0,.80,z+d*.50+.12,w*.63,.09,.37,"metal");
  }else{
    panelBody(f,w*.81,back-.095,l*.454,deck-.035,roof-.031,1.32,.015,.044,ink);
    f.rod([0,roof-.02,.16],[0,roof+.095,.16],.36,edge);
    hatch(f,0,roof+.089,.16,.34,ink);
  }
}
function cargo(f,{id,size:[w,l,h]}){
  const heavy=id==="hemtt",short=id==="lmtv",r=heavy?.605:.529,ink=heavy?olive:sand;
  const axles=heavy?[-.349,-.189,.208,.365]:short?[-.305,.292]:[-.313,.172,.351];
  chassis(f,w,l,r,axles);
  const front=-l*.477,back=heavy?-l*.294:-l*.170,deck=heavy?1.46:1.27;
  cab(f,w*.895,front,back,heavy?1.10:1.08,heavy?2.49:h-.13,heavy?.14:.224,ink);
  for(const s of sides){
    const x=s*w*.452,roof=heavy?2.49:h-.13;
    seam(f,[[x,roof-.35,back-.15],[x,1.19,back-.15],[x,1.19,front+.28],[x,roof-.49,front+.26]],.016,edge);
    f.box(x+s*.029,roof-.84,back-.27,.058,.07,.16,edge);
    for(let i=0;i<4;i++)f.box(x+s*.027,1.45,front+.31+i*.089,.032,.20,.041,edge);
  }
  f.box(0,1.38,front+.008,w*.54,.37,.149,edge);
  for(let j=-2;j<=2;j++)f.box(0,1.39+j*.052,front-.073,w*.49,.024,.035,ink);
  headlights(f,w,1.23,front-.027,ink);f.box(0,.98,front-.026,w*.95,.19,.23,edge);
  if(heavy){
    panelBody(f,w*.76,back+.04,-l*.103,1.37,2.72,2.66,.095,.06,olive);
    for(let j=0;j<10;j++)f.box(w*.387,2.17,back+.19+j*.122,.045,.48,.061,edge);
    f.rod([-w*.38,1.49,back+.40],[-w*.38,2.93,back+.40],.10,"metal");
  }else{
    f.rod([-w*.443,1.81,back+.38],[-w*.282,1.81,back+.38],.46,"rubber");
    f.rod([-w*.450,1.81,back+.38],[-w*.439,1.81,back+.38],.244,ink);
  }
  const near=heavy?-l*.09:-l*.100,end=heavy?l*.355:l*.465,d=end-near,z=(near+end)/2;
  f.box(0,deck,z,w*.94,.16,d,edge);f.box(0,deck+.091,z,w*.87,.041,d-.03,0x8b836c);
  for(const s of sides){
    const x=s*w*.453;
    f.box(x,deck+.35,z,.085,.54,d,ink);f.box(0,deck+.35,s===1?end:near,w*.91,.53,.08,ink);
    for(let i=0;i<7;i++)f.box(x+s*.048,deck+.35,near+d*(i+.20)/7,.041,.55,.075,edge);
    for(let j=0;j<2;j++)f.box(s*w*.421,.71+j*.20,back-.23,.23,.073,.50,"metal");
  }
  if(short)canvasBody(f,w,l,h+.18,deck);
  if(heavy){
    const base=end+.36;
    f.rod([.52,1.11,base],[.52,2.09,base],.24,olive);
    f.rod([.52,2.04,base],[-.94,2.61,base],.145,olive,.14);
    f.rod([-.94,2.61,base],[.83,2.48,base+.27],.106,edge,.082);
    f.rod([.83,2.49,base+.27],[.83,2.11,base+.27],.032,"metal");
  }
}
export function wheeled(f,row){
  if(["stryker","mev"].includes(row.id))return stryker(f,row);
  if(["humvee","ambulance"].includes(row.id))return humvee(f,row);
  cargo(f,row);
}
