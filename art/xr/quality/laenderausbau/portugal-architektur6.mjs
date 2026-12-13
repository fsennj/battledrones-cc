import {CylinderGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
const sides=[-1,1],pale=0xd1c9b2,ivory=0xe2dccc,glass=0x556c72,stone=0xb9b29f,roof=0xa45c44;
function drum(f,x,z,lo,hi,rb,rt,col,n=16){f.part(new CylinderGeometry(rt,rb,hi-lo,n),col,x,(lo+hi)/2,z);}
export function belem(f,{size:[w,l,h]}){
 const outline=[[-.46,.47],[.46,.47],[.46,-.14],[.31,-.32],[0,-.49],[-.31,-.32],[-.46,-.14]].map(([x,z])=>[x*w,z*l]);
 f.slab(outline,0,h*.325,stone);f.slab(outline,h*.325,.30,ivory);
 const parapet=h*.34;
 for(let i=0;i<outline.length;i++){const a=outline[i],b=outline[(i+1)%outline.length],dx=b[0]-a[0],dz=b[1]-a[1],dist=Math.hypot(dx,dz),ang=-Math.atan2(dz,dx),n=Math.max(3,Math.round(dist/1.38));
   f.box((a[0]+b[0])/2,parapet,(a[1]+b[1])/2,dist,.68,.34,pale,0,ang);
   for(let j=0;j<n;j++){const t=(j+.5)/n,x=a[0]+dx*t,z=a[1]+dz*t;
     f.box(x,parapet+.539,z,.53,.76,.37,ivory,0,ang);
     if(i!==0&&j%3===1){const xx=x+(x===0?0:Math.sign(x)*.075),zz=z+Math.sign(z)*.075;
       f.box(xx,h*.195,zz,1.19,.77,.25,0x62655d,0,ang);}}}
 const tx=0,tz=l*.139,ww=w*.473,dd=l*.413,base=h*.344,hi=h*.903;
 f.box(tx,(base+hi)/2,tz,ww,hi-base,dd,pale);
 for(const s of sides)for(const ry of [.44,.587,.723])for(const j of [-.23,.23]){
   opening(f,ww*j,ry*h,tz+s*dd*.501,ww*.146,h*.071,s<0?0:Math.PI,true);
   opening(f,s*ww*.501,ry*h,tz+dd*j,dd*.168,h*.071,-s*Math.PI/2,true);}
 for(const cy of [.383,.749,.859,.898])f.box(tx,h*cy,tz,ww*1.054,.282,dd*1.048,stone);
 for(const s of sides){const zi=tz+s*dd*.516;
   for(let j=-5;j<=5;j++){
     f.box(ww*j*.086,h*.865,zi,.225,h*.045,.40,stone,0,0,.20);
     f.box(s*ww*.513,h*.865,tz+dd*j*.086,.40,h*.045,.225,stone,.20);}
   for(const t of [-1,1]){const x=t*ww*.43;
     seam(f,[[x,h*.392,zi],[x,h*.495,zi],[x*1.009,h*.581,zi],[x,h*.684,zi],[x,h*.745,zi]],.105,ivory);}}
 const zz=tz-dd*.527;
 f.box(0,h*.602,zz-.46,ww*.585,.38,1.68,ivory);f.box(0,h*.704,zz-.46,ww*.594,.243,1.69,ivory);
 for(const k of [-.246,-.123,0,.123,.246])f.rod([ww*k,h*.61,zz-1.12],[ww*k,h*.70,zz-1.12],.150,ivory);
 for(const s of sides)for(const k of [-.352,-.235,-.117,0,.117,.235,.352]){
   f.box(ww*k,h*.928,tz+s*dd*.496,.48,1.49,.44,ivory);f.box(s*ww*.498,h*.927,tz+dd*k,.44,1.44,.46,ivory);}
 for(const [x,z,top,r] of [[-w*.432,-l*.139,h*.423,w*.053],[w*.432,-l*.139,h*.423,w*.053],[-w*.412,l*.414,h*.422,w*.053],[w*.412,l*.414,h*.422,w*.053],...sides.flatMap(s=>sides.map(t=>[s*ww*.478,tz+t*dd*.468,h*.979,w*.033]))]){
   const bottom=top-h*.172;drum(f,x,z,bottom,top-h*.116,r*.28,r,pale);
   drum(f,x,z,top-h*.116,top-h*.040,r,r*.93,pale);drum(f,x,z,top-h*.04,top,r*.94,.07,stone);
   for(const s of sides)f.box(x+s*r*.953,top-h*.083,z,.073,.38,r*.357,0x565b50);
   drum(f,x,z,top,top+h*.018,.115,.034,ivory,10);}
}
export function roca(f,{size:[w,l,h]}){
 const tx=-w*.154,tz=l*.031,tw=h*.233,base=h*.174;
 for(const [x,z,ww,dd] of [[0,-.29,.946,.174],[.33,.04,.219,.55],[-.27,.335,.453,.181],[-.389,.015,.156,.48]]){
   f.box(x*w,base/2,z*l,ww*w,base,dd*l,ivory);gable(f,x*w,z*l,ww*w*1.015,dd*l*1.03,base,h*.063,roof,ivory);
   for(const s of sides){const n=Math.max(2,Math.round(ww*w/2.5));for(let j=0;j<n;j++)
     f.box(w*x+ww*w*((j+.5)/n-.5),base*.486,z*l+s*dd*l*.505,Math.min(.72,ww*w/n*.52),base*.405,.075,glass);}}
 f.box(tx,h*.383,tz,tw,h*.747,tw,ivory);
 for(const s of sides){for(const cy of [.292,.479,.66])f.box(tx,cy*h,tz+s*tw*.503,tw*.195,h*.075,.092,glass);}
 for(const cy of [.202,.726,.755])f.box(tx,cy*h,tz,tw*1.086,.184,tw*1.086,pale);
 const r=tw*.487;
 drum(f,tx,tz,h*.748,h*.79,r,r,0xa55443,28);drum(f,tx,tz,h*.789,h*.905,r*.816,r*.816,0x7e9b9a,28);
 for(let i=0;i<14;i++){const a=i*Math.PI/7;f.rod([tx+r*.834*Math.sin(a),h*.79,tz+r*.834*Math.cos(a)],[tx+r*.834*Math.sin(a),h*.905,tz+r*.834*Math.cos(a)],.066,roof);}
 drum(f,tx,tz,h*.905,h*.926,r*.951,r*.974,roof,28);drum(f,tx,tz,h*.925,h*.973,r*.977,.20,0xa64d43,28);
 f.rod([tx,h*.968,tz],[tx,h,tz],.072,steel);
}
export function navalSchool(f,{size:[w,l,h]}){
 const facade=0xc2baa4,beam=0xd9ceaf;
 for(const s of sides){
   const ww=w*.313,xx=s*w*.261,front=-l*.286;
   f.box(xx,h*.302,0,ww,h*.596,l*.57,facade);f.box(xx,h*.610,0,ww*1.006,.166,l*.594,beam);
   for(const floor of [.208,.432]){
     f.box(xx,h*floor,front,ww*.969,h*.132,.105,glass);
     for(let j=0;j<=23;j++)f.box(xx+ww*(-.478+.956*j/23),h*floor,front-.082,.055,h*.135,.106,beam);
     f.box(xx,h*floor,front-.086,ww*.966,.061,.109,beam);}
   const outer=s*w*.463;f.box(outer,h*.305,0,w*.085,h*.607,l*.771,facade);
   for(const floor of [.23,.504])f.box(outer,h*floor,-l*.39,w*.051,h*.059,.11,glass);}
 const front=-l*.438;
 f.box(0,h*.337,0,w*.164,h*.673,l*.874,facade);
 for(const s of sides){
   const x=s*w*.079,r=w*.025;
   drum(f,x,front+.71,0,h*.688,r,r,facade,24);
   for(const cy of [.205,.461]){f.box(x,h*cy,front-r*.48,r*1.20,h*.087,.164,glass);}}
 f.box(0,h*.696,-l*.054,w*.095,h*.586,l*.851,facade);
 for(const cy of [.154,.442,.725,.913]){
   f.box(0,h*cy,-l*.487,w*.048,h*.137,.149,0x3e4a4b);
   for(const j of [-1,0,1])f.box(j*w*.012,h*cy,-l*.497,.057,h*.133,.061,0x81877b);}
 for(const cy of [.315,.583,.838,.993])f.box(0,h*cy,-l*.059,w*.108,.160,l*.902,beam);
}
export function aveiroDecor(f,{size:[w,l,h]}){
 for(const [cz,len,wide,cy] of [[-.345,.306,.817,.680],[.012,.408,1,.81],[.354,.272,.794,.678]]){
   const stack=h*.104;for(const pos of [-.27,.27]){
     const z=l*(cz+pos*len);f.box(0,h*(cy+.15),z,w*.053,stack,l*.021,ivory);
     f.box(0,h*(cy+.199),z,w*.067,h*.018,l*.026,roof);}

   const top=h*cy,ww=w*wide;
   for(const s of sides){const x=s*ww*.520,pt=(z,y)=>[x,y*top,l*(cz+z*len)];
     for(const [start,end] of [[-.402,-.083],[.081,.401]]){
       const centre=(start+end)/2,half=(end-start)/2,point=(u,y)=>pt(centre+half*u,y);
       for(let j=0;j<16;j++){const a=-1+2*j/16,b=a+.125,line=t=>.332+.083*Math.cos(t*Math.PI/2)+.016*Math.cos(t*Math.PI*4);
         panel(f,[point(a,.09),point(b,.09),point(b,line(b)),point(a,line(a))],0xc0cfd0);
         f.rod(point(a,line(a)),point(b,line(b)),.055,0x55718d);
         if(j%3===1)f.rod(point(a,.148),point(b,.226+.036*Math.sin(j)),.036,0x697f91);}
       for(const a of [-.84,.84])f.rod(point(a,.102),point(a,.332),.041,0x71899a);}
     for(const pos of [-.27,.27]){const z=l*(cz+pos*len);
       f.box(x+s*.023,top*.424,z,.075,top*.559,l*len*.092,ivory);
       f.box(x+s*.075,top*.316,z,.055,top*.418,l*len*.052,glass);
       const arc=[];for(let j=0;j<=9;j++){const a=Math.PI*j/9;arc.push([x+s*.113,top*(.511+.073*Math.sin(a)),z+l*len*.034*Math.cos(a)]);}seam(f,arc,.039,0x52698c);}
     if(cy>.70){for(let i=0;i<18;i++){const a=-.39+i*.78/18,b=a+.78/18,ty=x=>.942+.080*Math.cos(x*Math.PI*2);
       f.rod(pt(a,ty(a)),pt(b,ty(b)),.064,0x536e90);}
       f.box(x,top*.43,l*cz,.059,top*.623,l*.067,ivory);
       f.box(x+s*.05,top*.25,l*cz,.073,top*.439,l*.058,glass);}
   }}
}
const steel=0x646c69;
