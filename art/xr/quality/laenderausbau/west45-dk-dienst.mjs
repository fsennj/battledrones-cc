import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {blades,wheel} from "../bundesheer/luftfahrt.mjs";

const sides=[-1,1],metal=0x748087,dark=0x48565c,pale=0xc9d0c9,red=0x96413e;

function flag(f,x,y,z,s,b,h){
  f.box(x,y,z,.055,h,b,red);f.box(x+s*.034,y,z,.021,h*.15,b,pale);
  f.box(x+s*.034,y,z-b*.095,.021,h,b*.097,pale);
}
function slopingFin(f,outline,t,ink){
  const face=sign=>outline.map(([x,y,z])=>[x+sign*t/2,y,z]);
  const a=face(-1),b=face(1);
  panel(f,a,ink);panel(f,b,ink);
  for(let i=0;i<a.length;i++){const j=(i+1)%a.length;panel(f,[a[i],a[j],b[j],b[i]],ink);}
}
export function c130(f,{size:[w,l,h]},country="DK"){
  const ink=0x818c93,stations=[[-.499,.005,.317,.021],[-.491,.019,.326,.065],[-.468,.041,.343,.084],[-.435,.046,.368,.137],[-.387,.048,.385,.177],[-.347,.051,.387,.181],[.172,.052,.388,.182],[.245,.050,.402,.166],[.351,.035,.441,.10],[.465,.017,.483,.036],[.500,.003,.493,.009]].map(([z,b,y,ry])=>[z*l,b*w,h*y,h*ry]);
  f.hull(stations,ink,32);
  const skin=(z,a,s)=>{const k=Math.max(1,stations.findIndex(q=>q[0]>=z)),p=stations[k-1],n=stations[k],t=(z-p[0])/(n[0]-p[0]);
    return [s*((p[1]+(n[1]-p[1])*t)+.049)*Math.sin(a),p[2]+(n[2]-p[2])*t+(p[3]+(n[3]-p[3])*t+.049)*Math.cos(a),z];};
  for(const s of sides){
    for(const [front,back,angle] of [[-.455,-.429,.13],[-.438,-.405,.71],[-.415,-.388,1.09]]){
      const lower=angle+.414;
      const pp=(u,v)=>skin(l*(front+(back-front)*u+v*.008),angle+(lower-angle)*v,s);
      for(let j=0;j<4;j++)for(let k=0;k<3;k++)panel(f,[pp(j/4,k/3),pp((j+1)/4,k/3),pp((j+1)/4,(k+1)/3),pp(j/4,(k+1)/3)],0x3c505c);}
    f.slab([[s*.87,-l*.113],[s*w*.255,-l*.108],[s*w*.488,-l*.080],[s*w*.5,-l*.035],[s*w*.498,l*.043],[s*w*.25,l*.087],[s*.68,l*.092]],h*.526,.16,ink);
    for(const offset of [.118,.263]){
      const x=s*w*offset,y=h*.454,z=-l*.081;f.egg(x,y,z,1.463,1.711,l*.169,ink);
      f.rod([x,y,z-l*.070],[x,y,z-l*.107],.427,0x566167,.161);
      blades(f,x,y,z-l*.085,2.045,(country==="DK"||country==="NO")?6:4,"prop",0x41464a);}
    f.egg(s*w*.051,h*.264,l*.003,1.192,1.453,6.914,ink);
    f.slab([[s*.27,l*.352],[s*w*.183,l*.343],[s*w*.201,l*.361],[s*w*.205,l*.419],[s*.29,l*.441]],h*.467,.154,ink);
    for(const z of [-.030,.035]){wheel(f,s*w*.049,.458,z*l,.454);f.rod([s*w*.049,.49,z*l],[s*w*.048,h*.251,z*l],.116,metal);}
    if(country==="NO"){
      f.rod([s*.099,h*.771,l*.387],[s*.145,h*.771,l*.387],.249,0x525d64);
      f.rod([s*.146,h*.771,l*.387],[s*.154,h*.771,l*.387],.182,0x818a90);
      panel(f,[[s*.158,h*.771+.122,l*.387-.096],[s*.158,h*.771+.122,l*.387+.096],[s*.158,h*.771-.135,l*.387]],0x525d64);
    }else if(country==="DK")flag(f,s*.109,h*.746,l*.385,s,.95,.59);
    else if(country==="BE"){for(const [j,col] of [0x42484b,0xc5ab53,0xac5348].entries())f.box(s*.104,h*.792,l*(.374+j*.011),.04,h*.034,l*.011,col);}
    else if(country==="PL"){for(const a of [-1,1])for(const b of [-1,1])f.box(s*.109,h*.78+a*.13,l*.386+b*.13,.044,.259,.259,a===b?0xa74945:0xdcd8c8);}
    else if(country==="SE"){f.rod([s*.101,h*.779,l*.390],[s*.144,h*.779,l*.390],.326,0x395780);
      for(const [oy,oz] of [[.09,-.093],[.09,.093],[-.087,0]])f.box(s*.151,h*.779+oy,l*.39+oz,.023,.082,.126,0xdab751);}
    else for(const [j,ink] of [0xb0685c,pale,0x526280].entries())f.box(s*.104,h*(.817-j*.013),l*.385,.04,h*.012,l*.035,ink);}
  slopingFin(f,[[0,h*.47,l*.222],[0,h*.551,l*.288],[0,h*.930,l*.348],[0,h*.996,l*.363],[0,h*.999,l*.400],[0,h*.977,l*.411],[0,h*.509,l*.438]],.176,ink);
  f.rod([0,h*.267,-l*.344],[0,.361,-l*.341],.118,metal);
  for(const s of sides)wheel(f,s*.148,.355,-l*.341,.352);
}
export function danishServiceExterior(f,{id,size:[w,l,h]},country="DK"){
  if(id==="f35"){
    const y=h*.38+ .30,baseX=1.04*.91,baseZ=l*.157,slope=.58;
    f.parts=f.parts.filter(p=>{p.computeBoundingBox();const q=p.boundingBox;
      return !(q.max.y>y+h*.33&&q.min.y>y-.17&&q.min.z>baseZ-.22&&q.max.z>baseZ+1.1);});
    for(const s of sides){
      const outline=[[s*baseX,y,baseZ],[s*(baseX+h*.52*slope),y+h*.52,baseZ+l*.103],[s*(baseX+h*.52*slope),y+h*.52,baseZ+l*.172],[s*baseX,y,baseZ+l*.213]];
      slopingFin(f,outline,.116,0x727b81);
      if(country==="NL")continue;
      const mark=(a,b,col)=>{const xyz=(j,k)=>[s*(baseX+(j-y)*slope+(col===red?.080:.092)),j,k];
        panel(f,[xyz(a[0],b[0]),xyz(a[0],b[1]),xyz(a[1],b[1]),xyz(a[1],b[0])],col);};
      const yy=y+h*.293,zz=baseZ+l*.135;
      mark([yy-.124,yy+.124],[zz-.213,zz+.213],red);mark([yy-.022,yy+.022],[zz-.216,zz+.216],pale);mark([yy-.124,yy+.124],[zz-.071,zz-.024],pale);}
  }
  if(id==="leopard"){
    for(const s of sides){
      const q=(x,y,z)=>[s*x,y,z],prow=q(.424,2.04,-2.27),outer=q(1.62,2.086,-1.53),rear=q(1.68,2.22,.48);
      const crown=q(1.43,2.685,-.82),inner=q(.54,2.546,-1.67),uf=q(.53,1.815,-1.65),low=q(1.43,1.792,-.23);
      for(const [points,ink] of [[[prow,outer,crown,inner],0x48504b],[[outer,rear,crown],0x404948],[[prow,uf,low,outer],0x465049],[[crown,rear,q(1.37,2.57,1.55),inner],0x555e50]])panel(f,points,ink);
      f.box(s*1.405,1.37,-3.39,.65,.315,.569,0x4a514e);
      f.box(s*1.25,1.433,-3.683,.230,.124,.032,0xc4bfa1);
      f.box(s*1.49,1.413,-3.674,.127,.069,.042,0x8f866a);
      for(let i=0;i<3;i++)f.box(s*1.564,2.235,.71+i*.33,.276,.44,.282,0x626c57);}}
  if(id==="piranha"){
    const z=l*.475,mid=1.41;
    f.box(0,mid,z,w*.59,1.031,.139,0x4c564a);f.box(0,mid,z+.085,w*.536,.939,.048,0x66705b);
    for(const s of sides){
      f.box(s*w*.383,1.47,z-.035,w*.194,.855,.45,0x474f45);f.box(s*w*.379,1.48,z+.198,w*.165,.707,.055,0x626a56);
      f.box(s*w*.374,.919,z+.192,w*.164,.180,.066,pale);
      for(const j of [-.036,.033])f.box(s*w*(.374+j),.919,z+.229,w*.031,.192,.030,red,0,0,-.39);
      f.rod([s*w*.243,.954,z+.139],[s*w*.243,1.59,z+.14],.029,metal);
      for(let j=0;j<4;j++){
        const zz=l*(-.23+j*.15),x=s*w*.493;
        seam(f,[[x,1.771,zz-.44],[x,1.304,zz],[x,1.771,zz+.44]],.014,0x4d5247);}}
  }
  if(id==="thetis"){
    const z=-l*.086,deck=h*.476;
    // The pale forward sphere and the smaller aft enclosure read from the broadside photo.
    f.hull([[deck,w*.118,0,1.52],[h*.741,w*.078,0,1.08],[h*.821,w*.052,0,.73]],0x879597,8);f.parts.at(-1).rotateX(-Math.PI/2).translate(0,0,z);
    f.egg(0,h*.876,z,4.09,4.23,4.09,0xbfc6bc);
    f.box(0,h*.385,l*.160,w*.70,h*.208,l*.177,0x889494);
    for(const [xx,zz,yy,r] of [[.104,.164,.561,2.19],[-.136,.214,.535,1.45]]){
      f.rod([w*xx,h*.46,l*zz],[w*xx,h*yy,l*zz],r*.27,metal);f.egg(w*xx,h*yy,l*zz,r,r,r,0xb9c2b7);}
    for(const s of sides)for(let j=0;j<8;j++)f.box(s*w*.402,h*.427,l*(-.200+j*.019),.08,h*.033,l*.014,dark);}
  if(id==="seahawk"){
    const mid=h*.40,d=h*.226,n=-l*.23;
    for(const s of sides){
      const pp=(x,y,z)=>[s*x,mid+y*d,n*z];
      const side=[pp(.595,.753,.923),pp(.989,.688,.768),pp(1.085,.023,.756),pp(.735,.086,.924)];
      const face=[pp(.043,.819,.969),pp(.564,.779,.933),pp(.694,.044,.939),pp(.054,.085,.999)];
      for(const q of [face,side]){panel(f,q,0x465f6d);seam(f,[...q,q[0]],.043,0x869296);}
      for(const [z,y,ww,hh] of [[-.78,.29,.68,.74],[.311,.38,.56,.61],[1.26,.42,.54,.58]]){
        f.box(s*1.340,mid+y*d,z,.062,hh+.076,ww+.078,0x718084);f.box(s*1.381,mid+y*d,z,.042,hh,ww,0x46616e);}}
    f.egg(0,mid-.124*d,n*.921,.92,.64,.81,0x859195);}
}
