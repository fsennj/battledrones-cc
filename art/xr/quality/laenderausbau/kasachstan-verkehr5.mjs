import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {wheel} from "../bundesheer/luftfahrt.mjs";
import {TorusGeometry} from "three";

const sides=[-1,1],aluminium=0xb2b5b0,navy=0x4b678b,steel=0x646c68;
export function an24(f,{size:[w,l,h]}){
 const stations=[[-.495,.014,.318,.035],[-.476,.037,.323,.076],[-.451,.046,.34,.100],[-.408,.052,.354,.130],[-.345,.058,.367,.147],[-.264,.061,.369,.152],[.134,.061,.37,.154],[.254,.051,.394,.125],[.367,.034,.444,.087],[.473,.012,.493,.038]];
 f.hull(stations.map(([z,b,y,r])=>[l*z,w*b,h*y,h*r]),aluminium,24);
 const flank=(z,y,s)=>{const j=stations.findIndex(p=>p[0]>=z),a=stations[j-1],b=stations[j],t=(z-a[0])/(b[0]-a[0]),mix=k=>a[k]+(b[k]-a[k])*t;
   return [s*(w*mix(1)*Math.sqrt(Math.max(0,1-((y-mix(2))/mix(3))**2))+.017),y*h,z*l];};
 for(const s of sides){
   const ends=[-.404,-.345,-.264,.134,.254,.367,.442];for(let j=1;j<ends.length;j++){
     const a=ends[j-1],b=ends[j],top=z=>.382+Math.max(0,z-.133)*.34;
     panel(f,[flank(a,top(a)-.042,s),flank(b,top(b)-.042,s),flank(b,top(b),s),flank(a,top(a),s)],navy);}
   for(const z of [-.266,-.194,-.125,-.055,.013,.085,.155]){
     const [x,y,zz]=flank(z,.401,s);
     f.rod([x,y,zz],[x+s*.039,y,zz],.201,0xc5c6ba);f.rod([x+s*.04,y,zz],[x+s*.056,y,zz],.155,0x4d6066);}
   // Cockpit windows wrap down the blunt nose. The broad pilots' front panels are separate from the eyebrow.
   const panes=[[[-.459,.377],[-.428,.37],[-.416,.442],[-.443,.428]],[[-.424,.372],[-.392,.376],[-.386,.447],[-.411,.445]],[[-.387,.378],[-.356,.386],[-.35,.440],[-.382,.448]]];
   for(const pane of panes){const p=pane.map(([z,y])=>flank(z,y,s));panel(f,p,"glass");seam(f,[...p,p[0]],.025,aluminium);}
   const frontGlass=[[s*.040,h*.430,-l*.458],[s*w*.031,h*.403,-l*.458],[s*w*.042,h*.445,-l*.431],[s*.050,h*.471,-l*.422]];
   panel(f,frontGlass,"glass");seam(f,[...frontGlass,frontGlass[0]],.030,aluminium);
   f.slab([[s*w*.028,-l*.146],[s*w*.255,-l*.135],[s*w*.474,-l*.085],[s*w*.50,-l*.048],[s*w*.488,-l*.005],[s*w*.246,l*.055],[s*w*.039,l*.089]],h*.508,.135,aluminium);
   const cx=s*w*.178,cy=h*.456,r=.535;
   // Long nacelles enclose the main undercarriage behind the engines.
   f.hull([[-.276,.51,.008],[-.251,1.19,0],[-.186,1.33,0],[-.086,1.31,-.024],[.042,1.13,-.024],[.115,.80,-.007],[.146,.28,.014]].map(([z,b,dy])=>[z*l,r*b,cy+dy*h,r*(b+.06)]),aluminium,18);
   f.parts.at(-1).translate(cx,0,0);
   f.egg(cx,cy,-l*.271,.75,.75,l*.071,steel);
   for(let i=0;i<4;i++){f.slab([[.17,-.067],[.75,-.144],[1.53,-.120],[1.78,-.050],[1.81,.063],[1.06,.105],[.42,.099]],0,.042,0x434849);
     f.parts.at(-1).rotateY(i*Math.PI/2+.41).rotateX(Math.PI/2).translate(cx,cy,-l*.282);}
   f.rod([cx,cy-.26,-l*.082],[cx,.45,-l*.057],.10,steel);
   for(const t of sides)wheel(f,cx+t*.19,.429,-l*.054,.413);
   f.slab([[s*.13,.28*l],[s*w*.175,l*.359],[s*w*.185,l*.391],[s*w*.167,l*.406],[s*.18,l*.377]],h*.521,.076,aluminium);
 }
 const fin=[[.064,.484],[.254,.584],[.351,.925],[.376,.977],[.429,.974],[.423,.622],[.456,.496]];
 // Divide the dorsal fillet and fin at their shared root to retain the change in sweep.
 const foot=[l*.297,h*.485];
 for(const s of sides){const face=shape=>panel(f,shape.map(([z,y])=>[s*.090,y,z]),aluminium);
   face([[l*.064,h*.484],[l*.254,h*.584],foot]);
   face([[l*.254,h*.584],[l*.351,h*.925],[l*.376,h*.977],[l*.429,h*.974],[l*.423,h*.622],[l*.456,h*.496],foot]);
 }
 for(let k=0;k<fin.length;k++){const a=fin[k],b=fin[(k+1)%fin.length];panel(f,[[-.09,a[1]*h,a[0]*l],[.09,a[1]*h,a[0]*l],[.09,b[1]*h,b[0]*l],[-.09,b[1]*h,b[0]*l]],aluminium);}
 f.rod([0,h*.238,-l*.390],[0,.315,-l*.395],.067,steel);for(const s of sides)wheel(f,s*.132,.283,-l*.393,.273);
}
export function k700(f,{size:[w,l,h]}){
 const yellow=0xc19d51,light=0xd2ac60,rubber=0x3d413c,iron=0x5e5e51,r=.75;
 // The two frame halves leave an exposed articulation behind the high cab.
 f.box(0,.919,-l*.200,w*.554,.509,l*.534,iron);
 f.box(0,.947,l*.338,w*.485,.359,l*.287,iron);
 f.rod([0,.924,l*.064],[0,.926,l*.224],.151,iron);
 f.rod([0,.797,l*.112],[0,1.191,l*.112],.232,0x79735b);
 for(const s of sides){f.rod([s*.64,.809,l*.049],[s*.44,.935,l*.22],.068,steel);}
 for(const z of [-l*.266,l*.333])for(const s of sides){
   const x=s*w*.394;
   f.wheel(x,r,z,r,w*.223);
   const tread=new TorusGeometry(r*.706,r*.24,9,30);
   f.part(tread,rubber,x,r,z,0,Math.PI/2,0);
   for(let i=0;i<20;i++){const a=i*Math.PI/10;
     f.box(x+s*.021,r+.733*Math.cos(a),z+.733*Math.sin(a),w*.191,.068,.168,rubber,a,0,s*.25);}
   f.rod([x+s*w*.111,r,z],[x+s*w*.122,r,z],r*.56,yellow);
   f.rod([x+s*w*.123,r,z],[x+s*w*.143,r,z],r*.33,light);
   const points=Array.from({length:10},(_,i)=>{const a=(-61+i*122/9)*Math.PI/180;return [r+.84*Math.cos(a),z+.84*Math.sin(a)];});
   for(let i=1;i<points.length;i++){const a=points[i-1],b=points[i];panel(f,[[s*w*.282,...a],[s*w*.486,...a],[s*w*.486,...b],[s*w*.282,...b]],yellow);}
 }
 f.box(0,h*.462,-l*.314,w*.744,h*.25,l*.333,yellow);
 f.box(0,h*.469,-l*.479,w*.704,h*.238,.086,iron);
 for(let i=0;i<17;i++)f.box(w*(i-8)*.038,h*.467,-l*.486,.024,h*.199,.047,0x7b7661);
 f.box(0,h*.528,-l*.472,w*.747,h*.192,.147,yellow);
 f.box(0,h*.544,-l*.488,w*.660,h*.121,.065,0x736e59);
 f.box(0,h*.478,-l*.490,w*.727,.065,.086,light);
 for(let i=0;i<12;i++)f.box(0,h*(.395+i*.008),-l*.490,w*.67,.013,.053,0x87806a);
 f.box(0,h*.337,-l*.488,w*.90,.252,.151,yellow);f.box(0,h*.393,-l*.486,w*.321,.061,.137,light);
 for(const s of sides){
   f.box(s*w*.376,h*.461,-l*.237,.045,h*.158,l*.127,iron);
   for(let j=0;j<5;j++)f.box(s*w*.391,h*(.403+j*.025),-l*.240,.029,.025,l*.112,light);
   f.egg(s*w*.372,h*.458,-l*.445,.147,.164,.092,ivory);
 }
 const cabZ=-l*.053,base=h*.567,top=h*.893,hw=w*.377,hd=l*.102;
 f.box(0,(top+base)*.5,cabZ,hw*2,top-base,hd*2,yellow);
 for(const s of sides){
   for(const n of sides){f.box(n*hw*.486,(base+top)*.5,cabZ+s*(hd+.012),hw*.794,(top-base)*.706,.057,"glass");}
   f.box(s*(hw+.023),(base+top)*.5,cabZ,.056,(top-base)*.677,hd*1.37,"glass");
   f.rod([s*hw,h*.399,cabZ+hd*.56],[s*(hw+.16),h*.399,cabZ+hd*.56],.044,iron);
   f.box(s*(hw+.117),h*.323,cabZ+hd*.53,.231,.083,.575,iron);
 }
 f.box(0,top+.069,cabZ,w*.807,.147,hd*2.07,light);
 f.rod([w*.266,h*.559,-l*.169],[w*.266,h*.989,-l*.169],.094,0x796749);
 f.rod([w*.266,h*.963,-l*.169],[w*.266,h*.99,-l*.169],.126,iron);
 for(const s of sides){
   f.rod([s*w*.21,h*.37,l*.273],[s*w*.20,h*.653,l*.162],.090,0x756e58);
   f.rod([s*w*.201,h*.631,l*.169],[s*w*.185,h*.506,l*.096],.063,steel);
   f.box(s*w*.377,h*.706,cabZ,.071,(top-base)*.69,.069,yellow);
 }
 f.box(0,h*.426,l*.337,w*.567,.179,l*.283,yellow);
}
const ivory=0xe3dbc3;
