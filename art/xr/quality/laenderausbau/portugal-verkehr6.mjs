import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {bogies} from "./europa-ost45-nahverkehr.mjs";
const sides=[-1,1],ink=0x353f41,grey=0x717c79,white=0xe1ddc7,glass=0x536975;
export function tram(f,{size:[w,l,h]}){
 const yellow=0xd7ab45,wood=0x7d6146,outline=(y,b,d)=>[[-.49,-.335],[-.459,-.411],[-.328,-.472],[-.151,-.493],[.151,-.493],[.328,-.472],[.459,-.411],[.49,-.335],[.49,.335],[.459,.411],[.328,.472],[.151,.493],[-.151,.493],[-.328,.472],[-.459,.411],[-.49,.335]].map(([x,z])=>[x*b*w,y*h,z*d*l]);
 const lower=outline(.118,.914,.977),waist=outline(.434,.991,.998),eave=outline(.822,1,1),roof=outline(.874,.981,.983),crown=outline(.906,.851,.949);
 for(const [low,hi,color] of [[lower,waist,yellow],[waist,eave,white],[eave,roof,wood],[roof,crown,0x918679]])for(let i=0;i<low.length;i++){const n=(i+1)%low.length;panel(f,[low[i],low[n],hi[n],hi[i]],color);}
 panel(f,crown,0x978c7b);seam(f,[...waist,waist[0]],.030,wood);
 for(const s of sides){
   for(let j=0;j<6;j++){const z=l*(-.273+j*.109);f.box(s*w*.496,h*.631,z,.042,h*.303,l*.086,wood);f.box(s*w*.508,h*.635,z,.029,h*.255,l*.073,glass);}
   for(const end of sides){const entries=[[[.442,.403],[.337,.457]],[[.318,.462],[.160,.485]],[[.14,.489],[.011,.494]]];
     for(const [[xa,za],[xb,zb]] of entries){const p=(x,y,z)=>[s*w*x*1.026,y*h,end*z*l*1.020];const face=[p(xa,.498,za),p(xb,.498,zb),p(xb,.792,zb),p(xa,.792,za)];
       panel(f,face,glass);seam(f,[...face,face[0]],.031,wood);}}
   const x=s*w*.299;for(const z of [-l*.193,l*.193])f.wheel(x,.323,z,.315,.126);
   f.box(0,.491,0,w*.67,.431,l*.458,ink);
   f.rod([0,h*.305,s*l*.49],[0,h*.305,s*l*.501],.118,white);
   f.box(0,h*.835,s*l*.458,w*.323,.181,.091,ink);}
 f.box(0,h*.903,0,w*.276,.115,l*.293,0x65655d);
 seam(f,[[0,h*.918,.086*l],[0,h*.979,.196*l],[0,h*.996,.286*l]],.034,grey);
}
export function cp1400(f,{size:[w,l,h]}){
 const red=0xb4533e,cab=-l*.213,platform=h*.288;bogies(f,w,l,2,.441);
 f.box(0,platform-.117,0,w*.938,.318,l*.943,ink);
 f.box(0,platform+.028,0,w*.998,.139,l*.972,0x68685c);
 for(const [z,len] of [[.131,.577],[-.356,.191]]){
   f.box(0,h*.483,z*l,w*.576,h*.365,l*len,red);
   f.box(0,h*.677,z*l,w*.598,.124,l*len,0xa65340);
   for(const s of sides)for(let j=0;j<Math.round(len*17);j++){const zz=l*(z-len*.44+j*.054);
     f.box(s*w*.291,h*.497,zz,.053,h*.205,l*.038,0x984a3c);
     for(let k=0;k<5;k++)f.box(s*w*.302,h*(.446+k*.022),zz,.029,.025,l*.033,0x754c40);}}
 f.box(0,h*.584,cab,w*.843,h*.568,l*.137,red);
 f.box(0,h*.901,cab,w*.891,h*.052,l*.161,ink);
 for(const s of sides){f.box(s*w*.428,h*.757,cab,.073,h*.178,l*.107,glass);
   for(const face of sides)f.box(w*s*.248,h*.759,cab+face*l*.069,w*.258,h*.175,.051,glass);
   const sign=s<0?-1:1,end=l*(s<0?-.452:.420);
   for(let i=-2;i<=2;i++)f.box(w*i*.098,h*.514,end+sign*.030,w*.073,h*.255,.042,white,0,0,-.638);
   {const x=s*w*.454;for(const pos of [-.39,-.30,.005,.13,.26,.39])f.rod([x,platform,pos*l],[x,platform+.68,pos*l],.027,grey);
     f.rod([x,platform+.68,-l*.412],[x,platform+.68,l*.417],.031,grey);}
   f.box(0,.879,s*l*.459,w*.786,.189,.30,ink);}
}
export function vineyard(f,{size:[w,l,h]}){
 const hood=0xb4b4a8,white=0xd0c9b4,metal=0x797766,base=0x625c4e;
 f.box(0,h*.268,0,w*.55,h*.175,l*.756,base);
 for(const s of sides){for(const [z,r] of [[-.30,w*.221],[.281,w*.344]]){f.wheel(s*w*.371,r,l*z,r,w*.228);
   f.rod([s*w*.446,r,l*z],[s*w*.50,r,l*z],r*.56,metal);}
   f.box(s*w*.386,h*.400,l*.274,w*.236,.086,l*.366,white);}
 f.box(0,h*.449,-l*.259,w*.713,h*.292,l*.371,hood);f.box(0,h*.449,-l*.449,w*.622,h*.187,.068,ink);
 for(let j=0;j<7;j++)f.box(0,h*(.386+.021*j),-l*.464,w*.592,.015,.042,grey);
 f.box(0,h*.44,l*.218,w*.455,.098,.363,0x414848);f.box(0,h*.532,l*.279,w*.445,.375,.092,0x46504b);
 const front=-l*.102,back=l*.351;
 for(const s of sides)for(const z of [front,back])f.rod([s*w*.383,h*.395,z],[s*w*.391,h*.943,z+.046],.037,metal);
 f.box(0,h*.763,front+.021,w*.728,h*.365,.031,0x8d9f9f,-.055);
 f.box(0,h*.956,(front+back)/2,w*.931,.087,back-front+.27,white);
 f.egg(w*.29,h*.991,l*.27,.091,.129,.091,0xc49145);
}
export function vamtac(f,{size:[w,l,h]}){
 const paint=0x525d55,frame=0x404948;
 f.box(0,.638,0,w*.72,.319,l*.864,frame);for(const s of sides)for(const z of [-.298,.301]){f.wheel(s*w*.407,.448,z*l,.448,.343);
   f.box(s*w*.402,1.02,z*l,w*.213,.102,l*.245,paint);}
 f.box(0,1.019,-l*.324,w*.770,.31,l*.261,paint);
 f.box(0,1.004,-l*.461,w*.729,.151,.072,frame);
 for(const s of sides){
   f.box(s*w*.345,1.085,-l*.468,.179,.093,.052,0xc7c6af);
   f.rod([s*w*.330,.822,-l*.482],[s*w*.354,1.237,-l*.454],.036,frame);
   f.box(s*w*.418,1.08,l*.043,.175,.285,.237,frame);}
 for(const y of [.917,1.104,1.236])f.rod([-w*.334,y,-l*.464],[w*.334,y,-l*.464],.035,frame);
 for(const s of sides)for(const z of [-.298,.301])for(let j=0;j<16;j++){const a=j*Math.PI/8;
   f.box(s*w*.412,.448+.441*Math.cos(a),z*l+.441*Math.sin(a),.304,.055,.103,frame,a);}
 const top=h*.866;f.box(0,(top+.812)/2,-l*.094,w*.827,top-.812,l*.231,paint);
 for(const s of sides){
   panel(f,[[s*.038,1.18,-l*.272],[s*w*.386,1.18,-l*.272],[s*w*.379,top-.046,-l*.184],[s*.036,top-.046,-l*.184]],glass);
   f.box(s*w*.418,top-.186,-l*.095,.055,.315,.582,frame);f.box(s*w*.435,top-.186,-l*.095,.039,.244,.478,glass);
   f.box(s*w*.446,1.106,l*.239,.084,.36,l*.45,paint);
   for(let i=0;i<7;i++)f.box(s*w*.469,1.111,l*(.044+.06*i),.041,.285,.051,frame);
   for(const j of [-.073,.048,.166,.28,.4])f.rod([s*w*.41,1.255,l*j],[s*w*.41,top+.04,l*j],.024,frame);
   f.rod([s*w*.41,top+.04,-l*.073],[s*w*.41,top+.04,l*.4],.030,frame);}
 f.box(0,.975,l*.228,w*.86,.114,l*.436,frame);f.box(0,1.105,l*.454,w*.85,.358,.112,paint);
 f.box(0,top+.031,-l*.092,w*.875,.11,l*.263,paint);
 f.rod([0,top+.069,-.31],[0,h*.967,-.31],.157,frame);
}
