import { panel, seam } from "./modelloberflaechen.mjs";

const sides = [-1, 1];

// Each ring gives station, half breadth, floor, shoulder and top in metres.
function chamferedBody(f, sections, colour, crownFraction = .86) {
  const rings = sections.map(([z,x,b,s,t]) => [
    [-x*.83,b,z],[x*.83,b,z],[x,s,z],[x*crownFraction,t,z],
    [-x*crownFraction,t,z],[-x,s,z]
  ]);
  panel(f,rings[0],colour);
  for(let n=1;n<rings.length;n++) {
    for(let i=0;i<6;i++) {
      const j=(i+1)%6;
      panel(f,[rings[n-1][i],rings[n-1][j],rings[n][j],rings[n][i]],colour);
    }
  }
  panel(f,rings.at(-1),colour);
}

export function upperBody(f,k,w,l,h,tz) {
  const ring=(dz,breadth,floor,brow,top)=>[tz+dz*l,breadth*w,floor*h,brow*h,top*h];
  if(k==="tank") {
    chamferedBody(f,[
      ring(-.155,.304,.62,.845,.870),ring(-.11,.415,.602,.88,.905),
      ring(.092,.422,.621,.866,.895),ring(.199,.383,.646,.828,.851)
    ],0x687057,.935);
    for(const s of sides) {
      const outer=s*w*.413,inner=s*w*.358;
      seam(f,[[outer,h*.7,tz+l*.09],[outer,h*.79,tz+l*.19],[inner,h*.79,tz+l*.218]],.031,0x53594b);
      for(const q of [.10,.14,.18]) f.rod([outer,h*.69,tz+l*q],[outer,h*.784,tz+l*q],.016,"dark");
    }
  } else {
    chamferedBody(f,[
      ring(-.136,.16,.658,.788,.818),ring(-.068,.311,.632,.846,.887),
      ring(.064,.327,.652,.852,.902),ring(.158,.249,.691,.813,.867)
    ],0x636e55,.875);
    f.slab([[-.59,-.76],[.45,-.76],[.64,-.47],[.62,.50],[-.43,.57],[-.65,.29]]
      .map(([x,z])=>[x*w*.37,tz+z*l*.205]),h*.878,h*.052,0x535e4e);
    for(const s of sides) {
      const x=s*w*.303;
      f.box(x,h*.779,tz+l*.085,.15,h*.105,l*.144,0x56614f);
      f.rod([x,h*.814,tz+l*.137],[x,h*.861,tz+l*.137],.031,0x40473c);
    }
  }
}

export function ulanShoulders(f,w,l,h,z) {
  const ring=(dz,b,bottom,brow,top)=>[z+l*dz,w*b,h*bottom,h*brow,h*top];
  chamferedBody(f,[ring(-.479,.395,.36,.404,.421),ring(-.244,.476,.442,.581,.63),
    ring(-.116,.476,.457,.619,.667),ring(.389,.476,.456,.609,.652),ring(.47,.449,.435,.571,.625)],0x59644f);
  for(const s of sides) {
    for(let n=0;n<6;n++) {
      const zz=z+l*(-.31+n*.13),xx=s*w*.510;
      panel(f,[[xx,h*.497,zz-l*.060],[xx,h*.505,zz+l*.064],
        [xx+s*.028,h*.357,zz+l*.057],[xx+s*.027,h*.33,zz-l*.035]],n%3===0?0x5d6655:0x69715d);
    }
  }
}

export function commandCab(f,w,l,h,z) {
  const ring=(dz,b,base,brow,top)=>[z+dz*l,b*w,base*h,brow*h,top*h];
  chamferedBody(f,[ring(-.227,.319,.48,.60,.612),ring(-.178,.390,.47,.797,.828),
    ring(-.111,.406,.47,.882,.914),ring(.316,.421,.47,.89,.928),
    ring(.424,.371,.48,.827,.883)],0x57624e,.88);
  for(const s of sides) {
    for(const [a,b,color] of [[-.105,.018,0x5e6958],[.030,.172,0x4b5548],[.186,.299,0x626c57]]) {
      const xx=s*w*.415,lo=h*.595,hi=h*.846;
      panel(f,[[xx,lo,z+l*a],[xx,lo,z+l*b],[xx-s*.013,hi,z+l*b],[xx-s*.013,hi,z+l*(a+.012)]],color);
      f.rod([xx+s*.015,hi+.020,z+l*a],[xx+s*.015,hi+.020,z+l*b],.017,0x424a3e);
    }
  }
  f.rod([-.29,h*.909,z-.23],[-.29,h*.957,z-.23],.30,0x465141);
  f.rod([-.29,h*.956,z-.23],[-.29,h*.973,z-.23],.319,0x69745e);
}

export function evolutionFlanks(f,w,l,deck) {
  for(const s of sides) {
    for(const [a,b,upper,lower,colour] of [
      [-.401,-.225,.900,.68,0x626a50],[-.218,-.044,.99,.69,0x526653],
      [-.039,.146,1.020,.714,0x66745e],[.152,.325,1.025,.714,0x5f6855],[.331,.445,.964,.728,0x66705a]
    ]) {
      const outer=s*w*.495, crown=s*w*.406;
      const quad=[[outer,deck*lower,l*a],[outer,deck*lower,l*b],[crown,deck*upper,l*b],[crown,deck*upper,l*(a+.014)]];
      panel(f,quad,colour);
      panel(f,[quad[2],quad[3],[s*w*.366,deck*(upper+.012),quad[3][2]],[s*w*.366,deck*(upper+.012),quad[2][2]]],0x75816a);
      seam(f,[quad[0],quad[1]],.018,0x465441);
    }
  }
}

export function tandemCanopy(f,w,l,h) {
  // One continuous glazed arch with bows at the two visible seat stations.
  const stations=[[-.366,.011,.416,.012],[-.335,.033,.430,.036],
    [-.291,.052,.445,.062],[-.245,.060,.449,.076],[-.19,.064,.452,.086],
    [-.136,.064,.454,.089],[-.083,.058,.454,.081],[-.047,.042,.458,.055],[-.021,.014,.457,.015]];
  const rings=stations.map(([z,r,y,rise])=>Array.from({length:15},(_,j)=>{
    const a=j*Math.PI/14;
    return [w*r*Math.cos(a),h*(y+rise*Math.sin(a)),l*z];
  }));
  for(let i=1;i<rings.length;i++)for(let j=1;j<15;j++){
    panel(f,[rings[i-1][j-1],rings[i][j-1],rings[i][j],rings[i-1][j]],0x607d88);
  }
  for(const i of [2,5,7])seam(f,rings[i],i===7?.025:.031,0x909a9a);
  for(const j of [0,14])seam(f,rings.map(row=>row[j]),.026,0x6a7575);
}

export function jetShoulders(f,w,l,h) {
  for(const s of sides) {
    const rows=[[-.266,.072,.077,.377],[-.194,.065,.132,.376],[-.115,.067,.167,.375],
      [.005,.066,.188,.359],[.111,.061,.159,.352],[.226,.054,.096,.350]]
      .map(([z,inner,edge,y])=>[[s*inner*w,h*(y+.047),z*l],[s*w*(inner*.32+edge*.68),h*(y+.023),z*l],
        [s*edge*w,h*y,z*l],[s*edge*w,h*(y-.016),z*l],[s*inner*w,h*(y-.038),z*l]]);
    for(let i=1;i<rows.length;i++)for(let j=0;j<rows[i].length;j++){
      const n=(j+1)%rows[i].length;
      panel(f,[rows[i-1][j],rows[i][j],rows[i][n],rows[i-1][n]],0x8e999b);
    }
    panel(f,rows[0],0x8e999b);panel(f,rows.at(-1),0x8e999b);
    const opening=[[.077,.281,-.179],[.089,.268,-.176],[.127,.269,-.167],
      [.144,.280,-.158],[.152,.304,-.153],[.155,.350,-.149],
      [.149,.382,-.147],[.133,.392,-.151],[.089,.380,-.170],[.075,.345,-.177]]
      .map(([x,y,z])=>[s*w*x,h*y,l*z]);
    panel(f,opening,0x3e494c);
    seam(f,[...opening,opening[0]],.045,0x8f9a9c);
    const aft=opening.map(([x,y,z])=>[x*1.04,y-.045,z+l*.215]);
    for(let i=0;i<opening.length;i++){
      const next=(i+1)%opening.length;
      panel(f,[opening[i],aft[i],aft[next],opening[next]],0x818e92);
    }
    f.hull([[l*.298,.239,h*.335,.208],[l*.377,.238,h*.337,.234],[l*.407,.203,h*.342,.195]],0x535b5c,16);
    f.parts.at(-1).translate(s*w*.06,0,0);
  }
}

export function steyrBumper(f,w,l,h) {
  const lower=Math.min(w*.224,h*.158)*1.87,z=-l*.465-.158,y=lower-.114;
  f.box(0,y,z,w*.955,.327,.171,0x3d433e);
  f.box(0,y-.139,z-.095,w*.866,.053,.045,0x555a53);
  for(const s of sides){
    const x=s*w*.331;
    f.box(x,y+.017,z-.090,.405,.24,.062,0x252b29);
    f.rod([x,y+.017,z-.119],[x,y+.017,z-.139],.095,0xe2dfcc);
    f.box(s*w*.418,y+.058,z-.105,.102,.069,.033,0xbb7843);
    f.box(s*w*.205,y+.125,z-.103,.152,.073,.018,0xe0dfd0);
  }
  f.box(0,y+.024,z-.099,.45,.121,.023,0xd4d3bb);
  f.box(0,y+.025,z-.112,.35,.052,.010,0x5c615c);
}
