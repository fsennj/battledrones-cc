import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {blades} from "../bundesheer/luftfahrt.mjs";

const red=0xc2423e, yellow=0xe6b741, pearl=0xd6d9d5, dark=0x323d45, glass=0x536e80;
const sides=[-1,1];
function wing(f,points,base,thick,colour){
  const upper=points.map(([x,z])=>[x,base+Math.abs(x)*.041,z]);
  const lower=upper.map(([x,y,z])=>[x,y-thick,z]);
  panel(f,upper,colour);panel(f,lower,colour);
  for(let i=0;i<points.length;i++){const j=(i+1)%points.length;panel(f,[upper[i],upper[j],lower[j],lower[i]],colour);}
}
export function displayTrainer(f,{id,size:[w,l,h]}){
  const prop=id==="pilatus-pc-21",axis=prop?1.62:1.75, radius=prop?.52:.64, depth=prop?.59:.70;
  const rings=(prop?[
    [-.463,.325,.345,0],[-.390,.55,.63,0],[-.326,.72,.81,0],[-.310,.76,.84,0],[-.234,.94,.948,0],
    [-.132,1,1,0],[.054,.98,1,0],[.162,.81,.82,.055],[.36,.41,.42,.18],[.475,.06,.12,.18]
  ]:[
    [-.498,.021,.035,-.02],[-.451,.38,.38,-.015],[-.372,.67,.67,0],[-.267,.88,.86,.04],
    [-.168,.98,1,.075],[-.053,1,1,.096],[.134,.93,.91,.082],[.234,.78,.79,.07],[.380,.445,.55,.035],[.428,.31,.40,.02]
  ]);
  const v=(r,a)=>[Math.sin(a)*r[1]*radius,axis+r[3]+Math.cos(a)*r[2]*depth,r[0]*l];
  for(let k=1;k<rings.length;k++)for(let j=0;j<24;j++){
    const a=2*Math.PI*j/24,b=a+Math.PI/12,cos=Math.cos((a+b)/2);
    const base=prop?(k<=2?red:k===3?yellow:cos>.72?red:cos>.57?yellow:pearl)
      :(k===1?dark:k===2?red:k===3&&cos>.24?red:cos>.86&&k<6?red:k>7&&cos<.0?red:pearl);
    panel(f,[v(rings[k-1],a),v(rings[k],a),v(rings[k],b),v(rings[k-1],b)],base);
  }
  for(const r of [rings[0],rings.at(-1)])panel(f,Array.from({length:24},(_,j)=>v(r,j*Math.PI/12)),dark);
  // Paint follows the fuselage skin on each side so the cheek markings are visible in profile.
  const cheek=(z,angle,side,offset)=>{
    const i=rings.findIndex(r=>r[0]>=z),a=rings[i-1],b=rings[i],t=(z-a[0])/(b[0]-a[0]);
    const r=a.map((n,j)=>n+(b[j]-n)*t),point=v(r,side*angle);
    point[0]+=side*offset;return point;
  };
  if(!prop)for(const side of sides){
    const bolt=[[-.377,1.08],[-.201,.89],[-.244,1.22],[-.194,1.24],[-.278,1.56],[-.249,1.54],[-.338,1.91]];
    seam(f,bolt.map(([z,a])=>cheek(z,a,side,.024)),.035,yellow);
  }
  for(const side of sides){
    const centre=cheek(prop?.139:.174,1.55,side,.021);
    for(const [extra,size,ink] of [[0,1,red],[.013,.65,yellow],[.027,.31,red]]){
      const x=centre[0]+side*extra;
      f.rod([x,centre[1],centre[2]],[x+side*.021,centre[1],centre[2]],(prop?.16:.17)*size,ink);
    }
  }
  const cap=prop?[[-.247,.075,.05,.31],[-.197,.312,.238,.49],[-.104,.40,.41,.50],
    [.006,.41,.42,.53],[.095,.34,.31,.49],[.147,.06,.075,.34]]:
    [[-.344,.04,.06,.30],[-.285,.28,.21,.49],[-.206,.426,.383,.63],
      [-.143,.439,.41,.694],[-.075,.393,.39,.69],[.022,.15,.13,.69]];
  const canopy=(r,a)=>[Math.sin(a)*r[1],axis+r[3]+Math.cos(a)*r[2],r[0]*l];
  for(let k=1;k<cap.length;k++)for(let j=0;j<12;j++){
    const a=-Math.PI*.50+j*Math.PI/12,b=a+Math.PI/12;
    panel(f,[canopy(cap[k-1],a),canopy(cap[k],a),canopy(cap[k],b),canopy(cap[k-1],b)],glass);
  }
  for(const k of [1,3,cap.length-1]){
    const path=Array.from({length:15},(_,j)=>canopy(cap[k],-Math.PI/2+j*Math.PI/14));
    seam(f,path,k===3?.036:.024,red);
  }
  const wingY=axis-.267;
  for(const s of sides){
    const xy=(x,z)=>[x*s*w,z*l];
    const mid=prop?-.106:-.083,tip=prop?-.022:.052,rear=prop?.087:.147;
    wing(f,[xy(.027,mid),xy(.384,tip-.016),xy(.495,tip+.010),xy(.492,rear-.030),xy(.395,rear),xy(.035,.157)],wingY,.108,pearl);
    wing(f,[xy(.406,tip-.011),xy(.495,tip+.010),xy(.492,rear-.030),xy(.411,rear-.005)],wingY+.013,.129,red);
    wing(f,[xy(.385,tip-.017),xy(.404,tip-.013),xy(.409,rear-.004),xy(.390,rear+.001)],wingY+.014,.119,yellow);
    const tailY=axis+(prop?.23:.49);
    wing(f,[xy(.009,.294),xy(.191,.372),xy(.218,.417),xy(.191,.431),xy(.002,.410)],tailY,.066,prop?yellow:red);
    if(!prop){
      const zz=-.111*l,x=s*radius*.96;
      f.egg(x,axis+.020,zz+.49,.36,.78,1.55,pearl);
      f.rod([x,axis+.06,zz-.095],[x,axis+.07,zz-.143],.225,red);
      f.rod([x,axis+.07,zz-.144],[x,axis+.07,zz-.160],.165,dark);
    }
    const xx=s*(prop?1.18:1.32),z=l*(prop?.027:.054),r=prop?.232:.28;
    f.rod([xx*.75,wingY-.022,z+.12],[xx,r,z],.057,0x93999a);
    f.wheel(xx,r,z,r,.13);
  }
  const y0=axis+.14,z0=prop?.213:.226;
  const fin=[[z0,y0],[.385,h*.96],[.425,h],[.490,h*.982],[.476,y0+.11]];
  for(const s of sides){const face=pts=>pts.map(([z,y])=>[s*.049,y,z*l]);panel(f,face(fin),prop?red:pearl);
    const patch=prop?[[.269,y0+.19],[.405,h*.76],[.484,h*.616],[.476,y0+.16]]
      :[[.282,y0+.20],[.435,h*.699],[.397,h*.712],[.466,h*.829],[.442,h*.846],[.489,h*.938],[.476,y0+.13]];
    const paint=patch.map(([z,y])=>[s*.059,y,z*l]);panel(f,paint,prop?yellow:red);
    if(!prop)seam(f,paint.slice(0,-1),.027,yellow);
    const numeral=prop?[[.426,.86],[.434,.88],[.434,.72]]:
      [[.447,.765],[.456,.777],[.465,.762],[.463,.738],[.451,.729],[.464,.726],[.466,.700],[.454,.691],[.446,.699]];
    seam(f,numeral.map(([z,y])=>[s*.070,h*y,z*l]),prop?.031:.039,prop?pearl:yellow);
  }
  for(let k=0;k<fin.length;k++){const a=fin[k],b=fin[(k+1)%fin.length];panel(f,[[-.049,a[1],a[0]*l],[.049,a[1],a[0]*l],[.049,b[1],b[0]*l],[-.049,b[1],b[0]*l]],prop?red:pearl);}
  if(prop){blades(f,0,axis,-l*.47,1.195,5,"prop",dark);f.egg(0,axis,-l*.48,.30,.30,.49,dark);}
  else f.rod([0,axis+.02,l*.421],[0,axis+.02,l*.431],.205,dark);
  const noseZ=l*(prop?-.266:-.354);
  f.rod([0,axis-.29,noseZ+.12],[0,.192,noseZ],.044,0xa0a5a4);
  f.wheel(0,.19,noseZ,.19,.114);
}
