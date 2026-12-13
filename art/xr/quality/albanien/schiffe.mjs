import {Color,TorusGeometry} from "three";
import {hull,bridge,rails,mast} from "../kroatien/jadran.mjs";
import {vessel as inflatable} from "../bosnien-herzegowina/podrska.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], grey=0x788789,light=0xb0bab7,steel=0x536168,red=0xb64c44;
function painted(f,build,from,to){
  const start=f.parts.length; const result=build();
  const c=new Color(to);
  for(const g of f.parts.slice(start)){
    const rgb=g.attributes.color;
    if(new Color().fromBufferAttribute(rgb,0).getHex()===from)
      for(let i=0;i<rgb.count;i++)rgb.setXYZ(i,c.r,c.g,c.b);
  }
  return result;
}
function deckRails(f,rings,start=0){
  for(const side of [0,1])rails(f,rings.slice(start).map(r=>r[side]),.79,.05);
}
function raftCanisters(f,x,y,z,n,r){
  for(let i=0;i<n;i++){
    const zz=z+i*r*2.65;
    f.rod([x-r*1.6,y,zz],[x+r*1.6,y,zz],r,"white");
    for(const s of sides)f.rod([x+s*r*.98,y,zz],[x+s*r*1.20,y,zz],r*1.025,steel);
  }
}
function dinghy(f,x,y,z,l){
  f.egg(x,y,z,l*.37,l*.16,l,0x505b58);
  f.egg(x,y+l*.045,z,l*.26,l*.098,l*.78,0x89938c);
  f.box(x,y+l*.10,z+.15,l*.28,.12,l*.13,"wood");
}
function sidestripe(f,rings){
  // Interpolate between real hull chines so the diagonal wraps around the forward shoulder.
  const a=rings[2],b=rings[3];
  for(const s of sides){
    const top=s===1?1:0,low=s===1?2:5;
    const pt=(u,v)=>[0,1,2].map(i=>{
      const t=a[top][i]+(b[top][i]-a[top][i])*u;
      const k=a[low][i]+(b[low][i]-a[low][i])*u;
      return t+(k-t)*v+(i===0?s*.025:0);
    });
    for(const [offset,width,ink] of [[.00,.16,red],[.19,.04,0xe2e4d6]]){
      const t=.06+offset;
      panel(f,[pt(t,.055),pt(t+width,.055),pt(t+width+.12,.92),pt(t+.12,.92)],ink);
    }
  }
}
function raisedBow(f,rings){
  const bow=rings.slice(0,3);
  for(const side of [0,1]){
    const sign=side===0?-1:1;
    const lips=bow.map((r,i)=>[r[side][0],r[side][1]+[1.32,1.13,.78][i],r[side][2]]);
    for(let i=1;i<bow.length;i++)panel(f,[bow[i-1][side],lips[i-1],lips[i],bow[i][side]],grey);
    seam(f,lips,.073,grey);
    panel(f,[bow[2][side],lips[2],[sign*3.27,bow[2][side][1],bow[2][side][2]+1.37]],grey);
    // Hull number traced along the forward flared plating.
    const a=bow[1],b=bow[2],lower=side===0?5:2;
    const point=(u,v)=>{
      const top=a[side].map((n,i)=>n+(b[side][i]-n)*u);
      const low=a[lower].map((n,i)=>n+(b[lower][i]-n)*u);
      return top.map((n,i)=>n+(low[i]-n)*v+(i===0?sign*.034:0));
    };
    const glyphs=[[[0,1],[0,0],[.82,0],[.82,.45],[0,.45]],[[.12,.19],[.53,0],[.53,1]],[[0,0],[.83,0],[.83,.47],[.19,.47],[.83,.47],[.83,1],[0,1]],[[.12,.19],[.53,0],[.53,1]]];
    glyphs.forEach((glyph,j)=>{
      seam(f,glyph.map(([x,y])=>point(.53-sign*(-.21+(j*1.23+x)*.099),.16+.36*y)),.044,0x333c40);
    });
  }
}
function iliria(f,{size:[w,l]}){
  const h=3.05,r=hull(f,w,l,h);deckRails(f,r,2);raisedBow(f,r);sidestripe(f,r);
  f.box(0,4.05,-.49,w*.73,2.16,19.1,light);
  painted(f,()=>bridge(f,0,5.12,-3.32,6.15,7.69,2.03),0x738385,light);
  mast(f,0,7.21,-1.7,5.93);
  for(const s of sides){
    const x=s*2.87;rails(f,[[x,5.17,-9.19],[x,5.17,-7.22],[x,5.17,-6.22]],.74,.045);
    f.rod([s*1.47,5.13,3.62],[s*1.47,6.62,3.91],.29,steel);
  }
  for(const s of sides){
    for(let j=0;j<7;j++)f.box(s*w*.368,4.28,-8.11+j*2.47,.055,.55,.81,"glass");
    raftCanisters(f,s*2.15,5.56,2.32,2,.34);
    f.box(s*2.17,5.50,6.36,1.04,.89,1.18,steel,-.12);
  }
  // Paired deck guides suggest the stern recovery slip and leave the working deck open.
  for(const x of [-1.03,1.03])f.box(x,3.02,15.26,.14,.19,7.3,steel,.055);
  dinghy(f,0,3.59,14.55,5.34);
}
function libra(f,{size:[w,l]}){
  const h=5.1,r=hull(f,w,l,h);deckRails(f,r);
  f.box(0,6.32,-4.35,w*.77,2.54,l*.43,grey);
  bridge(f,0,7.57,-11.03,w*.80,9.62,2.84);
  // Distinctive single raked funnel abaft the forward lattice mast.
  f.box(0,10.07,2.37,3.39,5.35,3.98,grey,-.18);
  f.box(0,12.79,2.89,3.47,.84,4.06,steel,-.18);
  mast(f,0,9.98,-6.79,10.69);f.egg(0,18.11,-6.78,2.11,1.42,1.26,0x939f9d);
  const z=24.1;
  f.box(0,5.40,z,w*.91,.28,22.7,0x687678);
  f.part(new TorusGeometry(4.01,.07,6,40),"white",0,5.558,z,Math.PI/2);
  for(const x of [-.96,.96])f.box(x,5.57,z,.21,.05,2.83,"white");f.box(0,5.57,z,2.09,.05,.21,"white");
  for(const s of sides){
    for(let j=0;j<8;j++)f.box(s*w*.388,6.78,-17.3+3.4*j,.067,.54,.83,"glass");
    raftCanisters(f,s*3.85,8.03,5.90,3,.42);dinghy(f,s*3.97,6.01,10.41,5.65);
  }
  f.egg(0,6.16,-25.28,3.63,2.51,3.94,grey);f.rod([0,6.42,-26.5],[0,6.84,-29.36],.15,steel);
}
function launch(f,row){
  const closed=row.id==="archangel",[w,l]=row.size,h=closed?1.13:1.72;
  const r=hull(f,w*.94,l,h);
  for(const i of [0,1]){
    const curve=r.map(section=>section[i]);
    seam(f,curve.map(([x,y,z])=>[x,y-.16,z]),closed?.18:.088,"rubber");
    rails(f,curve.slice(0,4),closed?.49:.66,closed?.034:.041);
  }
  const y=closed?h:h+.58;
  if(!closed){
    f.box(0,h+.20,-1.8,w*.75,.69,8.0,light);
    for(const s of sides)for(let j=0;j<3;j++)f.box(s*w*.382,h+.28,-4.42+j*1.8,.047,.26,.55,"glass");
  }
  painted(f,()=>bridge(f,0,y,-l*.064,w*.72,l*(closed?.34:.27),closed?1.40:1.72),0x738385,closed?grey:light);
  mast(f,0,y+(closed?1.43:1.74),l*.007,closed?1.35:2.62);
  for(const s of sides){
    const x=s*w*.383;
    f.box(x,h+.12,l*.30,.42,.22,l*.16,steel);
    if(!closed)raftCanisters(f,x,h+.79,l*.125,1,.22);
  }
}
function liburnia(f){
  const slices=[[-12,.10,2.84],[-10.7,.88,1.95],[-7.6,1.79,1.56],[-2.9,2.0,1.45],[4.5,2.0,1.48],[9.1,1.35,1.77],[11.6,.22,2.62]];
  const rings=slices.map(([z,b,h])=>[[-b,h,z],[b,h,z],[b*.77,h*.44,z],[0,.12,z],[-b*.77,h*.44,z]]);
  for(let j=1;j<rings.length;j++)for(let k=0;k<5;k++){
    const m=(k+1)%5;
    panel(f,[rings[j-1][k],rings[j-1][m],rings[j][m],rings[j][k]],k===0?0xae8d65:0x846447);
  }
  for(const i of [0,1])seam(f,rings.map(r=>r[i]),.105,0x533f35);
  f.rod([0,1.13,-10.1],[0,1.10,-12.85],.27,0x856c45,.10);
  seam(f,[[0,2.61,11.55],[0,3.26,12.05],[0,3.62,11.63],[0,3.47,11.35]],.115,"wood");
  for(let j=0;j<12;j++){
    const z=-7.17+j*1.32;
    f.box(0,1.61,z,3.35,.16,.32,0xb4956e);
    for(const s of sides){
      f.rod([s*.89,1.75,z],[s*4.70,.61,z+1.05],.070,"wood");
      f.rod([s*4.58,.64,z+1.01],[s*5.7,.35,z+1.36],.133,0xb29771,.091);
    }
  }
  f.rod([0,1.48,-1.85],[0,8.88,-1.62],.20,"wood",.075);
  f.rod([-3.45,7.6,-1.68],[3.45,7.85,-1.68],.099,"wood");
  f.egg(0,7.60,-1.68,6.62,.40,.48,"cream");
  for(const s of sides)f.rod([s*1.87,1.58,1.12],[0,8.65,-1.62],.041,"canvas");
  f.rod([0,8.65,-1.62],[0,2.12,-10.52],.041,"canvas");
}
export function vessel(f,row){
  if(row.id==="rescue-boat")return inflatable(f,{...row,id:"camac"});
  ({iliria,libra,archangel:launch,motorlaunch:launch,liburnia})[row.id](f,row);
}
