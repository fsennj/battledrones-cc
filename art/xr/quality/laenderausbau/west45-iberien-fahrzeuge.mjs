import {CylinderGeometry} from "three";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {panel,seam,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],steel=0x64695f,frame=0x333a35;
function loadBed(f,w,start,end,floor,depth,paint,lowered=false){
  const l=end-start,z=(start+end)/2;
  f.box(0,floor,z,w,.16,l,paint);
  for(const s of sides){
    const sideY=lowered&&s>0?floor-depth*.5:floor+.082+depth*.5;
    f.box(s*w*.492,sideY,z,.066,depth,l,paint);
    for(let i=1;i<3;i++)f.box(s*w*.51,sideY+depth*(-.50+i/3),z,.029,.018,l*.989,paint);
    for(const t of [.015,.49,.985]){f.box(s*w*.506,sideY,start+l*t,.034,depth*.97,.068,steel);f.box(s*w*.513,floor+.025,start+l*t,.038,.093,.113,frame);}
    for(const y of [.12,.87])f.box(0,floor+depth*y,s<0?start:end,w*.96,.035,.092,steel);
    f.box(0,floor+.08+depth*.50,s<0?start:end,w,depth,.062,paint);}
  for(const x of [-.32,.32])f.box(x*w,floor-.12,z,.095,.18,l*.98,frame);
}
export function pegaso(f,{size:[w,l,h]}){
  const paint=0x687160,cloth=0x7c7e67,ironColour=0x65685e,r=w*.218,z0=-l*.448,z1=-l*.145,top=h*.955,base=h*.54;
  chassis(f,w,l,r,[-.291,.295]);
  panelBody(f,w*.90,z0,z1,h*.327,base,base,.045,.025,paint);
  // The museum vehicle has an open cab under a canvas top with low side doors.
  f.box(0,top,-l*.288,w*.96,.095,l*.325,cloth,.015);
  panel(f,[[-w*.449,base+.10,z1],[w*.449,base+.10,z1],[w*.451,top-.01,z1+.03],[-w*.451,top-.01,z1+.03]],cloth);
  for(const s of sides){const x=s*w*.457;
    panel(f,[[x,base+.12,z1],[x,base+.17,-l*.245],[x,top-.034,-l*.267],[x,top-.026,z1]],cloth);}
  for(const s of sides){const x=s*w*.449;
    f.rod([x,base,z0],[x*.97,top,z0+.12],.032,paint);
    f.rod([x,base,z1],[x*.97,top,z1],.029,paint);
    f.box(x,base+.062,-l*.248,.048,.145,l*.187,paint);
    f.box(x*.98,top-.14,-l*.179,.042,.238,l*.084,cloth);
    f.box(x*1.02,h*.31,-l*.219,.22,.047,.38,frame);
    seam(f,[[x,base+.21,z0+.10],[x*1.17,base+.25,z0+.09],[x*1.17,base+.43,z0+.09]],.017,steel);
    f.box(x*1.17,base+.44,z0+.09,.082,.14,.05,frame);
    f.box(s*w*.212,base+.13,-l*.204,w*.285,.286,.072,cloth,-.09);
    f.box(s*w*.212,base-.019,-l*.241,w*.29,.069,.29,cloth);
    const a=s*.012*w,b=s*.425*w;
    panel(f,[[a,base+.017,z0-.01],[b,base+.017,z0-.01],[b*.98,top-.065,z0+.106],[a,top-.065,z0+.106]],"glass");
    f.rod([0,base,z0],[0,top,z0+.12],.015,paint);
    f.rod([s*w*.36,h*.401,z0-.001],[s*w*.36,h*.401,z0-.06],.074,ironColour);
    f.rod([s*w*.36,h*.401,z0-.059],[s*w*.36,h*.401,z0-.070],.058,"cream");}
  f.box(0,h*.444,z0-.035,w*.548,h*.11,.048,frame);
  for(let i=0;i<6;i++)f.box(0,h*(.399+.018*i),z0-.062,w*.529,.013,.030,paint);
  f.box(0,h*.324,z0-.082,w*.937,.13,.13,paint);
  for(const x of [-.396,-.19,0,.19,.396])f.rod([x*w,h*.353,z0-.092],[x*w,h*.533,z0-.095],.016,steel);
  for(const y of [.36,.435,.528])f.rod([-w*.395,h*y,z0-.093],[w*.395,h*y,z0-.093],.014,steel);
  loadBed(f,w*.975,-l*.119,l*.488,h*.427,h*.285,paint,true);
  const tail=l*.493;
  for(const x of [-.40,.40])f.box(x*w,h*.69,tail,.08,h*.255,.085,paint);
  for(let j=0;j<9;j++)f.box(0,h*(.589+j*.023),tail,w*.78,.015,.045,steel);
  f.box(0,h*.811,tail,w*.847,.071,.117,paint);
}
export function unimog(f,{size:[w,l,h]}){
  const olive=0x6a705a,r=w*.224,zFront=-l*.273;
  chassis(f,w,l,r,[-.294,.286]);cab(f,w*.87,zFront,-l*.039,h*.366,h*.95,.112,olive);
  const cabBase=h*.366,cabHeight=h*.95-cabBase,angle=Math.atan(.112/cabHeight),cy=cabBase+cabHeight*.716,screenHeight=cabHeight*.414;
  const pane=y=>zFront+(y-cabBase)*Math.tan(angle)-.096;
  f.box(0,cy,pane(cy),w*.715,screenHeight,.020,"glass",angle);
  for(const s of sides)parkedWiper(f,s*w*.177,w*.331,cy-screenHeight*.5*Math.cos(angle),pane);
  panelBody(f,w*.769,-l*.459,zFront+.05,h*.35,h*.61,h*.665,.022,.021,olive);
  f.box(0,h*.46,-l*.464,w*.745,h*.207,.045,frame);
  for(let i=0;i<7;i++)f.box(0,h*(.375+.029*i),-l*.468,w*.735,.018,.031,olive);
  for(const s of sides){f.box(s*w*.286,h*.587,-l*.467,w*.106,.042,.023,frame);
    const x=s*w*.422,axle=-l*.294;
    const arch=[[-1.12,.96],[-.92,1.67],[-.57,2.00],[-.12,2.095],[.47,2.02],[.81,1.76],[1.09,1.09]];
    for(let k=1;k<arch.length;k++){const [az,ay]=arch[k-1],[bz,by]=arch[k];
      panel(f,[[x-s*w*.089,ay*r,axle+az*r],[x+s*w*.081,ay*r,axle+az*r],[x+s*w*.081,by*r,axle+bz*r],[x-s*w*.089,by*r,axle+bz*r]],olive);
      f.rod([x+s*w*.079,ay*r,axle+az*r],[x+s*w*.079,by*r,axle+bz*r],.034,olive);}
    f.box(s*w*.411,h*.307,-l*.081,w*.141,.056,l*.123,steel);
    f.rod([s*w*.419,h*.968,-l*.242],[s*w*.419,h*.968,-l*.029],.021,steel);}
  f.box(0,h*.306,-l*.474,w*.966,.155,.14,olive);lamps(f,w,h*.321,-l*.490);
  f.rod([-w*.105,h*.313,-l*.487],[w*.105,h*.313,-l*.487],.098,frame);
  for(const x of [-.122,.123])f.box(x*w,h*.311,-l*.486,.044,.216,.20,steel);
  f.part(new CylinderGeometry(.115,.115,.022,20),steel,0,h*.485,-l*.480,Math.PI/2);
  for(const a of [0,2.094,4.189])f.rod([0,h*.485,-l*.484],[Math.sin(a)*.094,h*.485+Math.cos(a)*.094,-l*.484],.009,frame);
  loadBed(f,w*.962,-l*.012,l*.486,h*.442,h*.249,olive);
}
