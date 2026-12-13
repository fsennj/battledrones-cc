import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {hull,rails,bridge,mast} from "../kroatien/jadran.mjs";
import {sides,tint,wood,light,glass,metal,dark} from "./europa-klein45-form.mjs";

function clinkerBoat(f,row){
  const viking=row.id==="islendingur",l=viking?22.5:12,w=viking?5.25:2.5;
  const stations=[[-.5,.005],[-.461,.25],[-.36,.66],[-.22,.89],[0,1],[.22,.89],[.36,.66],[.461,.25],[.50,.005]];
  const plank=viking?0x88613e:0x4e463c;
  function point(s,[t,b],level,inset=0){
    const sheer=(viking?1.57:.89)+(viking?2.03:.88)*Math.abs(2*t)**3.8;
    const keel=.04+Math.abs(2*t)**4*(sheer-.15);
    return [s*w*.5*b*(Math.sin(level*Math.PI*.48)-inset),keel+(sheer-keel)*level,t*l];
  }
  for(const s of sides){
    for(let i=1;i<stations.length;i++)for(let j=1;j<=6;j++){
      const a=stations[i-1],b=stations[i],v=(j-1)/6,u=j/6;
      panel(f,[point(s,a,v),point(s,a,u),point(s,b,u),point(s,b,v)],j%2?plank:viking?0x95714d:0x574d40);
    }
    for(let j=1;j<=6;j++)seam(f,stations.map(t=>point(s,t,j/6)),viking?.033:.018,j===6?wood:plank);
  }
  const banks=viking?9:6;
  for(let i=0;i<banks;i++){
    const t=-.31+i*.62/(banks-1),b=1-.48*(Math.abs(t)/.37)**2,y=viking?1.24:.72;
    f.box(0,y,l*t,b*w*.90,viking?.12:.07,viking?.39:.19,wood);
    for(const s of sides){
      const x=s*w*b*.477;
      if(viking)f.rod([x,y+.32,l*t],[x+s*.06,y+.32,l*t],.32,i%2?0x8f6449:0x926752);
      else for(const dz of [-.08,.08])f.rod([x,y+.18,l*t+dz],[x,y+.34,l*t+dz],.023,wood);
    }
  }
  if(!viking)return;
  f.rod([0,.30,0],[0,18.30,0],.24,wood,.098);f.rod([-6.5,16.1,0],[6.5,16.1,0],.12,wood);
  // The rig is wider than the hull. A 13 m yard and 10 m drop represent the nominal 130 m² square sail.
  for(let i=0;i<13;i++){
    const x=i-6.5,z=x=>-.85*(1-(x/6.5)**2);
    panel(f,[[x,16.02,0],[x+1,16.02,0],[x+1,6.02,z(x+1)],[x,6.02,z(x)]],i%2?0xa25242:0xe4d7bc);
  }
  for(const s of sides){
    f.rod([s*2.3,1.55,2.2],[0,17.85,0],.036,dark);
    f.rod([0,2.58,s*9.96],[0,17.85,0],.035,dark);
    f.rod([s*6.47,6.03,0],[s*2.23,1.48,4.6],.038,wood);
  }
}
function researchShip(f){
  const pale=0xd9d7c3,rings=hull(f,14,70,5.0);tint(f,[0x738385],0x929388);
  for(const s of sides){
    rails(f,rings.map(a=>a[s<0?0:1]),.86,.068);
    f.box(s*4.87,7.08,-2.1,.14,3.84,20,pale);
    for(let j=0;j<7;j++)f.box(s*4.96,7.5,-10.4+2.7*j,.095,.67,.67,glass);
  }
  f.box(0,7.13,-3.6,9.67,4.37,21.60,pale);bridge(f,0,9.15,-6.2,12.4,11.7,2.71);
  f.rod([0,11.91,-6.0],[0,15.26,-6.0],1.09,pale,1.31);f.egg(0,17,-6.0,4.25,4.12,4.25,light);
  for(const s of sides){
    const x=s*4.63;f.rod([x,5.06,27.30],[s*3.46,13.66,22.75],.39,pale);
    f.rod([s*3.46,13.66,22.75],[x,5.12,20.80],.25,pale);
  }
  f.rod([-3.46,13.66,22.75],[3.46,13.66,22.75],.31,pale);f.egg(0,14.36,22.75,1.37,1.52,1.37,light);
  f.box(0,7.82,15.82,3.91,5.96,3.88,pale);
  for(const z of [15.1,16.3])f.rod([0,10.71,z],[0,11.63,z],.45,metal);
  for(const s of sides){f.egg(s*4.0,7.68,9.45,1.91,2.07,5.02,0xc35736);f.rod([s*4.5,6.,7.0],[s*4.5,9.,7.9],.16,pale);}
  mast(f,0,5.72,-25.0,7.2);
}
function islandFerry(f){
  const off=0xe0e0d5,blue=0x2c5280,green=0x69a260;
  const stations=[[-35.89,.24],[-32.7,4.37],[-25.3,6.9],[-15.3,7.55],[0,7.75],[22.0,7.75],[32.8,7.11],[35.89,5.28]];
  for(const s of sides){
    for(let i=1;i<stations.length;i++){
      const [za,ba]=stations[i-1],[zb,bb]=stations[i];
      for(const [lo,hi,ink] of [[0,1.93,blue],[1.93,4.62,off],[4.62,5.10,green],[5.10,5.68,off]]){
        const pt=(z,b,y)=>[s*b*(.76+.24*Math.min(y/3.2,1)),y,z];
        panel(f,[pt(za,ba,lo),pt(zb,bb,lo),pt(zb,bb,hi),pt(za,ba,hi)],ink);
      }
      if(s===1){
        panel(f,[[-ba,5.68,za],[ba,5.68,za],[bb,5.68,zb],[-bb,5.68,zb]],off);
        panel(f,[[-ba*.76,0,za],[ba*.76,0,za],[bb*.76,0,zb],[-bb*.76,0,zb]],blue);
      }
    }
  }
  for(const [z,b] of [stations[0],stations.at(-1)])f.box(0,2.86,z,b*1.52,5.66,.065,off);
  f.box(0,7.38,1.67,13.59,3.44,56,off);
  for(const s of sides){
    for(let j=0;j<19;j++)f.box(s*6.84,7.58,-23.0+2.73*j,.085,1.41,1.66,glass);
    f.box(s*2.82,8.05,29.72,4.91,4.92,.11,off);
    f.box(s*2.82,7.6,29.81,4.51,3.72,.04,0xbabbb1);
  }
  f.box(0,9.40,.4,13.13,.26,51.34,off);bridge(f,0,9.52,-16.43,13.84,10.62,2.68);
  f.box(0,10.00,9.75,10.06,1.73,14.79,off);f.box(0,11.27,12.4,5.83,1.73,7.91,off);
  for(const s of sides){f.box(s*2.936,11.17,12.4,.06,.91,2.82,blue);f.box(s*2.981,11.16,12.23,.043,.96,.33,0xaa4947);}
  mast(f,0,12.22,-16.40,4.70);
  for(const s of sides)rails(f,stations.map(([z,b])=>[s*b,5.68,z]),.72,.065);
}
export const islandShips={farskip:clinkerBoat,islendingur:clinkerBoat,arni:researchShip,herjolfur:islandFerry};

