import {BufferGeometry, Color, Float32BufferAttribute, TorusGeometry, Vector3} from "three";
import {helicopter} from "../grossbritannien/luft.mjs";
import {chassis, cab, lamps} from "../bundeswehr/land.mjs";
import {tyre} from "../bundesheer/pandur.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panel, seam} from "../bundesheer/modelloberflaechen.mjs";
import {bridge, hull, rails} from "../kroatien/jadran.mjs";

const sides=[-1,1], green=0x576151, white=0xe5e6df, red=0xd44435;
const steel=0x899496, deck=0x5e696d;

// Clip the AW101 skin at the livery boundaries so stripe edges also cross large shell facets cleanly.
function clipAt(points,z,keepBelow){
  const kept=[];
  for(let i=0;i<points.length;i++){
    const a=points[i], b=points[(i+1)%points.length];
    const inA=keepBelow?a.z<=z:a.z>=z, inB=keepBelow?b.z<=z:b.z>=z;
    if(inA)kept.push(a);
    if(inA!==inB)kept.push(a.clone().lerp(b,(z-a.z)/(b.z-a.z)));
  }
  return kept;
}

function livery(f,g){
  const src=g.getAttribute("position");
  g.computeBoundingBox();
  const bands=[[-100,-4.94,red],[-4.94,1.40,white],[1.40,2.76,red],[2.76,8.55,white],[8.55,100,red]];
  for(const [low,high,ink] of bands){
    if(g.boundingBox.min.z>high || g.boundingBox.max.z<low)continue;
    const tris=[];
    for(let i=0;i<src.count;i+=3){
      const source=[0,1,2].map(n=>new Vector3().fromBufferAttribute(src,i+n));
      const poly=clipAt(clipAt(source,low,false),high,true);
      for(let j=1;j+1<poly.length;j++)tris.push(...poly[0].toArray(),...poly[j].toArray(),...poly[j+1].toArray());
    }
    if(tris.length){
      const geo=new BufferGeometry();geo.setAttribute("position",new Float32BufferAttribute(tris,3));f.part(geo,ink);
    }
  }
}

function sarQueen(f,row){
  helicopter(f,{...row,id:"merlin"},()=>{});
  const merlinBody=new Color(0x858e91), sonar=new Color(0x727d7d);
  const original=f.parts.splice(0);
  for(const part of original){
    const c=new Color().fromBufferAttribute(part.attributes.color,0);
    if(c.toArray().every((v,i)=>Math.abs(v-sonar.toArray()[i])<1e-6))continue;
    if(c.toArray().every((v,i)=>Math.abs(v-merlinBody.toArray()[i])<1e-6))livery(f,part);
    else f.parts.push(part);
  }
  const y=row.size[2]*.405;
  f.egg(0,y-.86,-4.87,.54,.54,.61,"frame");
  f.egg(.09,y-.87,-5.12,.24,.23,.11,"glass");
  for(const z of [-1.33,-.90]){
    f.rod([1.15,y+.90,z],[1.80,y+.96,z],.081,white);
    f.egg(1.78,y+.85,z,.30,.30,.45,"metal");
    f.rod([1.81,y+.72,z],[1.81,y+.51,z],.019,"rubber");
    seam(f,[[1.81,y+.52,z],[1.81,y+.46,z+.025],[1.81,y+.47,z+.071]],.024,"metal");
  }
  for(const s of sides){
    const x=s*1.444;
    f.box(x,y-.50,-2.47,.024,.32,.47,red);
    for(const [offset,ink,t] of [[.022,white,.069],[.037,0x283c57,.037]]){
      f.box(x+s*offset,y-.50,-2.54,.010,.32,t,ink);
      f.box(x+s*(offset+.004),y-.50,-2.47,.011,t,.47,ink);
    }
  }
}

function truck(f,{size:[w,l]}){
  chassis(f,w,l,.588,[-.368,-.17,.205,.380]);
  cab(f,w*.928,-4.97,-2.96,1.16,3.34,.24,green);
  f.box(0,.84,-4.92,w*.92,.38,.36,"dark");lamps(f,w,.91,-5.12);
  f.box(0,1.58,-4.96,1.57,.44,.10,"frame");
  for(let i=0;i<4;i++)f.box(0,1.41+i*.088,-5.026,1.54,.039,.031,green);
  for(const s of sides){
    f.box(s*1.10,1.08,-3.08,.25,.083,.48,"metal");
    f.box(s*1.02,1.25,.03,.47,.48,1.18,"dark");
    for(const z of [-.40,.42])f.box(s*1.264,1.25,z,.031,.49,.074,"metal");
    f.box(s*.92,1.55,.95,.42,.46,.69,green);
  }
  const first=f.parts.length;
  tyre(f,1,0,0,.53,.29);
  for(const g of f.parts.slice(first))g.rotateY(Math.PI/2).translate(-.53,2.24,-2.63);
  f.box(.57,2.24,-2.62,.87,1.41,.53,green);
  for(let i=0;i<7;i++)f.box(.57,1.80+i*.14,-2.327,.73,.043,.062,"dark");
  // Folded loader and the removable pallet have separate profiles even with an empty bed.
  for(const s of sides){
    seam(f,[[s*.36,1.44,2.39],[s*.36,1.56,-1.79],[s*.36,3.14,-1.94]],.135,0x424b42);
    f.rod([s*.37,1.48,-.14],[s*.37,2.90,-1.91],.075,"metal");
    f.box(s*1.14,1.40,1.66,.085,.16,6.39,green);
  }
  f.box(0,1.53,1.66,2.31,.14,6.39,0x676e61);
  f.box(0,2.29,-1.52,2.25,1.47,.12,green);
  for(const x of [-.96,-.52,.52,.96])f.box(x,2.26,-1.435,.065,1.40,.075,0x737b69);
  for(const s of sides)for(let j=0;j<9;j++)f.box(s*1.15,1.60,-1.33+j*.73,.09,.12,.18,"metal");
  f.box(0,.79,4.76,2.31,.14,.19,"dark");
  for(const s of sides)f.box(s*.94,.91,4.88,.29,.13,.048,red);
}

function deckhouse(f,z,y,w,l,h,top=.83,ink=steel){
  const ring=(width,length,yy)=>[[-width/2,yy,z-length/2],[width/2,yy,z-length/2],[width/2,yy,z+length/2],[-width/2,yy,z+length/2]];
  const a=ring(w,l,y), b=ring(w*top,l*top,y+h);
  for(let j=0;j<4;j++)panel(f,[a[j],a[(j+1)%4],b[(j+1)%4],b[j]],ink);
  panel(f,b,deck);
}

function nansen(f,{size:[w,l]}){
  const rings=hull(f,w,l,7.5);
  for(const s of sides)rails(f,rings.map(r=>r[s<0?0:1]),.82,.061);
  deckhouse(f,-13,7.60,14.5,38,4.8);
  deckhouse(f,-17.8,12.20,12.4,18.3,3);
  bridge(f,0,15.00,-18.4,13.1,11.6,2.32);
  deckhouse(f,-13.4,16.9,8.1,8.8,4.60,.83);
  // The four flat panels read separately against the sloped, rectangular mast sides.
  deckhouse(f,-13.4,21.4,6.8,6.9,5.30,.80);
  for(const angle of [0,Math.PI/2,Math.PI,3*Math.PI/2]){
    const k=f.parts.length;
    panel(f,[[-1.52,22.63,-3.31],[1.52,22.63,-3.31],[1.46,25.23,-2.97],[-1.46,25.23,-2.97]],0x57676b);
    for(const g of f.parts.slice(k))g.rotateY(angle).translate(0,0,-13.4);
  }
  f.rod([0,26.58,-13.4],[0,33.7,-13.4],.37,deck,.12);
  for(const [y,span] of [[28.7,6.7],[30.6,4.3]])f.box(0,y,-13.4,span,.18,.26,deck);
  f.rod([0,33.6,-13.4],[0,35.0,-13.4],.085,steel);
  deckhouse(f,6.6,7.12,13.9,23,3.65,.86);
  for(const z of [1.8,11.2]){
    deckhouse(f,z,10.6,6.2,5.8,5.7,.81);
    f.box(0,16.39,z,5.15,.34,4.87,0x3c4647);
    for(const x of [-1.16,1.16])f.rod([x,16.48,z],[x,16.78,z],.80,0x313b3b);
  }
  deckhouse(f,26,7.03,14.6,20.6,6.95,.88);
  f.box(0,10.22,36.0,8.23,5.96,.23,deck);
  for(let j=0;j<12;j++)f.box(0,7.68+j*.44,36.15,8.17,.052,.07,0x849193);
  for(const s of sides){
    f.egg(s*6.47,8.73,8.48,1.51,1.58,7.46,"rubber");
    f.egg(s*6.47,9.23,8.1,1.18,.76,5.49,"metal");
    for(let i=0;i<4;i++)f.box(s*6.92,8.02,19.1+i*3.35,.14,.61,.53,deck);
  }
  f.box(0,7.21,50.4,13.20,.21,25.6,deck);
  f.part(new TorusGeometry(4.55,.095,6,48).rotateX(Math.PI/2),white,0,7.34,49.4);
  for(const s of sides)f.box(s*.90,7.35,49.4,.18,.06,2.85,white);
  f.box(0,7.36,49.4,1.87,.06,.18,white);
  f.box(0,7.35,58.6,.16,.06,6.82,white);
  deckhouse(f,-41.8,8.9,3.9,4.9,2.1,.63);
  f.rod([0,10.3,-43.2],[0,10.75,-47.6],.18,deck,.11);
}

function bv206(f){
  for(const rear of [false,true]){
    const z=rear?1.73:-1.72,len=rear?2.80:3.12;
    const start=f.parts.length, front=z-len/2;
    running(f,1.86,2.86,z,.315,4);
    f.box(0,1.00,z,1.71,.55,len*.952,green);
    cab(f,1.65,front,z+len/2,.99,2.18,rear?.06:.37,green);
    f.box(0,2.215,z+.11,1.71,.112,len-(rear?.06:.32),0x677060);
    for(const s of sides){
      const x=s*.855;
      // Winter paint breaks across the lower panels while leaving glass and wheel rubber legible.
      panel(f,[[x,.85,z-len*.37],[x,1.24,z-len*.33],[x,1.25,z-len*.12],[x,1.13,z-len*.035],[x,1.06,z+len*.22],[x,.85,z+len*.29]],0xdbdbca);
      f.box(x,1.77,z+.27,.057,.62,.075,green);
      if(rear)f.box(x,1.77,z-.45,.057,.62,.075,green);
      f.rod([s*.61,2.32,z-len*.36],[s*.61,2.32,z+len*.37],.027,"metal");
      for(const dz of [-.33,.33])f.rod([s*.61,2.25,z+len*dz],[s*.61,2.32,z+len*dz],.030,"metal");
      if(rear)f.box(s*.58,.98,z+len*.5,.20,.14,.06,red);
      else f.box(s*.57,1.23,front+.05,.21,.16,.073,"cream");
    }
    f.box(0,2.30,z+.50,.74,.066,.61,"dark");
    if(rear){
      const back=z+len/2;
      f.box(0,1.54,back+.03,1.02,1.0,.064,"dark");
      f.box(0,1.54,back+.08,.97,.94,.057,green);
      f.box(0,1.77,back+.12,.66,.34,.026,"glass");
      for(const part of f.parts.slice(start))part.translate(0,0,-.16).rotateY(-.077).translate(0,0,.16);
    }else{
      f.box(0,1.08,front-.021,.75,.22,.081,"frame");
      for(let i=-3;i<=3;i++)f.box(i*.10,1.08,front-.07,.022,.19,.024,"metal");
    }
  }
  f.rod([0,.83,-.26],[0,.83,.41],.12,"metal");
  for(let i=0;i<6;i++)f.box(0,1.12,-.15+i*.071,.74-i*.018,.53,.047,"rubber");
  for(const s of sides)f.rod([s*.41,.78,-.37],[s*.36,.77,.49],.049,green);
}

export function build(f,row){
  switch(row.id){
    case "sarqueen": return sarQueen(f,row);
    case "hx": return truck(f,row);
    case "nansen": return nansen(f,row);
    case "bv206": return bv206(f);
    default: throw new Error("Unbekanntes norwegisches Modell "+row.id);
  }
}
