import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],ivory=0xe0decd,dark=0x474c47;
const glyphs={
 C:["24 04 00 20"],O:["04 24 20 00 04"],A:["00 14 20","01 21"],S:["24 04 02 22 20 00"],T:["04 24","14 10"],G:["24 04 00 20 22 12"],U:["04 00 20 24"],R:["00 04 24 22 02","12 20"],D:["00 04 14 23 21 10 00"],"К":["00 04","04 02 24","02 20"],"А":["00 14 20","01 21"],"П":["00 04 24 20"],"Ш":["04 00 20 24","10 14"],"Ғ":["00 04 24","02 22"],"Й":["00 04","00 24 20","15 25"],"Б":["24 04 00 20 22 02"],"Ч":["04 02 22","24 20"],"Г":["00 04 24"],"Н":["00 04","02 22","20 24"],"С":["24 04 00 20"],"Р":["00 04 24 22 02"],"Ы":["04 00 10 12 02","20 24"],"М":["00 04 12 24 20"],"И":["04 00 24 20"],"Қ":["00 04","02 24","02 20 30"],"У":["04 12 24","12 00"],"Ү":["04 12 24","12 10"],"З":["04 24 22 12 22 20 00"],"Е":["20 00 04 24","02 22"],"Т":["04 24","14 10"],"І":["14 10"],"Ж":["04 22 00","30 12 34","14 10"],"Л":["00 14 24 20"],"Д":["00 04 24 20","00 20"],"О":["04 24 20 00 04"]," ":[],"-":["02 22"],"1":["03 14 10"],"9":["02 04 24 20 00","02 22"],"5":["24 04 02 22 20 00"],"3":["04 24 22 02","22 20 00"],"0":["04 24 20 00 04"],"8":["04 24 20 00 04","02 22"]};
export function letters(f,text,height,col,project){
 const pitch=height*.72,start=-text.length*pitch/2;
 for(let i=0;i<text.length;i++)for(const path of glyphs[text[i]]??[]){
   const pts=path.split(" ").map(v=>project(start+i*pitch+Number(v[0])*height*.245,Number(v[1])*height*.25));
   seam(f,pts,height*.049,col);
 }
}
export function aibar(f,{size:[w,l,h]}){
 const grey=0x657478,steel=0x9ea7a5,white=0xdadbd3,lower=0x834b45;
 // Deck sheer, deadrise and the raked stem are traced separately from the single cabin roof.
 const stations=[[-.50,.018,.365,.012],[-.444,.383,.359,.024],[-.337,.724,.339,.045],[-.21,.92,.304,.044],[-.045,.986,.271,.023],[.16,1,.244,.015],[.38,.967,.216,.018],[.495,.89,.203,.026]];
 const rings=stations.map(([z,b,top,keel])=>{const x=b*w/2,y=top*h,end=z<-.336?l*(.092*(-z-.336)/.164):0;
   return [[-x,y,z*l],[x,y,z*l],[x*.91,y*.47,z*l+end*.40],[x*.71,y*.24,z*l+end*.78],[0,h*keel,z*l+end],[-x*.71,y*.24,z*l+end*.78],[-x*.91,y*.47,z*l+end*.40]];});
 for(let j=1;j<rings.length;j++)for(let k=0;k<7;k++){const a=rings[j-1],b=rings[j],n=(k+1)%7;panel(f,[a[k],a[n],b[n],b[k]],k===0?0x858d8b:k===3||k===4?lower:grey);}
 panel(f,rings.at(-1),grey);
 const sidesAt=(z,y,s)=>{const j=rings.findIndex(r=>r[0][2]>=z),a=rings[j-1],b=rings[j],t=(z-a[0][2])/(b[0][2]-a[0][2]),edge=s<0?0:1;
   const x=a[edge][0]*(1-t)+b[edge][0]*t,rim=a[edge][1]*(1-t)+b[edge][1]*t;
   return [x*(1-.17*(1-y/rim))+s*.064,y,z];};
 for(const s of sides){
   const edge=rings.map(r=>r[s<0?0:1]);seam(f,edge,.047,steel);
   seam(f,edge.map(([x,y,z])=>[x*.987,y*.797,z+.069]),.060,grey);
   for(let j=1;j<edge.length;j++){const a=edge[j-1],b=edge[j],count=Math.ceil((b[2]-a[2])/1.55);for(let i=0;i<count;i++){
     const t=i/count,p=a.map((v,k)=>v+(b[k]-v)*t);p[0]*=.988;f.rod(p,[p[0],p[1]+.73,p[2]],.033,steel);}}
   for(const y of [.35,.74])seam(f,edge.map(([x,d,z])=>[x*.988,d+y,z]),.032,steel);
   letters(f,"308",.67,white,(u,v)=>sidesAt(-l*.32-s*u,1.66+v,s));
   letters(f,"ЖАҒАЛАУ КҮЗЕТІ",.38,white,(u,v)=>sidesAt(-l*.14-s*u,1.55+v,s));
 }
 const deck=[[ -.198,.30,.418,.281],[-.116,.36,.547,.276],[-.072,.378,.551,.268],[.15,.364,.52,.244],[.23,.32,.513,.222],[.311,.292,.35,.208],[.316,.287,.29,.202]];
 const cabin=deck.map(([z,b,top,bot])=>[[-b*w,h*bot,z*l],[b*w,h*bot,z*l],[b*w*.97,h*(top-.035),z*l],[b*w*.79,h*top,z*l],[-b*w*.79,h*top,z*l],[-b*w*.97,h*(top-.035),z*l]]);
 for(let j=1;j<cabin.length;j++)for(let i=0;i<6;i++){const a=cabin[j-1],b=cabin[j],k=(i+1)%6;panel(f,[a[i],a[k],b[k],b[i]],white);}
 panel(f,cabin[0],white);panel(f,cabin.at(-1),white);
 for(const s of sides){
   const shield=[[s*.10,h*.429,-l*.199],[s*w*.268,h*.426,-l*.198],[s*w*.284,h*.520,-l*.126],[s*.10,h*.536,-l*.122]];
   panel(f,shield,0x42565a);seam(f,[...shield,shield[0]],.044,steel);
   const sidePoint=(z,y)=>[s*w*(z<-.11?.354+(z+.11)*.64:z<-.065?.355+(z+.11)*.44:.379-(z+.065)*.056),h*y,z*l];
   for(const [a,b] of [[-.163,-.081],[-.019,.040]]){
     const face=[sidePoint(a,.402),sidePoint(b,.402),sidePoint(b,.486),sidePoint(a+(a<-.10?.034:.003),.488)];panel(f,face,0x3b4c50);seam(f,[...face,face[0]],.038,steel);}
   const door=[sidePoint(-.068,.300),sidePoint(-.031,.300),sidePoint(-.031,.49),sidePoint(-.068,.49)];seam(f,[...door,door[0]],.031,steel);
   for(const [label,mid] of [["COAST",.452],["GUARD",.408]])letters(f,label,.247,0x37434a,(u,v)=>[s*w*.38,h*mid+v,l*.102-s*u]);
   f.box(s*w*.373,h*.497,l*.102,.045,.178,1.32,0x3e6586);
   f.part(new TorusGeometry(.250,.066,7,20),0xc35441,s*w*.386,h*.322,l*.087,0,Math.PI/2,0);
   for(let j=0;j<9;j++)f.box(s*w*.351,h*(.365+j*.009),l*.210,.066,.026,l*.033,0x738081);
   f.egg(s*w*.31,h*.303,l*.345,.59,.67,.64,white);
   f.rod([s*.60,h*.275,l*.392],[s*1.43,h*.275,l*.392],.36,white);
 }
 const mast=[[.133,.509],[.195,.511],[.232,.772],[.240,.783],[.228,.793],[.185,.665],[.127,.656],[.135,.642],[.171,.623]];
 for(const s of sides)panel(f,mast.map(([z,y])=>[s*.16,h*y,z*l]),white);
 for(let k=0;k<mast.length;k++){const [z,y]=mast[k],[a,b]=mast[(k+1)%mast.length];panel(f,[[-.16,h*y,l*z],[.16,h*y,l*z],[.16,h*b,l*a],[-.16,h*b,l*a]],white);}
 f.rod([0,h*.761,l*.224],[0,h*.983,l*.231],.068,white,.035);
 for(const k of [.806,.91])f.box(0,h*k,l*.229,.67,.058,.094,white);
 f.box(0,h*.671,l*.133,.91,.095,.22,steel);f.egg(0,h*.554,-l*.051,.32,.36,.34,white);
}
export function qonaev(f,{size:[w,l,h]}){
 const wall=0xbab39e,green=0x43836e,y=h*.658;
 f.box(0,y/2,0,w*.964,y,l*.89,wall);
 const roof=[[-w*.502,y,-l*.495],[w*.502,y,-l*.495],[w*.502,y,l*.495],[-w*.502,y,l*.495]],ridge=[[w*.501,h*.938,0],[-w*.501,h*.938,0]];
 for(const face of [[roof[0],roof[1],ridge[0],ridge[1]],[roof[2],roof[3],ridge[1],ridge[0]],[roof[0],roof[3],ridge[1]],[roof[1],roof[2],ridge[0]]])panel(f,face,green);
 for(let i=0;i<=68;i++){const x=w*(-.50+i/68);for(const s of sides)f.rod([x,y,s*l*.495],[x,h*.941,0],.022,0x63967c);}
 for(const side of sides){const z=side*l*.448;
   for(const x of [-.442,-.394,-.334,-.284,-.101,-.041,.055,.109,.349,.403]){
     f.box(x*w,y*.584,z,w*.035,y*.424,.065,ivory);f.box(x*w,y*.584,z+side*.045,w*.027,y*.356,.052,0x4d6163);}
   f.box(-w*.190,y*.335,z,w*.034,y*.67,.083,0x675c4b);
   f.box(w*.225,y*.382,z,w*.047,y*.764,.086,dark);
   const aw=w*.172,cx=w*.235,zz=z+side*1.03;
   for(let j=0;j<12;j++){const x0=-aw*.5+aw*j/12,x1=-aw*.5+aw*(j+1)/12,yy=x=>y*(.690+.255*Math.cos(Math.PI*x/aw));
     panel(f,[[cx+x0,yy(x0),z],[cx+x1,yy(x1),z],[cx+x1,yy(x1),zz+side*.93],[cx+x0,yy(x0),zz+side*.93]],0x8bbd9c);}
   for(const x of [-aw*.48,aw*.48])f.rod([cx+x,0,zz+side*.84],[cx+x,y*.724,zz+side*.84],.048,ivory);}
 for(const s of sides){f.box(s*w*.484,y*.56,-l*.13,.079,y*.435,l*.131,ivory);f.box(s*w*.487,y*.56,-l*.13,.051,y*.38,l*.106,0x5b6f73);}
 letters(f,"ҚАПШАҒАЙ",h*.117,0x9d5944,(u,v)=>[u,h*.941+v,-.032]);
}
export function saryFacade(f,{size:[w,l,h]}){
 const brick=0xc2bda0,trim=0xe0d7b5,e=h*.701,x=w*.439,main=h*.876,bay=l*.176;
 const gap=1.05,outer=l*.4735,sideLength=outer-gap;
 for(const s of sides)f.box(0,e*.5,s*(gap+sideLength*.5),w*.871,e,sideLength,brick);
 f.box(0,e*.886,0,w*.871,e*.228,gap*2,brick);
 f.box(0,e*.978,0,w*.902,.197,l*.958,trim);
 for(const side of sides){
   for(const s of sides)f.box(side*(x+.028),e*.044,s*(gap+sideLength*.5),.090,e*.082,sideLength,0x686754);
   for(let j=0;j<20;j++)for(const s of sides)f.box(side*(x+.015),e*(.110+j*.041),s*(gap+sideLength*.5),.04,.016,sideLength*.986,0xa39777);
   for(const t of [-.396,-.265,-.142,.139,.27,.396]){const z=t*l,b=l*.043;
     f.box(side*(x+.044),e*.462,z,.10,e*.658,b,trim);f.box(side*(x+.108),e*.463,z,.042,e*.596,b*.792,0x557378);
     f.box(side*(x+.134),e*.637,z,.030,.038,b*.81,trim);}
   f.box(side*(x+.25),h*.701,0,.58,h*.318,bay*2,trim);
   for(const s of sides)f.box(side*(x+.25),h*.542,s*(bay+gap)/2,.58,h*.071,bay-gap,trim);
   for(let j=0;j<13;j++){const y=e*(.14+j*.043);
     for(let k=-12;k<=12;k++){const z=(k+(j%2)*.5)*.43;if(Math.abs(z)<gap||Math.abs(z)>bay)continue;
       f.box(side*(x+.055),y,z,.032,.103,.018,0xa49779);}}
   for(let j=0;j<10;j++){const z0=gap*(-1+2*j/10),z1=z0+gap*.20,yy=z=>e*(.675+.098*Math.sqrt(Math.max(0,1-(z/gap)**2)));
     panel(f,[[side*(x+.543),yy(z0),z0],[side*(x+.543),yy(z1),z1],[side*(x+.543),e*.816,z1],[side*(x+.543),e*.816,z0]],trim);}
   f.box(side*(x+.20),h*.837,0,.56,h*.196,bay*2,trim);
   for(const sign of sides){f.box(side*(x+.448),main,sign*bay,.204,h*.236,.39,trim);}
   
   for(let j=-6;j<=6;j++){const z=j*bay/6,edge=h*(.607+.047*Math.cos(j*Math.PI*.48));
     f.rod([side*(x+.579),edge,z],[side*(x+.579),edge+.073,z+.275],.041,trim);}
   for(const z of [-.83,-.68,-.54,.54,.68,.83])f.box(side*(x+.554),h*.871,bay*z,.045,.362,.123,0x626f67,Math.PI*.22);
   letters(f,"САРЫ-ШАҒАН",h*.063,0x814f38,(u,v)=>[side*(x+.553),h*.847+v,-side*u]);
   letters(f,"1953",h*.037,0x735b49,(u,v)=>[side*(x+.555),h*.735+v,-side*u]);
 }
}
