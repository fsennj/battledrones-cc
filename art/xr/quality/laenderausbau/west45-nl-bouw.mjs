import {CylinderGeometry} from "three";
import {gable,opening} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],white=0xe8e5d8,slate=0x515a5a,tile=0x955944,brick=0x935b48;
function column(f,x,z,y0,y1,lo,hi,ink,n=24){f.part(new CylinderGeometry(hi,lo,y1-y0,n),ink,x,(y0+y1)/2,z);}
export function rdmWorkshop(f,{size:[w,d,h]}){
  const red=0x9c4a40,eave=h*.797,z=-d*.501;
  f.box(0,eave*.5,0,w,eave,d,0x826e60);
  for(const s of sides){
    panel(f,[[0,h,-d*.5],[s*w*.511,eave,-d*.5],[s*w*.511,eave,d*.5],[0,h,d*.5]],0x635e58);
    panel(f,[[-w*.5,eave,s*d*.5],[0,h,s*d*.5],[w*.5,eave,s*d*.5]],0x80685a);
    f.rod([0,h,z],[s*w*.511,eave,z],.09,red);
    for(let j=0;j<8;j++){const zz=d*(-.44+j*.126);f.box(s*w*.502,eave*.59,zz,.11,eave*.23,d*.105,0x61717a);}
  }
  f.box(0,h*.676,z,w*.955,h*.177,.12,0x586b76);
  for(let j=0;j<23;j++)f.box(w*(-.478+j*.0434),h*.676,z-.08,.072,h*.179,.077,0x797c74);
  f.box(0,h*.198,z-.023,w*.279,h*.391,.139,red);
  for(let j=0;j<8;j++)f.box(0,h*(.044+j*.043),z-.128,w*.268,.038,.044,0x91443b);
  for(const x of [-.346,-.184,.336])f.box(w*x,h*.097,z-.078,w*.061,h*.19,.13,red);
  f.box(0,h*.460,z-.064,w*.355,h*.067,.17,0x74685e);
  for(const x of [-.46,-.174,.174,.462])f.box(w*x,h*.495,z-.120,.069,h*.602,.069,red);
  for(const y of [.334,.541,.759])f.box(0,h*y,z-.094,w*.998,.062,.064,red);
  for(const x of [-.435,-.417])f.box(w*x,h*.453,z-.27,.07,h*.896,.07,red);
  for(let j=0;j<29;j++)f.box(w*-.426,h*(.022+j*.030),z-.27,w*.022,.045,.066,red);
}
export function lighthouse(f,{size:[w,d,h]}){
  const x=-w*.319,rr=d*.259,shaft=h*.768,red=0xa34642,black=0x343e40;
  column(f,x,0,0,shaft,rr,rr*.912,white);
  column(f,x,0,shaft-.20,shaft+.13,rr*.998,rr*1.01,white);
  column(f,x,0,shaft+.12,h*.892,rr*.552,rr*.552,white);
  column(f,x,0,h*.890,h*.952,rr*.545,rr*.53,0x54717b);
  column(f,x,0,h*.949,h*.961,rr*.619,rr*.63,red);
  column(f,x,0,h*.96,h*.996,rr*.63,rr*.07,red);
  f.rod([x,h*.985,0],[x,h*1.018,0],.053,black);
  for(let k=0;k<16;k++){
    const a=k*Math.PI/8,b=(k+1)*Math.PI/8,pt=(a,y)=>[x+rr*.974*Math.sin(a),y,rr*.974*Math.cos(a)];
    f.rod(pt(a,shaft+.15),pt(a,shaft+.95),.028,black);
    f.rod(pt(a,shaft+.92),pt(b,shaft+.92),.027,black);}
  for(const [a,level] of [[.17,.25],[1.49,.49],[-1.09,.66]]){const r=rr*(1-.088*level/.768);
    f.box(x+Math.sin(a)*(r+.020),h*level,Math.cos(a)*(r+.020),.39,.86,.083,slate,0,a);}
  for(const [xx,span,depth,dy,colour] of [[-.013,.279,.60,.36,white],[.252,.276,.74,.36,black]]){
    const cx=w*xx,ww=w*span,dd=d*depth,e=h*dy;f.box(cx,e*.5,0,ww,e,dd,white);
    if(colour===black)f.box(cx,e*.756,0,ww+.047,e*.486,dd+.044,black);
    gable(f,cx,0,ww,dd,e,h*.121,tile,colour);
    for(const sign of sides){for(const dx of [-.26,.26]){opening(f,cx+ww*dx,e*.271,sign*dd*.508,.78,1.13,sign<0?0:Math.PI);opening(f,cx+ww*dx,e*.759,sign*dd*.508,.78,1.17,sign<0?0:Math.PI);}}}
}
export function gracht(f,{size:[w,d,h]}){
  const e=h*.664,z=-d*.50,red=0x854c40,pale=0xd0bc96;
  f.box(0,e*.50,0,w,e,d,red);gable(f,0,0,w*.943,d*.985,e,h*.300,0x535b61,red);
  const front=(x,y,z0,a,b)=>{f.box(x,y,z0,a+.093,b+.095,.089,pale);f.box(x,y,z0-.059,a,b,.057,0x43575a);
    for(const dx of [-.26,0,.26])f.box(x+dx*a,y,z0-.098,.023,b,.033,pale);
    for(const t of [-.29,0,.29])f.box(x,y+t*b,z0-.098,a,.027,.033,pale);};
  for(let i=0;i<7;i++){
    const width=w*(1-i*.132),y=e+i*h*.045;f.box(0,y+h*.023,z,width,h*.046,.206,red);
    f.box(0,y+h*.046,z-.035,width+.136,.089,.231,pale);}
  for(let j=0;j<3;j++){const y=h*(.142+j*.209),a=w*.20,b=h*(j===0?.137:.11);
    for(const dx of [-.322,0,.322]){
      if(!j&&!dx){f.box(0,h*.086,z-.135,w*.18,h*.17,.14,0x53514b);continue;}
      front(w*dx,y,z-.13,a,b);
      if(j>0){for(const s of sides)f.box(w*dx+s*a*.655,y,z-.161,a*.24,b*.90,.064,0x83493f);}
      for(const t of [-.53,0,.53])f.box(w*dx+a*t,y+b*.558,z-.145,.109,.129,.165,pale,0,0,-t*.53);}}
  front(0,h*.739,z-.153,w*.181,h*.074);front(0,h*.842,z-.153,w*.108,h*.055);
  for(const s of sides)for(let j=0;j<4;j++)for(const y of [.18,.43])opening(f,s*w*.504,h*y,d*(-.372+j*.251),w*.135,h*.091,-s*Math.PI/2);
}
export function polderHouse(f,{size:[w,d,h]}){
  const e=h*.523,rise=h*.368,bw=w*.83,bd=d*.785;f.box(0,e*.5,0,bw,e,bd,0xa88265);
  const b=[[-bw*.532,e,-bd*.515],[bw*.532,e,-bd*.515],[bw*.532,e,bd*.515],[-bw*.532,e,bd*.515]],a=[0,e+rise,-bd*.31],c=[0,e+rise,bd*.31];
  panel(f,[b[0],b[1],a],tile);panel(f,[b[1],b[2],c,a],tile);panel(f,[b[2],b[3],c],tile);panel(f,[b[3],b[0],a,c],tile);
  for(const s of sides){f.box(0,e+rise+.178,s*bd*.28,.41,.70,.48,brick);for(let j=0;j<4;j++)opening(f,s*bw*.503,e*.53,bd*(-.34+j*.23),bw*.126,e*.442,-s*Math.PI/2);
    for(const xx of [-.266,.266])opening(f,xx*bw,e*.53,s*bd*.504,bw*.115,e*.442,s<0?0:Math.PI);}
  for(const z of [-bd*.145,bd*.145]){const x=bw*.323,y=e+rise*.403;
    f.box(x,y,z,bw*.231,rise*.323,bd*.119,0xa47a5d);
    gable(f,x,z,bw*.252,bd*.123,y+rise*.161,rise*.142,tile,0xa47a5d,Math.PI/2);
    const face=x+bw*.120;
    f.box(face,y+.009,z,.073,rise*.251,bd*.087,0xd4c9ad);
    f.box(face+.047,y+.009,z,.05,rise*.196,bd*.065,0x586568);
    f.box(face+.081,y+.009,z,.031,rise*.195,.033,0xd4c9ad);}
  f.box(-bw*.253,e*.38,-bd*.507,bw*.151,e*.742,.10,0xc7b893);
  f.box(-bw*.253,e*.359,-bd*.514,bw*.119,e*.681,.081,0x625849);
  f.box(w*.462,.153,0,w*.165,.22,d,0x896e53);
  for(let j=0;j<9;j++){const z=d*(-.493+j*.123);f.rod([w*.54,.22,z],[w*.54,.96,z],.037,0x687471);}
  f.rod([w*.54,.94,-d*.493],[w*.54,.94,d*.493],.032,0x687471);
}
export function gateHouse(f,{size:[w,d,h]}){
  const e=h*.541,sections=[[-.281,.38,.29],[.171,.49,.458]];
  f.box(0,e/2,0,w,e,d,brick);
  for(const [xc,fraction,peak] of sections){const cx=xc*w,ww=w*fraction;gable(f,cx,0,ww,d,e,h*peak,slate,brick);
    for(let k=0;k<5;k++){const wide=ww*(1-k*.176),y=e+h*peak*k/5;f.box(cx,y+h*peak*.11,-d*.502,wide,h*peak*.207,.215,brick);
      f.box(cx,y+h*peak*.207,-d*.503,wide+.09,.067,.224,0x846049);}
    for(let j=0;j<2;j++)for(const t of [-.232,.232])opening(f,cx+t*ww,h*(.184+j*.232),-d*.511,ww*.30,h*.180);
    opening(f,cx,e+h*peak*.311,-d*.517,ww*.247,h*.112);}
  const dx=-w*.062;
  f.box(dx,h*.225,-d*.514,w*.105,h*.204,.13,0x424c46);
  for(const s of sides)f.box(dx+s*w*.061,h*.225,-d*.519,.15,h*.214,.16,0xcfbea7);
  f.box(dx,h*.342,-d*.52,w*.16,.15,.24,0xd2c1ac);
  for(let k=0;k<5;k++)f.box(dx,h*.015*(k+1),-d*.528+(k-2)*.235,w*.163,h*.031*(k+1),.25,0x938979);
  for(const s of sides)for(let j=0;j<4;j++)opening(f,s*w*.504,h*.309,d*(-.343+j*.229),1.1,h*.192,-s*Math.PI/2);
}
