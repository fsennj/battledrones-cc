import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],orange=0xdc682b,shade=0xb84c30,ink=0x373d3e,rail=0xb5b8b0;
export function rescueLions(f,{size:[w,l,h]}){
  const stations=[[-.50,.023,.453],[-.454,.254,.417],[-.376,.390,.375],[-.267,.460,.342],[-.071,.476,.314],[.26,.477,.295],[.431,.433,.283]];
  const rim=(t,side)=>[t[1]*w*side,h*t[2],t[0]*l];
  const rings=stations.map(s=>{const [x,y,z]=rim(s,1);return [[-x,y,z],[x,y,z],[x*.87,y*.52,z],[x*.22,.019,z],[-x*.22,.019,z],[-x*.87,y*.52,z]];});
  for(let j=1;j<rings.length;j++)for(let i=0;i<6;i++){
    const a=rings[j-1],b=rings[j],k=(i+1)%6;
    panel(f,[a[i],a[k],b[k],b[i]],i===0?0xae5732:i===3?0x795142:shade);}
  panel(f,rings.at(-1),shade);
  for(const s of sides){const tube=stations.map(t=>rim(t,s));
    for(let j=1;j<tube.length;j++)f.rod(tube[j-1],tube[j],j===1?.097:.14,orange,.14);
    seam(f,tube.map(([x,y,z])=>[x+s*.13,y,z]),.019,0x9b583a);
    seam(f,tube.slice(1).map(([x,y,z])=>[x+s*.046,y+.124,z]),.014,rail);
    const x=s*w*.417;
    f.box(x+s*.01,h*.424,l*.100,.021,h*.112,l*.082,0xe7bf47);
    for(const t of [-.24,0,.24])f.box(x+s*.024,h*.426,l*(.099+t*.082),.017,h*.066,.018,ink);
    panel(f,[[x,h*.33,l*.159],[x,h*.539,l*.168],[x,h*.539,-l*.136],[x,h*.456,-l*.242],[x,h*.325,-l*.23]],orange);
    for(let j=0;j<7;j++){const z=l*(-.153+j*.022);panel(f,[[x+s*.008,h*.466,z],[x+s*.008,h*.466,z+.054],[x+s*.008,h*.505,z+.091],[x+s*.008,h*.505,z+.037]],ink);}}
  f.box(0,h*.398,-l*.309,w*.489,h*.102,l*.147,orange);
  f.box(0,h*.464,-l*.338,w*.464,h*.086,l*.072,orange);
  f.box(0,h*.389,l*.139,w*.319,h*.184,l*.117,orange);
  f.box(0,h*.495,l*.139,w*.286,.074,l*.102,ink);
  for(const s of sides){
    f.box(s*w*.116,h*.542,l*.185,w*.18,h*.201,.067,orange,-.12);
    f.rod([s*w*.08,h*.518,l*.079],[s*w*.08,h*.592,l*.039],.034,ink);}
  f.egg(0,h*.425,-l*.202,w*.32,.142,l*.109,0xab3f32);
  f.box(0,h*.480,l*.034,w*.352,h*.247,l*.113,orange);
  f.box(0,h*.612,l*.036,w*.32,.047,l*.087,ink);
  panel(f,[[-w*.192,h*.585,-l*.011],[w*.192,h*.585,-l*.011],[w*.181,h*.680,l*.018],[-w*.181,h*.680,l*.018]],0x637981);
  for(const s of sides){
    const x=w*.2*s;seam(f,[[x,h*.411,l*.119],[x,h*.622,l*.085],[x*.91,h*.765,l*.018],[x*.91,h*.765,-l*.005]],.020,rail);
    seam(f,[[s*w*.329,h*.305,l*.412],[s*w*.307,h*.535,l*.387],[s*w*.125,h*.871,l*.360]],.028,rail);
    f.rod([s*w*.31,h*.32,l*.286],[s*w*.15,h*.803,l*.36],.020,rail);
    f.rod([s*w*.22,h*.638,l*.377],[-s*w*.104,h*.84,l*.367],.019,rail);
    f.egg(s*w*.273,h*.534,l*.357,.302,.41,.31,0xe28835);}
  f.rod([-w*.127,h*.877,l*.36],[w*.127,h*.877,l*.36],.032,rail);
  f.rod([0,h*.872,l*.36],[0,h*.916,l*.36],.063,rail);
  f.rod([0,h*.916,l*.36],[0,h*.969,l*.36],.228,0xd8d7cc);
  f.rod([w*.201,h*.623,l*.017],[w*.198,h,l*.011],.012,rail);
}
export function spencerShell(f,{size:[w,l,h]}){
  const sections=[[-.5,.255,.901],[-.459,.438,.916],[-.341,.484,.953],[-.142,.5,.982],[.171,.495,.968],[.347,.459,.867],[.453,.384,.70],[.5,.254,.66]];
  const pos=(t,s,level)=>{const [z,wide,height]=t,y=level,weight=.79+.21*level;return [s*w*wide*weight,h*(.093+(height-.093)*y),z*l];};
  const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  for(let i=1;i<sections.length;i++){const a=sections[i-1],b=sections[i];
    panel(f,[pos(a,-1,0),pos(a,1,0),pos(b,1,0),pos(b,-1,0)],shade);
    for(const s of sides){
      const face=(a,b,lo,hi)=>panel(f,[pos(a,s,lo),pos(b,s,lo),pos(b,s,hi),pos(a,s,hi)],orange);
      face(a,b,0,.405);face(a,b,.80,1);
      if(i===1||i===sections.length-1){face(a,b,.405,.80);}
      else{const near=mix(a,b,.19),far=mix(a,b,.80);face(a,near,.405,.80);face(far,b,.405,.80);}
      seam(f,[pos(a,s,1),pos(b,s,1)],.009,orange);}}
  for(const t of [sections[0],sections.at(-1)])panel(f,[pos(t,-1,0),pos(t,1,0),pos(t,1,1),pos(t,-1,1)],orange);
  for(let j=1;j<sections.length;j++){
    const at=(e,sign)=>[sign*e[1]*w*.766,h*.391,e[0]*l*.940],a=sections[j-1],b=sections[j];
    panel(f,[at(a,-1),at(a,1),at(b,1),at(b,-1)],0x353537);}
  const mattress=sections.map(([z,width,height])=>[z*l*.938,width*w*.751,.269*h,.111*h]);f.hull(mattress,0x404143,12);
  for(const z of [-.254,-.057,.141,.300]){
    const buckle=z<0?-.16:.12;
    for(const s of sides){const pts=[[s*w*.451,h*.799,z*l],[s*w*.392,h*.709,z*l],[s*w*.265,h*.605,z*l],[w*buckle,h*.57,z*l]];
      for(let j=1;j<pts.length;j++){const p=pts[j-1],q=pts[j];panel(f,[p,q,[q[0],q[1],q[2]+.049],[p[0],p[1],p[2]+.049]],ink);}}
    f.box(w*buckle,h*.578,z*l+.024,.050,.014,.044,rail);}
  for(const s of sides)for(const [z,r] of [[-.315,.478],[.284,.466]]){
    const x=s*w*r;f.part(new TorusGeometry(.018,.005,6,16),steelGrey,x,h*.818,l*z,0,Math.PI/2,0);}
}
const steelGrey=0x969d99;
