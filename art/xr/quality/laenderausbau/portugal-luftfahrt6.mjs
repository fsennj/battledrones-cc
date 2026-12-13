import {Color} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {fin,wheel,helicopter} from "../bundesheer/luftfahrt.mjs";
import {merlin} from "./west45-dk-luftfahrt.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
const sides=[-1,1],glass=0x405560,metal=0x70787b,red=0xa84540,white=0xdfdfd4,ink=0x3b454b;
function skinSurface(stations,power=1){
  const curve=(value)=>Math.sign(value)*Math.pow(Math.abs(value),power);
  return (z,angle,pad=0)=>{
    const idx=Math.max(1,stations.findIndex(v=>v[0]>=z)),from=stations[idx-1],to=stations[idx],t=(z-from[0])/(to[0]-from[0]);
    const [,width,y,height]=from.map((v,i)=>v+(to[i]-v)*t);
    return [(width+pad)*curve(Math.sin(angle)),y+(height+pad)*curve(Math.cos(angle)),z];
  };
}
function skinPanels(f,skin,stations,color){
 for(let i=1;i<stations.length;i++)for(let j=0;j<28;j++){
   const phi=j*Math.PI/14,next=phi+Math.PI/14,a=stations[i-1][0],b=stations[i][0];
   panel(f,[skin(a,phi),skin(a,next),skin(b,next),skin(b,phi)],typeof color==="function"?color(i,j):color);}
}
function paintPatch(f,surface,from,to,leading,trailing,skew,colour,offset=.027){
 const p=(u,v)=>surface(leading+(trailing-leading)*u+skew*v,from+(to-from)*v,offset);
 for(let i=0;i<3;i++)for(let j=0;j<4;j++)panel(f,[p(i/3,j/4),p((i+1)/3,j/4),p((i+1)/3,(j+1)/4),p(i/3,(j+1)/4)],colour);
}
function airScrew(f,x,y,z,r,n){
 for(let j=0;j<n;j++){const a=(j+.33)*2*Math.PI/n,cos=Math.cos(a),sin=Math.sin(a);
   const p=(radius,chord)=>[x+(radius*cos-chord*sin)*r,y+(radius*sin+chord*cos)*r,z];
   panel(f,[p(.093,-.026),p(.442,-.083),p(.822,-.054),p(.999,-.015),p(.998,.040),p(.816,.051),p(.355,.065),p(.10,.032)],ink);
   panel(f,[p(.93,-.01),p(.998,-.015),p(.998,.040),p(.928,.041)],0xad9d61);}
}
function wingBadge(f,x,y,z,r){f.rod([x,y,z],[x,y+.014,z],r,white);for(let i=0;i<4;i++){
  f.slab([[0,0],[-r*.14,-r*.44],[-r*.32,-r*.65],[r*.32,-r*.65],[r*.14,-r*.44]],0,.013,red);f.parts.at(-1).rotateY(i*Math.PI/2).translate(x,y+.017,z);}}
export function transport(f,{id,size:[w,l,h]}){
 const orion=id==="p-3c-orion",jet=id==="kc390",b=w*(jet?.060:orion?.052:.057),body=jet?0x8a969a:orion?0xb0b3ac:0xbcb9a9;
 const y=h*(orion?.447:.409),d=h*(orion?.156:jet?.192:.184),end=orion?.348:.493;
 const sections=[[-.5,.019,-.071,.039],[-.487,.363,-.046,.34],[-.461,.613,-.034,.54],[-.420,.82,.0,.784],[-.363,.969,.035,1.0],[-.278,1,.039,1],[.151,1,.042,1],[.251,.831,.148,.85],[end-.061,.349,.455,.341],[end,.07,.745,.08]].map(([z,breadth,shift,r])=>[z*l,b*breadth,y+shift*d,r*d]);
 const skin=skinSurface(sections,jet?.91:orion?1:.68);
 skinPanels(f,skin,sections,(i)=>!jet&&!orion&&i<3?ink:body);
 for(const s of sides){
   for(const [a,b0,z0,z1] of [[.12,.68,-.444,-.410],[.748,1.13,-.426,-.389],[1.185,1.47,-.398,-.369]])
     paintPatch(f,skin,s*a,s*b0,z0*l,z1*l,l*.009,glass);
   const wy=orion?y-d*.37:y+d*.69;
   const plan=jet?[[.02,-.111],[.139,-.118],[.497,.114],[.490,.173],[.227,.098],[.025,.121]]
     :orion?[[.024,-.115],[.164,-.109],[.496,.004],[.492,.062],[.24,.06],[.021,.101]]
     :[[.025,-.105],[.332,-.096],[.497,-.030],[.492,.037],[.279,.067],[.025,.087]];
   f.slab(plan.map(([x,z])=>[s*w*x,l*z]),wy,w*.0072,body);
   const tail=orion?.246:.288,tailY=jet?h*.923:y+d*.51;
   f.slab([[0,l*tail],[s*w*(orion?.189:.211),l*(tail+.084)],[s*w*.174,l*(tail+.128)],[0,l*(tail+.113)]],tailY,w*.005,body);
   for(const ratio of orion?[.151,.31]:[jet?.212:.231]){
     const x=s*w*ratio,z=l*(jet?-.079:orion?-.121+(ratio-.151)*.23:-.124),ey=wy-(jet?h*.103:orion?-.018:h*.066),radius=w*(jet?.036:.0195);
     f.egg(x,ey,z,radius*2.01,radius*2.01,l*(jet?.157:.179),body);
     if(jet){f.rod([x,ey,z-l*.054],[x,ey,z-l*.079],radius*1.01,metal,radius*.995);
       f.rod([x,ey,z-l*.080],[x,ey,z-l*.081],radius*.872,ink);
       f.egg(x,ey,z-l*.080,radius*.539,radius*.539,.18,metal);}
     else{airScrew(f,x,ey,z-l*.089,w*(orion?.064:.079),orion?4:6);
       f.egg(x,ey,z-l*.084,radius*.94,radius*.94,l*.039,metal);}
   }
   if(!orion){const bz=l*.02;
     f.egg(s*b*.885,y-d*.661,bz,b*.832,d*.69,l*.266,body);}
   for(const pos of jet?[.016,.066,.112]:orion?[.005]:[.021,.075]){
     const xx=s*w*(orion?.151:.074);f.rod([xx,y-d*.54,pos*l],[xx,h*.067,pos*l],.086,metal);wheel(f,xx,h*.056,pos*l,h*.055);}
   for(const z of orion?[-.248,.113]:jet?[-.26,.126]:[-.267,-.19,-.115,-.04,.035,.11,.185]){
     const p=skin(z*l,s*1.30);f.egg(p[0],p[1],p[2],.069,h*.038,l*.012,glass);}
 }
 const finStart=orion?.182:.215,finLength=orion?.20:.24;
 fin(f,.04,y+d*.46,l*finStart,l*finLength,h-y-d*.46,body,.51);
 if(orion){f.rod([0,y+d*.719,l*.310],[0,y+d*.865,l*.491],b*.269,body,b*.057);
   for(const s of sides)panel(f,[[s*.071,y+d*.57,l*.205],[s*.071,h*.992,l*.287],[s*.071,h*.975,l*.305],[s*.071,y+d*.894,l*.262]],red);}
 f.rod([0,y-d*.478,-l*.325],[0,h*.062,-l*.321],.086,metal);
 for(const s of sides)wheel(f,s*.165,h*.052,-l*.321,h*.051);
 wingBadge(f,-w*.342,(orion?y-d*.37:y+d*.69)+w*.0075,jet?l*.059:l*.003,w*.018);
}
export function trainer(f,{id,size:[w,l,h]}){
 const chip=id==="dhc-1-chipmunk",col=chip?0xd8d5c9:0xd1d0c5,accent=chip?0xda783e:0xae493c;
 const mid=h*(chip?.483:.344),dep=h*(chip?.158:.154),beam=w*(chip?.045:.079),sec=(chip?
   [[-.452,.49,.02,.61],[-.432,.74,0,.78],[-.332,.88,.02,.83],[-.228,1,.0,.96],[-.08,1.01,.00,1],[.094,.918,0,.95],[.325,.393,.074,.46],[.484,.177,.135,.205]]:
   [[-.50,.025,0,.031],[-.455,.418,0,.36],[-.326,.711,.019,.713],[-.236,.899,.021,.939],[-.067,1,0,1],[.17,.91,.02,.829],[.361,.568,.119,.566],[.482,.18,.175,.203]]).map(([z,r,dy,rd])=>[z*l,r*beam,mid+dy*dep,dep*rd]);
 const skin=skinSurface(sec);skinPanels(f,skin,sec,col);
 const canY=mid+dep*.82,canZ=-l*(chip?.095:.184),canL=l*(chip?.235:.298),canW=beam*(chip?1.86:1.71),canH=dep*(chip?1.22:1.293);
 f.egg(0,canY,canZ,canW,canH,canL,glass);
 for(const t of (chip?[-.84,-.27,.28,.78]:[-.67,.026,.708])){const z=canZ+t*canL*.5,rad=Math.sqrt(1-t*t),curve=[];
   for(let i=0;i<=16;i++){const a=Math.PI*i/16;curve.push([Math.cos(a)*(canW*.5+.015)*rad,canY+(canH*.5+.015)*Math.sin(a)*rad,z]);}seam(f,curve,.026,chip?col:ink);}
 const wy=chip?mid-dep*.473:mid+dep*.57;
 for(const s of sides){
   const plan=chip?[[.032,-.153],[.37,-.112],[.488,-.084],[.5,-.05],[.479,.005],[.329,.046],[.025,.076]]:[[.027,-.091],[.495,.088],[.488,.168],[.182,.11],[.035,.144]];
   f.slab(plan.map(([x,z])=>[s*w*x,l*z]),wy,.071,col);
   if(chip){f.slab([[s*w*.294,-l*.12],[s*w*.485,-l*.085],[s*w*.494,-l*.059],[s*w*.295,-l*.08]],wy+.074,.014,accent);
     for(const [u,v,zz] of [[.12,1.44,-.449],[1.50,2.61,-.448]])paintPatch(f,skin,s*u,s*v,l*zz,-l*.419,.003,accent);
   }else{
     for(let i=0;i<5;i++)for(let j=0;j<4;j++)if((i+j)%2===0){
       const a=.10+j*.37,t=-.491+i*.021;paintPatch(f,skin,s*a,s*(a+.37),l*t,l*(t+.021),.001,ink,.021);}
     for(let k=0;k<2;k++)paintPatch(f,skin,s*.98,s*2.78,l*(-.113+.18*k),l*(-.07+.18*k),l*.032,accent);
     const x=s*beam*.913,z=l*.062;f.egg(x,mid,z,beam*.808,dep*1.52,l*.42,accent);
     f.rod([x,mid,-l*.117],[x,mid,-l*.145],beam*.358,col,beam*.371);f.rod([x,mid,-l*.146],[x,mid,-l*.15],beam*.292,ink);}
   f.slab([[0,l*.285],[s*w*.18,l*.348],[s*w*.176,l*.431],[0,l*.408]],mid+dep*.20,.056,chip?accent:col);
   const gx=s*w*(chip?.108:.122),gz=l*(chip?-.142:.041);f.rod([s*beam*.659,wy,gz],[gx,h*.1,gz],.040,metal);
   wheel(f,gx,h*.083,gz,h*.08);}
 const side=chip?accent:0x477461;
 fin(f,.031,mid+dep*.12,l*.262,l*.220,h-mid-dep*.12,side,.535);
 if(chip){f.egg(0,mid,-l*.462,beam*.97,beam*.98,l*.066,accent);airScrew(f,0,mid,-l*.486,w*.102,2);
   wheel(f,0,.126,l*.424,.118);for(const s of sides)f.box(s*.061,h*.857,l*.389,.031,.132,l*.050,ink);}
 else{wheel(f,0,h*.055,-l*.306,h*.053);
   for(const s of sides)panel(f,[[s*.083,mid+dep*.285,l*.299],[s*.083,h*.92,l*.369],[s*.083,h*.94,l*.387],[s*.083,mid+dep*.412,l*.342]],accent);}
}
export function helicopterPT(f,row){
 if(row.id==="eh101-merlin"){
   merlin(f);dutchTint(f,{[0xcccb62]:0x796f50});
   const c=new Color(),sand=new Color(0x9c8162);
   for(const g of f.parts){const attr=g.attributes.color,p=g.attributes.position;
     if(c.fromBufferAttribute(attr,0).getHex()!==0x667153)continue;
     for(let j=0;j<p.count;j++){const x=p.getX(j),y=p.getY(j),z=p.getZ(j);
       if(Math.sin(z*2.1+y*1.4)+.65*Math.sin(x*3.1-y*1.4+z)>.66)attr.setXYZ(j,sand.r,sand.g,sand.b);}}
   return;
 }
 const [,len,h]=row.size,nose=-len*.23,r=1.20,mid=h*.4,dep=h*.226;
 helicopter(f,{...row,family:"hawk"});
 // The old round canopy obscured the angular front glazing.
 f.parts=f.parts.filter(g=>{const p=g.attributes.position;
   g.computeBoundingBox();const box=g.boundingBox,depth=box.max.z-box.min.z;
   return !(depth>Math.abs(nose)*.63&&depth<Math.abs(nose)*.71&&box.max.x-box.min.x>r*1.59&&box.max.z<nose*.19);});
 const body=0x4f574c,seq=[[nose*.994,.112,mid,dep*.155],[nose*.852,.84,mid,dep*.703],[nose*.50,r,mid,dep],[nose*.397,r,mid,dep]];
 const skin=skinSurface(seq,.72);skinPanels(f,skin,seq,body);
 for(const s of sides){for(const [a,b,z0,z1] of [[.065,.70,.909,.718],[.76,1.26,.834,.563]]){
     paintPatch(f,skin,s*a,s*b,nose*z0,nose*z1,-nose*.022,glass,.047);}
   f.box(s*1.239,mid-.073,nose*.017,.046,dep*.204,Math.abs(nose)*.65,0x954d44);}
}
