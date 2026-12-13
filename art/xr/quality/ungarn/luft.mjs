import {blades,fin,plane,wheel} from "../bundesheer/luftfahrt.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";
import {jet,rotor,trainer} from "../tschechien/luft.mjs";
import {glazing,fenestron} from "../schweiz/luft.mjs";

const sides=[-1,1],alloy=0x919a98;
function insignia(f,x,y,z,r){
  for(const [layer,[scale,paint]] of [[1,0xa54743],[.69,0xe2ded1],[.37,0x536e58]].entries()){
    const half=scale*r;
    f.slab([[x-half,z+half*.60],[x+half,z+half*.60],[x,z-half*1.18]],y+layer*.008,.009,paint);
  }
}
function nacelle(f,x,y,z,r,length,paint){
  const front=z-length*.51;
  f.hull([[front,r*.92,y,r*.92],[front+length*.14,r,y,r],[z+length*.22,r*.91,y,r*.90],[z+length*.50,r*.63,y,r*.63]],paint,18);
  f.parts.at(-1).translate(x,0,0);
  f.rod([x,y,front-.021],[x,y,front-.010],r*.77,"frame");
  f.egg(x,y,front-.026,r*.43,r*.43,.09,"metal");
}
export function jetTransport(f,{id,size:[w,l,h]},mark=insignia){
  const twin=id==="falcon2000",falcon=twin||id==="falcon",r=falcon?1.24:1.98,y=falcon?2.33:3.67,body=twin?0xdddcd4:falcon?0xb9bcb8:0x9dabae;
  const sections=[[-l*.50,.025,y-.20,.052],[-l*.45,r*.57,y-.15,r*.46],[-l*.385,r*.84,y,r*.82],[-l*.316,r,y,r],
    [l*.221,r,y,r],[l*.35,r*.72,y+.32,r*.75],[l*.485,r*.16,y+r*.56,r*.17]];
  f.hull(sections,body,24);
  for(const s of sides){
    for(const [a,b] of [[.10,.64],[.67,1.06],[1.09,1.34]])glazing(f,sections.slice(1,3),s,a,b,.24,.96,body);
    const n=twin?9:falcon?12:25;
    for(let i=0;i<n;i++){
      const z=l*(-.302+i*.503/(n-1));
      f.egg(s*r*.964,y+r*.26,z,.12,falcon?.33:.43,falcon?.35:.31,"frame");
    }
    const wy=y-r*.61;
    f.slab([[s*r*.55,-l*.139],[s*w*.29,l*.035],[s*w*.499,l*.219],[s*w*.489,l*.262],[s*w*.23,l*.165],[s*r*.55,l*.18]],wy,.18,body);
    if(!twin){
      f.slab([[s*w*.485,l*.215],[s*w*.50,l*.224],[s*w*.50,l*.258],[s*w*.48,l*.256]],0,.055,body);
      f.parts.at(-1).translate(-s*w*.48,0,0).rotateZ(s*.93).translate(s*w*.48,wy+.16,0);
    }
    const ty=y+r*(falcon?1.07:.75);
    f.slab([[0,l*.301],[s*w*.185,l*.431],[s*w*.179,l*.469],[0,l*.421]],ty,.11,body);
    if(falcon){
      f.box(s*r*1.21,y+r*.58,l*.28,r*.99,.16,1.52,body);
      nacelle(f,s*r*1.68,y+r*.72,l*.279,.57,2.89,body);
    }else{
      const ex=s*w*.166,ez=-l*.029;
      f.box(ex,wy-.29,ez+.81,.24,1.23,2.54,body);
      nacelle(f,ex,wy-.93,ez,1.07,3.89,body);
    }
    const gx=s*r*1.36;
    f.rod([s*r*.83,wy,l*.049],[gx,.42,l*.091],.104,"metal");
    wheel(f,gx,.38,l*.091,.38);
  }
  fin(f,0,y+r*.61,l*.228,l*.257,h-y-r*.61,body,.64);
  if(falcon&&!twin)nacelle(f,0,y+r*1.66,l*.347,.57,3.04,body);
  const gz=-l*.32;
  f.rod([0,y-r*.63,gz+.16],[0,.31,gz],.10,"metal");wheel(f,0,.28,gz,.28);
  mark(f,w*.34,y-r*.61+.184,l*.155,.43);
}
function antonov(f,{size:[w,l]}){
  const sections=[[-l*.50,.13,2.34,.16],[-l*.45,.78,2.44,.68],[-l*.35,1.31,2.59,1.28],[-l*.23,1.43,2.65,1.47],[l*.23,1.41,2.65,1.46],[l*.36,.76,3.00,.90],[l*.49,.17,3.55,.24]];
  f.hull(sections,alloy,20);
  const wy=3.89;
  for(const s of sides){
    for(const [a,b] of [[.08,.63],[.66,1.05],[1.08,1.40]])glazing(f,sections.slice(1,3),s,a,b,.30,.98,alloy);
    for(let j=0;j<8;j++)f.egg(s*1.40,2.91,-4.96+j*1.39,.105,.43,.43,"glass");
    f.slab([[0,-2.09],[s*w*.239,-2.08],[s*w*.498,-.81],[s*w*.492,.20],[s*w*.23,1.19],[0,1.49]],wy,.21,alloy);
    const x=s*w*.185;
    f.hull([[-3.40,.36,3.34,.37],[-2.72,.70,3.27,.66],[-1.32,.71,3.06,.75],[.57,.66,2.97,.69],[2.26,.34,3.10,.40],[2.95,.09,3.20,.12]],alloy,16);
    f.parts.at(-1).translate(x,0,0);
    blades(f,x,3.40,-3.49,1.96,4,"prop","rubber");
    f.egg(x,3.4,-3.56,.67,.67,.64,alloy);
    f.rod([x,2.65,.38],[x,.53,.73],.119,"metal");
    for(const k of sides)wheel(f,x+k*.18,.51,.73,.51);
    f.slab([[0,7.42],[s*w*.191,8.57],[s*w*.185,9.38],[0,9.57]],3.69,.16,alloy);
  }
  fin(f,0,3.42,5.05,6.36,5.10,alloy,.61);
  f.rod([0,1.94,-6.81],[0,.37,-7.01],.099,"metal");wheel(f,0,.35,-7.01,.35);
  insignia(f,w*.34,wy+.214,-.14,.61);
}
export function aircraft(f,row){
  switch(row.id){
    case "kc390":return plane(f,{...row,family:"fan"},insignia);
    case "an26":return antonov(f,row);
    case "a319":case "falcon":return jetTransport(f,row);
    case "zlin":return trainer(f,row,insignia,3);
    default:return jet(f,row,insignia);
  }
}
export function rotary(f,row,mark=insignia){
  const {id,size:[diam,l,h]}=row;
  if(id==="mi17"||id==="mi24")return rotor(f,{...row,id:id==="mi17"?"mi171":"hind"},mark);
  const light=id==="h145",w=light?.99:1.34,y=light?1.32:2.10,d=light?.84:1.19;
  const nose=light?-2.78:-4.73,end=l-diam*.5-(light?.85:1.30),paint=light?(mark===insignia?0x414849:0x63705e):0x59665d;
  const sections=[[nose,.15*w,y-.14,.23*d],[nose*.86,.68*w,y-.052,.73*d],[nose*.52,w,y,d],
    [light?1.19:2.48,w,y,d],[light?2.02:3.80,.62*w,y+.24,d*.59],[end*.77,.17*w,y+.69,.22*d],[end-(light?.65:0),.12*w,y+.91,.16*d]];
  f.hull(sections,paint,16);
  for(const s of sides){
    for(const [a,b] of [[.07,.70],[.73,1.17],[1.20,1.57]])glazing(f,sections.slice(1,3),s,a,b,0,1,paint);
    const n=light?3:5;
    for(let j=0;j<n;j++){
      const z=light?-1.06+j*.84:-1.94+j*.96;
      f.box(s*w,y+.10,z,.060,.73,light?.74:.84,"frame");
      f.box(s*(w+.039),y+.11,z,.029,.63,light?.64:.73,"glass");
      if(j===1||j===n-1)f.box(s*(w+.041),y-.39,z+.26,.044,.054,.156,"metal");
    }
    const ez=light?.45:1.22;
    f.egg(s*w*.49,y+d*.92,ez,w*.81,d*.76,light?1.68:2.56,paint);
    f.rod([s*w*.53,y+d,ez+.27],[s*w*.58,y+d*.99,ez+(light?.94:1.43)],d*.22,"metal");
    f.rod([s*w*.58,y+d*.99,ez+(light?.94:1.43)],[s*w*.58,y+d*.99,ez+(light?.96:1.45)],d*.174,"frame");
    f.slab([[0,end*.52],[s*w*1.98,end*.59],[s*w*1.95,end*.70],[0,end*.69]],y+.68,.082,paint);
    if(light){
      seam(f,[[s*1.13,.29,-2.01],[s*1.17,.11,-1.67],[s*1.17,.11,1.64],[s*1.12,.20,1.89]],.068,"metal");
      for(const z of [-1.13,.91])f.rod([s*.70,y-.51,z],[s*1.17,.141,z],.070,paint);
    }else{
      f.egg(s*w,y-.67,1.63,1.19,.93,2.78,paint);
      f.rod([s*w,y-.52,1.51],[s*w*1.22,.33,1.48],.085,"metal");
      wheel(f,s*w*1.22,.31,1.48,.31);
    }
    const start=f.parts.length;mark(f,0,0,0,light?.15:.21);
    for(const p of f.parts.slice(start))p.rotateZ(-s*Math.PI/2).translate(s*w,y-.34,light?.63:1.62);
  }
  if(light)fenestron(f,y+.95,end,paint);
  else{
    fin(f,0,y+.82,end-1.43,2.05,1.65,paint,.61);blades(f,.26,y+1.86,end-.26,1.26,4,"tail","dark");
    wheel(f,0,.26,-2.62,.26);
  }
  const ry=y+d+(light?.65:.96);
  f.egg(0,y+d*.99,.18,w*1.39,.62,light?1.49:2.39,paint);
  f.rod([0,y+d+.11,0],[0,ry-.08,0],.171,"metal",.12);blades(f,0,ry,0,diam*.5,light?4:5,"main","rubber");
}
