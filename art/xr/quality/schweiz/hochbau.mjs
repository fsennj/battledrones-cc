import {Shape,ExtrudeGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const both=[-1,1],rose=0xad7562,white=0xe0d8c6,stone=0xb3aa94,timber=0x65504a,roof=0x736359,glass=0x475e66;
function elevation(f,x,z,points,depth,ink){
  const shape=new Shape();points.forEach(([px,py],i)=>i?shape.lineTo(px,py):shape.moveTo(px,py));shape.closePath();
  f.part(new ExtrudeGeometry(shape,{depth,bevelEnabled:false}),ink,x,0,z-depth/2);
}
function gable(f,x,z,w,d,eave,rise,wall,tiles){
  elevation(f,x,z,[[-w/2,eave],[0,eave+rise],[w/2,eave]],d,wall);
  const a=Math.atan2(rise,w/2),span=Math.hypot(w/2,rise);
  for(const s of both)f.box(x+s*w/4,eave+rise/2,z,span+.28,.14,d+.42,tiles,0,0,-s*a);
}
function opening(f,x,y,z,w,h,side=false){
  const start=f.parts.length;
  f.box(0,0,0,w+.12,h+.12,.105,stone);f.box(0,0,-.071,w,h,.043,glass);
  f.box(0,0,-.10,.058,h,.035,white);f.box(0,h*.14,-.10,w,.052,.035,white);
  f.box(0,-h*.52,-.04,w+.21,.097,.18,stone);
  if(side){for(const p of f.parts.slice(start))p.rotateY(x<0?Math.PI/2:-Math.PI/2).translate(x,y,z);}
  else for(const p of f.parts.slice(start))p.rotateY(z>0?Math.PI:0).translate(x,y,z);
}
export function archive(f){
  // A steep front gable stepped at each floor frames the central loading opening.
  const w=19.8,d=17.4,eave=14.1;f.box(0,eave/2,0,w,eave,d,0xc69768);f.box(0,1.94,0,w+.12,3.88,d+.12,0xd7d3c7);
  const contour=[[-9.91,14.1],[-8.37,15.77],[-7.91,15.77],[-7.91,16.12],[-5.34,18.79],[-4.98,18.79],[-4.98,19.1],[-2.81,21.06],[2.81,21.06],[4.98,19.1],[4.98,18.79],[5.34,18.79],[7.91,16.12],[7.91,15.77],[8.37,15.77],[9.91,14.1]];
  elevation(f,0,0,contour,d,0xc69768);
  for(const s of both){
    const pts=contour.slice(0,9);
    for(let i=1;i<pts.length;i++){
      const [a,y]=pts[i-1],[b,v]=pts[i];panel(f,[[s*a,y+.10,-d/2-.20],[s*b,v+.10,-d/2-.20],[s*b,v+.10,d/2+.20],[s*a,y+.10,d/2+.20]],roof);
    }
    const z=s*(d/2+.07);
    for(const x of [-7.93,-5.45,-2.05,2.14,5.47,7.99]){
      const door=Math.abs(x)>4&&Math.abs(x)<6,r=door?1.13:.77,cy=door?1.91:2.16;
      const arc=Array.from({length:15},(_,j)=>[x+r*Math.cos(j*Math.PI/14),cy+r*Math.sin(j*Math.PI/14)]);
      elevation(f,0,z+s*.08,[[x+r,door?.12:1.04],...arc,[x-r,door?.12:1.04]],.11,door?0x476253:glass);
      seam(f,arc.map(([px,py])=>[px,py,z+s*.16]),.125,stone);
    }
    for(const [y,n,spread] of [[5.50,7,17.00],[9.28,7,16.98],[13.17,6,16.58],[16.16,4,10.48],[18.80,3,5.26]]){
      for(let j=0;j<n;j++){const x=(j/(n-1)-.5)*spread;if(y===13.17&&Math.abs(x)<3)continue;opening(f,x,y,z,1.09,1.41);}
    }
    elevation(f,0,z+s*.07,[[-.70,12.19],[-.65,13.43],[0,14.07],[.65,13.43],[.70,12.19]],.15,0x443c32);
    for(const y of [3.97,7.39,11.14,14.95])f.box(0,y,z,w-.19,.11,.14,stone);
    for(const zOff of [-6.54,-3.36,0,3.38,6.56])for(const y of [2.26,5.49,9.26,13.14])opening(f,s*w*.50,y,zOff,1.14,1.42,true);
  }
  f.box(0,21.08,0,5.78,.13,d+.35,roof);
}
export function barracks(f){
  const w=30,d=11.2,h=9.18;f.box(0,h/2,0,w,h,d,white);f.box(0,1.20,0,w+.06,2.40,d+.06,stone);
  const start=f.parts.length;gable(f,0,0,d,w,h,6.11,white,roof);for(const p of f.parts.slice(start))p.rotateY(Math.PI/2);
  for(const s of both){
    const z=s*(d/2+.056);
    for(let j=0;j<=16;j++){const x=-14.84+j*1.855;f.box(x,5.83,z,.131,6.73,.14,timber);
      if(j<16){for(const y of [3.72,6.93])f.rod([x,y-1.11,z+s*.018],[x+1.79,y+1.11,z+s*.018],.078,timber);
        if(j%2===0)for(const y of [3.88,6.97])opening(f,x+.89,y,z+s*.086,1.01,1.32);}
    }
    for(const y of [2.49,5.45,8.94])f.box(0,y,z,w,.16,.17,timber);
    for(let j=0;j<10;j++)opening(f,-13.44+j*2.99,1.41,z+.016*s,1.05,1.15);
    const x=s*(w/2+.06);
    for(let k=-4;k<=4;k++){const zz=k*1.25,top=h+6.05*(1-Math.abs(zz)/(d*.5));
      f.box(x,(top+2.52)/2,zz,.17,top-2.52,.13,timber);
      if(k%2===0)for(const yy of [3.90,6.91,10.56,12.70])if(yy+.74<top)opening(f,x+s*.096,yy,zz,.79,1.19,true);
    }
    for(const y of [2.5,5.45,8.98,10.84,12.81]){
      const length=y<h?d:d*(1-(y-h)/6.11);f.box(x,y,0,.19,.16,length,timber);
    }
    for(const end of both)f.rod([x,h-.04,end*d/2],[x,h+5.98,0],.111,timber);
    for(const dx of [-8.67,1.85,10.94]){
      f.box(dx,10.26,s*3.47,1.91,1.40,1.61,white);
      gable(f,dx,s*3.47,2.03,1.85,10.96,.97,white,roof);
      opening(f,dx,10.40,s*4.32,.82,.86);
    }
  }
}
export function alpineHut(f){
  for(const [x,z,w,d,eave,rise,ink] of [[-5.31,.53,5.41,6.35,3.15,2.76,0x9d917b],[.11,1.07,5.35,5.38,2.69,1.50,white],[5.35,-.53,5.88,6.42,3.23,1.94,0xd5cdbc]]){
    f.box(x,eave/2,z,w,eave,d,ink);gable(f,x,z,w,d,eave,rise,ink,roof);
    for(const s of both){
      const zz=z+s*(d/2+.06);
      for(const off of [-.30,.30])opening(f,x+off*w,eave*.63,zz,.78,.91);
      opening(f,x,eave+.42,zz,.68,.67);
    }
    f.box(x+.26,.90,z-d/2-.08,.88,1.80,.12,0x665748);
    f.box(x+1.11,eave+rise*.78,z+.76,.43,1.20,.50,stone);
  }
}
export function clinic(f){
  const cream=0xe1d8bb,w=14.0,d=8.6;
  f.box(0,1.97,0,w,3.94,d,cream);f.box(0,3.95,0,w+.08,.14,d+.10,stone);
  const z=-d/2-.05;
  f.box(1.40,1.57,z,8.05,3.13,.14,0x535147);
  f.box(2.44,1.43,z-.13,5.61,2.87,.15,0x957457);
  for(let k=0;k<57;k++)f.box(-.28+k*.098,1.45,z-.224,.030,2.84,.045,0x70583f);
  for(const x of [-1.77,-.88,5.09]){f.box(x,1.35,z-.13,.77,2.59,.094,glass);f.box(x,1.32,z-.19,.79,.05,.034,stone);}
  f.box(1.41,3.15,z-.055,8.12,.132,.30,0x67675f);
  for(const s of both){for(const zz of [-2.49,.22,2.96])opening(f,s*w*.502,1.96,zz,1.34,.93,true);}
}
