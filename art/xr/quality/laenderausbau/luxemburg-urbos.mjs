import {panel, seam} from "../bundesheer/modelloberflaechen.mjs";

const silver = 0xc3c9c9, graphite = 0x2b353d, rubber = 0x363b3e;
const glazing = 0x475b62, roof = 0xa2abad, light = 0xf1edda;
const sides = [-1, 1];

// A cab slice follows the silver brow and the curved black face down to the skirt.
// z is the forward projection from the start of the passenger body.
const cabProfile = [
  [.17, .99, 2.03], [.36, 1.16, 2.17], [.97, 1.25, 2.20],
  [1.19, 1.29, 2.17], [2.67, 1.31, 1.88], [2.99, 1.27, 1.74],
  [3.19, 1.18, 1.59], [3.34, .96, 1.43], [3.39, .70, 1.36]
];
const fractions = [-1, -.88, -.72, -.46, 0, .46, .72, .88, 1];
function cab(form, end, station) {
  const point = (y, x, lift = 0) => {
    const i = cabProfile.findIndex(p => p[0] >= y);
    const hi = cabProfile[i], lo = cabProfile[Math.max(0, i-1)];
    const t = hi === lo ? 0 : (y-lo[0])/(hi[0]-lo[0]);
    const width = lo[1]+(hi[1]-lo[1])*t, nose = lo[2]+(hi[2]-lo[2])*t;
    return [width*x, y, station+end*(nose-.80*Math.pow(Math.abs(x), 2.6)+lift)];
  };
  for (let j=1; j<cabProfile.length; j++) {
    const low=cabProfile[j-1][0], high=cabProfile[j][0];
    for (let i=1; i<fractions.length; i++) {
      const a=fractions[i-1], b=fractions[i], middle=Math.abs((a+b)/2);
      const colour=middle>.88 || j===1 ? silver : graphite;
      panel(form,[point(low,a),point(low,b),point(high,b),point(high,a)],colour);
    }
    for (const s of sides) {
      const outer=(y)=>[s*(y>3.18?1.19:1.324), y, station];
      panel(form,[point(low,s),point(high,s),outer(high),outer(low)],j===4?glazing:silver);
    }
  }
  for (const [low,high,tint] of [[1.14,2.60,glazing],[2.65,2.91,0x293f47]]) {
    for(let i=1; i<fractions.length-1;i++) {
      const a=fractions[i-1]*.91, b=fractions[i]*.91;
      panel(form,[point(low,a,.030),point(low,b,.030),point(high,b,.030),point(high,a,.030)],tint);
    }
    panel(form,[point(low,.88*.91,.030),point(low,.91,.030),point(high,.91,.030),point(high,.88*.91,.030)],tint);
  }
  for(const s of sides) {
    seam(form,[[.47,.66],[.68,.64],[.77,.72],[.97,.71]].map(([y,x])=>point(y,s*x,.038)),.029,light);
    seam(form,[[.75,.57],[.81,.61],[.97,.59]].map(([y,x])=>point(y,s*x,.037)),.019,light);
  }
  seam(form,[point(1.11,-.32,.04),point(1.32,-.17,.05),point(1.97,.31,.05)],.021,graphite);
  // Amber destination indicator under the dark brow, with separated lit strokes.
  for(let n=0;n<7;n++) {
    const x=-.23+n*.067;
    panel(form,[point(2.72,x,.051),point(2.72,x+.038,.051),point(2.77,x+.038,.051),point(2.77,x,.051)],0xc19a58);
  }
  const cap=fractions.map(x=>point(3.39,x));panel(form,[...cap,[1.15,3.39,station],[-1.15,3.39,station]],roof);
}

const doorColours=[0x747795,0x699fa3,0x879c79,0xb9a367,0xb28283,0x98829a,0x69878c,0x838794];
function passengerBody(f,start,finish,doors,firstDoor) {
  const depth=finish-start,z=(start+finish)/2;
  f.box(0,1.64,z,2.644,2.87,depth,silver);
  f.box(0,1.65,z,2.65,2.10,depth-.08,glazing);
  f.box(0,3.14,z,2.54,.48,depth-.05,roof);
  const centres=doors.map(t=>start+t*depth);
  for(const s of sides) {
    for(let i=0;i<centres.length;i++) {
      const door=centres[i], tint=doorColours[firstDoor+i];
      f.box(s*1.328,1.53,door,.026,2.32,1.45,graphite);
      for(const wing of sides){
        f.box(s*1.346,1.55,door+wing*.35,.021,2.13,.64,tint);
        f.box(s*1.362,1.87,door+wing*.35,.013,1.45,.56,glazing);
      }
    }
    for(let offset=start+1.00;offset<finish-.38;offset+=1.36) {
      if(centres.some(d=>Math.abs(d-offset)<.85))continue;
      f.box(s*1.33,1.65,offset,.027,2.09,.067,graphite);
    }
    f.box(s*1.30,2.86,z,.042,.058,depth-.09,graphite);
  }
}
export function luxtram(f) {
  const overall=45.41, tip=2.20;
  // The wheel-bearing sections alternate with suspended passenger sections.
  // Leave the bellows visible between every pair of rigid sections.
  const proportions=[5.0,6.42,4.52,6.42,4.52,6.42,5.0];
  const gaps=.36, usable=overall-2*tip-6*gaps;
  let start=-overall/2+tip, nextDoor=0;
  for(let i=0;i<7;i++) {
    const depth=usable*proportions[i]/38.30, finish=start+depth, z=(start+finish)/2;
    const doors=i===0?[.68]:i===6?[.32]:i%2?[.27,.73]:[];
    passengerBody(f,start,finish,doors,nextDoor);
    nextDoor+=doors.length;
    if(i%2===0) {
      for(const axle of [-.90,.90])for(const s of sides)f.wheel(s*.80,.30,z+axle,.30,.15);
      f.box(0,.35,z,1.75,.36,2.32,rubber);
    }
    if(i%2===0)f.box(0,3.40,z,1.60,.29,depth*.62,0x858f90);
    if(i<6) {
      f.box(0,1.74,finish+gaps/2,2.36,2.96,gaps+.02,rubber);
      for(let j=0;j<4;j++)f.box(0,1.75,finish+(j+.50)*gaps/4,2.51,2.99,.047,0x535b5c);
    }
    if(i===0)cab(f,-1,start);
    if(i===6)cab(f,1,finish);
    start=finish+gaps;
  }
  for(const x of [-.32,.32]) {
    f.rod([x,3.39,-1.37],[x,3.47,.46],.034,graphite);
    f.rod([x,3.47,.46],[x,3.57,-.55],.031,graphite);
  }
  f.box(0,3.57,-.55,1.44,.06,.085,graphite);
}
