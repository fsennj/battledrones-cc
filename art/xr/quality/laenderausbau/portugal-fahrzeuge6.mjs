import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {wheeled} from "../tschechien/land.mjs";
import {tracked} from "../schweiz/land.mjs";
const sides=[-1,1],olive=0x636c56,dark=0x454c44,trim=0x818576;
export function chaimite(f,{size:[w,l,h]}){
 const shell=[[-.495,.60,.333,.645],[-.379,.98,.321,.679],[-.202,1,.321,.91],[.274,1,.316,.91],[.453,.945,.355,.867],[.49,.71,.419,.805]];
 const silhouette=([z,b,bottom,top])=>[[-.30,.0],[-.476,.267],[-.482,.634],[-.337,.998],[.337,.998],[.482,.634],[.476,.267],[.3,0]].map(([x,y])=>[x*b*w,(bottom+(top-bottom)*y)*h,z*l]);
 const rings=shell.map(silhouette);
 for(let j=1;j<rings.length;j++)for(let i=0;i<8;i++){const k=(i+1)%8;panel(f,[rings[j-1][i],rings[j][i],rings[j][k],rings[j-1][k]],i===2||i===4?0x727963:olive);}
 panel(f,rings[0],olive);panel(f,rings.at(-1),olive);
 const r=h*.260;
 for(const side of sides){for(const z of [-.319,.301]){
   f.wheel(side*w*.392,r,z*l,r,w*.196);
   f.rod([side*w*.28,r,z*l],[side*w*.452,r,z*l],r*.45,dark);
   for(let j=0;j<18;j++){const a=j*Math.PI/9;f.box(side*w*.397,r+Math.cos(a)*(r-.001),l*z+Math.sin(a)*(r-.001),w*.177,.052,.087,dark,a);}
   f.rod([side*w*.477,r,z*l],[side*w*.494,r,z*l],r*.47,olive,r*.37);}
   const x=side*w*.40;f.box(x,h*.792,-l*.179,.29,.149,.25,dark);
   f.rod([side*w*.292,h*.723,-l*.338],[side*w*.378,h*.747,-l*.34],.079,dark);
   f.rod([side*w*.352,h*.904,l*.027],[side*w*.310,h*.941,l*.286],.057,trim);
   f.egg(side*w*.319,h*.694,-l*.375,.17,.139,.211,trim);
   for(const y of [.58,.65])f.rod([side*w*.485,h*y,-l*.056],[side*w*.485,h*y,l*.163],.022,dark);
   f.rod([side*w*.20,h*.918,l*.003],[side*w*.247,h*.966,l*.057],.159,dark,.144);
   f.box(side*w*.198,h*.922,l*.045,w*.196,.056,l*.151,olive,-.092);
   f.box(side*w*.299,h*.922,l*.237,.341,.050,.61,olive);}
 const z=-l*.491,y=h*.421;
 f.part(new TorusGeometry(w*.149,w*.058,10,32),0x383c37,0,y,z,-.239);
 f.rod([0,y,z+.028],[0,y-.015,z-.048],w*.09,olive);}
export function pandur(f,row){
 const [w,l]=row.size;wheeled(f,{...row,id:"pandur"});
 for(const s of sides){
   f.box(s*w*.441,2.00,l*.19,.174,.408,l*.489,olive);
   for(let j=0;j<5;j++)f.box(s*w*.478,2.00,l*(.021+.091*j),.101,.382,.038,dark);
   f.box(s*w*.322,2.10,l*.456,w*.272,.449,.449,dark);
   for(let j=0;j<4;j++)f.box(s*w*.322,1.945+j*.099,l*.486,w*.248,.028,.031,trim);}
}
export function leopard(f,row){
 const [w,,h]=row.size;tracked(f,{...row,id:"leo"});const z=-1.62;
 for(const s of sides){const a=[s*.42,1.791,z-.54],b=[s*w*.357,1.89,z-.344],c=[s*w*.42,2.11,z+.72],d=[s*w*.401,h-.268,z+.346],e=[s*.45,h-.31,z+.036];
   panel(f,[a,b,c,d,e],olive);panel(f,[c,d,[s*w*.406,h-.30,1.69],[s*w*.423,1.95,1.75]],0x59624f);
   panel(f,[a,b,[s*w*.35,1.683,z+.16],[s*.47,1.69,z+.215]],dark);
   f.box(s*w*.336,h-.446,1.81,w*.165,.318,.388,dark);}
}
export function fireRear(f,{size:[w,l,h]}){
 const wall=l*.489,paint=0xac4439,hose=0xb79864,steel=0x797f7c;
 f.box(0,h*.517,wall,w*.812,h*.574,.104,0x393e3e);
 for(const s of sides){f.box(s*w*.413,h*.511,wall+.047,w*.063,h*.607,.104,paint);
   for(const yy of [.364,.509,.671])f.box(s*w*.275,h*yy,wall+.067,w*.160,h*.106,.087,steel);
   f.box(s*w*.383,h*.237,wall+.061,w*.143,.104,.062,0xd68b53);}
 for(let j=0;j<10;j++){const x=w*(-.158+.035*j);
   f.part(new TorusGeometry(h*.074,.027,6,18),hose,x,h*.586,wall+.095,0,Math.PI/2);}
 f.box(0,h*.792,wall+.045,w*.871,h*.091,.168,paint);
 seam(f,[[-w*.163,h*.447,wall+.169],[-w*.124,h*.331,wall+.217],[w*.037,h*.291,wall+.222],[w*.159,h*.334,wall+.174]],.047,0x9aa59e);
 for(const s of sides){f.rod([s*w*.41,h*.277,wall+.107],[s*w*.41,h*.828,wall+.107],.024,steel);}
}
