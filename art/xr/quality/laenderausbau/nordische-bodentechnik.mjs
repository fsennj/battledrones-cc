import {CylinderGeometry,TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],rubber=0x30363a,steel=0x888f8f,trim=0x4c5357,ivory=0xdadbd4;
function tyre(f,x,z,pale){
  const y=.257,s=Math.sign(x);
  f.part(new CylinderGeometry(.257,.257,.137,28),rubber,x,y,z,0,0,Math.PI/2);
  f.rod([x+s*.068,y,z],[x+s*.077,y,z],.157,pale?0x9da3a2:0x42484a);
  f.rod([x+s*.078,y,z],[x+s*.088,y,z],.066,trim);
  for(let i=0;i<5;i++){const a=2*Math.PI*i/5;f.rod([x+s*.079,y+.095*Math.sin(a),z+.095*Math.cos(a)],[x+s*.086,y+.095*Math.sin(a),z+.095*Math.cos(a)],.014,steel);}
}
function modelNumber(f,x,y,z,side){
  const seg=[[-.030,.063,.030,.063],[.035,.057,.035,.009],[.035,-.008,.035,-.056],
    [-.030,-.063,.030,-.063],[-.035,-.008,-.035,-.056],[-.035,.057,-.035,.009],[-.030,0,.030,0]];
  for(const [j,indices]of [[0,[0,1,2]],[1,[1,2,5,6]],[2,[0,1,2,3,4,5]],[3,[0,1,2,3,4,5]]]){
    for(const i of indices){
      const [a,b,c,d]=seg[i],offset=(j-1.5)*.104;
      f.rod([x,y+b,z-side*(offset+a)],[x,y+d,z-side*(offset+c)],.011,0x4c565c);
    }
  }
}
export function batteryCart(f,{country}){
  const apron=country==="SE",bodyFront=-1.315,bodyRear=1.365;
  f.box(0,.525,.02,1.64,.158,2.69,apron?trim:0xa3a5a0);
  const bottom=.614,top=1.507,base=.837,roof=.777;
  for(const s of sides){
    panel(f,[[s*base,bottom,bodyFront],[s*roof,top,bodyFront],[s*roof,top,bodyRear],[s*base,bottom,bodyRear]],ivory);
    for(const z of [-1.01,1.01])tyre(f,s*.729,z,apron);
  }
  for(const z of [bodyFront,bodyRear]){
    const col=apron&&z===bodyRear?0x4684a6:ivory;
    panel(f,[[-base,bottom,z],[base,bottom,z],[roof,top,z],[-roof,top,z]],col);
  }
  f.box(0,top,.025,roof*2,.043,2.68,ivory);
  for(const s of sides){
    const edge=s*.920,inner=s*.813;
    const z1=-.968,z2=1.329;
    if(apron){
      f.box(s*.822,.542,.07,.112,.11,2.19,trim);
      for(let j=0;j<2;j++)f.box(s*.865,.422-j*.055,.07,.085,.040,1.30-j*.18,rubber);
      panel(f,[[s*.792,1.495,1.11],[s*.792,1.495,bodyRear],[s*.844,.62,bodyRear],[s*.844,.62,1.11]],0x387c9d);
      for(const z of [-.61,-.29,.05]){
        const q=s*.823;
        panel(f,[[q,1.014,z],[q,1.133,z-.076],[q,1.152,z-.178],[q,1.065,z-.120]],0x639969);
      }
      seam(f,[[s*.833,.86,-.75],[s*.82,.97,-.53],[s*.807,1.12,-.28],[s*.794,1.32,-.45],[s*.786,1.49,-.39]],.014,0x75a477);
    }else{
      // Open cable trough with sloping ends and a visible bundle below the upper lip.
      panel(f,[[inner,.822,z1],[inner,.822,z2],[edge,.576,z2-.030],[edge,.576,z1+.030]],trim);
      f.box(edge,.646,(z1+z2)/2,.047,.19,z2-z1-.054,rubber);
      for(const z of [z1,z2])panel(f,[[inner,.926,z],[inner,.548,z],[edge,.548,z],[edge,.74,z]],rubber);
      seam(f,[[s*.853,.772,.91],[s*.879,.794,.69],[s*.92,.79,.49],[s*.933,.70,.39],[s*.927,.596,.292],[s*.920,.59,.17],[s*.901,.691,.06],[s*.85,.767,-.14]],.022,0xc55b39);
      f.box(s*.814,1.256,-.812,.11,.258,.226,0xa4a59e);
      for(let j=0;j<5;j++)f.box(s*.872,1.158+j*.042,-.812,.019,.012,.175,0x6a7070);
    }
    modelNumber(f,s*.822,1.254,.47,s);
    const labelX=s*.813;
    panel(f,[[labelX,1.181,.865],[labelX,1.181,.689],[labelX,1.378,.718],[labelX,1.378,.89]],0x465463);
    f.box(s*.824,1.215,.787,.010,.029,.095,0x659eb0);
  }
  f.box(-.116,1.063,bodyFront-.007,.012,.867,.019,0x78807e);
  f.box(.38,1.238,bodyFront-.019,.168,.346,.053,trim);
  f.box(.38,1.320,bodyFront-.05,.103,.102,.022,0x78898a);
  f.box(.38,1.165,bodyFront-.05,.099,.055,.022,0xb2b4a9);
  f.box(.38,1.007,bodyFront-.038,.148,.11,.04,0xc4a044);
  f.rod([.38,1.01,bodyFront-.054],[.38,1.01,bodyFront-.103],.031,0xac5142);
  for(const [x,c] of [[-.27,0x4a7292],[.30,0xd38d41]]){
    f.rod([x,1.523,-.86],[x,1.548,-.86],.066,trim);f.rod([x,1.549,-.86],[x,1.598,-.86],.054,c);
  }
  f.rod([0,.27,-1.03],[0,.25,-1.64],.047,trim);
  for(const s of sides)seam(f,[[s*.131,.26,-1.58],[s*.122,.39,-1.625],[s*.079,1.34,-1.68]],.037,trim);
  f.part(new TorusGeometry(.084,.026,8,24),trim,0,1.405,-1.689);
  if(apron){
    seam(f,[[.84,.52,.85],[.895,.477,.68],[.902,.379,.44],[.902,.369,.23],[.89,.471,.04],[.85,.519,-.06]],.021,rubber);
  }
}

export function skipatrol(f){
  const shell=0xdadbd2,lip=0x4b4c48,red=0xc94b3b,shadow=0xb73d32;
  // Maximum bare-hull envelope is 0.58 m wide, 2.00 m long and 0.25 m high.
  const stations=[[-1,.055,.246,.186],[-.944,.181,.25,.115],[-.788,.262,.244,.058],[-.58,.286,.235,.018],[0,.29,.230,0],[.58,.283,.230,.015],[.82,.253,.234,.068],[.956,.162,.244,.136],[1,.048,.247,.195]];
  const contour=([z,b,top,base])=>[[-b,top,z],[-b*.94,base+(top-base)*.58,z],[-b*.77,base+.023,z],[-b*.46,base,z],[b*.46,base,z],[b*.77,base+.023,z],[b*.94,base+(top-base)*.58,z],[b,top,z]];
  const rings=stations.map(contour);
  for(let j=1;j<rings.length;j++){
    for(let i=0;i<7;i++)panel(f,[rings[j-1][i],rings[j][i],rings[j][i+1],rings[j-1][i+1]],shell);
    for(const i of [0,7])seam(f,[rings[j-1][i],rings[j][i]],.008,lip);
  }
  for(const ring of [rings[0],rings.at(-1)])panel(f,ring,shell);
  // Soft cover with an asymmetric ridge and low points under the restraint bands.
  const bAt=z=>.272*Math.sqrt(Math.max(.005,1-(Math.abs(z)/1.002)**4));
  const hAt=z=>.367+.069*Math.cos((z+.18)*2.7)-.082*Math.abs(z)**5-.021*Math.cos((z-.17)*16);
  const cover=(z,u)=>[u*bAt(z),.240+(hAt(z)-.240)*Math.sqrt(Math.max(0,1-u*u)),z];
  const zs=[-.983,-.932,-.81,-.70,-.54,-.39,-.23,-.08,.08,.22,.41,.60,.75,.89,.98];
  const us=[-1,-.83,-.5,-.12,.26,.63,.86,1];
  for(let j=1;j<zs.length;j++)for(let i=1;i<us.length;i++){
    const a=zs[j-1],b=zs[j],u=us[i-1],v=us[i];
    panel(f,[cover(a,u),cover(b,u),cover(b,v),cover(a,v)],(j+i)%5===0?shadow:red);
  }
  for(const z of [-.69,-.24,.08,.57]){
    for(let i=1;i<us.length;i++){
      const p=(zz,v)=>{const [x,y]=cover(zz,v);return [x*1.011,y+.006,zz];};
      panel(f,[p(z-.012,us[i-1]),p(z+.012,us[i-1]),p(z+.012,us[i]),p(z-.012,us[i])],rubber);
    }
  }
  for(const s of sides){
    seam(f,stations.map(([z,b,y])=>[s*b,y+.017,z]),.012,rubber);
    const points=[[-.97,.275],[-1.145,.277],[-1.179,.288],[-1.19,.315],[-1.18,.371],[-1.15,.402],[-1.032,.402],[-1.004,.37],[-1.02,.30],[-.971,.282],[-.49,.265],[.44,.269],[.99,.285],[1.004,.334],[1.033,.381],[1.144,.381],[1.177,.35],[1.176,.304],[1.145,.279],[.97,.276]];
    seam(f,points.map(([z,y])=>[s*(Math.abs(z)>.95?.18:.272),y,z]),.012,rubber);
    seam(f,[[s*.257,.154,-.67],[s*.282,.246,-.61],[s*.266,.268,-.48]],.009,steel);
    f.rod([s*.207,.103,-.79],[s*.212,.031,-.548],.011,steel);
    f.rod([s*.212,.031,-.548],[s*.212,.028,.58],.011,steel);
  }
}
