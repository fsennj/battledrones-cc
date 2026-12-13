import {hull,bridge,rails} from "../kroatien/jadran.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const side=[-1,1],grey=0x7b878b,deck=0x636f72,dark=0x4d5657;

export function lembit(f,{size:[w,l]}){
  const stations=[[-.499,.022,1.7,5.77],[-.482,.12,.77,6.12],[-.42,.55,.35,6.00],[-.26,.91,.08,5.72],
    [-.10,1,0,5.56],[.18,.98,.05,5.46],[.32,.77,.32,5.37],[.43,.37,1.21,5.30],[.496,.05,2.67,5.26]];
  const deckRings=[];
  const shapes=stations.map(([z,b,keel,cap])=>{
    const r=w*b*.50,zz=z*l,stem=z<-.43?(-z-.43)*19:0;
    const pts=[[-r*.74,cap,zz+stem*.27],[r*.74,cap,zz+stem*.27],[r*.78,cap-.94,zz],[r,cap-1.26,zz],[r*.88,keel+.98,zz+stem*.60],[r*.36,keel,zz+stem],[-r*.36,keel,zz+stem],[-r*.88,keel+.98,zz+stem*.60],[-r,cap-1.26,zz],[-r*.78,cap-.94,zz]];
    deckRings.push([pts[0],pts[1]]);return pts;
  });
  const hullInks=[0x8c8b7f,0x99998d,0x818175,0x5e615a,0x444943,0x424640,0x444943,0x5e615a,0x818175,0x99998d];
  for(let n=1;n<shapes.length;n++)for(let j=0;j<hullInks.length;j++){
    const a=shapes[n-1],b=shapes[n],k=(j+1)%a.length;
    panel(f,[a[j],a[k],b[k],b[j]],hullInks[j]);
  }
  panel(f,shapes[0],hullInks[3]);panel(f,shapes.at(-1),hullInks[3]);
  for(const s of side){
    const edge=deckRings.slice(1,-1).map(a=>a[s>0?1:0]);
    rails(f,edge,.56,.023);
    seam(f,shapes.slice(1,-1).map(r=>r[s>0?3:8]),.090,0x77786d);
    for(let n=2;n<stations.length-1;n++){
      const [z1,b1,,cap1]=stations[n-1],[z2,b2,,cap2]=stations[n];
      for(let j=0;j<7;j++){const t=(j+.5)/7,b=b1*(1-t)+b2*t;
        f.box(s*w*b*.3895,(1-t)*cap1+t*cap2-.72,(z1+(z2-z1)*t)*l,.04,.125,.29,0x55584f);}
    }
    f.slab([[s*w*.12,l*.404],[s*w*.47,l*.430],[s*w*.48,l*.459],[s*w*.10,l*.448]],3.45,.13,hullInks[3]);
  }
  // Open upper rim, rounded forward face and a lower section aft in the museum configuration.
  const towerZ=l*.105,foot=5.39;
  const tower=(x,y,z,span,depth,rise,ink)=>{
    const pts=Array.from({length:20},(_,i)=>{const a=i*Math.PI/10;
      return [x+span*Math.sin(a),z+depth*Math.cos(a)];});
    f.slab(pts,y,rise,ink);return pts;
  };
  for(const [dz,cy] of [[-.246,5.75],[-.117,5.63],[.281,5.42]])f.egg(0,cy,dz*l,1.11,.23,1.65,0x777a70);
  tower(0,foot,towerZ,1.18,4.43,1.63,0x85877b);
  tower(0,6.93,towerZ-.64,1.15,2.98,1.19,0x929487);
  const rim=tower(0,8.08,towerZ-1.52,.99,1.96,.19,0xa1a193);
  tower(0,8.269,towerZ-1.52,.86,1.75,.025,0x4e534c);
  seam(f,[...rim,rim[0]].map(([x,z])=>[x,8.33,z]),.053,0x828679);
  for(const s of side)for(const dz of [-2.20,-1.76,-1.31])f.box(s*.995,8.03,towerZ+dz,.102,.124,.21,0x4c534d);
  for(const [dz,height]of [[-1.94,9.22],[-.72,9.65],[.31,9.31]]){
    f.rod([0,8.14,towerZ+dz],[0,height,towerZ+dz],.079,0x656c64,.065);
    f.rod([0,height,towerZ+dz],[0,height,towerZ+dz-.22],.065,0x656c64);
  }
  f.rod([.29,8.13,towerZ+.23],[.29,10,towerZ+.27],.034,0x70776e);
}

function sternMark(f,z,y){
  const glyphs=[[[0,1],[.58,1],[.58,.55],[.12,.55],[.58,.55],[.58,.06],[0,.06]],
    [[.12,.79],[.37,1],[.37,.06]],[[0,1],[.58,1],[.58,.55],[.12,.55],[.58,.55],[.58,.06],[0,.06]]];
  for(const [i,glyph]of glyphs.entries())seam(f,glyph.map(([u,v])=>[(i-1)*.87+u-.27,y+v,z]),.052,0xd5d8d4);
}

export function cowan(f,{size:[w,l,h]}){
  const rings=hull(f,w,l,3.21);
  for(const s of side)rails(f,rings.map(pair=>pair[s<0?0:1]),.69,.034);
  // The after boat deck is an open overhang above the working deck.
  f.box(0,4.41,-l*.052,w*.79,2.65,l*.485,grey);
  f.box(0,4.43,l*.200,w*.54,2.68,l*.126,grey);
  f.box(0,5.849,l*.235,w*.812,.239,l*.279,deck);
  for(const s of side)for(const z of [.238,.358])f.rod([s*w*.36,3.04,l*z],[s*w*.36,5.80,l*z],.09,grey);
  bridge(f,0,5.70,-l*.143,w*.675,l*.119,1.87);
  f.box(0,5.69,-l*.192,w*.85,.17,l*.042,deck);
  for(const s of side)rails(f,[[s*w*.412,5.96,l*.146],[s*w*.412,5.96,l*.359]],.60,.031);
  const mz=-l*.045;
  f.hull([[mz-.75,.53,8.91,2.92],[mz+.53,.55,8.91,2.92]],grey,4);
  f.rod([0,10.39,mz],[0,h,mz],.125,dark,.043);
  for(const [height,span]of [[10.68,2.2],[12.43,2.71],[13.51,1.56],[14.99,.72]]){
    const arms=[[-span,height,mz],[span,height,mz]];
    seam(f,arms,.057,dark);
    for(const s of side){
      f.rod([0,height-.49,mz],[s*span*.90,height,mz],.032,grey);
      f.rod([s*span,height,mz],[s*span,height+.43,mz],.030,grey);
    }
  }
  f.box(0,7.045,l*.115,w*.258,2.53,l*.065,grey);
  f.box(0,8.39,l*.115,w*.256,.252,l*.067,dark,-.10);
  f.rod([1.83,5.8,l*.162],[1.83,6.91,l*.162],.11,grey);
  f.egg(1.83,7.20,l*.162,1.09,1.14,1.09,0xd8dad5);
  for(const s of side)for(const z of [.002,.065])f.egg(s*w*.333,6.29,l*z,.58,.56,1.52,0xaeb5b4);
  const cranex=-w*.22,cranez=l*.31;
  f.rod([cranex,5.96,cranez],[cranex,7.17,cranez],.38,grey);
  f.rod([cranex,7.13,cranez],[cranex+.08,10.25,cranez-1.18],.20,grey,.131);
  f.rod([cranex+.08,10.25,cranez-1.18],[cranex+.02,8.05,cranez-1.20],.019,dark);
  f.box(w*.27,3.79,l*.424,.74,1.18,.88,grey);
  f.rod([w*.27,4.36,l*.424],[w*.24,5.49,l*.399],.115,grey,.084);
  f.rod([w*.24,5.49,l*.399],[w*.24,4.93,l*.383],.080,grey);
  f.egg(.66,6.43,l*.277,1.74,.60,3.88,dark);
  f.egg(.66,6.69,l*.274,1.03,.217,2.92,0x667174);
  sternMark(f,l*.490+.02,1.09);
}

