import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],steel=0x798990,light=0xa3adb0,deck=0x747c77,frame=0x4a565a;
function rail(f,points,height){
  for(const dy of [height*.49,height])seam(f,points.map(([x,y,z])=>[x,y+dy,z]),.039,steel);
  for(let j=1;j<points.length;j++){
    const a=points[j-1],b=points[j],n=Math.ceil(Math.hypot(b[2]-a[2],b[0]-a[0])/1.6);
    for(let k=0;k<n;k++){
      const p=a.map((a,i)=>a+(b[i]-a)*k/n);
      f.rod(p,[p[0],p[1]+height,p[2]],.043,steel);
    }
  }
}
function boatHull(f,w,l,large){
  // The sheer line, chine and keel share stations so the deck fits the bow.
  const height=large?3.31:1.88;
  const sections=[[-.50,.006,1.24],[-.43,.49,1.13],[-.32,.84,1.03],[-.17,.98,.98],[.15,1,.91],[.40,.94,.88],[.493,.84,.87]];
  const side=(s,[z,x,h])=>[[s*x*w*.5,height*h,z*l],[s*x*w*.477,height*h*.54,z*l],[s*x*w*.35,height*h*.15,z*l],[0,.05,z*l]];
  for(const s of sides){
    const rings=sections.map(st=>side(s,st));
    for(let j=1;j<rings.length;j++){
      const a=rings[j-1],b=rings[j];
      for(let k=1;k<4;k++)panel(f,[a[k-1],b[k-1],b[k],a[k]],k===3?0x485555:large?steel:0x525e60);
      panel(f,[a[0],b[0],[0,b[0][1],b[0][2]],[0,a[0][1],a[0][2]]],deck);
    }
    for(const j of [0,rings.length-1]){
      const pts=rings[j];panel(f,[...pts,[0,pts[0][1],pts[0][2]]],steel);
    }
    rail(f,rings.map(([p])=>p),large?.79:.64);
  }
  return height;
}
function wheelhouse(f,w,l,y,large){
  const front=-l*.224,rear=l*.076,hw=w*.358,top=y+(large?4.22:2.11),slope=large?.71:.37;
  f.box(0,y+.47,front+(rear-front)*.52,hw*2,.96,rear-front,light);
  f.hull([[front,hw*.80,y+1.09,.35],[front+slope,hw,y+1.76,large?1.56:.61],[rear,hw,y+1.71,large?1.53:.58]],steel,8);
  const base=top-(large?1.31:.82),endFront=front-.09;
  for(const s of sides){
    panel(f,[[s*hw*.96,base,front+slope],[s*hw*.96,base,rear],[s*hw,top,rear],[s*hw,top,endFront]],light);
    for(let i=0;i<(large?5:4);i++){
      const n=large?5:4,z=endFront+(rear-endFront)*(i+.56)/n,half=(rear-endFront)*.41/n;
      f.box(s*hw,top-(top-base)*.43,z,.079,(top-base)*.56,2*half,"glass");
    }
  }
  const face=(x,t)=>[x,base+(top-base)*t,front+slope-(slope+.09)*t-.025];
  panel(f,[face(-hw,0),face(hw,0),face(hw,1),face(-hw,1)],light);
  for(let j=0;j<5;j++){
    const x=hw*(j-2)*.382,a=x-hw*.16,b=x+hw*.16;
    panel(f,[face(a,.33),face(b,.33),face(b,.83),face(a,.83)].map(([x,y,z])=>[x,y,z-.033]),"glass");
  }
  f.box(0,top+.06,(rear+endFront)/2,hw*2.12,.16,rear-endFront+.45,steel);
  return top+.14;
}
function hullDigits(f,w,l,y,large){
  // Hull numbers on flat plates following the forward side at each scale.
  for(const s of sides){
    const start=f.parts.length,scale=large?.83:.50;
    for(const [j,char] of (large?"11":"21").split("").entries()){
      const direction=-s;
      const z=direction*(j-.5)*scale*.74;
      if(char==="1")f.box(0,0,z,.027,scale,.13*scale,"white");
      else{
        for(const yy of [-.443,0,.443])f.box(0,yy*scale,z,.027,.112*scale,.49*scale,"white");
        for(const t of sides)f.box(0,t*.22*scale,z+direction*t*scale*.20,.027,.42*scale,.10*scale,"white");
      }
    }
    for(const p of f.parts.slice(start))p.rotateY(s*.22).translate(s*w*.447,y,-l*.268);
  }
}
export function vessel(f,{id,size:[w,l,h]}){
  const large=id==="triglav",y=boatHull(f,w,l,large);
  hullDigits(f,w,l,y*.76,large);
  const bridge=wheelhouse(f,w,l,y,large),mz=l*.039,ink=large?steel:frame;
  for(const s of sides){
    f.rod([s*w*.097,bridge,mz+.41],[s*.17,h*.90,mz],large?.11:.073,ink);
    for(let i=0;i<4;i++){
      const a=i/4,b=(i+1)/4;
      f.rod([s*(w*.097*(1-a)+.17*a),bridge+(h*.90-bridge)*a,mz+.41*(1-a)],[-s*(w*.097*(1-b)+.17*b),bridge+(h*.90-bridge)*b,mz+.41*(1-b)],large?.055:.039,ink);
    }
    for(let j=0;j<(large?7:4);j++)f.egg(s*w*.37,y+.55,-l*.157+j*l*.034,.09,.31,.34,frame);
    f.box(s*w*.24,y+.83,l*.169,.77,1.24,large?2.91:1.21,ink,-.14);
  }
  f.rod([0,h*.808,mz],[0,h,mz],.067,ink);
  f.box(0,h*.91,mz,w*.44,.12,.23,frame);
  f.rod([0,y*1.03,-l*.311],[0,y*1.03+.34,-l*.311],large?.94:.52,steel);
  f.egg(0,y*1.03+.55,-l*.31,large?2.32:1.02,large?1.52:.81,large?2.61:1.14,light);
  if(large){
    for(const s of sides){
      f.egg(s*2.56,y+.53,l*.271,1.71,.93,5.81,frame);
      f.egg(s*2.56,y+.83,l*.272,1.31,.37,4.61,steel);
    }
    f.egg(0,bridge+.58,-1.58,1.20,1.18,1.20,light);
    f.box(0,y+.62,l*.348,w*.43,.91,2.09,steel);
  }else{
    rail(f,[[-1.47,bridge,-2.98],[-1.47,bridge,.49],[1.47,bridge,.49],[1.47,bridge,-2.98]],.64);
    f.box(0,bridge+.33,-1.78,1.45,.63,.46,frame);
    f.box(0,bridge+.82,-2.12,2.39,.32,.09,"glass",.18);
  }
}
