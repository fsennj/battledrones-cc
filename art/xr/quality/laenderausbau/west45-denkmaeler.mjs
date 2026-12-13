import {BufferGeometry,CylinderGeometry,Float32BufferAttribute} from "three";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {crossSection} from "../tschechien/standort.mjs";

const brick=0xb79a73,lightBrick=0xc5a77e,edge=0x8f734f,iron=0x505851;
const timber=0x65503f,cream=0xe1d9c4,red=0x9d564b,shingle=0x686965;

function arch(x,sill,width,spring,n=12){
  const r=width*.5,p=[[x-r,sill],[x+r,sill]];
  for(let i=0;i<=n;i++){const a=i*Math.PI/n;p.push([x+r*Math.cos(a),spring+r*Math.sin(a)]);}
  return p;
}

export function rundetaarn(f,{size:[w]}){
  const radius=7.68,top=34.17,h=top/.885;
  const disc=(y,r,d,ink)=>f.part(new CylinderGeometry(r,r,d,56),ink,0,y,0);
  disc(top/2,radius,top,brick);
  disc(.18,radius*1.014,.36,edge);
  for(let col=0;col<8;col++){
    const a=col*Math.PI/4;
    const face=(x,y,lift=0)=>[Math.cos(a)*x+Math.sin(a)*(radius+lift),y,-Math.sin(a)*x+Math.cos(a)*(radius+lift)];
    const place=(a,b,y,z,lift,ink)=>panel(f,[[a,y],[b,y],[b,z],[a,z]].map(([u,v])=>face(u,v,lift)),ink);
    const fill=(shape,lift,ink)=>panel(f,shape.map(([x,y])=>face(x,y,lift)),ink);
    const span=w*.154,base=h*.115;
    for(let row=0;row<7;row++){
      const sill=base+row*h*.110+h*(col%2)*.021;
      if(col===4&&row<2)continue;
      const ww=row===6?span*.92:span, spring=sill+h*.033;
      // Two raised masonry reveals surround a single recess; the two glazed lights sit below it.
      fill(arch(0,sill-.035,ww*1.13,spring),.036,edge);
      fill(arch(0,sill,ww*1.04,spring),.050,lightBrick);
      fill(arch(0,sill,ww*.94,spring),.062,edge);
      fill(arch(0,sill,ww*.86,spring),.078,brick);
      for(const s of [-1,1]){
        const x=s*ww*.194,ww2=ww*.295,sp=sill+h*.021;
        fill(arch(x,sill+.025,ww2,sp),.092,iron);
        place(x-.028,x+.028,sill+.024,sp+ww2*.46,.107,0x8a8470);
        place(x-ww2*.48,x+ww2*.48,sill+h*.012,sill+h*.014,.108,0x8a8470);
      }
      fill(arch(0,spring+h*.008,ww*.18,spring+h*.009),.091,edge);
      const b=face(0,sill-.04,.092);f.box(...b,ww*1.19,.092,.23,0x8a7657,0,a);
    }
    const aa=a+Math.PI/8,project=(r,y)=>[Math.sin(aa)*r,y,Math.cos(aa)*r];
    f.box(...project(radius-.04,top*.5),w*.067,top,.23,lightBrick,0,aa);
    for(const t of [.22,.46,.70])f.box(...project(radius+.09,top*t),.085,.84,.045,edge,0,aa);
    if(col===4){fill(arch(0,.05,w*.219,h*.11),.028,edge);fill(arch(0,.045,w*.178,h*.108),.046,iron);
      place(-.027,.027,.05,h*.143,.061,edge);}
  }
  disc(top+.035,radius*1.025,.19,lightBrick);
  for(let j=0;j<32;j++){const a=j*Math.PI/16,rr=radius*1.005;
    f.box(Math.sin(a)*rr,top+.26,Math.cos(a)*rr,.37,.47,.39,edge,0,a);}
  disc(top+.54,radius*1.058,.18,iron);
  const rr=radius*1.038,base=top+.63;
  for(let i=0;i<48;i++){const a=i*Math.PI/24,b=(i+1)*Math.PI/24;
    const p=(t,y)=>[Math.sin(t)*rr,base+y,Math.cos(t)*rr];
    f.rod(p(a,0),p(a,.61),.041,iron);f.rod(p(a,.60),p(b,.60),.048,iron);
    if(i%2===0)f.rod(p(a,.06),p(b,.54),.027,iron);}
  const floor=34.8,drum=4.0,rad=3.0,copper=0xa56c4b;
  disc(floor+drum*.50,rad*.955,drum,0x595951);
  for(let i=0;i<16;i++){const a=i*Math.PI/8;f.box(Math.sin(a)*rad*.955,floor+1.96,Math.cos(a)*rad*.955,.085,3.84,.09,0x68675c,0,a);}
  for(const dy of [.12,2.91,3.95])disc(floor+dy,rad,.14,iron);
  // The published seven-metre observatory includes its drum and rotating hemispherical cap.
  for(let j=0;j<16;j++)for(let k=0;k<7;k++){
    const point=(a,b,offset=0)=>[(rad+offset)*Math.cos(b)*Math.sin(a),floor+drum+rad*Math.sin(b),(rad+offset)*Math.cos(b)*Math.cos(a)];
    const a=j*Math.PI/8,b=k*Math.PI/14,aa=a+Math.PI/8,bb=b+Math.PI/14;
    panel(f,[point(a,b),point(aa,b),point(aa,bb),point(a,bb)],j===0||j===15?0x8d624a:copper);
    if(k<6)f.rod(point(a,b,.011),point(a,bb,.011),.026,0x946948);
  }
}

function squareHip(f,x,z,bottom,top,lower,upper,col){
  const corner=(i,r,y)=>[x+(i===0||i===3?-r:r),y,z+(i<2?-r:r)];
  for(let i=0;i<4;i++){const j=(i+1)%4;panel(f,[corner(i,lower,bottom),corner(j,lower,bottom),corner(j,upper,top),corner(i,upper,top)],col);}
}

export function finnishBelfry(f,w,d,h){
  const z=-d*.72,half=w*.142,deck=h*.389;
  f.box(0,deck*.5,z,half*2,deck,half*2,timber);
  for(let row=0;row<14;row++){
    const y=(row+.5)*deck/14,tip=half*(row%2?1.009:1.03),wood=row%3===0?0x735944:timber;
    for(const s of [-1,1]){
      f.box(0,y,z+s*half,2*tip,deck/14*.88,.14,wood);
      f.box(s*half,y,z,.14,deck/14*.88,2*(row%2?half*1.03:half*1.008),wood);}
  }
  f.box(0,deck*.27,z-half-.095,half*.48,deck*.49,.077,0x4d4339);
  squareHip(f,0,z,deck,h*.571,half*1.15,half*.724,shingle);
  f.box(0,deck-.032,z,half*2.34,.15,half*2.34,0xb39661);
  const lower=h*.570,waist=h*.633,upper=h*.764,face=half*.721;
  f.box(0,(upper+lower)/2,z,2*face,upper-lower,2*face,0x7c7e76);
  // The west tower has a red diamond frieze below closed, diagonally boarded shutters.
  for(let side=0;side<4;side++){
    const a=side*Math.PI/2,at=(x,y,lift)=>[x*Math.cos(a)+(face+lift)*Math.sin(a),y,z-x*Math.sin(a)+(face+lift)*Math.cos(a)];
    const patch=(p,lift,col)=>panel(f,p.map(([x,y])=>at(x,y,lift)),col);
    for(let j=0;j<3;j++){
      const cx=face*(j-1)*.63,hw=face*.261;
      patch([[cx-hw,lower],[cx+hw,lower],[cx+hw,waist],[cx-hw,waist]],.035,red);
      patch([[cx,lower+h*.019],[cx+hw*.24,lower+h*.033],[cx,lower+h*.047],[cx-hw*.24,lower+h*.033]],.048,cream);
      patch([[cx-hw,waist+.04],[cx+hw,waist+.04],[cx+hw,upper-.11],[cx-hw,upper-.11]],.034,0xbab9ab);
      for(let l=0;l<5;l++){const y=waist+.12+l*(upper-waist)*.158;
        patch([[cx-hw*.91,y+.081],[cx,y+.24],[cx+hw*.91,y+.081],[cx+hw*.91,y+.017],[cx,y+.166],[cx-hw*.91,y+.017]],.049,0x797d76);}
    }
    for(const x of [-.975,-.323,.323,.975]){
      const p=at(x*face,(upper+lower)/2,.047);
      f.box(...p,face*.073,upper-lower,.082,cream,0,a);}
    for(const [y,col] of [[lower,0xb69a65],[waist,cream],[upper,0xb69a65]]){
      const p=at(0,y,.037);f.box(...p,face*2.09,.095,.12,col,0,a);}
  }
  squareHip(f,0,z,upper,h*.848,face*1.11,face*.421,shingle);
  const oct=(rb,rt,y1,y2,col)=>f.part(new CylinderGeometry(rt,rb,y2-y1,8),col,0,(y1+y2)/2,z);
  oct(face*.495,face*.48,h*.846,h*.924,0xacada1);
  for(let j=0;j<8;j++){
    const a=(j+.5)*Math.PI/4,r=face*.461+.010;
    const p=(dx,y)=>[r*Math.sin(a)+dx*Math.cos(a),y,z+r*Math.cos(a)-dx*Math.sin(a)];
    panel(f,[p(0,h*.857),p(.18,h*.884),p(0,h*.912),p(-.18,h*.884)],cream);}
  oct(face*.625,face*.11,h*.923,h*.958,shingle);
  f.egg(0,h*.965,z,.31,.42,.31,0x686b65);f.rod([0,h*.965,z],[0,h,z],.034,0x555b57,.014);
}

const stoneColours=[0x817f72,0x8f8b7d,0x827f76,0x9a9588,0x787a71,0x888779,0xa09a89];
function fraction(value){const x=Math.sin(value*127.1+311.7)*43758.5453;return x-Math.floor(x);}

// The front face of each stone has clipped corners and an irregular bed joint.
// Chamfers run back to the darker core so the staggered courses have actual relief.
function stone(f,outline,skin,seed){
  const pos=[],n=outline.length,top=seed%7,front=outline.map(([u,v])=>skin(u,v,.033+fraction(seed)*.034));
  const back=outline.map(([u,v])=>skin(u,v,-.025));
  for(let i=1;i<n-1;i++)pos.push(...front[0],...front[i],...front[i+1]);
  for(let i=0;i<n;i++){const j=(i+1)%n;pos.push(...front[i],...back[i],...front[j],...front[j],...back[i],...back[j]);}
  const g=new BufferGeometry();g.setAttribute("position",new Float32BufferAttribute(pos,3));f.part(g,stoneColours[top]);
}

export function gallarus(f,{size:[w,d,h]}){
  const courses=28,courseHeight=h/courses,bottomDoor=.36,doorHeight=1.70;
  const jamb=y=>bottomDoor-.07*Math.min(1,y/doorHeight);
  const half=y=>w*(.49-.12*(y/h)-.326*(y/h)**1.65),sag=(z,y)=>.12*(1-(2*z/d)**2)*(y/h)**1.8;
  const profile=[[-half(0),0],...Array.from({length:courses},(_,i)=>[-half((i+1)*courseHeight),(i+1)*courseHeight]),
    ...Array.from({length:courses+1},(_,i)=>[half((courses-i)*courseHeight),(courses-i)*courseHeight])];
  // Recess the stone backing below the sagging ridge and inside the course faces.
  crossSection(f,profile.map(([x,y])=>[x*.964,y*.950]),0,0,d-.28,0x57594f);
  let sequence=20;
  function course(start,end,y,top,skin,width,reverse=false){
    let u=start;
    while(u<end-.0001){
      const seed=sequence++,span=width*(.68+.63*fraction(seed)),next=end-u<span*1.38?end:u+span;
      const a=u+.008,b=next-.008,dy=top-y;
      if(b>a+.014){
        const ca=(b-a)*(.044+.087*fraction(seed+1)),cb=(b-a)*(.035+.094*fraction(seed+2));
        const outline=[[a,y+dy*.13],[a+ca,y+.006],[b-cb,y+dy*.029],[b,y+dy*.19],[b-.009,top-dy*.16],[b-cb*.81,top-.008],[a+ca*.60,top-.012],[a,top-dy*.17]];
        stone(f,reverse?outline.reverse():outline,skin,seed);}
      u=next;
    }
  }
  for(let j=0;j<courses;j++){
    const y=j*courseHeight,top=y+courseHeight,gap=half((top+y)/2);
    for(const s of [-1,1]){
      const face=(u,v,offset)=>[u*half(v)/gap,v,s*(d*.5+offset)];
      if((s<0&&top<doorHeight+.045)||(s>0&&y<h*.50&&top>h*.40)){
        const cut=s<0?jamb((y+top)*.5):w*.026;
        course(-gap,-cut,y,top,face,w*.154,s<0);course(cut,gap,y,top,face,w*.151,s<0);
      }else course(-gap,gap,y,top,face,w*.145,s<0);
      const side=(u,v,offset)=>[s*(half(v)+offset),v-sag(u,v),u];
      course(-d*.50,d*.50,y,top,side,d*.116,s>0);
    }
  }
  const doorway=(x,y,z)=>[x,y,z];
  const front=-d*.506,inside=-d*.486,lintel=courseHeight*Math.round(doorHeight/courseHeight),head=jamb(lintel);
  panel(f,[doorway(-bottomDoor,0,inside),doorway(bottomDoor,0,inside),doorway(head,lintel,inside),doorway(-head,lintel,inside)],0x333930);
  for(const s of [-1,1])panel(f,[[s*bottomDoor,0,front],[s*bottomDoor,0,inside],[s*head,lintel,inside],[s*head,lintel,front]],0x727469);
  f.box(0,lintel+.074,front,bottomDoor*2.89,.18,.13,0x959282);
  for(let i=0;i<9;i++){const z=d*((i+.5)/9-.5);f.egg(0,h-sag(z,h)-.03,z,half(h)*2.42,.19,d*.119,stoneColours[(i+2)%7]);}
}
