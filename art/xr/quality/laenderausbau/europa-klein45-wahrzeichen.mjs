import {andorranHouse,macedonium,guaita,wignacourt,vaticanObelisk,mosta,paphos} from "./europa-klein45-denkmalprofile.mjs";
import {Shape,Path,ExtrudeGeometry,CylinderGeometry} from "three";
import {arch,ring,gable,sides,light,dark,metal} from "./europa-klein45-form.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";

const limestone=0xb7aa92,slate=0x65676a,brick=0x9e6856,terracotta=0x986550;
function towerSection(f,x,y,z,rad,h,ink,n=8,top=rad){
  f.part(new CylinderGeometry(top,rad,h,n),ink,x,y+h/2,z);
}
function roundWindow(f,x,y,z,w,h,ink){
  f.box(x,y+h*.36,z,w,h*.72,.07,ink);
  f.rod([x,y+h*.69,z],[x,y+h*.69,z-.05],w*.50,ink);
  arch(f,x,y+h*.69,z-.069,w*.53,w*.14,.14,limestone);
}
function belfry(f,x,y,z,w,h,c){
  f.box(x,y+h/2,z,w,h,w,c);f.box(x,y+h-.10,z,w*1.11,.22,w*1.11,c);
  for(const s of sides){
    for(const level of [.47,.75])for(const t of [-.23,.23]){
      const first=f.parts.length;roundWindow(f,t*w,y+h*level,-w*.514,w*.29,h*.15,dark);
      for(const p of f.parts.slice(first))p.rotateY(s<0?0:Math.PI/2).translate(x,0,z);
    }
  }
  towerSection(f,x,y+h,z,w*.79,h*.12,slate,4,.06);
}
function ribbedDome(f,x,y,z,r,h,c,barrel=true,lantern=false){
  if(barrel){towerSection(f,x,y,z,r*.93,h*.36,c,24);
    for(let j=0;j<14;j++){const a=j*Math.PI/7;const first=f.parts.length;
      roundWindow(f,0,y+.055,-r*.92,r*.23,h*.23,dark);
      for(const p of f.parts.slice(first))p.rotateY(a).translate(x,0,z);
    }}
  const base=barrel?y+h*.36:y,dh=barrel?h*.57:h*.9;
  const levels=[[0,1],[.18,.987],[.40,.91],[.61,.754],[.79,.525],[.93,.265],[1,.157]];
  for(let i=1;i<levels.length;i++){
    const [a,ra]=levels[i-1],[b,rb]=levels[i];towerSection(f,x,base+a*dh,z,r*ra,(b-a)*dh,c,24,r*rb);
    for(let j=0;j<12;j++){const angle=j*Math.PI/6;f.rod([x+r*ra*Math.sin(angle),base+a*dh,z+r*ra*Math.cos(angle)],[x+r*rb*Math.sin(angle),base+b*dh,z+r*rb*Math.cos(angle)],r*.023,light);}
  }
  if(lantern){const top=base+dh; towerSection(f,x,top,z,r*.167,h*.037,c,20);
    for(let j=0;j<8;j++){const a=j*Math.PI/4,px=x+r*.113*Math.sin(a),pz=z+r*.113*Math.cos(a);f.rod([px,top+h*.035,pz],[px,top+h*.19,pz],r*.027,light);}
    towerSection(f,x,top+h*.18,z,r*.154,h*.045,c,16);towerSection(f,x,top+h*.225,z,r*.14,h*.08,c,16,.035);f.egg(x,top+h*.320,z,.16,.16,.16,0xbda25a);f.box(x,top+h*.362,z,.04,h*.085,.04,light);f.box(x,top+h*.375,z,.17,.04,.04,light);return;
  }
  towerSection(f,x,base+dh,z,r*.144,h*.14,c,12);towerSection(f,x,base+dh+h*.14,z,r*.175,h*.072,c,12,.035);
}
function choir(f,z,w,l,h,c){
  f.box(0,h*.5,z,w,h,l,c);gable(f,0,h,z,w*1.025,l*1.025,h*.30,terracotta);
}
function byzantine(f,r){
  const broad=r.id==="gracanica",c=broad?0xb59a7d:0xb79780;
  choir(f,.4,3.4,8.6,2.9,c);f.box(0,2.2,.95,6.65,3.1,3.1,c);
  for(const s of sides){gable(f,s*2.2,3.75,.94,2.75,3.18,1.24,terracotta);
    towerSection(f,s*1.13,.02,3.74,.86,2.42,c);towerSection(f,s*1.13,2.44,3.74,.93,.70,terracotta,10,.06);}
  if(broad){
    for(const x of [-1.86,0,1.86]){
      const z=-3.57;f.box(x,1.52,z,1.9,3.05,2.67,c);gable(f,x,3.03,z,1.97,2.76,.89,terracotta);
      roundWindow(f,x,.16,-4.93,1.06,2.31,dark);
    }
    for(const s of sides)for(const e of sides)ribbedDome(f,s*1.52,3.52,.39+e*1.84,.80,1.65,terracotta,false);
  }else{f.box(0,1.28,-3.8,4.92,2.55,2.12,c);gable(f,0,2.55,-3.8,5,2.21,.81,terracotta);}
  if(!broad){
    for(let i=0;i<6;i++){
      const y=.40+i*.342;f.box(0,y,-4.871,4.88,.052,.045,brick);
      for(const s of sides){f.box(s*2.47,y,-3.79,.041,.051,2.09,brick);f.box(s*3.338,y+.53,.95,.046,.055,3.04,brick);}
    }
    roundWindow(f,0,0,-4.91,.83,1.53,dark);
    for(const s of sides)roundWindow(f,s*1.51,.76,-4.91,.36,.72,dark);
  }
  const bottom=3.42;towerSection(f,0,bottom,.62,1.48,1.48,c);
  for(let j=0;j<8;j++){const a=j*Math.PI/4;const first=f.parts.length;roundWindow(f,0,3.76,-1.39,.39,.92,dark);
    for(const p of f.parts.slice(first))p.rotateY(a).translate(0,0,.62);}
  ribbedDome(f,0,4.9,.62,1.63,1.42,terracotta,false);
  for(const s of sides)for(let j=-2;j<=2;j++){
    f.box(s*1.713,1.25,j*1.12,.05,.82,.21,dark);
    f.box(s*1.72,2.65,j*1.12,.066,.073,.79,brick);
  }
}
function saintPeter(f){
  const stone=0xb9ab95;
  f.box(0,1.46,.55,7,2.92,7.35,stone);
  for(const s of sides){f.box(s*3.50,1.07,.55,2,2.15,3.9,stone);ribbedDome(f,s*3.53,2.16,.55,1.28,1.6,slate);}
  towerSection(f,0,2.85,.55,3.17,.34,stone,24);
  ribbedDome(f,0,3.13,.55,2.98,5.82,0x99958e,true,true);
  for(let i=-4;i<=4;i++){
    const x=i*.823;f.rod([x,.19,-3.53],[x,2.50,-3.53],.145,light);
    f.box(x,2.59,-3.53,.44,.20,.52,stone);
  }
  f.box(0,2.81,-3.4,7.7,.33,.81,stone);gable(f,0,2.96,-3.38,3.3,.89,.73,stone);
}
function sanctDevote(f,r){
  const c=0x928777;
  f.box(0,1.46,0,4.2,2.9,8.2,c);gable(f,0,2.90,0,4.55,8.48,1.77,slate);
  for(const s of sides){f.rod([s*1.97,0,-5.61],[s*1.97,2.12,-5.61],.16,c);}
  gable(f,0,1.99,-4.66,4.76,2.23,1.14,slate);
  roundWindow(f,0,.02,-4.131,1.02,2.11,dark);
  for(const s of sides)for(const z of [-2,1.5])f.box(s*2.105,1.94,z,.055,.66,.25,dark);
  const apsis=4.12;
  towerSection(f,0,0,apsis,1.70,2.10,c,20);towerSection(f,0,2.10,apsis,1.79,.91,slate,20,.13);
  belfry(f,-2.49,0,1.57,1.74,6.66,c);
  for(const y of [2.50,4.61,5.67])for(const x of (y<3?[0]:[-.29,.29])){
    f.box(-2.49+x,y,.686,y<3?.41:.33,.63,.045,dark);f.rod([-2.49+x,y+.305,.686],[-2.49+x,y+.305,.652],y<3?.205:.165,dark);
  }
}
function monacoFacade(f){
  const c=0xbfb9a9,edge=0xddd4c1;
  f.box(0,2.43,.44,6.8,4.86,10,c);gable(f,0,4.86,.44,6.98,10.25,1.40,slate);
  f.box(0,3.06,-4.66,7.31,6.12,.69,c);gable(f,0,6.12,-4.66,7.45,.76,1.75,edge);
  f.box(0,3.66,-5.09,2.59,7.32,.41,edge);gable(f,0,7.32,-5.09,2.8,.52,.77,edge);
  for(const [x,w,h] of [[-2.20,1.2,2.21],[0,1.44,2.66],[2.20,1.2,2.21]]){
    roundWindow(f,x,0,-5.36,w,h,dark);
    for(const s of sides){f.rod([x+s*w*.62,.05,-5.48],[x+s*w*.62,h*.71,-5.48],.117,edge);}
  }
  for(let j=-3;j<=3;j++)roundWindow(f,j*.89,3.24,-5.34,.47,.95,dark);
  ring(f,0,5.53,-5.346,.63,.10,edge);f.rod([0,5.53,-5.30],[0,5.53,-5.38],.53,glassBlue);
  for(let j=0;j<6;j++){const a=j*Math.PI/6;f.rod([.52*Math.sin(a),5.53+.52*Math.cos(a),-5.391],[-.52*Math.sin(a),5.53-.52*Math.cos(a),-5.391],.029,edge);}
  for(const s of sides)for(let j=0;j<5;j++){f.box(s*3.45,1.45,-3.28+j*1.80,.24,2.9,.31,c);
    f.box(s*3.414,2.91,-2.6+j*1.70,.055,.77,.37,dark);}
}
const glassBlue=0x586c72;
function kolossi(f){
  const c=0xb4a68f;
  f.box(0,3.92,0,6.55,7.84,6.55,c);
  for(const y of [2.35,4.92])f.box(0,y,0,6.64,.12,6.64,0xada18a);
  for(const s of sides){
    for(let j=0;j<=8;j++){
      const x=-3.02+j*.75;f.box(x,7.98,s*3.16,.44,.40,.28,c);f.box(s*3.16,7.98,x,.28,.40,.44,c);
    }
    for(const y of [2.73,5.13]){roundWindow(f,s*1.45,y,-3.29,.44,.78,dark);f.box(s*3.286,y+.25,.8,.04,.56,.22,dark);}
  }
  for(let j=0;j<8;j++)f.box(-.91,.18+j*.15,-4.8+j*.21,1.06,.33+j*.30,.36,c);
  roundWindow(f,-.91,1.89,-3.30,.77,1.20,dark);
  f.box(.33,7.48,-3.52,1.38,.46,.69,c);for(const dx of [-.46,-.15,.15,.46])f.box(.33+dx,7.12,-3.45,.17,.39,.47,c);
}
function prizren(f){
  const start=-6.09,end=6.08,depth=1.61,top=x=>3.23-.214*Math.sqrt(x*x+.14);
  const contour=new Shape();
  contour.moveTo(start,0);contour.lineTo(start,top(start));
  for(let j=1;j<=64;j++){const x=start+(end-start)*j/64;contour.lineTo(x,top(x));}
  contour.lineTo(end,0);
  const spans=[[4.98,.84,.17],[-.10,3.58,.18],[-5.00,.80,.21]];
  for(const [x,r,foot] of spans){
    contour.lineTo(x+r,0);contour.lineTo(x+r,foot);contour.absellipse(x,foot,r,r===3.58?2.84:r,0,Math.PI,false,0);
    contour.lineTo(x-r,0);
  }
  contour.closePath();
  for(const x of [-3.99,3.78]){
    const hole=new Path(),rad=.285,y=1.22;
    hole.moveTo(x-rad,.71);hole.lineTo(x+rad,.71);hole.lineTo(x+rad,y);hole.absarc(x,y,rad,0,Math.PI,false);hole.closePath();contour.holes.push(hole);
  }
  f.part(new ExtrudeGeometry(contour,{depth,bevelEnabled:false,curveSegments:20}),0xad9e89,0,0,-depth/2);
  for(const s of sides){
    for(const [x,r,y] of spans){
      const first=f.parts.length;arch(f,0,0,s*(depth*.5+.01),r+.065,.13,.13,0xc9baa1);
      for(const part of f.parts.slice(first))part.scale(1,r===3.58?2.84/3.58:1,1).translate(x,y,0);
    }
    for(let j=0;j<24;j++){
      const a=start+(end-start)*j/24,b=start+(end-start)*(j+1)/24,za=s*.83,zi=s*.75;
      panel(f,[[a,top(a)-.02,za],[b,top(b)-.02,za],[b,top(b)+.23,za],[a,top(a)+.23,za]],0xbeb39f);
      panel(f,[[a,top(a)+.23,za],[b,top(b)+.23,za],[b,top(b)+.23,zi],[a,top(a)+.23,zi]],0xcabea8);
      panel(f,[[a,top(a)-.02,zi],[a,top(a)+.23,zi],[b,top(b)+.23,zi],[b,top(b)-.02,zi]],0xbeb39f);
    }
  }
  for(const p of f.parts)p.rotateY(Math.PI/2);
}

function bridge(f,r){
  const stone=0xb5a996,archR=r.id==="prizren"?[1.29,2.55,1.36]:[1.63,1.63,1.63,1.63,1.63],gap=.59,depth=1.60;
  let left=-archR.reduce((a,b)=>a+b,0)-gap*(archR.length-1)/2;
  for(const rad of archR){
    const center=left+rad,foot=r.id==="prizren"?.4:1.96;
    for(let j=0;j<14;j++){
      const aa=j*Math.PI/14,ab=(j+1)*Math.PI/14;
      const x0=center+rad*Math.cos(aa),y0=foot+rad*Math.sin(aa),x1=center+rad*Math.cos(ab),y1=foot+rad*Math.sin(ab);
      const top=x=>r.id==="prizren"?3.36-Math.abs(x)*.211:4.44;
      for(const s of sides)panel(f,[[x0,y0,s*depth/2],[x0,top(x0),s*depth/2],[x1,top(x1),s*depth/2],[x1,y1,s*depth/2]],stone);
      panel(f,[[x0,y0,-depth/2],[x0,y0,depth/2],[x1,y1,depth/2],[x1,y1,-depth/2]],0x8d867a);
      panel(f,[[x0,top(x0),-depth/2],[x0,top(x0),depth/2],[x1,top(x1),depth/2],[x1,top(x1),-depth/2]],stone);
    }
    for(const s of sides)arch(f,center,foot,s*.81,rad+.06,.17,.13,limestone);
    const right=left+2*rad,top=r.id==="prizren"?3.36-Math.abs(right)*.211:4.44;
    f.box(right+gap*.5,top*.5,0,gap,top,depth,stone);
    left=right+gap;
  }
  const start=-archR.reduce((a,b)=>a+b,0)-gap*(archR.length-1)/2,top=r.id==="prizren"?3.36-Math.abs(start)*.211:4.44;
  f.box(start-gap*.5,top*.5,0,gap,top,depth,stone);
  for(const p of f.parts)p.rotateY(Math.PI/2);
}
export const landmarks={"casa-vall":andorranHouse,"casa-rull":andorranHouse,areny:andorranHouse,makedonium:macedonium,guaita,torri:wignacourt,obelisco:vaticanObelisk,mosta,paphos,"sant-joan":sanctDevote,cathedrale:monacoFacade,pietro:saintPeter,kolossi,gracanica:byzantine,kaneo:byzantine,prizren,kamares:bridge};

