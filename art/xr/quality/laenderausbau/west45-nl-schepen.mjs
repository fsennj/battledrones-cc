import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {hull,rails,bridge} from "../kroatien/jadran.mjs";
const sides=[-1,1],grey=0x89959a,deck=0x647277,glass=0x445c69;
function shells(f,rings,ink){
  for(let j=1;j<rings.length;j++)for(let i=0;i<rings[0].length;i++){
    const k=(i+1)%rings[0].length;panel(f,[rings[j-1][i],rings[j-1][k],rings[j][k],rings[j][i]],ink);}
  panel(f,rings.at(-1),ink);
}
function block(f,w,l,h,z,levels,paint){
  const rows=levels.map(([y,half,front,rear])=>[[-half*w,y*h,(z+front)*l],[half*w,y*h,(z+front)*l],[half*w,y*h,(z+rear)*l],[-half*w,y*h,(z+rear)*l]]);
  shells(f,rows,paint);
}
export function warship(f,{id,size:[w,l,h]}){
  const resupply=id==="zr-ms-karel-doorman",opv=id==="holland",free=h*(resupply?.278:opv?.253:.235);
  const rings=hull(f,w,l,free);
  for(const s of sides)rails(f,rings.map(p=>p[s<0?0:1]),.93,.049);
  if(resupply){
    block(f,w,l,h,-.11,[[.269,.478,-.223,.212],[.565,.424,-.194,.177],[.623,.394,-.183,.149]],grey);
    bridge(f,0,h*.601,-l*.242,w*.843,l*.104,h*.113);
    for(const s of sides){
      for(const z of [-.118,-.010]){f.box(s*w*.459,h*.426,l*z,.15,h*.086,l*.101,0x43525a);
        f.egg(s*w*.463,h*.409,l*z,.64,.91,l*.077,0xbfc8c2);}
      for(let j=0;j<8;j++)f.box(s*w*.406,h*.581,l*(-.281+j*.035),.096,.71,.73,glass);}
    block(f,w,l,h,-.176,[[.648,.104,-.035,.035],[.805,.067,-.014,.030],[.871,.043,-.009,.026]],grey);
    f.egg(0,h*.897,-l*.171,w*.102,h*.079,w*.102,0xc7cdca);
    for(const s of sides){const z=l*(s<0?-.085:.014);
      f.box(s*w*.215,h*.676,z,w*.118,h*.192,l*.044,grey);f.box(s*w*.215,h*.778,z,w*.123,.43,l*.044,deck);}
    for(const s of sides){const x=s*w*.162,z=.165*l;f.rod([x,free,z],[x,h*.614,z],.46,grey);f.rod([x,h*.611,z],[x,h*.57,z+l*.062],.38,grey);}
    f.slab([[-.41,.258],[.41,.258],[.41,.48],[-.40,.48]].map(([x,z])=>[x*w,z*l]),free,.11,deck);return;}
  const z=opv?-.07:-.093;
  block(f,w,l,h,z,[[.232,.478,-.190,.280],[.396,.419,-.152,.260],[.444,.365,-.134,.220]],grey);
  bridge(f,0,h*.423,l*(z-.053),w*.803,l*.135,h*.102);
  block(f,w,l,h,z+.008,[[.474,.239,-.044,.084],[.569,.196,-.034,.062],[.822,.119,-.018,.031],[.861,.105,-.015,.025]],grey);
  if(opv){f.egg(0,h*.902,l*(z+.009),w*.295,h*.145,w*.295,0xbac5c8);
    block(f,w,l,h,z+.007,[[.482,.298,-.053,.092],[.572,.258,-.045,.077],[.716,.169,-.023,.048]],grey);
    for(const y of [.606,.696,.768])f.box(0,h*y,l*(z-.027),w*(y<.7?.273:.193),.218,.257,0x68777a);
    block(f,w,l,h,.17,[[.24,.378,-.066,.081],[.385,.348,-.052,.080]],grey);}
  else {f.rod([0,h*.847,l*(z+.015)],[0,h*.99,l*(z+.019)],.146,deck);
    for(const s of sides){f.egg(s*w*.231,h*.573,l*.039,w*.113,h*.071,w*.113,0xc7cdc8);
      f.box(s*w*.191,h*.494,l*.145,w*.153,h*.249,l*.043,grey);
      f.box(s*w*.191,h*.621,l*.145,w*.15,.45,l*.043,dark());}}
  for(const s of sides){for(let j=0;j<7;j++)f.box(s*w*.408,h*.388,l*(-.181+j*.04),.12,.49,.63,glass);
    f.rod([s*w*.335,free*1.04,l*.356],[s*w*.335,free*1.04,l*.433],.054,0xd3d5cb);}
}
function dark(){return 0x4a5356;}
export function submarine(f,{size:[w,l,h]}){
  const ink=0x414c4b,fin=0x434e4c;
  f.hull([[-.498,.014,.391,.045],[-.479,.270,.395,.215],[-.42,.432,.396,.324],[-.25,.491,.379,.358],[.175,.499,.377,.358],[.33,.366,.372,.270],[.442,.146,.369,.117],[.49,.019,.374,.023]].map(([z,b,y,r])=>[z*l,b*w,y*h,r*h]),ink,26);
  const sail=[[-.171,.081],[-.148,.121],[-.097,.144],[-.042,.127],[-.007,.076],[.002,.021]];
  const shape=(y,k)=>[...sail.map(([z,x])=>[-x*w*k,h*y,z*l]),...sail.toReversed().map(([z,x])=>[x*w*k,h*y,z*l])];
  shells(f,[shape(.701,.98),shape(.941,.98),shape(.970,.84)],fin);
  const cap=(y,k)=>[...sail.map(([z,x])=>[-x*w*k,h*y,(z*.76-.031)*l]),...sail.toReversed().map(([z,x])=>[x*w*k,h*y,(z*.76-.031)*l])];
  shells(f,[cap(.942,.69),cap(1.128,.65)],fin);
  for(const s of sides){f.slab([[0,-.097*l],[s*w*.549,-.069*l],[s*w*.531,-.039*l],[0,-.048*l]],h*.780,.114,fin);
    for(const lean of [-1,1]){f.slab([[0,l*.335],[s*w*.626,l*.39],[s*w*.591,l*.429],[0,l*.409]],0,.116,fin);f.parts.at(-1).rotateZ(lean*Math.PI/4).translate(0,h*.38,0);}}
}
export function launch(f,{size:[w,l,h]}){
  const rings=hull(f,w,l,h*.337);for(const s of sides)seam(f,rings.map(b=>b[s<0?0:1]),.058,0x363c3d);
  f.box(0,h*.393,-l*.063,w*.578,h*.178,l*.248,0xdab67b);bridge(f,0,h*.449,-l*.053,w*.588,l*.251,h*.387);
  f.box(0,h*.855,-l*.053,w*.636,.086,l*.282,0xb68d4e);for(const s of sides){
    f.box(s*w*.40,h*.443,l*.231,.071,.095,l*.37,0x765b44);
    f.rod([s*w*.273,h*.44,l*.415],[s*w*.273,h*.553,l*.415],.038,deck);}
  f.rod([0,h*.843,-l*.045],[0,h*.99,-l*.05],.032,deck);
}

