import {gable,opening} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],grey=0x676b66,wood=0x777366;
export function reachStacker(f,{size:[w,l,h]}){
  const red=0xa7443d,tyre=0x383c3a,frame=0x494d4b;
  const sections=[[-.297,.38,.31,.11],[-.254,.44,.32,.17],[.17,.48,.36,.219],[.32,.43,.355,.256],[.392,.387,.351,.237]];
  f.hull(sections.map(([z,b,y,d])=>[z*l,b*w,y*h,d*h]),red,14);
  for(const side of sides)for(const [z,r] of [[-.236,.178],[.252,.181]]){
    const x=side*w*.414;f.rod([x-side*w*.109,r*h,z*l],[x+side*w*.096,r*h,z*l],r*h,tyre);
    f.rod([x+side*w*.097,r*h,z*l],[x+side*w*.108,r*h,z*l],r*h*.58,frame);
    f.rod([x+side*w*.109,r*h,z*l],[x+side*w*.112,r*h,z*l],r*h*.30,red);}
  f.box(0,h*.418,l*.303,w*.871,h*.193,l*.136,red);
  for(const s of sides){
    const x=s*w*.311;f.box(x,h*.329,-l*.143,w*.191,h*.113,l*.234,red);
    seam(f,[[x,h*.645,l*.254],[x,h*.923,-l*.155],[x,h*.931,-l*.331]],.147,frame);
    f.rod([x*.87,h*.389,l*.105],[x*.87,h*.799,-l*.10],.118,grey);
    f.rod([x*.87,h*.667,-l*.026],[x*.87,h*.813,-l*.112],.078,0x9a9e96);}
  const x=-w*.13,z=l*.03;f.box(x,h*.439,z,w*.39,h*.106,l*.15,red);
  f.box(x,h*.615,z,w*.37,h*.262,l*.145,0x4d6369);
  for(const s of sides)for(const t of sides)f.rod([x+s*w*.195,h*.482,z+t*l*.078],[x+s*w*.184,h*.755,z+t*l*.065],.051,frame);
  f.box(x,h*.768,z,w*.434,.09,l*.181,red);
  f.box(0,h*.903,-l*.331,w*.68,.199,l*.129,frame);
  for(const zf of [-.371,-.291]){f.box(0,h*.846,l*zf,w*.994,.177,.156,frame);
    for(const s of sides)f.box(s*w*.46,h*.799,l*zf,.16,.244,.197,frame);}
}
export function watersideYard(f,{size:[w,l,h]}){
  // The Zuiderzee photograph shows adjoining working ranges with different ridge heights at the quay.
  for(const [xc,zc,tw,dl,eave,rise,col,roof] of [
    [-.336,.025,.311,.904,.541,.404,0xaaa796,0x6d706d],
    [-.045,.008,.253,.888,.375,.274,0x6e6e60,0x6b665b],
    [.156,-.020,.185,.647,.476,.342,0x959285,0x777872],
    [.371,-.009,.221,.790,.559,.397,0xb5af9e,0x707169]]){
    const x=xc*w,z=zc*l,b=tw*w,d=l*dl,e=eave*h,near=z-d/2;
    f.box(x,e/2,z,b,e,d,col);gable(f,x,z,b,d,e,h*rise,roof,col);
    const boards=Math.round(b/.24);
    for(let j=1;j<boards;j++)f.box(x-b*.5+j*b/boards,e*.495,near-.031,.024,e*.989,.039,wood);
    const doorway=xc<0?b*.37:b*.50;
    f.box(x-.045*b,e*.38,near-.059,doorway,e*.75,.072,0x555c55);
    for(const s of sides)f.box(x-.045*b+s*doorway*.49,e*.38,near-.109,.071,e*.77,.078,wood);
    f.box(x-.045*b,e*.749,near-.112,doorway+.12,.093,.079,grey);
    opening(f,x,e+h*rise*.31,near-.08,b*.171,h*rise*.287);
    const side=xc<0?-1:1;
    for(const k of [-.303,-.093,.123,.32])opening(f,x+side*b*.506,e*.514,z+d*k,b*.198,e*.335,-side*Math.PI/2);
  }
  for(let j=0;j<8;j++){const x=w*(-.47+j*.134);f.rod([x,.012,-l*.493],[x,.47,-l*.493],.088,wood);}
  f.box(0,.38,-l*.472,w*.981,.17,l*.051,0x8f8574);
}

export function islandGable(f,{size:[w,d,h]}){
  const e=h*.53,trim=0xe6e3d5,clad=0x343a36,green=0x2c6551;
  f.box(0,e*.5,0,w,e,d,clad);gable(f,0,0,w*.984,d*.95,e,h*.429,0x936651,clad);
  for(const s of sides){
    const z=s*(d*.503+.099),top=h*.974;
    panel(f,[[-w*.493,e,z],[w*.493,e,z],[0,top,z]],clad);
    for(let j=1;j<14;j++)f.box(0,e*j/14,z,w*.982,.036,.051,0x85877c);
    for(const t of sides){
      const outline=[];
      for(let j=0;j<=42;j++){const k=j/42,outX=w*.505*k,y=top-(top-e)*k;
        const innerX=outX-w*.05*(.52+.48*Math.cos(2*Math.PI*k*7));
        outline.push({outer:[t*outX,y,z+s*.051],inner:[t*innerX,y-h*.081,z+s*.051]});}
      for(let j=1;j<outline.length;j++){const a=outline[j-1],b=outline[j];panel(f,[a.outer,b.outer,b.inner,a.inner],trim);}
    }
    f.rod([0,top-.11*h,z],[0,h,z],.062,trim,.028);
    const near=z+s*.15,window=(x,y,width,height)=>{
      f.box(x,y,near,width+.17,height+.17,.077,trim);f.box(x,y,near+s*.062,width,height,.051,0x48575a);
      for(const dx of [-.31,0,.31])f.box(x+width*dx,y,near+s*.099,.037,height,.051,trim);
      for(const dy of [-.249,.237])f.box(x,y+height*dy,near+s*.099,width,.038,.051,trim);};
    window(-s*.115*w,e*.52,w*.244,e*.55);
    for(const t of sides){const x=s*(-.115+t*.212)*w;f.box(x,e*.52,near,w*.142,e*.582,.081,green);
      f.box(x,e*.52,near+s*.058,w*.099,e*.471,.039,trim);}
    window(0,h*.731,w*.192,h*.119);
    f.box(s*w*.301,e*.357,near,w*.163,e*.688,.102,trim);f.box(s*w*.301,e*.34,near+s*.063,w*.135,e*.620,.067,green);
    for(let j=0;j<4;j++)opening(f,s*w*.504,e*.53,d*(-.34+j*.213),w*.143,e*.407,-s*Math.PI/2);
  }
}
