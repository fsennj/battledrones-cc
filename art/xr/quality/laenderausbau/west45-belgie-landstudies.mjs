import {husar} from "../bundesheer/husar.mjs";
import {unimog} from "./west45-iberien-fahrzeuge.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";

const sides=[-1,1],olive=0x666d54,edge=0x4b5244,steel=0x757b70;
export function lynx(f){
  // The Belgian and Austrian LMV share a bodyshell. Retain the Belgian parade trim.
  husar(f);
  f.box(0,1.16,-2.298,.470,.142,.062,edge);
  for(const s of sides){
    f.box(s*.837,1.023,-2.28,.171,.114,.042,steel);
    f.rod([s*.841,1.036,-2.294],[s*.841,1.036,-2.333],.052,0xd7d3bc);
    f.box(s*.694,.836,-2.456,.197,.086,.043,0xdbd7ca);}
  f.egg(0,2.368,.155,.48,.090,.46,edge);
  f.box(0,1.725,-1.068,.056,.546,.051,0x495347,-.22);
}
export function tiltUnimog(f,row){
  unimog(f,row);const [w,l,h]=row.size,front=-l*.004,end=l*.484,low=h*.630,eave=h*.927,top=h*.963,x=w*.478;
  const cross=z=>[[-x,low,z],[-x,eave,z],[-x*.78,top,z],[0,top+.026,z],[x*.78,top,z],[x,eave,z],[x,low,z]];
  const steps=5;
  for(let i=0;i<steps;i++){const za=front+(end-front)*i/steps,zb=front+(end-front)*(i+1)/steps;
    const a=cross(za),b=cross(zb),m=cross((za+zb)/2).map(([xx,y,z])=>[xx*.983,y-.024,z]);
    for(let k=0;k<a.length-1;k++){panel(f,[a[k],a[k+1],m[k+1],m[k]],0x747968);panel(f,[m[k],m[k+1],b[k+1],b[k]],0x737866);}
    if(i===steps-1)panel(f,b,0x6d7361);if(i===0)panel(f,a,0x686e5e);
    for(const s of sides){f.rod([s*x,eave,za],[s*x,low+.017,za+.012],.015,0x676c5e);
      seam(f,[[s*x,low+.054,za+.031],[s*(x+.014),low-.105,za+.065],[s*x,low+.032,za+.128]],.009,0x514f42);}}
  for(const s of sides)f.box(s*x*.999,h*.842,(front+end)*.50,.038,.128,l*.107,0x545e50);
}
export function leopardOne(f,{size:[w,l,h]}){
  const body=l*.734,z=-.025*body,top=h*.525;
  running(f,w*.955,body*.975,0,.337,7);
  panelBody(f,w*.91,-body*.491,body*.488,h*.261,top,top,body*.147,.121,olive);
  for(const s of sides){
    f.box(s*w*.447,h*.423,0,w*.111,.115,body*.96,edge);
    for(let k=0;k<4;k++)f.box(s*w*.454,h*.416,body*(.02+k*.106),w*.117,.184,body*.095,olive);}
  // Rounded cast sides, low asymmetric bustle and curved shoulders of the museum vehicle.
  f.hull([[-.5,.23,.642,.095],[-.408,.322,.689,.147],[-.241,.384,.724,.177],[-.04,.389,.728,.18],[.19,.372,.713,.165],[.365,.304,.697,.137],[.478,.231,.689,.112]].map(([nz,x,y,ry])=>[z+nz*body*.52,x*w,h*y,h*ry]),olive,20);
  f.egg(0,h*.687,z-body*.206,w*.364,h*.268,body*.151,edge);
  f.rod([0,h*.701,z-body*.214],[0,h*.718,-l*.634],.102,olive,.074);
  f.rod([0,h*.709,-l*.424],[0,h*.711,-l*.461],.118,edge);
  for(const s of sides){
    const x=s*w*.348;
    for(const tt of [-.88,-.60,-.29,.02,.33,.62,.89])f.rod([x,h*.72,z+tt],[x,h*.89,z+tt],.024,edge);
    seam(f,[[x,h*.738,z-.97],[s*w*.396,h*.748,z-.41],[s*w*.383,h*.761,z+.61],[s*w*.261,h*.754,z+1.12]],.028,edge);
    seam(f,[[x,h*.89,z-.88],[x,h*.904,z-.29],[x*.99,h*.89,z+.62],[x*.89,h*.875,z+.98]],.028,edge);
    f.rod([s*w*.183,h*.864,z+.13],[s*w*.183,h*.929,z+.13],.208,edge);
    f.box(s*w*.176,h*.942,z+.107,.241,.062,.198,steel);
    for(let k=0;k<6;k++)f.box(s*w*.196,top+.035,body*(.253+k*.034),w*.25,.052,.055,edge);}
  for(let j=0;j<5;j++)f.box(w*(-.20+.10*j),h*.78,z+body*.239,.039,.251,.098,edge);
  f.box(0,h*.735,z+body*.239,w*.54,.046,.121,edge);
}
function speckle(f,inks){
 // Slight, irregular cloth patches follow each joint rather than floating decals.
 const parts=f.parts.slice(),selected=new Set(["armL","armR","thighL","thighR","shinL","shinR","torso"]);
 for(const geo of parts){if(!selected.has(geo.userData.joint))continue;
   const xyz=geo.attributes.position,col=geo.attributes.color;if(xyz.count<40)continue;
   for(let i=0;i<xyz.count;i+=3){const x=xyz.getX(i),y=xyz.getY(i),z=xyz.getZ(i);if(y<.17||y>1.42)continue;
     const seed=Math.sin(x*93+y*22+z*49)+Math.sin(x*42+z*54-y*52);
     if(seed<.72)continue;const c=inks[seed>1.43?1:0];
     for(let j=i;j<i+3;j++)col.setXYZ(j,c[0],c[1],c[2]);}}
}
export function staff(f,{id}){
  const deck=id==="deck",guard=id==="palastwache",col=deck?0x34485d:guard?0x637354:0x69745d;
  figure(f,{family:deck||guard?"uniform":"pilot",headwear:"bare",fieldEquipment:false,suitColour:col});
  f.joint="head";
  if(deck||guard){
    f.egg(-.017,1.693,.002,.292,.116,.28,deck?0x27333d:0x343934);
    f.box(-.073,1.686,-.115,.035,.042,.017,0xa19362);
  }else{f.egg(0,1.675,.019,.249,.10,.240,0x73685b);f.egg(0,1.531,-.104,.190,.066,.091,0x807466);}
  f.joint="torso";
  if(deck||guard){
    speckle(f,deck?[[.048,.090,.134],[.082,.126,.171]]:[[.152,.086,.057],[.073,.091,.053]]);
    const tones=deck?[0x587486,0x273a50,0x4d6176]:[0x76544a,0x435745,0x8a8260];
    for(const s of sides){
      for(let j=0;j<16;j++){const cy=1.030+(j%8)*.043,dir=j<8?-1:1,x=s*(.042+.025*((j*5)%6)),y=cy,z=dir*(.170-.037*Math.abs(cy-1.22));
        panel(f,[[x-.017,y,z],[x+.010,y+.012,z],[x+.029,y+.012,z],[x+.033,y+.030,z],[x+.005,y+.032,z],[x-.013,y+.021,z]],tones[(j+s+3)%3]);}
      for(let j=0;j<14;j++){
        const cy=.222+j*.044,r=cy<.53?.096:.106,x=s*(cy<.53?.118:.107),z=s*.041;
        const theta=(j*2.34+s*.44),point=(a,y)=>[x+Math.cos(a)*r,y,z+Math.sin(a)*r];
        panel(f,[point(theta-.38,cy),point(theta+.13,cy+.008),point(theta+.47,cy+.022),point(theta+.38,cy+.040),point(theta-.30,cy+.032)],tones[(j+2)%3]);}
    }
  }
  if(guard){
    f.box(0,.984,0,.461,.080,.329,0xd3d0be);
    seam(f,[[-.17,1.397,-.075],[-.065,1.273,-.167],[.129,1.035,-.160]],.031,0xe0ddcf);
    for(const s of sides)f.egg(s*.265,.979,-.114,.109,.137,.124,0xdadacb);
  }else{
    for(const s of sides){f.box(s*.112,1.286,-.164,.128,.083,.018,deck?0x3f5060:0x69735b);
      f.box(s*.112,1.309,-.175,.119,.016,.012,deck?0x384959:0x53674d);}
    f.rod([0,1.012,-.158],[0,1.38,-.140],.009,deck?0x576067:0x464e43);
    if(!deck){
      f.egg(-.124,1.288,-.169,.082,.092,.013,0xa78a58);
      f.box(.112,1.292,-.175,.106,.054,.014,0x4d7753);
      f.joint="armR";f.egg(.314,1.271,.012,.032,.082,.078,0x7192a5);}}
  f.joint="torso";
}
