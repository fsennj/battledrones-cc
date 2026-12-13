import {CylinderGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {opening} from "../tschechien/standort.mjs";
import {chassis} from "../bundeswehr/land.mjs";
import {tracked as cvFamily} from "../schweiz/land.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";

const sides=[-1,1],maroon=0x773642,cream=0xe4d9ba,iron=0x444b4d,slate=0x58636b;
function crossSection(f,sections,shape,paint){
  const points=([z,w,bottom,shoulder,roof])=>shape.map(([x,y])=>[x*w,bottom+(y<=.65?(shoulder-bottom)*y/.65:(shoulder-bottom)+(roof-shoulder)*(y-.65)/.35),z]);
  let previous=points(sections[0]);panel(f,previous,paint);
  for(const station of sections.slice(1)){const current=points(station);
    for(let i=0;i<shape.length;i++){const j=(i+1)%shape.length;panel(f,[previous[i],previous[j],current[j],current[i]],paint);}
    previous=current;}
  panel(f,previous,paint);
  // Locate the same outer skin for glass and lining. Bend each strip across
  // the original section stations so that it remains in front of the shell.
  return (z,v,lift=.019)=>{
    const i=Math.max(1,sections.findIndex(s=>s[0]>=z)),a=sections[i-1],b=sections[i],t=(z-a[0])/(b[0]-a[0]);
    const left=points(a),right=points(b),j=Math.floor(v),k=(j+1)%shape.length,u=v-j;
    const q=left[j].map((value,axis)=>(value*(1-u)+left[k][axis]*u)*(1-t)+(right[j][axis]*(1-u)+right[k][axis]*u)*t);
    q[0]+=Math.sign(q[0])*lift;q[1]+=lift;return q;
  };
}
function paintPatch(f,surface,levels,bands,ink){
  for(let k=1;k<levels.length;k++)for(let i=1;i<bands.length;i++){
    const a=bands[i-1],b=bands[i],lo=levels[k-1],hi=levels[k];
    panel(f,[surface(lo,a),surface(lo,b),surface(hi,b),surface(hi,a)],ink);}
}
export function dsbMy(f,{size:[w,l,h]}){
  const col=maroon;
  const shape=[[-.80,0],[.80,0],[.96,.085],[1,.49],[.982,.65],[.94,.81],[.79,.93],[.55,.988],[0,1],[-.55,.988],[-.79,.93],[-.94,.81],[-.982,.65],[-1,.49],[-.96,.085]];
  const half=[[-.497,.138,.285,.510,.548],[-.477,.347,.259,.572,.619],[-.441,.435,.247,.610,.651],[-.401,.472,.248,.612,.692],[-.376,.483,.251,.666,.818],[-.346,.488,.255,.784,.939],[-.318,.492,.258,.818,.963],[-.244,.493,.258,.827,.973]];
  const stations=[...half,...half.toReversed().map(([z,...rest])=>[-z,...rest])].map(([z,b,lo,mid,top])=>[l*z,w*b,h*lo,h*mid,h*top]);
  const skin=crossSection(f,stations,shape,col);
  f.box(0,h*.239,0,w*.80,h*.088,l*.87,iron);
  for(const s of sides){
    const z=s*l*.287;
    f.box(0,h*.161,z,w*.79,h*.138,l*.238,0x3d4143);
    for(const t of sides){
      f.box(t*w*.412,h*.180,z,.162,h*.161,l*.246,0x555c5c);
      f.box(t*w*.439,h*.198,z,.088,.089,l*.247,0x727472);
      for(const j of [-.079,0,.079]){const zz=z+l*j;f.wheel(t*w*.399,h*.112,zz,h*.112,w*.132);
        f.box(t*w*.45,h*.147,zz,.092,.23,.35,0x565858);}
      const flip=([x,y,zz])=>[t*x*w,y*h,s*zz*l];
      const face=(z,v)=>skin(s*l*z,t>0?v:16-v,.030);
      paintPatch(f,face,[.391,.376,.363,.347],[5.35,6,7,7.88],0x536a75);
      paintPatch(f,face,[.361,.346,.320,.313],[3.72,4,5,5.29],0x536a75);
      seam(f,[[.391,5.35],[.376,5.35],[.347,5.35],[.347,6],[.347,7],[.347,7.88]].map(([z,v])=>face(z,v)),.036,maroon);
      seam(f,[[.392,.608,.437],[.294,.588,.467],[.128,.542,.488],[.035,.527,.496]].map(flip),.046,0xd6ae57);
      for(const line of [.339,.603])seam(f,[[.419,line,.451],[.477,line,.399],[.495,line,.28],[.495,line,0]].map(flip),.036,cream);
      f.rod([t*w*.375,h*.582,s*l*.447],[t*w*.374,h*.59,s*l*.458],.122,cream);}
    f.box(0,h*.247,s*l*.48,w*.744,.29,.27,0x484d4d);
    for(const t of sides)f.rod([t*w*.292,h*.295,s*l*.479],[t*w*.292,h*.295,s*l*.5],.145,iron);
    for(let j=0;j<17;j++){const zz=l*(-.25+j*.031);
      f.box(s*w*.486,h*.750,zz,.037,h*.175,l*.025,0x596064);
      for(let k=0;k<3;k++)f.box(s*w*.494,h*(.686+k*.052),zz,.027,.025,l*.026,0x89918d);}
  }
  for(const zz of [-.133,.009,.164]){
    f.rod([0,h*.97,l*zz],[0,h*.992,l*zz],w*.188,iron);
    f.rod([0,h*.988,l*zz],[0,h,l*zz],w*.164,0x6d7276);
    for(const a of [-.50,0,.50])f.box(0,h*1.003,l*zz+a*.42,w*.224,.016,.025,iron);}
}
export function rescueRaft(f,{size:[w,l,h]}){
  const outline=[[-.36,-.5],[.36,-.5],[.5,-.36],[.5,.36],[.36,.5],[-.36,.5],[-.5,.36],[-.5,-.36]],rubber=0x383e3e,cloth=0xd78046;
  const point=([x,z],y,scale=1)=>[x*w*scale,h*y,z*l*scale];
  for(let j=0;j<outline.length;j++){
    const a=outline[j],b=outline[(j+1)%outline.length];
    for(const y of [.12,.29])f.rod(point(a,y,.90),point(b,y,.90),h*.105,rubber);
    const lower=[point(a,.36,.90),point(b,.36,.90)],shoulder=[point(a,.73,.79),point(b,.73,.79)],crown=[point(a,.965,.59),point(b,.965,.59)];
    if(j!==0){panel(f,[lower[0],lower[1],shoulder[1],shoulder[0]],cloth);panel(f,[shoulder[0],shoulder[1],crown[1],crown[0]],cloth);}
    else{
      for(const s of sides){
        const x=s*w*.255;panel(f,[[x,h*.42,-l*.452],[s*w*.321,h*.36,-l*.451],[s*w*.283,h*.72,-l*.396],[x,h*.70,-l*.402]],cloth);
        seam(f,[[x,h*.42,-l*.454],[x,h*.692,-l*.406],[s*w*.212,h*.782,-l*.365]],.027,0x625267);}
      panel(f,[[-w*.282,h*.727,-l*.395],[w*.282,h*.727,-l*.395],crown[1],crown[0]],cloth);
    }
    const mid=[(a[0]+b[0])*.5,(a[1]+b[1])*.5];seam(f,[point(a,.246,.981),point(mid,.155,.989),point(b,.246,.981)],.013,cream);}
  f.slab(outline.map(([x,z])=>[w*x*.595,l*z*.595]),h*.961,.044,cloth);
  f.slab(outline.map(([x,z])=>[w*x*.85,l*z*.85]),h*.124,.037,rubber);
  for(const s of sides)for(const q of [-.27,.18])f.box(s*w*.427,h*.065,q*l,.095,.18,.074,0xb98c61);
}
export function fynBarn(f,{size:[w,l,h]}){
  // Gable-end wall and hand-hewn bracing sit under the overhang of the hipped roof.
  const e=h*.416,timber=0x6b5442,plaster=0xc4b392,thatch=0x9f8662;
  f.box(0,e/2,0,w*.90,e,l*.914,plaster);
  const a=[[-w*.50,e,-l*.50],[w*.50,e,-l*.50],[w*.50,e,l*.50],[-w*.50,e,l*.50]];
  const ridge=[0,h,-l*.28],aft=[0,h,l*.28];
  panel(f,[a[0],a[1],ridge],thatch);panel(f,[a[1],a[2],aft,ridge],0x9b805c);
  panel(f,[a[2],a[3],aft],thatch);panel(f,[a[3],a[0],ridge,aft],0xa68b65);
  seam(f,[ridge,aft],.161,0x7f705a);
  for(const s of sides){const x=s*w*.455,z=s*l*.46;
    for(const y of [.10,.58,.94]){f.box(x,y*e,0,.16,.148,l*.92,timber);f.box(0,y*e,z,w*.91,.15,.16,timber);}
    for(let k=0;k<9;k++){const zz=l*(-.43+k*.108);f.box(x,e*.50,zz,.15,e,.131,timber);
      if(k<8)f.rod([x,e*.125,zz],[x,e*.56,zz+l*.099],.069,timber);}
    for(let j=-3;j<=3;j++)f.box(j*w*.133,e*.50,z,.142,e,.147,timber);
    for(const t of sides)f.rod([t*w*.403,e*.108,z],[t*w*.265,e*.55,z],.075,timber);}
  f.box(0,e*.395,-l*.465,w*.226,e*.79,.14,0x383a32);
  const arc=[];for(let j=0;j<=12;j++){const a=j*Math.PI/12;arc.push([w*.113*Math.cos(a),e*.79+Math.sin(a)*.59,-l*.469]);}
  panel(f,[[0,e*.79,-l*.469],...arc],0x383a32);seam(f,arc,.070,timber);
  for(const s of sides)f.box(s*w*.153,e*.436,-l*.475,w*.076,e*.876,.078,0x6c5e46);
}
export function islandMill(f,{size:[w,,h]}){
  const r=w*.232,base=h*.32,cap=h*.764,wood=0x675646;
  function cylinder(y0,y1,b,t,ink,segments=16){f.part(new CylinderGeometry(t,b,y1-y0,segments),ink,0,(y0+y1)/2,0);}
  cylinder(0,base,r*.98,r*.84,0xd5cdb7);cylinder(base,cap,r*.88,r*.58,0x494a46,8);
  for(const [a,b,ra,rb] of [[.758,.78,.71,.77],[.78,.809,.77,.74],[.809,.849,.74,.61],[.849,.880,.61,.37],[.880,.906,.37,.13],[.906,.916,.13,.052]])cylinder(h*a,h*b,r*ra,r*rb,0x424546);
  cylinder(base-.16,base+.08,r*1.22,r*1.22,wood);
  for(let j=0;j<18;j++){const a=j*Math.PI/9,b=(j+1)*Math.PI/9;
    const q=(t,y,rr)=>[rr*Math.sin(t),y,rr*Math.cos(t)];
    f.rod(q(a,base-.05,r*1.19),q(a,base-h*.164,r*.93),.067,wood);
    f.rod(q(a,base+.06,r*1.18),q(a,base+.95,r*1.18),.064,wood);
    for(const y of [base+.55,base+.95])f.rod(q(a,y,r*1.18),q(b,y,r*1.18),.049,wood);}
  for(const s of sides){opening(f,0,h*.535,s*r*.735,.67,1.04,s<0?0:Math.PI);
    f.rod([s*.28,h*.80,r*.17],[s*.29,h*.91,r*1.02],.077,wood);}
  const hub=[0,h*.755,-r*.75],span=w*.492;
  for(let j=0;j<4;j++){const angle=.43+j*Math.PI/2;
    const p=(t,o)=>[span*(Math.sin(angle)*t+Math.cos(angle)*o),hub[1]+span*(Math.cos(angle)*t-Math.sin(angle)*o),hub[2]-.068];
    f.rod(p(0,0),p(1,0),.104,0x9c7550);for(const o of [-.14,-.071])f.rod(p(.19,o),p(.998,o),.038,wood);
    for(let k=0;k<16;k++)f.rod(p(.22+k*.051,-.15),p(.22+k*.051,.022),.027,wood);}
  // Small rear fantail set perpendicular to the main sails.
  const fx=.15,fy=h*.912,fz=r*1.15;f.rod([-.38,fy,fz],[.40,fy,fz],.089,red);
  for(let i=0;i<9;i++){const t=i*2*Math.PI/9,p=(rr,off)=>[fx,fy+rr*Math.cos(t)-off*Math.sin(t),fz+rr*Math.sin(t)+off*Math.cos(t)];
    f.rod(p(0,0),p(1.38,0),.036,wood);panel(f,[p(.65,-.05),p(1.50,-.10),p(1.52,.21),p(.72,.09)],0xd0c9ae);}
}
function shipHull(f,stations,ink,deck){
  const sections=stations.map(([z,b,y])=>[[-b,y,z],[b,y,z],[b*.92,y*.53,z],[b*.55,.16,z],[-b*.55,.16,z],[-b*.92,y*.53,z]]);
  for(let i=1;i<sections.length;i++)for(let j=0;j<6;j++){
    const a=sections[i-1],b=sections[i],k=(j+1)%6;panel(f,[a[j],a[k],b[k],b[j]],j?ink:deck);}
  panel(f,sections[0],ink);panel(f,sections.at(-1),ink);
}
function saloon(f,w,z0,z1,y0,y1,ink){
  const plan=[[-w*.39,z0],[-w*.48,z0+.65],[-w*.50,z0+1.65],[-w*.50,z1-.85],[-w*.41,z1],[w*.41,z1],[w*.50,z1-.85],[w*.50,z0+1.65],[w*.48,z0+.65],[w*.39,z0]];
  f.slab(plan,y0,y1-y0,ink);f.slab(plan.map(([x,z])=>[x*1.056,(z-(z0+z1)*.5)*1.02+(z0+z1)*.5]),y1,.16,0xcdbb97);
  const count=Math.max(3,Math.round((z1-z0-1.7)/1.6));
  for(const s of sides)for(let j=0;j<count;j++)f.box(s*w*.502,y0+(y1-y0)*.61,z0+1.28+(z1-z0-2.52)*j/(count-1),.055,(y1-y0)*.52,.85,0x4c6267);
}
export function royalYacht(f){
  const hull=[[ -39.20,.03,5.48],[-35.65,1.66,4.84],[-29.32,3.68,4.06],[-19.16,4.81,3.69],[-5,5.20,3.53],[11.2,5.14,3.52],[22.3,4.97,3.86],[31.8,4.25,4.28],[36.6,2.60,4.79],[39.20,.41,5.18]];
  shipHull(f,hull,0xe5e3d7,0xaa8a66);
  for(const s of sides){for(const yy of [.72,.88])seam(f,hull.map(([z,b,h])=>[s*b*.989,h*yy,z]),.074,yy>.8?0xbbb19c:0xc7c5ba);
    for(let j=0;j<16;j++){const z=-26+j*3.53,i=hull.findIndex(t=>t[0]>=z),a=hull[i-1],b=hull[i],ratio=(z-a[0])/(b[0]-a[0]),x=a[1]+ratio*(b[1]-a[1]);
      f.rod([s*x*.964,2.75,z],[s*x*.985,2.75,z],.185,iron);}
    let rest=hull.slice(1,-1).map(([z,b,y])=>[s*b,y,z]);for(let j=0;j<rest.length;j++){let [x,y,z]=rest[j];f.rod([x,y,z],[x,y+.73,z],.046,cream);}
    seam(f,rest.map(([x,y,z])=>[x,y+.73,z]),.053,cream);}
  saloon(f,8.05,-22.5,19.40,3.59,5.62,cream);
  saloon(f,6.66,-18.6,8.67,5.78,7.62,0xc4a177);
  saloon(f,5.15,-16.4,-9.3,7.78,9.28,0xbb946a);
  for(const s of sides)for(let j=0;j<7;j++)f.rod([s*3.63,4.23,18+j*1.85],[s*3.63,6.10,18+j*1.85],.064,cream);
  f.box(0,6.13,24.3,7.88,.113,14.2,0xd6ccb4);
  f.rod([0,7.58,-1.41],[0,15.04,-.62],1.48,0xc8a273,1.26);f.rod([0,15.00,-.62],[0,15.55,-.58],1.27,iron);
  for(const [z,h] of [[-18.47,23.45],[16.18,30.97]]){f.rod([0,4,z],[0,h,z+1.04],.173,0x977448,.069);
    for(const s of sides){seam(f,[[s*4,4.04,z-10],[0,h-.37,z+1.04],[s*4,4.02,z+9.64]],.031,0x786b57);
      f.rod([0,h*.72,z+.72],[s*2.47,h*.72,z+.72],.064,wood);}}
  f.rod([0,4.76,35.6],[0,11.10,38.8],.065,wood);panel(f,[[0,10.98,38.71],[.14,10.61,41.87],[.18,8.72,41.68],[.02,9.25,38.61]],red);
  f.box(.098,9.98,39.53,.035,1.63,.14,cream);
}
export function gedser(f){
  const hull=[[-16.75,.041,3.33],[-14.3,1.67,2.91],[-10.6,2.78,2.66],[-5.2,3.32,2.46],[1.9,3.41,2.38],[9.72,3.15,2.47],[14.32,2.01,2.62],[16.75,.38,2.86]];
  shipHull(f,hull,0xa53c38,0x858a86);
  for(const s of sides){for(let i=1;i<hull.length;i++){
    const [z,b,y]=hull[i-1],[zz,bb,yy]=hull[i];panel(f,[[s*b*.966,y*.637,z],[s*b*.995,y*.799,z],[s*bb*.995,yy*.799,zz],[s*bb*.966,yy*.637,zz]],cream);}
    seam(f,hull.map(([z,b,y])=>[s*b,y+.63,z]),.046,iron);
    for(let i=1;i<hull.length-1;i++)f.rod([s*hull[i][1],hull[i][2],hull[i][0]],[s*hull[i][1],hull[i][2]+.64,hull[i][0]],.041,iron);}
  saloon(f,3.01,-7.24,-3.12,2.66,4.31,cream);saloon(f,2.77,.82,5.83,2.61,4.26,cream);
  f.box(0,2.79,9.40,3.73,.48,4.84,0x8b7053);
  for(const s of sides){
    f.egg(s*1.50,3.48,8.4,1.18,.77,4.3,0xc28855);
    for(const z of [6.56,10.18])f.rod([s*2.16,2.69,z],[s*2.07,4.47,z],.057,cream);
    for(const z of [-6,-2,2,6])f.rod([s*2.39,2.57,z],[0,10.81,-.62],.033,iron);}
  const z=-.62;
  f.rod([0,2.38,z],[0,10.17,z],.32,0x8e674d,.22);
  f.rod([0,10.17,z],[0,10.48,z],1.41,red);
  f.rod([0,10.48,z],[0,12.17,z],.99,red);
  f.rod([0,12.17,z],[0,13.35,z],.87,0xa8b3af);
  for(let j=0;j<12;j++){const a=j*Math.PI/6,b=(j+1)*Math.PI/6,point=(t,h,r)=>[Math.cos(t)*r,h,z+Math.sin(t)*r];
    f.rod(point(a,10.48,1.29),point(a,11.34,1.29),.04,cream);f.rod(point(a,11.34,1.29),point(b,11.34,1.29),.04,red);
    f.rod(point(a,12.15,.90),point(a,13.35,.90),.038,red);}
  f.rod([0,13.35,z],[0,13.94,z],1.24,red,.41);f.rod([0,13.93,z],[0,16.96,z],.074,iron,.028);
}
const wood=0x8b6a48;

export function sprinter(f,{size:[w,l,h]}){
  const ax=[-.296,.292],r=h*.123,body=0xe1e3dc;
  f.box(0,.50,0,w*.65,.26,l*.86,iron);
  for(const z of ax){f.rod([-w*.405,r,z*l],[w*.405,r,z*l],.064,iron);
    for(const s of sides){f.wheel(s*w*.423,r,z*l,r,.207);f.rod([s*w*.435,r,z*l],[s*w*.479,r,z*l],r*.51,0x8a9293);}}
  const stations=[[-.5,.358,.208,.36,.423],[-.455,.465,.203,.40,.477],[-.405,.473,.202,.43,.505],[-.325,.481,.202,.496,.645],[-.231,.484,.202,.700,.837],[-.155,.486,.204,.79,.938],[.372,.485,.204,.804,.944],[.486,.467,.206,.783,.924]];
  const shape=[[-.94,0],[.94,0],[1,.31],[.997,.65],[.967,.863],[.884,.97],[.737,1],[-.737,1],[-.884,.97],[-.967,.863],[-.997,.65],[-1,.31]];
  const skin=crossSection(f,stations.map(([z,x,a,b,c])=>[l*z,w*x,h*a,h*b,h*c]),shape,body);
  for(const s of sides){
    const xx=(x,y,z)=>[s*x*w,y*h,z*l];
    const face=(z,v)=>skin(z*l,s>0?v:13-v,.028);
    paintPatch(f,face,[-.386,-.325,-.231,-.210],[4.67,5,6,6.492],0x405d6b);
    paintPatch(f,face,[-.305,-.231,-.155,-.111],[2.88,3,4,4.30],0x435e69);
    paintPatch(f,face,[-.096,.057],[2.86,3,4,4.21],0x59717c);
    for(const [a,b] of [[-.449,.478],[-.18,.478]]){f.box(s*w*.482,h*(a<-.2?.404:.239),l*(a+b)/2,.055,h*(a<-.2?.073:.038),l*(b-a),red);}
    for(let j=0;j<7;j++){const z=.071+j*.06;panel(f,[xx(.474,.868,z),xx(.477,.891,z+.031),xx(.468,.891,z+.051),xx(.471,.868,z+.020)],red);}
    for(const z of ax){const path=Array.from({length:13},(_,i)=>{const a=i*Math.PI/12;return [s*w*.484,r+r*1.1*Math.sin(a),z*l+r*1.1*Math.cos(a)];});seam(f,path,.044,iron);}
    f.box(s*w*.360,h*.408,-l*.485,w*.179,.137,.058,cream);
    f.box(s*w*.337,h*.432,l*.485,.095,.43,.087,red);
    f.box(s*w*.218,h*.645,l*.487,w*.335,h*.204,.041,0x4f6572);}
  f.box(0,h*.401,-l*.498,w*.503,.181,.057,iron);f.box(0,h*.222,-l*.494,w*.78,.094,.092,iron);
  for(const zz of [-.157,.372]){f.box(0,h*.965,l*zz,w*.76,.108,.147,0x365371);
    for(const s of sides)f.box(s*w*.27,h*.988,l*zz,w*.201,.079,.137,0x527aaf);}
}
export function luggage(f,{size:[w,l,h]}){
  const brown=0x8d6447,metal=0x665a4f;
  f.box(0,h*.267,0,w*.88,.086,l*.88,brown);
  for(const s of sides){for(const t of sides){
    f.wheel(s*w*.399,h*.144,t*l*.308,h*.144,.074);
    f.rod([s*w*.404,h*.287,t*l*.416],[s*w*.404,h*.88,t*l*.416],.033,metal);}
    f.rod([s*w*.404,h*.88,l*.416],[s*w*.404,h*.88,-l*.416],.029,metal);}
  for(const [x,z,ww,dd,hh,base,col] of [[-.13,-.22,.52,.35,.36,.31,0x8c6749],[.14,.17,.49,.38,.37,.31,0xb0865b],[-.077,.19,.56,.28,.20,.691,0x765744],[.04,-.20,.49,.27,.19,.68,0x684c40]]){
    f.box(w*x,h*(base+hh*.5),l*z,w*ww,h*hh,l*dd,col);
    for(const t of sides){f.box(w*(x+t*ww*.321),h*(base+hh*.51),l*z,w*.020,h*hh*1.04,l*dd*1.01,0x544839);}
    f.box(w*x,h*(base+hh)+.034,l*z,w*ww*.26,.051,.039,metal);}
}

export function scout(f,{size:[w,l,h]}){
  const green=0x66705b,r=.449;chassis(f,w,l,r,[-.318,.310]);
  panelBody(f,w*.858,-l*.48,l*.462,r*1.18,h*.598,h*.595,.239,.093,green);
  const hood=[[-.486,.311,.437],[-.421,.385,.521],[-.266,.410,.587],[-.231,.411,.609]];
  for(const s of sides){for(let i=1;i<hood.length;i++){
    const [z0,b0,y0]=hood[i-1],[z1,b1,y1]=hood[i];
    panel(f,[[0,y0*h,z0*l],[s*b0*w,y0*h,z0*l],[s*b1*w,y1*h,z1*l],[0,y1*h,z1*l]],i%2?green:0x626b56);}
    for(const z of [-.319,.310]){const rim=[[-.135,.515],[-.091,.627],[.082,.627],[.129,.524]];
      for(let i=1;i<rim.length;i++){const [a,b]=rim[i-1],[c,d]=rim[i];
        panel(f,[[s*w*.501,h*b,l*(z+a)],[s*w*.501,h*d,l*(z+c)],[s*w*.420,h*d+.028,l*(z+c)],[s*w*.420,h*b+.028,l*(z+a)]],0x596052);}}
    f.box(s*w*.42,h*.326,l*.024,.15,.102,l*.42,iron);}
  const sample=[[-.245,.406,.511,.604,.66],[-.148,.401,.505,.759,.88],[-.064,.413,.505,.824,.942],[.275,.407,.503,.822,.94],[.393,.391,.506,.77,.878]];
  const section=[[-.883,0],[.883,0],[1,.43],[.982,.65],[.855,1],[-.855,1],[-.982,.65],[-1,.43]];
  const skin=crossSection(f,sample.map(([z,x,lo,sh,roof])=>[l*z,w*x,h*lo,h*sh,h*roof]),section,green);
  for(const s of sides){const point=(z,v)=>skin(l*z,s>0?v:9-v,.027);
    paintPatch(f,point,[-.222,-.148,-.089],[3.92,4,4.489],0x405967);
    for(const [a,b] of [[-.111,.046],[.084,.235]]){paintPatch(f,point,[a,b],[2.91,3,3.82],0x415966);
      seam(f,[[a,2.90],[a,3],[a,3.83],[b,3.83],[b,3],[b,2.90],[a,2.90]].map(([z,v])=>point(z,v)),.027,iron);
      f.box(s*w*.419,h*.675,b*l-.085,.039,.045,.141,iron);}
    for(const z of [-.074,.219])f.box(s*w*.42,h*.566,z*l,.032,.064,.108,iron);
    f.box(s*w*.319,h*.465,-l*.477,.225,.131,.107,cream);}
  f.box(0,h*.438,-l*.481,w*.59,h*.17,.088,iron);
  for(let i=0;i<6;i++)f.box(0,h*(.373+i*.026),-l*.490,w*.58,.025,.046,0x83917d);
  f.box(0,h*.329,-l*.493,w*.87,.140,.132,0x545b53);
  f.rod([w*.23,h*.932,l*.128],[w*.21,h*1.10,l*.141],.015,iron);
}
export function cv35(f,r){
  cvFamily(f,{id:"cv90",size:r.size});const [w,l,h]=r.size;
  const plates=[0x64705c,0x6e745b,0x4e5c50,0x596453];
  for(const s of sides)for(let i=0;i<6;i++){
    const z=l*(-.352+i*.132),col=plates[(i+(s+1))%4];
    f.box(s*w*.484,h*.553,z,.092,h*.222,l*.121,col);
    for(const t of sides)f.box(s*w*.501,h*.597,z+t*l*.034,.044,.048,.057,0x676c60);}
}
export function centurion(f,{size:[w,l,h]}){
  const length=l*.743,olive=0x68715a,edge=0x596252;
  running(f,w*.913,length*.95,0,.402,6);
  panelBody(f,w*.91,-length*.492,length*.46,.58,h*.468,h*.470,.97,.11,olive);
  for(const s of sides){
    for(let j=0;j<5;j++){const z=length*(-.362+j*.181);
      f.box(s*w*.461,h*.416,z,w*.12,.176,length*.166,edge);
      f.box(s*w*.451,h*.512,z,w*.146,.10,length*.172,olive);}
    f.box(s*w*.379,h*.49,-length*.419,.49,.111,.70,olive,-.27);
    f.box(s*w*.381,h*.535,-length*.413,.32,.102,.61,0x999989,-.21);
    f.rod([s*w*.292,h*.518,-length*.420],[s*w*.292,h*.518,-length*.452],.091,cream);
    for(let j=0;j<9;j++)f.box(s*w*.215,h*.484,length*(.23+j*.019),w*.31,.047,.059,edge);}
  const ty=h*.635,z=-length*.018;
  f.hull([[z-1.46,.57,ty,.44],[z-1.10,.95,ty,.60],[z-.47,1.13,ty,.64],[z+.39,1.10,ty,.55],[z+.94,.84,ty-.035,.45],[z+1.21,.60,ty-.105,.36]],olive,14);
  f.egg(0,ty,z-1.215,1.32,.99,.81,edge);
  f.rod([0,ty+.039,z-1.40],[0,ty+.070,-l*.605],.124,olive,.092);
  for(const s of sides){f.box(s*.892,ty+.175,z+.33,.250,.367,.898,olive);
    f.rod([s*.531,ty+.525,z+.151],[s*.531,ty+.657,z+.151],.288,edge);
    f.rod([s*.531,ty+.648,z+.151],[s*.531,ty+.721,z+.151],.261,olive);}
}

export function ferguson(f,{size:[w,l,h]}){
  const zinc=0x99a59e,bearing=0x858f89,dark=0x434c4d,blue=0x697e82;
  for(const s of sides){
    for(const [z,r,ww] of [[-.32,.278,.142],[.27,.505,.263]]){
      const x=s*(w*.50-ww*.50);
      f.wheel(x,r,l*z,r,ww);
      f.rod([x+s*.017,r,l*z],[x+s*ww*.52,r,l*z],r*.70,bearing);
      f.rod([x+s*ww*.52,r,l*z],[x+s*ww*.54,r,l*z],r*.54,zinc);
      for(let i=0;i<6;i++){const a=i*Math.PI/3;f.egg(x+s*ww*.55,r+r*.29*Math.sin(a),l*z+r*.29*Math.cos(a),.031,.035,.035,dark);}}
    f.rod([s*.18,.586,-l*.219],[s*w*.428,.278,-l*.32],.049,bearing);
    f.rod([s*.21,.496,l*.26],[s*w*.380,.505,l*.27],.091,bearing);
    const center=l*.27;
    for(let k=0;k<12;k++){const a=Math.PI*(.03+.94*k/12),b=Math.PI*(.03+.94*(k+1)/12);
      const point=(t,x)=>[s*w*x,.506+.541*Math.sin(t),center+.546*Math.cos(t)];
      panel(f,[point(a,.278),point(a,.494),point(b,.494),point(b,.278)],zinc);}
  }
  f.box(0,.39,-.055,.24,.166,l*.65,bearing);
  f.box(0,.593,-l*.154,.35,.28,l*.358,bearing);
  for(const s of sides){for(let i=0;i<5;i++)f.egg(s*.162,.62,l*(-.28+i*.065),.074,.157,.143,blue);
    f.rod([s*.19,.516,-l*.21],[s*.194,.490,.07],.027,dark);}
  const hood=[[-l*.44,.108,.799,.181],[-l*.41,.228,.831,.206],[-l*.33,.279,.846,.205],[l*.031,.278,.860,.205],[l*.064,.239,.855,.155]];
  f.hull(hood,zinc,16);f.box(0,.794,-l*.438,.257,.228,.041,dark);
  for(let k=0;k<7;k++)f.box(-.108+k*.036,.794,-l*.447,.015,.215,.022,bearing);
  f.rod([0,.556,.40],[0,.778,.49],.047,bearing);f.egg(0,.808,.502,.43,.094,.407,zinc);
  f.rod([0,.627,.294],[0,.964,.096],.027,dark);
  const steering=Array.from({length:17},(_,i)=>{const a=i*Math.PI/8;return [.165*Math.cos(a),.966+.060*Math.sin(a),.10+.127*Math.sin(a)];});
  seam(f,steering,.018,dark);for(const t of [0,6,11])f.rod([0,.966,.10],steering[t],.013,dark);
  f.rod([-.21,.508,-.59],[-.209,.339,.12],.036,bearing);
}

const red=0x9b4f45;

