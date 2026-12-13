import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],rust=0x8a6452,steel=0x626966,red=0xaa5348,silver=0xa5aaa2;
export function bomba(f,{size:[w,l,h]}){
 for(const s of sides){
   f.box(s*w*.363,h*.053,0,.053,.062,l*.992,0x65564b);
   f.rod([s*w*.352,h*.085,-l*.32],[s*w*.32,h*.275,-l*.28],.028,steel);
   f.rod([s*w*.352,h*.08,l*.29],[s*w*.32,h*.276,l*.21],.028,steel);}
 f.box(0,h*.248,0,w*.772,.065,l*.63,steel);
 for(let i=0;i<2;i++){const z=l*(-.132+i*.271);f.egg(0,h*.421,z,w*.637,h*.372,l*.32,rust);
   for(let j=0;j<5;j++)f.box(0,h*(.311+j*.042),z,w*(.604+j*.009),.013,l*.282,steel);}
 f.box(0,h*.658,l*.064,w*.845,.116,l*.523,red);
 f.box(0,h*.726,l*.057,w*.765,.030,l*.463,0x96745f);
 f.rod([0,h*.333,-l*.27],[0,h*.614,-l*.27],w*.172,red,w*.201);
 for(const s of sides){const x=s*w*.137,z=-l*.28;f.rod([x*.43,h*.429,z],[x,h*.548,z],.067,red);
   f.rod([x,h*.548,z],[x,h*.548,z-.129],.065,0xb29468);
   f.rod([x,h*.527,z],[x,h*.706,z],.016,steel);
   f.part(new TorusGeometry(.045,.008,6,15),rust,x,h*.705,z,Math.PI/2);
   seam(f,[[s*w*.297,h*.333,l*.218],[s*w*.429,h*.30,l*.124],[s*w*.445,h*.411,-l*.042],[s*w*.271,h*.459,-l*.202]],.022,silver);}
 seam(f,[[w*.25,h*.55,-l*.07],[w*.263,h*.889,-l*.088],[w*.256,h*.964,-l*.134],[w*.223,h*.967,-l*.214]],.025,steel);
}
export function raft(f,{size:[w,l,h]}){
 const ring=(b,d,y)=>[[.33,-.50],[.50,-.31],[.50,.30],[.34,.50],[-.34,.50],[-.50,.30],[-.50,-.31],[-.33,-.50]].map(([x,z])=>[w*b*x,y*h,l*d*z]);
 const a=ring(.867,.874,.116),b=ring(.978,.979,.233),c=ring(.946,.956,.395),d=ring(.894,.920,.476),
 e=ring(.679,.689,.819),top=ring(.519,.546,.918);
 for(const [p,q,colour] of [[a,b,0xc5a346],[b,c,0xe6c451],[c,d,0xcaa443],[d,e,0xdfb83c],[e,top,0xe8c242]]){
   for(let i=0;i<8;i++){const j=(i+1)%8;panel(f,[p[i],p[j],q[j],q[i]],colour);}}
 panel(f,top,0xe8c242);panel(f,a,0xc09b35);
 for(const s of sides){f.box(s*w*.328,h*.695,0,.074,.039,l*.411,0xc9c8a6,0,0,s*1.03);
   f.egg(s*w*.287,h*.206,-l*.473,w*.247,h*.167,l*.14,0xe6c555);
   f.rod([s*w*.32,h*.286,-l*.478],[s*w*.13,h*.24,-l*.481],.022,0x686e60);}
 seam(f,[...c,c[0]],.020,0x9a8747);
}
export function winch(f,{size:[w,l,h]}){
 const metal=0x81624e,z=-l*.055,y=h*.32;
 for(const s of sides){const x=s*w*.313;
   f.box(x,.045,0,.14,.09,l*.81,metal);
   for(const q of sides)f.rod([x,.073,q*l*.324],[x,h*.439,z],.049,metal);
   f.rod([x,h*.332,-l*.171],[x,h*.327,l*.209],.035,steel);}
 f.rod([-.402*w,y,z],[.414*w,y,z],.105,0x514e43);
 for(const s of sides)f.rod([s*w*.211,y,z],[s*w*.271,y,z],h*.098,metal);
 for(let i=0;i<14;i++){const x=w*(-.204+i*.031);f.rod([x,y,z],[x+w*.022,y,z],h*.071,0x58564b);}
 const x=w*.411,cy=h*.366,cz=z+.069,r=h*.120;
 f.part(new TorusGeometry(r,.027,7,32),metal,x,cy,cz,0,Math.PI/2);
 for(let j=0;j<5;j++){const ang=j*Math.PI*2/5;f.rod([x,cy,cz],[x,cy+r*Math.cos(ang),cz+r*Math.sin(ang)],.016,metal);}
 f.rod([x,cy,cz],[x+.099,cy,cz],.048,steel);
 f.rod([-w*.215,h*.116,l*.21],[-w*.215,h*.958,l*.298],.042,metal);
 seam(f,[[-w*.215,h*.958,l*.298],[-w*.181,h*.983,l*.236],[-w*.10,h*.354,z]],.019,0x5e5851);
}
export function stretcher(f,{size:[w,l,h]}){
 const rim=[[0,-.493],[.33,-.471],[.48,-.404],[.495,-.227],[.493,.297],[.453,.412],[.303,.478],[0,.497],[-.303,.478],[-.453,.412],[-.493,.297],[-.495,-.227],[-.48,-.404],[-.33,-.471]];
 const upper=rim.map(([x,z])=>[x*w,h*.914,z*l]),lower=rim.map(([x,z])=>[x*w*.749,h*.140,z*l*.974]);
 for(let j=0;j<rim.length;j++){const k=(j+1)%rim.length;panel(f,[upper[j],upper[k],lower[k],lower[j]],0xb5613c);}
 panel(f,lower,0xab6346);seam(f,[...upper,upper[0]],.017,0x495257);
 for(const s of sides){f.box(s*w*.28,h*.174,0,.057,.027,l*.741,0x5f6260);
   for(const z of [-.272,-.031,.251]){f.box(s*w*.491,h*.738,l*z,.011,.032,l*.057,0x53595b);}}
}
