import {LatheGeometry, Vector2} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const hullGrey=0x79878c, deck=0x555e62, timber=0xae8760, linen=0xe1dacc, iron=0x333d40;
const sides=[-1,1];

function hull(f,{colour=hullGrey,deckColour=deck,beam=1,depth=.85,bow=.045,stern=.76,x=0,offset=0}={}){
  const stations=[[-5,bow,.14],[-4.46,.48,.09],[-3.4,.82,.035],[-1.8,1,0],[1.7,1,0],[3.7,.93,.015],[4.75,stern,.045]];
  const rings=stations.map(([z,k,lift])=>{
    const w=k*beam,y=depth+lift;
    return [[-w+x,y,z+offset],[w+x,y,z+offset],[x+w*.82,.30*y,z+offset],[x+w*.36,.04,z+offset],[x-w*.36,.04,z+offset],[x-w*.82,.30*y,z+offset]];
  });
  for(let i=1;i<rings.length;i++)for(let j=0;j<6;j++){
    const k=(j+1)%6;panel(f,[rings[i-1][j],rings[i][j],rings[i][k],rings[i-1][k]],j===0?deckColour:colour);
  }
  panel(f,rings[0],colour);panel(f,rings.at(-1),colour);
  return depth;
}
function house(f,x,y,z,w,h,l,col=hullGrey){
  f.box(x,y+h*.5,z,w,h,l,col);
  for(const s of sides)for(let k=0;k<Math.max(2,Math.round(3*l));k++){
    const n=Math.max(2,Math.round(3*l));
    f.box(x+s*(w*.5+.003),y+h*.68,z+l*((k+.5)/n-.5),.014,h*.34,l*.73/n,"glass");
  }
  const n=Math.max(3,Math.round(6*w));
  for(let k=0;k<n;k++)f.box(x+w*((k+.5)/n-.5),y+h*.68,z-l*.5-.007,w*.76/n,h*.36,.018,"glass");
  f.box(x,y+h,z,w*1.04,.055,l*1.025,col);
}
function mast(f,x,y,z,height,lattice=false){
  f.rod([x,y,z],[x,y+height,z],height*.041,iron,height*.014);
  for(const h of [.51,.78])f.rod([x-height*.19,y+height*h,z],[x+height*.19,y+height*h,z],.020,"grey");
  if(lattice)for(const s of sides)f.rod([x+s*.18,y,z+.15],[x,y+height*.84,z],.029,"metal");
}
function funnel(f,x,y,z,h,w,colour){
  f.rod([x,y,z],[x,y+h,z+.09],w,colour,w*.91);
  f.rod([x,y+h-.048,z+.084],[x,y+h+.018,z+.093],w*.933,iron);
}
function rail(f,x,y,start,end){
  for(let i=0;i<=8;i++){const z=start+(end-start)*i/8;f.rod([x,y,z],[x,y+.16,z],.012,"grey");}
  for(const h of [.08,.16])f.rod([x,y+h,start],[x,y+h,end],.011,"grey");
}
function helipad(f,x,y,z,w=1.1){
  const ink=0xe0d4a3;const r=w*.43;
  const circle=Array.from({length:25},(_,i)=>[x+r*Math.cos(i*Math.PI/12),y,z+r*Math.sin(i*Math.PI/12)]);
  seam(f,circle,.015,ink);
  for(const s of sides)f.box(x+s*.13*w,y+.004,z,.025,.014,.39*w,ink);
  f.box(x,y+.006,z,.26*w,.015,.025,ink);
}
const carriers={
  cavour:{islands:[[-.3,2.75]],jump:true},mistral:{islands:[[-.76,2.2]],spots:true},
  queen:{islands:[[-1.03,1.36],[.91,1.27]],jump:true},gaulle:{islands:[[-1.65,1.88]],angled:true}
};
function carrier(f,id){
  const spec=carriers[id],y=hull(f,{beam:.80,depth:.83});
  const shape=[[-.96,-4.36],[-.64,-4.92],[.62,-4.92],[.90,-4.18],[1,-2.1],[1,4.48],[-.91,4.48],[-1.03,3.4],[-1.03,-.3]];
  if(spec.angled){shape[8]=[-1.28,2.9];shape[9]=[-1.19,-1.1];}
  f.slab(shape,y+.10,.21,deck);const top=y+.31;
  if(spec.jump)f.box(-.21,top+.067,-4.12,1.16,.09,1.39,deck,.11);
  for(const [z,l] of spec.islands){
    house(f,.64,top,z,.56,.43,l);house(f,.62,top+.44,z-l*.17,.51,.23,l*.63);
    if(id==="queen"&&z<0){
      f.rod([.63,top+.62,z],[.63,top+1.49,z+.09],.24,hullGrey,.11);
      f.box(.63,top+1.52,z+.09,.53,.17,.12,iron);
    }else{
      mast(f,.63,top+.68,z-.13,1.02,true);
      if(id==="queen"){house(f,.59,top+.65,z+.18,.61,.23,.68);f.egg(.63,top+1.27,z-.13,.24,.25,.24,"grey");}
    }
    funnel(f,.69,top+.43,z+l*.28,.48,.13,hullGrey);
  }
  if(spec.spots)for(const z of [-3.43,-1.95,-.41,1.12,2.63,3.68])helipad(f,-.18,top+.012,z,.88);
  else{
    const yaw=spec.angled?.094:0;
    for(const s of sides)f.box(-.25+s*.32,top+.012,.15,.023,.010,7.85,linen,0,yaw);
    for(let z=-3.35;z<3.8;z+=.45)f.box(-.25+z*Math.sin(yaw),top+.018,z,.018,.014,.21,linen,0,yaw);
    for(let i=0;i<3;i++)f.box(-.27,top+.018,1.69+i*.29,.8,.013,.019,linen);
  }
  for(const side of sides)for(const z of [-2.5,.6,2.5])f.box(side*.85,y-.09,z,.19,.22,.7,iron);
}
const escortStyles={
  sachsen:[1.42,1.13,2,"panel"],braunschweig:[1.82,.91,1,"pole"],bergamini:[1.76,1.06,2,"ball"],
  aquitaine:[1.74,1.03,1,"pyramid"],daring:[1.42,1.52,2,"ball"],frankenthal:[1.96,.89,1,"lattice"]
};
function escort(f,id){
  const [len,height,stacks,sensor]=escortStyles[id],y=hull(f),cz=-1.08;
  house(f,0,y,cz,1.53,.40,len);house(f,0,y+.4,cz-.08,1.35,.28,len*.73);
  if(["panel","pyramid","ball"].includes(sensor)){
    const top=y+.68+height;
    f.rod([0,y+.68,cz+.22],[0,top,cz+.22],.33,hullGrey,.15);
    if(sensor==="ball")f.egg(0,top+.12,cz+.22,.42,.39,.42,"grey");
    else if(sensor==="panel")f.box(0,top,cz+.22,.51,.39,.41,"frame");
    else f.rod([0,top,cz+.22],[0,top+.29,cz+.22],.15,hullGrey,.01);
  }else mast(f,0,y+.69,cz+.19,height,true);
  for(let i=0;i<stacks;i++)funnel(f,0,y+.28,.46+i*.85,.69,.21,hullGrey);
  if(id==="frankenthal"){
    f.box(0,y+.12,2.48,1.4,.21,1.6,"metal");
    for(const s of sides)f.rod([s*.62,y,2.87],[s*.54,y+.73,3.17],.054,"ochre");
    f.rod([-.55,y+.73,3.17],[.55,y+.73,3.17],.055,"ochre");
  }else{
    house(f,0,y,1.75,1.43,.46,1.25);f.box(0,y+.235,2.384,.94,.34,.018,iron);
    helipad(f,0,y+.06,3.56);
  }
  for(const s of sides)rail(f,s*.91,y+.03,-2.54,2.67);
}
function sub(f,id){
  const prop=id==="astute",short=id==="u31"||id==="todaro";
  const rings=[[-5,.04,.56,.04],[-4.62,.57,.59,.42],[-3.7,.91,.62,.58],[-1,1,.65,.65],[2.15,.93,.64,.60],[3.49,.69,.62,.48],[4.46,.26,.60,.20],[4.74,.13,.60,.12]];
  f.hull(rings,0x414c50,18);
  const z=short?-.75:-1.35;
  f.hull([[z-.70,.04,1.38,.22],[z-.46,.21,1.66,.44],[z+.46,.23,1.66,.44],[z+.64,.08,1.58,.36]],0x454e50,10);
  for(let i=0;i<3;i++)f.rod([0,1.96,z-.17+i*.19],[0,2.30+i*.056,z-.17+i*.19],.028,iron);
  for(const s of sides){
    f.slab([[s*.08,z+.12],[s*.78,z+.30],[s*.67,z+.53],[s*.12,z+.51]],1.62,.045,iron);
    if(prop){f.slab([[0,3.67],[s*.73,4.02],[s*.67,4.34],[0,4.22]],.59,.07,iron);
      f.box(0,.6+s*.37,4.0,.066,.81,.52,iron);}
    else for(const v of sides)f.box(s*.30,.6+v*.305,4.08,.10,.86,.49,iron,0,0,-s*v*.70);
  }
  if(prop||id==="suffren")f.rod([0,.60,4.38],[0,.60,4.83],.29,iron);
  else for(let i=0;i<7;i++){const a=i*Math.PI*2/7;f.box(Math.sin(a)*.20,.60+Math.cos(a)*.20,4.77,.11,.37,.065,0x977b48,.2,0,-a);}
}
const sailingStyles={
  gorch:{rig:[5,5,0],col:linen},vespucci:{rig:[4,4,4],col:iron,bands:true},palinuro:{rig:[4,0,0],col:0x343e40},
  dar:{rig:[4,4,4],col:linen},etoile:{rig:[2,0],col:linen},falkusa:{rig:[-1],col:timber}
};
// The cloth bows forward between the yard and the two lower corners.
function squareSail(f,z,top,drop,halfWidth){
  for(const side of sides){
    const shoulder=[side*halfWidth,top,z],corner=[side*halfWidth*1.04,top-drop,z-.06];
    const centre=[0,top-drop*.53,z-drop*.42],head=[0,top,z],foot=[0,top-drop*.88,z-drop*.23];
    panel(f,[head,shoulder,centre],linen);
    panel(f,[shoulder,corner,centre],linen);
    panel(f,[corner,foot,centre],linen);
  }
}
function sailing(f,id){
  const {rig,col,bands}=sailingStyles[id],y=hull(f,{colour:col,deckColour:timber,stern:.32});
  for(let i=0;i<rig.length;i++){
    const z=rig.length===1?-.91:-2.44+i*(4.94/(rig.length-1)),h=(i===1?3.78:3.19)*(rig.length===1?.73:1);
    f.rod([0,y,z],[0,y+h,z+.14],.056,timber,.017);
    if(rig[i]>0)for(let j=0;j<rig[i];j++){
      const setSail=id==="gorch";
      const yy=y+h*(setSail?.40+j*.14:.46+j*.148),w=setSail?1.70-j*.20:(1-j*.16)*1.18;
      f.rod([-w,yy,z],[w,yy,z],.029,iron);
      for(const s of sides)f.rod([s*w,yy,z],[0,yy+h*.115,z+.05],.009,"canvas");
      if(setSail)squareSail(f,z,yy,h*(j===0?.23:.13),w*.97);
      else f.rod([-w*.87,yy-.043,z],[w*.87,yy-.043,z],.050,linen);
    }else{
      const lateen=rig[i]===-1,tip=[0,y+h*(lateen?1.16:.83),z+(lateen?1.93:1.15)];
      const foot=[0,y+h*(lateen?.27:.57),z-(lateen?1.26:0)];
      f.rod(foot,tip,.037,timber);
      if(id==="palinuro"){
        const clew=[0,y+.20,z+1.83];panel(f,[[0,y+.20,z],foot,tip,clew],linen);
        panel(f,[[0,y+h*.94,z],[0,y+h*.595,z+.07],tip],linen);
        f.rod([0,y+.20,z],clew,.026,timber);
      }else panel(f,[foot,tip,[0,y+.21,z+1.65]],linen);
    }
    for(const s of sides){
      f.rod([s*.75,y+.04,z+.47],[0,y+h*.78,z+.08],.012,"canvas");
      f.rod([s*.75,y+.04,z-.31],[0,y+h*.78,z+.08],.012,"canvas");
    }
  }
  if(rig.length>1){f.rod([0,y,-3.9],[0,y+.57,-5.77],.052,timber);house(f,0,y,2.89,.99,.24,.91,linen);}
  if(id==="gorch"||id==="palinuro"){
    for(let j=0;j<3;j++){
      const tack=[0,y+.53-j*.08,-5.64+j*.52],head=[0,y+2.86-j*.41,-2.44];
      f.rod(tack,head,.012,"canvas");
      panel(f,[tack,head,[.055,y+.63+j*.07,-3.72+j*.42]],linen);
    }
  }
  if(id==="palinuro"){
    const stations=[[-5,.045,.14],[-4.46,.48,.09],[-3.4,.82,.035],[-1.8,1,0],[1.7,1,0],[3.7,.93,.015],[4.75,.32,.045]];
    for(const s of sides)for(let i=1;i<stations.length;i++){
      const p=([z,w,lift],v)=>[s*(w*(.82+.18*(v-.30)/.70)+.008),(.85+lift)*v,z];
      const a=stations[i-1],b=stations[i];panel(f,[p(a,.52),p(b,.52),p(b,.77),p(a,.77)],linen);
    }
  }
  for(const s of sides){
    if(bands)for(const h of [.49,.68])f.box(s*.955,h,0,.028,.05,3.56,linen);
    rail(f,s*.93,y+.03,-2.18,2.48);
  }
}
function work(f,id){
  const isCargo=id==="soldek", measure=id==="monge", landing=id==="sangiorgio", support=id==="berlin", tender=id==="elbe",research=id==="pourquoi";
  const col=measure||research?linen:isCargo?iron:hullGrey,y=hull(f,{colour:col,deckColour:isCargo?0x825747:deck});
  if(landing){
    f.slab([[-1,-4.26],[-.58,-4.82],[.65,-4.82],[1,-4.14],[1,4.4],[-1,4.4]],y,.19,deck);
    house(f,.61,y+.19,-.74,.60,.60,2.28);mast(f,.61,y+.79,-1.08,.98);funnel(f,.61,y+.77,-.10,.41,.16,hullGrey);
    for(const z of [-3.0,1.55,3.16])helipad(f,-.14,y+.206,z);
  }else{
    const z=isCargo?2.77:measure?-2.39:support?1.79:-1.78;
    for(let k=0;k<(support||measure||research?3:2);k++)house(f,0,y+.37*k,z-.04*k,1.62-.10*k,.37,1.38-.12*k,col);
    funnel(f,0,y+.61,z+.72,.79,.20,isCargo?0xab7649:col);mast(f,0,y+1.10,z-.26,.80,true);
    if(measure){
      for(const [pz,r,angle] of [[-.68,.34,.32],[.64,.42,-.50],[1.96,.49,.68]]){
        const cy=y+.29+r*.74;
        f.rod([0,y,pz],[0,y+.22,pz],r*.48,linen);
        for(const s of sides)f.rod([s*r*.21,y+.18,pz],[s*r*.62,cy,pz],.054,linen);
        const curve=[new Vector2(0,0),new Vector2(r*.49,r*.048),new Vector2(r,r*.21),new Vector2(r,r*.238),new Vector2(r*.48,r*.078),new Vector2(0,r*.025)];
        f.part(new LatheGeometry(curve,24),linen,0,cy,pz,.85,angle);
      }
      house(f,0,y,3.43,1.08,.33,.93,linen);mast(f,0,y+.34,3.5,1.38,true);
    }else if(research){
      for(const s of sides)f.rod([s*.74,y,3.3],[s*.69,y+1.10,3.54],.07,"ochre");
      f.rod([-.69,y+1.10,3.54],[.69,y+1.10,3.54],.074,"ochre");
      f.box(-.31,y+.23,1.25,.68,.46,1.08,0xb56445);
    }else{
      const holds=isCargo?[-3.45,-2.12,-.75,.61]:support?[-3.1,-1.5,.02]:[.08,1.43,2.85];
      for(const p of holds)f.box(0,y+.07,p,1.29,.14,.85,isCargo?0xa2775b:"grey");
      for(const p of isCargo?[-2.81,-.05]:support?[-1.63,-.05]:[1.44]){
        f.rod([0,y,p],[0,y+1.47,p],.055,tender?"ochre":col);
        for(const s of sides)f.rod([0,y+.28,p],[s*.54,y+1.07,p+.52],.033,col);
      }
    }
    for(const s of sides)rail(f,s*.9,y+.04,-2.44,2.64);
  }
}
export function ship(f,id){
  if(Object.hasOwn(carriers,id))return carrier(f,id);
  if(Object.hasOwn(escortStyles,id))return escort(f,id);
  if(Object.hasOwn(sailingStyles,id))return sailing(f,id);
  if(["todaro","u31","suffren","astute"].includes(id))return sub(f,id);
  if(["soldek","monge","sangiorgio","berlin","elbe","pourquoi"].includes(id))return work(f,id);
  throw Error("Unknown seagoing design "+id);
}
export {hull,house,rail,funnel};
