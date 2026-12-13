import {c130} from "./west45-dk-dienst.mjs";
import {hullLabel} from "./schiffskennungen.mjs";
import {Color,TorusGeometry} from "three";
import {aircraft as fixedWing} from "../italien/luft.mjs";
import {blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {tracked} from "../schweiz/land.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {hull,rails,bridge,mast} from "../kroatien/jadran.mjs";

const sides=[-1,1],sea=0x7d8a91,light=0xa1acb1,white=0xe3e4de,navy=0x284770,red=0xb74c47,dark=0x465159;
function tint(f,first,colours){
  const sample=new Color();for(const g of f.parts.slice(first)){
    const rgb=g.attributes.color,c=colours[sample.fromBufferAttribute(rgb,0).getHex()];
    if(c===undefined)continue;sample.setHex(c);for(let j=0;j<rgb.count;j++)rgb.setXYZ(j,sample.r,sample.g,sample.b);
  }
}
function flag(f,x,y,z,w,iceland,side){
  const field=iceland?navy:red,cross=iceland?red:navy,h=w*.70;
  f.box(x,y,z,.023,h,w,field);
  for(const [k,c] of [[.29,white],[.15,cross]]){
    x+=side*.014;
    f.box(x,y,z-w*.16,.021,h,w*k*.72,c);f.box(x,y,z,.021,h*k,w,c);
  }
}
function norwegian(quiet){
  return (f,x,y,z,r)=>{
    const ink=quiet?[0x545c63,0x858c91,0x646a70]:[navy,white,red];
    f.rod([x,y,z],[x,y+.01,z],r,ink[0]);f.rod([x,y+.012,z],[x,y+.023,z],r*.80,ink[1]);
    for(const s of sides)f.slab([[x+s*r*.65,z+r*.3],[x+s*r*.29,z+r*.36],[x+s*r*.30,z-r*.39]],y+.024,.008,ink[2]);
    f.slab([[x-r*.29,z+r*.45],[x+r*.29,z+r*.45],[x,z-r*.60]],y+.03,.008,ink[0]);
  };
}
function squareCab(f,w,d,y,h,z,c){
  f.box(0,y+h*.5,z,w,h,d,c);f.box(0,y+h,z,w*1.035,.12,d*1.03,light);
  const n=Math.max(3,Math.floor(d/2.8));
  for(const s of sides)for(let j=0;j<n;j++)f.box(s*w*.504,y+h*.54,z+d*((j+.5)/n-.5),.059,h*.33,Math.min(1.1,d/n*.63),dark);
}
function smallBoat(f,x,y,z,l){
  const start=f.parts.length;f.hull([[-l*.48,.05,.31,.05],[-l*.27,l*.135,.39,.24],[l*.28,l*.145,.38,.25],[l*.46,l*.118,.37,.24]],0xc27a49,14);
  f.egg(0,.57,0,l*.21,.33,l*.63,light);for(const g of f.parts.slice(start))g.translate(x,y,z);
}
function hullStripe(f,rings,sign,z,width,inks){
  function skin(z,y){
    const j=rings.findIndex(r=>r[0][2]>=z),a=rings[j-1],b=rings[j],t=(z-a[1][2])/(b[1][2]-a[1][2]);
    const lerp=(i,k)=>a[i][k]+t*(b[i][k]-a[i][k]);
    const height=lerp(1,1)*y,low=height<lerp(2,1)?3:2,high=low-1;
    const v=(height-lerp(low,1))/(lerp(high,1)-lerp(low,1));
    return [sign*(lerp(low,0)+v*(lerp(high,0)-lerp(low,0))+.06),height,z];
  }
  let a=z;
  for(const [c,k] of inks){
    const b=a+width*k;
    const levels=[.992,.85,.70,.54,.36,.25,.12];
    for(let i=1;i<levels.length;i++){
      const p=levels[i-1],q=levels[i],zs=y=>(1-y)*width*.78;
      panel(f,[skin(a+zs(p),p),skin(b+zs(p),p),skin(b+zs(q),q),skin(a+zs(q),q)],c);
    }
    a=b;
  }
}
function seaShip(f,row){
  const [w,l]=row.size,isNo=row.id==="janmayen",frey=row.id==="freyja",h=isNo?9.7:frey?7.9:6.2,first=f.parts.length,rings=hull(f,w,l,h);
  tint(f,first,{[0x738385]:isNo?0x7e8a90:0xc0c8c9,[0x606e70]:isNo?0x62696b:0x7a8380});
  for(const s of sides){
    rails(f,rings.map(r=>r[s<0?0:1]),.87,.056);
    if(!isNo)hullStripe(f,rings,s,-l*(frey?.285:.25),l*.088,[[navy,.69],[white,.10],[red,.21]]);
  }
  if(isNo)hullLabel(f,rings,"W310",-l*.299,h*.615,1.86,0x253036);
  const z=isNo?-l*.055:frey?-l*.205:-l*.151,houseW=w*(isNo?.77:.78);
  squareCab(f,w*.82,isNo?l*.443:l*.365,h*.978,isNo?3.94:2.92,z+1.3,light);
  squareCab(f,houseW,isNo?l*.349:l*.27,h+(isNo?3.85:2.83),isNo?3.74:2.65,z,white);
  if(frey)squareCab(f,w*.71,l*.218,h+5.42,2.39,z-.42,white);
  const bridgeBottom=h+(isNo?10.05:frey?7.83:5.48);
  if(isNo)squareCab(f,w*.71,l*.204,h+7.50,2.62,z-l*.024,light);
  bridge(f,0,bridgeBottom,z-l*.035,houseW*(isNo?1.12:1.14),l*(isNo?.153:.16),isNo?3.04:2.63);
  if(isNo){
    // Continuous dark bridge glazing beneath the shallow overhanging roof.
    const bridgeZ=z-l*.035, span=houseW*1.12;
    f.box(0,bridgeBottom+3.02,bridgeZ,span*1.085,.25,l*.159,light);
    for(const side of sides){
      for(let j=0;j<8;j++){
        const zz=bridgeZ+l*(j-3.5)*.016;
        f.box(side*span*.505,bridgeBottom+1.82,zz,.12,1.34,l*.0138,0x334a52);
      }
      for(let j=0;j<3;j++)f.box(side*w*.392,h+4.8,z+l*(j-1)*.061,.135,.88,.56,light);
    }
    f.egg(0,bridgeBottom+4.16,bridgeZ-l*.019,2.26,2.34,2.26,0xa3aeb5);
    squareCab(f,w*.33,l*.088,bridgeBottom+3.14,2.31,z+l*.019,sea);
    f.box(0,bridgeBottom+5.50,z+l*.019,w*.37,.18,l*.096,light);
  }
  const mastBase=bridgeBottom+(isNo?3.1:2.7);
  mast(f,0,mastBase,z+l*.035,isNo?11.8:frey?7.35:9.03);
  if(!isNo){
    f.box(0,mastBase+.32,z-l*.035,houseW*.87,.34,l*.13,white);
    f.egg(0,mastBase+(frey?4.4:5.3),z+l*.004,frey?1.22:2.23,frey?1.15:2.25,frey?1.22:2.23,white);
    for(const s of sides){
      f.rod([s*houseW*.24,mastBase,z+l*.018],[s*.61,mastBase+4.20,z+l*.045],.14,light);
      f.box(s*houseW*.42,h+2.2,z-l*.144,.09,.64,1.10,dark);
    }
  }
  for(const s of sides){
    f.rod([s*w*.258,mastBase,z-l*.044],[s*w*.258,mastBase+1.19,z-l*.044],.112,sea);
    f.egg(s*w*.258,mastBase+1.65,z-l*.044,1.29,1.16,1.29,white);
    smallBoat(f,s*w*.374,h+3.1,z+l*.10,isNo?8.9:5.57);
  }
  if(isNo){
    squareCab(f,w*.72,l*.171,h*.967,6.49,l*.167,sea);
    for(let j=0;j<10;j++)f.box(0,h*.967+.52+j*.55,l*.253,w*.56,.45,.055,dark);
    f.box(0,h*.961,l*.359,w*.91,.25,l*.216,0x606a6b);
    f.part(new TorusGeometry(w*.265,.10,6,36),white,0,h*.962+.13,l*.345,Math.PI/2);
    for(const s of sides)f.box(s*1.45,h*.962+.16,l*.345,.26,.05,3.69,white);f.box(0,h*.962+.17,l*.345,2.96,.05,.27,white);
    for(const s of sides){const x=s*w*.246;f.box(x,h+7.47,l*.098,2.47,3.34,3.04,sea);f.box(x,h+9.12,l*.098,2.43,.37,3.0,dark);}
  }else{
    const deckY=h*.961;f.box(0,deckY,l*.239,w*.73,.18,l*.46,0x99886d);
    for(const s of sides){
      f.box(s*w*.415,deckY+.43,l*.204,w*.055,.9,l*.53,sea);
      for(let j=0;j<8;j++)f.box(s*w*.407,deckY+.35,l*(.016+.058*j),.13,.72,.19,light);
    }
    const x= w*(frey?.345:.278),z1=l*(frey?.16:.094),arm=frey?8.71:5.92,c=0xb38446;
    f.rod([x,deckY,z1],[x,deckY+2.78,z1],.62,steelGrey);
    f.rod([x,deckY+2.78,z1],[x-.57,deckY+4.45,z1+arm*.61],.34,c);
    f.rod([x-.57,deckY+4.45,z1+arm*.61],[x-.91,deckY+3.37,z1+arm],.23,c);
    f.rod([x-.91,deckY+3.37,z1+arm],[x-.91,deckY+2.20,z1+arm],.045,dark);
    for(const s of sides)f.rod([s*w*.18,deckY+.76,l*.12],[s*w*.36,deckY+.76,l*.12],.72,dark);
  }
}
const steelGrey=0x67757a;
function rib(f,row){
  const [w,l]=row.size,ic=row.country==="IS",tube=ic?0xcb7549:row.country==="MC"?0x535e62:0x39444c;
  const rings=hull(f,w*.87,l,.65);
  for(const s of sides){
    const path=rings.map(a=>{const [x,y,z]=a[s<0?0:1];return [x,y+.02,z];});
    seam(f,path,.169,tube);
    seam(f,path.map(([x,y,z])=>[x+s*.14,y+.012,z]),.037,0x343c41);
    for(const [x,y,z] of path.slice(1,-1))f.egg(x,y+.125,z,.15,.068,.38,dark);
  }
  if(row.country==="NO"){
    const safetyYellow=0xc4b93b;
    f.box(0,.90,-.04*l,w*.39,.55,l*.17,safetyYellow);
    for(const side of sides){
      const railX=side*w*.19;
      seam(f,[[railX,.76,-l*.14],[railX,1.46,-l*.14],[railX,1.46,l*.016],[railX,.76,l*.016]],.036,steelGrey);
      f.box(side*w*.33,.82,.17*l,.10,.37,l*.33,safetyYellow);
    }
  }else bridge(f,0,.64,-.04*l,w*.35,l*.179,.74);
  for(const z of [.12*l,.24*l])f.egg(0,1.01,z,w*.29,.26,l*.095,0x555e5e);
  seam(f,[[-w*.33,.66,l*.35],[-w*.33,1.86,l*.35],[w*.33,1.86,l*.35],[w*.33,.66,l*.35]],.061,steelGrey);
  for(const s of sides)f.rod([s*w*.33,.67,l*.28],[s*w*.33,1.83,l*.35],.042,steelGrey);
  f.egg(0,1.77,l*.35,.17,.14,.17,white);
  f.box(0,.80,l*.49,.46,.53,.44,dark);f.rod([0,.78,l*.495],[0,.13,l*.50],.071,dark);
}
function fireboat(f,row){
  const [w,l]=row.size,rings=hull(f,w,l,1.20);
  tint(f,0,{[0x738385]:red});
  for(const s of sides)rails(f,rings.map(r=>r[s<0?0:1]),.49,.034);
  const start=f.parts.length;bridge(f,0,1.21,-.16,w*.72,l*.42,1.36);tint(f,start,{[0x738385]:white});
  f.box(0,2.64,-.16,w*.74,.11,l*.428,red);
  f.rod([0,1.25,-4.17],[0,1.91,-4.17],.16,red);
  seam(f,[[0,1.91,-4.17],[0,1.99,-4.46],[0,2.14,-4.70]],.105,red);
  mast(f,0,2.69,.95,1.11);
  for(const s of sides)f.part(new TorusGeometry(.255,.066,6,20),0xcf7d49,s*w*.366,1.91,1.28,0,Math.PI/2);
}
function coastHelicopter(f,row){
  const [diam]=row.size;
  const sections=[[-4.95,.17,1.99,.20],[-4.24,.80,2.06,.69],[-3.18,1.19,2.17,1.12],[-2.46,1.37,2.20,1.26],[2.63,1.37,2.20,1.25],[3.98,.93,2.46,.91],[4.95,.43,2.69,.43],[8.30,.17,3.14,.21],[9.40,.12,3.28,.14]];
  f.hull(sections,white,24);
  const surface=(station,s,a,offset=.02)=>{const [z,w,y,h]=station;return [s*(w+offset)*Math.sin(a),y+(h+offset)*Math.cos(a),z];};
  for(const s of sides){
    for(let j=1;j<sections.length;j++){
      const a=sections[j-1],b=sections[j],sweep=j>5?.10:0;
      for(const [top,bottom,c] of [[1.56,2.71,navy],[2.64,Math.PI,red],[1.48+sweep,1.55+sweep,red]])for(let k=0;k<3;k++){
        const t=top+(bottom-top)*k/3,u=top+(bottom-top)*(k+1)/3;
        panel(f,[surface(a,s,t),surface(b,s,t),surface(b,s,u),surface(a,s,u)],c);
      }
    }
    for(const start of [.11,.74]){const a=sections[1],b=sections[2],end=start+.56;const pts=[surface(a,s,start,.028),surface(b,s,start,.028),surface(b,s,end,.028),surface(a,s,end,.028)];
      panel(f,pts,"glass");seam(f,[...pts,pts[0]],.029,navy);}
    for(let j=0;j<5;j++){const z=-2.08+j*.90;
      f.box(s*1.37,2.44,z,.059,.71,.76,navy);f.box(s*1.412,2.44,z,.035,.63,.67,"glass");}
    seam(f,[[s*1.385,2.88,-.68],[s*1.385,1.57,-.68],[s*1.385,1.57,1.25],[s*1.385,2.88,1.25]],.022,navy);
    f.box(s*1.426,2.11,.98,.041,.051,.17,white);
    f.egg(s*1.24,1.47,1.75,.91,.66,2.13,navy);wheel(f,s*1.54,.31,1.76,.31);
    f.egg(s*.55,3.55,.43,1.02,.92,2.94,white);
    f.rod([s*.58,3.63,-1.01],[s*.58,3.64,-1.12],.31,dark);
    f.rod([s*.57,3.68,1.35],[s*.69,3.71,1.97],.26,"metal");
    flag(f,s*.21,3.28,7.81,.60,true,s);
  }
  wheel(f,0,.25,-3.05,.25);fin(f,0,3.27,7.71,1.72,1.79,navy,.44);
  blades(f,.23,3.87,9.14,1.42,4,"tail",dark);
  f.rod([0,3.75,0],[0,4.55,0],.17,"metal");blades(f,0,4.56,0,diam/2,5,"main",dark);
  f.egg(0,1.27,-3.92,.69,.65,.72,navy);f.egg(0,1.25,-4.24,.54,.38,.21,"glass");
  f.box(1.44,3.00,-.48,.59,.26,.58,red);f.rod([1.69,3,-.48],[1.69,2.62,-.48],.032,dark);
}
function dash(f,row){
  const [w,l]=row.size;
  const rings=[[-l*.50,.11,2.25,.14],[-l*.47,.65,2.28,.62],[-l*.39,1.25,2.41,1.08],[-l*.31,1.33,2.49,1.30],[l*.22,1.33,2.49,1.30],[l*.34,.97,2.82,.92],[l*.458,.29,3.61,.33],[l*.49,.10,3.76,.15]];
  f.hull(rings,white,24);
  for(const s of sides){
    const pane=[[s*.10,2.69,-l*.44],[s*.87,2.62,-l*.425],[s*1.06,3.15,-l*.381],[s*.11,3.44,-l*.38]];
    panel(f,pane,"glass");seam(f,[...pane,pane[0]],.030,white);
    panel(f,[[s*1.07,2.67,-l*.415],[s*1.26,2.71,-l*.375],[s*1.22,3.21,-l*.346],[s*1.06,3.17,-l*.381]],"glass");
    const step=(z,a)=>{
      const i=rings.findIndex(r=>r[0]>=z),p=rings[i-1],q=rings[i],t=(z-p[0])/(q[0]-p[0]);
      return [s*((p[1]+t*(q[1]-p[1]))*Math.sin(a)+.035),p[2]+t*(q[2]-p[2])+(p[3]+t*(q[3]-p[3]))*Math.cos(a),z];
    };
    for(const [start,width,ink] of [[.136,.095,navy],[.249,.038,red]]){
      for(let j=0;j<10;j++){
        const a=.12+j*(Math.PI-.24)/10,b=.12+(j+1)*(Math.PI-.24)/10;
        const offset=t=>l*.085*(1-Math.cos(t))/2;
        panel(f,[step(l*start+offset(a),a),step(l*(start+width)+offset(a),a),step(l*(start+width)+offset(b),b),step(l*start+offset(b),b)],ink);
      }
    }
    for(let j=1;j<rings.length;j++){
      const a=rings[j-1],b=rings[j];
      for(const [dy,c,h] of [[-.22,navy,.16],[-.43,red,.063]]){
        const pos=(r,off)=>[s*(r[1]+.017)*Math.sqrt(Math.max(.02,1-((dy-off)/r[3])**2)),r[2]+dy-off,r[0]];
        panel(f,[pos(a,0),pos(b,0),pos(b,h),pos(a,h)],c);
      }
    }
    const x=s*w*.196;
    f.slab([[0,-1.99],[s*w*.418,-1.02],[s*w*.499,-.34],[s*w*.499,.48],[s*w*.39,.93],[0,1.45]],3.65,.20,white);
    f.hull([[-3.16,.38,3.09,.41],[-2.59,.70,3.08,.67],[-.31,.72,3.15,.79],[1.11,.57,3.27,.55],[2.48,.18,3.39,.20]],navy,16);
    f.parts.at(-1).translate(x,0,0);blades(f,x,3.09,-3.23,1.99,4,"prop",dark);
    f.egg(x,3.09,-3.28,.52,.52,.67,navy);
    for(const dx of [-.18,.18])f.wheel(x+dx,.37,-.38,.37,.24);f.rod([x,2.66,-.08],[x,.37,-.38],.094,"metal");
    for(let i=0;i<6;i++)f.rod([s*1.30,2.77,-6.3+i*1.45],[s*1.37,2.77,-6.3+i*1.45],i===2?.37:.164,"glass");
    f.slab([[0,9.36],[s*4.59,10.62],[s*4.70,11.54],[0,11.00]],6.85,.12,white);
  }
  fin(f,0,3.34,7.26,4.82,3.72,white,.55);for(const s of sides)flag(f,s*.074,6.04,10.06,1.36,true,s);
  f.egg(0,1.02,.97,2.13,.68,2.33,white);
  for(const x of [-.15,.15])f.wheel(x,.24,-7.74,.24,.16);
  f.rod([0,1.50,-7.63],[0,.24,-7.74],.074,"metal");
}
function sled(f){
  // Twin skis are swept up at the tip. The track wraps around a long rear bogie.
  for(const s of sides){
    const x=s*.455;
    seam(f,[[x,.30,-1.61],[x,.098,-1.48],[x,.056,-1.18],[x,.056,-.39]],.062,dark);
    f.box(x,.059,-.91,.17,.077,.92,dark);
    for(const z of [-1.03,-.69])f.rod([s*.21,.44,z+.18],[x,.12,z],.039,"metal");
  }
  f.box(0,.163,.57,.50,.20,1.64,dark);f.box(0,.37,.64,.51,.15,1.57,dark);
  for(const z of [-.22,.13,.51,.92,1.33]){
    f.rod([-.232,.25,z],[.232,.25,z],.174,"rubber");
    for(const s of sides)f.rod([s*.233,.25,z],[s*.254,.25,z],.104,"metal");
  }
  for(let j=0;j<15;j++)f.box(0,.061,-.20+j*.111,.535,.055,.050,dark);
  panelBody(f,.88,-1.27,.46,.33,.62,.77,.24,.14,0xbc4840);
  f.egg(0,.67,-.64,.79,.40,1.01,red);
  for(const s of sides){f.egg(s*.236,.69,-.96,.215,.098,.087,white);f.rod([s*.31,.45,-.04],[s*.32,.46,.98],.076,dark);}
  f.egg(0,.735,.53,.51,.39,1.32,dark);f.egg(0,.84,1.02,.49,.29,.55,dark);
  panel(f,[[-.32,.80,-.67],[.32,.80,-.67],[.24,1.17,-.41],[-.24,1.17,-.41]],"glass");
  seam(f,[[-.41,.98,-.22],[-.20,1.04,-.31],[0,.88,-.32],[.20,1.04,-.31],[.41,.98,-.22]],.031,dark);
}
export function build(f,row){
  switch(row.id){
    case "janmayen":case "thor":case "freyja":return seaShip(f,row);
    case "rib":return rib(f,row);
    case "fireboat":return fireboat(f,row);
    case "h225":return coastHelicopter(f,row);
    case "dash8":return dash(f,row);
    case "f35":return fixedWing(f,row,norwegian(true));
    case "c130":return c130(f,row,"NO");
    case "cv90":tracked(f,row);tint(f,0,{[0x626d55]:0x626b56});return;
    case "sled":return sled(f);
    default:throw Error("Unknown northern model "+row.country+"/"+row.id);
  }
}
