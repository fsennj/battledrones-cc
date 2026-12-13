import {TorusGeometry} from "three";
import {panel,parkedWiper,seam} from "../bundesheer/modelloberflaechen.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {tyre} from "../bundesheer/pandur.mjs";
import {blades,fin} from "../bundesheer/luftfahrt.mjs";

const sides=[-1,1],olive=0x59604d,bark=0x675747,canvas=0x68705f,dark=0x373d39;

export function man4620(f){
  const r=.645,front=-4.22,back=-2.34,deck=1.50,first=-1.69,end=4.21;
  f.box(0,1.03,0,1.27,.32,8.12,dark);
  for(const z of [-2.98,1.66,3.15]){
    f.rod([-.99,r,z],[.99,r,z],.11,dark);
    for(const s of sides)tyre(f,s,s*1.032,z,r,.369);
  }
  panelBody(f,2.38,front,back,1.31,2.993,3.045,.10,.11,olive);
  panelBody(f,2.39,front+.067,back,2.971,3.09,3.11,.08,.06,0x505746);
  const face=y=>front+(y-1.31)*.1/(2.993-1.31)-.032;
  for(const s of sides){
    const x=s*.562;
    panel(f,[[x-.508,2.13,face(2.13)],[x+.508,2.13,face(2.13)],[x+.48,2.925,face(2.925)],[x-.48,2.925,face(2.925)]],dark);
    panel(f,[[x-.465,2.18,face(2.18)-.008],[x+.465,2.18,face(2.18)-.008],[x+.446,2.866,face(2.866)-.008],[x-.446,2.866,face(2.866)-.008]],0x536f74);
    parkedWiper(f,x,.816,2.18,y=>face(y)-.008);
    f.box(s*1.168,2.49,-3.39,.049,.81,1.24,dark);
    f.box(s*1.193,2.505,-3.385,.031,.713,1.14,"glass");
    f.box(s*1.215,2.50,-3.54,.027,.725,.044,olive);
    f.box(s*1.202,2.019,-2.873,.038,.04,.183,dark);
    f.rod([s*1.15,2.653,-3.96],[s*1.29,2.72,-3.96],.019,dark);
    f.box(s*1.29,2.61,-3.96,.086,.25,.085,dark);
    f.box(s*.887,1.621,front-.042,.31,.162,.070,0xd6d1ae);
    f.box(s*1.04,1.47,-3.03,.32,.076,1.39,olive);
    f.box(s*1.03,1.13,-2.51,.29,.069,.39,dark);
    f.rod([s*1.16,1.48,-3.71],[s*1.16,1.02,-3.86],.042,olive);
    panel(f,[[s*.14,1.47,front-.054],[s*.44,1.47,front-.054],[s*.77,1.77,face(1.77)-.022],[s*.451,1.74,face(1.74)-.022]],s<0?bark:0x454b3f);
  }
  f.box(0,1.23,front-.035,2.29,.162,.158,dark);
  f.box(0,1.42,front-.088,.43,.105,.018,0xc6c6b9);
  f.box(0,deck,(first+end)/2,2.39,.131,end-first,0x646555);
  for(const s of sides){
    f.box(s*1.179,deck+.257,(first+end)/2,.086,.468,end-first,0x626854);
    for(let i=0;i<=7;i++)f.box(s*1.226,deck+.25,first+(end-first)*i/7,.040,.485,.046,dark);
    f.box(s*.957,1.013,-.86,.44,.58,.72,olive);
    f.box(s*1.023,.853,3.81,.358,.61,.058,dark);
  }
  f.box(0,deck+.25,end,2.36,.469,.081,olive);
  // Alternating taut hoop sections and slightly recessed cloth span one continuous cover.
  const stations=13;
  const cross=(index)=>{
    const z=first+(end-first)*index/(stations-1),dip=index%2?.042:0,half=1.155-dip*.25;
    return [[-half,1.964,z],[-half+.023,2.976-dip,z],[-half*.87,3.245-dip,z],
      [-half*.50,3.433-dip,z],[0,3.503-dip,z],[half*.50,3.433-dip,z],[half*.87,3.245-dip,z],[half-.023,2.976-dip,z],[half,1.964,z]];
  };
  let previous=cross(0);panel(f,previous,canvas);
  for(let i=1;i<stations;i++){
    const next=cross(i);
    for(let j=1;j<next.length;j++)panel(f,[previous[j-1],previous[j],next[j],next[j-1]],canvas);
    if(i%2===0)seam(f,next,.016,0x5c6353);
    if(i===stations-1)panel(f,next,canvas);
    previous=next;
  }
  for(const s of sides)for(let i=0;i<6;i++){
    const z=first+(end-first)*(i+.50)/6;
    seam(f,[[s*1.183,2.79,z-.40],[s*1.164,2.026,z+.17],[s*1.218,1.907,z+.27]],.012,0x545b4f);
  }
  const spareZ=-2.071;
  f.part(new TorusGeometry(.465,.143,9,32),0x373a36,.845,2.175,spareZ,0,Math.PI/2);
  f.rod([.732,2.175,spareZ],[.94,2.175,spareZ],.251,olive);
  f.box(0,.82,4.156,1.85,.16,.122,dark);
}

export function clipper(f){
  const green=0x414a3e,glass=0x435862;
  const sections=[[-2.35,.13,1.41,.242],[-2.23,.396,1.47,.418],[-1.90,.569,1.61,.625],[-1.44,.641,1.66,.737],
    [-.86,.650,1.651,.747],[-.21,.636,1.622,.731],[.43,.536,1.614,.625],[.98,.304,1.752,.402]];
  f.hull(sections,green,24);
  const pt=([z,rx,y,ry],a)=>[rx*1.013*Math.sin(a),y+ry*1.013*Math.cos(a),z];
  // The lower edge follows the sweep of the shell. Small angular patches avoid chords cutting into the canopy.
  for(const s of sides){
    for(let j=1;j<=5;j++){
      const a=sections[j-1],b=sections[j];
      const start=j<4?.10:.66,stop=j<4?1.66:1.78;
      for(let i=0;i<9;i++){
        const u=s*(start+(stop-start)*i/9),v=s*(start+(stop-start)*(i+1)/9);
        panel(f,[pt(a,u),pt(a,v),pt(b,v),pt(b,u)],glass);
      }
      if([2,4,5].includes(j)){
        const path=Array.from({length:9},(_,i)=>pt(b,s*(start+(stop-start)*i/8)));
        seam(f,path,.023,green);
      }
    }
    f.box(s*.637,1.557,-.436,.041,.031,.116,"metal");
    f.rod([s*.537,1.091,-1.66],[s*1.118,.455,-1.47],.043,green);
    f.rod([s*.526,1.065,.392],[s*1.118,.455,.398],.046,green);
    const float=[[-2.555,.11,.34,.135],[-2.44,.187,.322,.22],[-1.94,.259,.282,.27],[1.18,.263,.274,.268],[1.57,.226,.278,.209],[1.765,.09,.305,.114]];
    f.hull(float,0x414446,20);
    // White upper float skin keeps the dark lower rubber visible in profile.
    for(let k=1;k<float.length;k++)for(let i=-6;i<6;i++)panel(f,[pt(float[k-1],i*Math.PI/12),pt(float[k-1],(i+1)*Math.PI/12),pt(float[k],(i+1)*Math.PI/12),pt(float[k],i*Math.PI/12)],0xe6e5d9);
    const floatParts=f.parts.slice(-(1+(float.length-1)*12));
    for(const part of floatParts)part.translate(s*1.22,0,0);
  }
  f.hull([[.47,.32,1.84,.36],[1.03,.219,1.995,.23],[3.2,.141,2.081,.144],[5.88,.081,2.24,.084]],green,12);
  f.hull([[-.28,.152,2.37,.09],[-.15,.20,2.64,.38],[.27,.128,2.65,.35],[.46,.09,2.48,.19]],green,12);
  fin(f,0,2.127,5.44,.596,.774,green,.53);
  f.box(0,2.098,4.75,1.18,.045,.276,green);
  for(const s of sides)f.rod([s*.034,2.90,0],[s*.034,3.205,0],.032,"metal");
  // Park the two main blades fore-and-aft, the same convention as the published overall length.
  const main=f.parts.length;
  blades(f,0,3.22,0,5.03,2,'main',dark);
  for(const piece of f.parts.slice(main))piece.rotateY(Math.PI/2);
  const tail=f.parts.length;
  blades(f,0,0,0,.774,2,'tail',dark);
  for(const piece of f.parts.slice(tail))piece.rotateX(Math.PI/2).translate(.103,2.23,5.856);
  for(const s of sides){
    const x=s*.563;
    panel(f,[[x,1.92,.338],[x,1.79,.462],[x,1.817,.273]],0x5685ac);
    const tx=s*.153;
    // Small yellow 64 on the side of the tail boom.
    const stroke=(points)=>seam(f,points.map(([u,v])=>[tx,2.06+v,3.76+s*u]),.014,0xe3bf56);
    stroke([[-.16,.10],[-.24,.10],[-.28,.045],[-.28,-.085],[-.17,-.085],[-.15,-.015],[-.28,-.015]]);
    stroke([[.015,.095],[-.055,-.03],[.073,-.03]]);stroke([[.044,.090],[.044,-.101]]);
  }
  for(const s of sides){
    for(const z of [-1.48,.70]){const xx=s*1.22;
      seam(f,[[xx-.185,.47,z],[xx,.55,z],[xx+.185,.47,z]],.010,0x626362);}
  }
}

