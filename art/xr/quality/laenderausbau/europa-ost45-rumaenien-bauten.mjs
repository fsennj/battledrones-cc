import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {opening} from "../tschechien/standort.mjs";

const sides=[-1,1], stone=0x9f998a, timber=0x594a3d, boards=0x736554, tile=0xaa6851, plaster=0xe4dcc8, shingle=0x625e57;

// Hipped roof, with an optional ridge shortened at either end.
function roof(f,x,z,w,d,y,rise,ink,ridge=.58){
  const a=[x-w/2,y,z-d/2],b=[x+w/2,y,z-d/2],c=[x+w/2,y,z+d/2],e=[x-w/2,y,z+d/2];
  const p=[x,y+rise,z-d*ridge/2],q=[x,y+rise,z+d*ridge/2];
  for(const face of [[a,b,p],[b,c,q,p],[c,e,q],[e,a,p,q]])panel(f,face,ink);
}
function prism(f,x,z,r,y0,y1,ink,n=8,upper=r) {
  const ring=(i,y,rad)=>[x+Math.cos((i+.5)*2*Math.PI/n)*rad,y,z+Math.sin((i+.5)*2*Math.PI/n)*rad];
  const top=[];
  for(let i=0;i<n;i++){const next=(i+1)%n,a=ring(i,y1,upper);top.push(a);panel(f,[ring(i,y0,r),ring(next,y0,r),ring(next,y1,upper),a],ink);}
  panel(f,top,ink);
}
export function constantaLight(f,{size:[,,h]}){
  f.box(0,.13,0,3.10,.26,3.10,stone);
  f.box(0,.88,0,2.63,1.42,2.63,0xafa797);
  prism(f,0,0,1.40,1.57,h*.66,0xb1a995,8,1.17);
  // Narrow masonry courses follow all eight faces, including the rear.
  for(let i=1;i<=8;i++){const y=1.62+i*.39,r=1.42-(y-1.57)*.059;prism(f,0,0,r,y,y+.033,0x9b9382);}
  prism(f,0,0,1.23,h*.655,h*.70,stone,8,1.49);prism(f,0,0,1.51,h*.70,h*.725,0x807f74);
  const iron=0x3d4442, r=1.47;
  for(let i=0;i<12;i++){const aa=i*Math.PI/6,bb=(i+1)*Math.PI/6,pt=(a,y)=>[Math.cos(a)*r,y,Math.sin(a)*r];
    f.rod(pt(aa,h*.72),pt(aa,h*.796),.029,iron);f.rod(pt(aa,h*.794),pt(bb,h*.794),.032,iron);}
  prism(f,0,0,.93,h*.729,h*.883,0x607578);
  for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;f.rod([Math.cos(a)*.94,h*.73,Math.sin(a)*.94],[Math.cos(a)*.94,h*.89,Math.sin(a)*.94],.036,iron);}
  prism(f,0,0,1.02,h*.883,h*.94,iron,8,.11);f.rod([0,h*.93,0],[0,h,0],.035,iron);
  f.box(0,.88,-1.329,.71,1.39,.055,timber);f.box(0,3.12,-1.25,.25,.50,.055,0x494c48);
}
export function rudaria(f,{size:[w,l,h]}){
  const x=-w*.10,d=l*.62,z=l*.035,ww=w*.72,base=h*.28, eave=h*.67;
  for(const s of sides)for(const t of sides)f.box(x+s*ww*.39,base*.50,z+t*d*.38,.34,base,.34,0x686459);
  f.box(x,base,z,ww+.24,.20,d+.20,timber);
  f.box(x,(base+eave)/2,z,ww,eave-base,d,boards);
  for(const s of sides)for(let i=1;i<8;i++)f.box(x+s*(ww/2+.016),base+i*(eave-base)/8,z,.035,.039,d,timber);
  roof(f,x,z,ww+.80,d+.90,eave,h-eave,shingle,.85);
  f.box(x,base+.62,z-d/2-.027,.74,1.2,.07,timber);
  f.box(x+ww*.51,(eave+base)*.51,z-.35,.055,.51,.49,0x484c48);
  // Rudăria has horizontal runners under the floor; only the race and its outlet are exposed.
  const cx=x+ww*.29, z0=z-l*.46;
  f.box(cx,base*.43,z0,ww*.26,.12,l*.25,boards,-.09);
  for(const s of sides)f.box(cx+s*ww*.126,base*.50,z0,.12,.25,l*.25,timber,-.09);
  for(let i=0;i<3;i++)f.box(x-.25,base-.18-i*.21,z-d/2-.32-i*.30,.97,.17,.34,boards);
}
export function surdesti(f,{size:[w,l,h]}){
  const z=-l*.28,tw=w*.445,roofTop=h*.312, bell=h*.581;
  f.box(0,.32,0,w*.86,.64,l*.94,stone);
  f.box(0,h*.062,0,w*.78,h*.105,l*.90,timber);
  roof(f,0,0,w,l*.995,h*.107,h*.050,shingle,.71);
  f.box(0,h*.155,.25,w*.65,h*.06,l*.82,boards);
  roof(f,0,0,w*.96,l*.97,h*.15,roofTop-h*.15,shingle,.60);
  // Two screened levels at the west end form the porch below the tower.
  for(const y of [h*.067,h*.124]){
    f.box(0,y-1.0,-l*.452,w*.90,.21,l*.095,timber);
    for(let j=-3;j<=3;j++)f.box(j*w*.128,y,-l*.497,.15,1.97,.16,boards);
    for(const s of sides)f.box(s*w*.44,y,-l*.448,.16,1.99,.16,boards);
    f.box(0,y-.54,-l*.495,w*.893,.70,.13,boards);
  }
  for(let j=0;j<3;j++)f.box(0,.15+j*.207,-l*.506+(j-1)*.33,w*.47,.23,.45,stone);
  for(const s of sides)for(const az of [-.28,-.03,.22])opening(f,s*w*.395,h*.069,l*az,.64,1.02,s<0?Math.PI/2:-Math.PI/2);
  f.box(0,(roofTop+bell)*.5,z,tw,bell-roofTop,tw,timber);
  for(const y of [roofTop+.4,(bell+roofTop)*.54,bell-.86])f.box(0,y,z,tw*1.10,.23,tw*1.10,shingle);
  for(const y of [bell-.7,bell+2.22])f.box(0,y,z,tw*1.28,.34,tw*1.28,boards);
  for(const s of sides)for(const t of sides)f.box(s*tw*.50,bell+.78,z+t*tw*.50,.18,2.7,.18,timber);
  for(const s of sides){f.box(s*tw*.56,bell+.10,z,.16,.68,tw*1.18,boards);f.box(0,bell+.10,z+s*tw*.56,tw*1.18,.68,.16,boards);}
  for(const s of sides)for(let j=-3;j<=3;j++){f.box(j*tw*.158,bell+1,z+s*tw*.555,.12,1.65,.12,boards);f.box(s*tw*.555,bell+1,z+j*tw*.158,.12,1.65,.12,boards);}
  prism(f,0,z,tw*.90,bell+2.28,bell+4.65,shingle,4,tw*.48);
  prism(f,0,z,tw*.55,bell+4.6,h-.75,0x514e49,8,.055);
  for(const s of sides)for(const t of sides){const cx=s*tw*.49,cz=z+t*tw*.49;f.box(cx,bell+2.66,cz,.54,1.22,.54,timber);prism(f,cx,cz,.57,bell+3.18,bell+5.70,shingle,4,.023);}
  f.rod([0,h-.80,z],[0,h,z],.053,0x514e49);f.rod([-.23,h-.30,z],[.23,h-.30,z],.049,0x514e49);
}
export function viscri(f,{size:[w,l,h]}){
  const poly=[[-.43,-.24],[-.23,-.45],[.15,-.46],[.43,-.30],[.48,.13],[.30,.43],[-.16,.46],[-.46,.27]];
  const pos=([x,z])=>[x*w,z*l];
  for(let i=0;i<poly.length;i++){
    const [x,z]=pos(poly[i]),[xx,zz]=pos(poly[(i+1)%poly.length]);const len=Math.hypot(xx-x,zz-z),angle=Math.atan2(xx-x,zz-z),wide=w*.048;
    f.box((x+xx)/2,h*.145,(z+zz)/2,wide,h*.29,len,plaster,0,angle);
    f.box((x+xx)/2,h*.296,(z+zz)/2,wide*1.33,.31,len+.12,tile,0,angle);
  }
  for(const [i,hh] of [[1,.47],[3,.42],[5,.50],[7,.45]]){
    const [x,z]=pos(poly[i]),ww=w*.135;f.box(x,h*hh*.44,z,ww,h*hh*.88,ww*1.14,plaster);
    roof(f,x,z,ww*1.21,ww*1.32,h*hh*.86,h*.17,tile,.31);
    for(const s of sides)f.box(x+s*ww*.24,h*hh*.65,z-ww*.58,.14,.64,.04,timber);
  }
  const z=l*.028,tw=w*.20;f.box(0,h*.23,z,w*.24,h*.46,l*.46,plaster);
  roof(f,0,z,w*.29,l*.50,h*.444,h*.203,tile,.80);
  f.box(0,h*.315,-l*.225,tw,h*.63,tw*1.06,0xcbbca8);
  f.box(0,h*.697,-l*.225,tw*1.14,h*.132,tw*1.22,boards);
  for(const s of sides)for(let i=-2;i<=2;i++)f.box(i*tw*.18,h*.70,-l*.225+s*tw*.616,.19,h*.092,.052,timber);
  roof(f,0,-l*.225,tw*1.36,tw*1.40,h*.76,h*.24,tile,.11);
}
export function vaserStation(f,{size:[w,l,h]}){
  const x=0,ww=w*.78,mid=l*.04,d=l*.45,eave=h*.747;
  const wall=0xe4d8bf,frame=0x754b3b;
  for(const [z,deep,high] of [[-l*.335,l*.31,h*.416],[l*.338,l*.28,h*.416],[mid,d,eave]]){
    f.box(x,high/2,z,ww,high,deep,wall);roof(f,x,z,ww+1.05,deep+.84,high,h*(high===eave?.245:.238),tile,.57);
    for(const s of sides)for(const t of [-1,0,1]){const tz=z+deep*.29*t;
      f.box(s*ww*.506,high*.51,tz,.096,high*(high===eave?.23:.41),deep*.18,frame);
      f.box(s*ww*.513,high*.51,tz,.055,high*(high===eave?.19:.34),deep*.144,"glass");
      if(high===eave)opening(f,s*ww*.506,high*.81,tz,deep*.146,high*.19,s<0?Math.PI/2:-Math.PI/2);}
  }
  f.box(-ww*.56,h*.405,mid,1.48,.16,d*.94,0x985846,0,0,-.14);
  for(const t of [-1,0,1])f.box(-ww*.625,h*.193,mid+t*d*.36,.13,h*.39,.13,frame);
  for(const z of [-l*.25,l*.31])f.box(ww*.17,h*.59,z,.52,h*.23,.55,0xae8f77);
}
export function milaHouse(f,{size:[w,l,h]}){
  const ww=w*.86,d=l*.93;
  f.box(0,.22,0,ww,.44,d,stone);f.box(0,h*.316,0,ww,h*.50,d,0xcabb98);
  roof(f,0,0,w,l,h*.56,h*.43,0x9a8a65,.70);
  for(const s of sides)for(let i=-2;i<=2;i++){
    const z=d*.158*i;
    opening(f,s*ww*.507,h*.33,z,.95,1.08,s<0?Math.PI/2:-Math.PI/2);
    for(const t of sides)f.box(s*ww*.513,h*.33,z+t*.62,.066,1.08,.19,0x557781);}
  f.box(0,h*.245,-d*.504,.84,h*.45,.08,0x587877);
  for(const s of sides)f.box(s*ww*.493,h*.32,-d*.504,.13,h*.51,.065,0x658287);
}
