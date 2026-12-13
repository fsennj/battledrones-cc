import {panel, seam} from "../bundesheer/modelloberflaechen.mjs";
import {bridge, mast, rails} from "../kroatien/jadran.mjs";

const grey = 0x929d9e, pale = 0xadb5b2, deck = 0x626e71;
const shadow = 0x4c5658, chalk = 0xd7d8c9, sides = [-1, 1];

// Each station gives its length fraction, beam fraction and deck height in metres.
// The lower bow is set back under the stem and the aft transom stays square.
function platedHull(f, width, length, stations) {
  const rings = stations.map(([station, beam, top]) => {
    const x = width * beam / 2, z = station * length;
    const rake = Math.max(0, -.38 - station) * length * .53;
    return [[-x, top, z], [x, top, z], [x*.93, top*.38, z+rake*.48],
      [x*.69, 0, z+rake], [-x*.69, 0, z+rake], [-x*.93, top*.38, z+rake*.48]];
  });
  for (let n = 1; n < rings.length; n++) {
    for (let side = 0; side < 6; side++) {
      const next = (side + 1) % 6, a = rings[n-1], b = rings[n];
      panel(f, [a[side], a[next], b[next], b[side]], [deck, grey, shadow, shadow, shadow, grey][side]);
    }
  }
  panel(f, rings[0], grey);
  panel(f, rings.at(-1), grey);
  return rings;
}

function padRing(f, z, y, radius) {
  const points = Array.from({length: 33}, (_, n) => {
    const a = n * Math.PI / 16;
    return [Math.sin(a)*radius, y, z + Math.cos(a)*radius];
  });
  seam(f, points, .085, chalk);
  for (const x of [-.8, .8]) f.box(x, y, z, .24, .05, 2.6, chalk);
  f.box(0, y, z, 1.65, .05, .24, chalk);
}

function isaacPeral(f, {size: [w, l]}) {
  const skin = 0x363e41, crown = 0x464e4e, cap = 0x262e30;
  // The published 11.68 m includes the lateral planes. The round body is only 7.30 m across.
  f.hull([[-.5, .15, 3.66, .22], [-.492, 1.75, 3.67, 1.67], [-.47, 2.72, 3.63, 2.71],
    [-.42, 3.47, 3.63, 3.44], [-.32, 3.65, 3.65, 3.65], [.13, 3.65, 3.65, 3.65],
    [.26, 3.39, 3.62, 3.45], [.37, 2.59, 3.55, 2.66], [.44, 1.63, 3.50, 1.70],
    [.485, .64, 3.52, .66], [.5, .12, 3.52, .14]].map(([t,x,y,h]) => [t*l,x,y,h]), skin, 24);
  f.slab([[-.43,-.451], [.43,-.451], [1.32,-.32], [1.18,.19], [.45,.316], [-.45,.316],
    [-1.18,.19], [-1.32,-.32]].map(([x,t]) => [x,t*l]), 7.00, .21, crown);
  const fairing = [[-.54,-.265],[.54,-.265],[1.08,-.241],[1.18,-.200],[1.09,-.132],
    [.47,-.102],[-.47,-.102],[-1.09,-.132],[-1.18,-.200],[-1.08,-.241]];
  const lower = fairing.map(([x,t]) => [x,7.06,t*l]);
  const upper = fairing.map(([x,t]) => [x*.87,11.91,(t < -.20 ? t+.005 : t-.019)*l]);
  for (let j=0;j<lower.length;j++) {
    const k=(j+1)%lower.length;
    panel(f,[lower[j],lower[k],upper[k],upper[j]],skin);
  }
  panel(f,upper,crown);
  for (const s of sides) {
    f.slab([[s*.76,-.218*l],[s*w*.50,-.205*l],[s*w*.499,-.186*l],[s*.76,-.180*l]],9.04,.23,crown);
    for (const vertical of sides) {
      // Four wing-like aft planes fan out around the tail when viewed astern.
      const root=[s*.57,3.54+vertical*.47,.406*l], tip=[s*3.93,3.54+vertical*3.56,.441*l];
      panel(f,[root,tip,[tip[0],tip[1],.472*l],[root[0],root[1],.459*l]],skin);
    }
    for (const t of [-.243,-.231]) f.box(s*.965,11.49,t*l,.16,.17,.42,cap);
  }
  for (const [t,x,height] of [[-.225,0,12.62],[-.206,-.12,13],[-.181,.13,12.65]]) {
    f.rod([x,11.86,t*l],[x,height,t*l],.083,cap);
  }
}

function meteoro(f,{size:[w,l,h]}) {
  const rings = platedHull(f,w,l,[[-.5,.025,7.40],[-.443,.44,7.13],[-.33,.81,6.83],[-.20,.95,6.66],
    [-.02,1,6.39],[.21,.98,5.25],[.38,.96,4.35],[.5,.83,4.20]]);
  f.box(0,8.31,-.012*l,w*.83,4.46,.414*l,grey);
  f.box(0,10.80,-.108*l,w*.76,3.94,.229*l,grey);
  bridge(f,0,12.45,-.151*l,w*.91,.096*l,2.38);
  // Center mast narrows at two breaks; horizontal galleries stop short of the bridge wings.
  f.hull([[-.108*l,1.81,17.90,3.31],[-.059*l,1.82,17.90,3.31]],grey,4);
  f.rod([0,19.65,-.083*l],[0,23.1,-.078*l],1.21,grey,.66);
  mast(f,0,22.72,-.078*l,h-22.72);
  for(const [y,width] of [[20.84,5.25],[23.53,3.02],[25.02,2.20]]) {
    f.box(0,y,-.079*l,width,.14,.23,pale);
    for(const s of sides) f.rod([0,y-.70,-.079*l],[s*width*.42,y,-.079*l],.055,grey);
  }
  for (const z of [.01,.061]) {
    f.box(0,13.50,z*l,4.72,3.04,2.36,grey);
    f.box(0,15.10,z*l,4.57,.28,2.23,shadow);
  }
  f.box(0,9.96,.122*l,w*.75,5.10,.137*l,grey);
  // The aft hangar front is visible above the landing deck as a recessed opening
  // between two tall shoulders. Keep it clear of the main deckhouse's aft face.
  const hangarRear=.198*l;
  f.box(0,9.46,hangarRear,w*.44,4.15,.22,0x343e40);
  for(const s of sides) {
    const x=s*w*.316;
    f.box(x,11.02,.148*l,w*.215,7.36,.104*l,grey);
    f.box(x,14.74,.147*l,w*.224,.18,.108*l,pale);
    f.egg(x,15.46,.162*l,1.32,1.46,1.32,0xc0b89f);
    f.box(x,8.48,hangarRear+.14,.77,1.75,.15,shadow);
    for(const t of [.121,.148]) f.box(s*w*.425,13.43,t*l,.09,1.47,.66,shadow);
    f.box(s*w*.427,8.43,.134*l,.09,2.68,1.60,shadow);
  }
  f.box(0,11.66,hangarRear+.15,w*.46,.24,.31,pale);
  f.egg(0,16.09,-.166*l,1.64,1.75,1.64,0xd4d3c8);
  const outline=[[-.48,.174],[.48,.174],[.48,.334],[.395,.387],[-.395,.387],[-.48,.334]];
  f.slab(outline.map(([x,t])=>[x*w,t*l]),6.91,.37,deck);
  padRing(f,.280*l,7.311,4.83);
  for(const s of sides){
    for(const t of [.22,.32]) f.rod([s*w*.41,4.56,t*l],[s*w*.41,6.93,t*l],.145,grey);
    const crateZ=l*(s<0?.438:.449);
    f.box(s*w*.21,5.45,crateZ,2.40,2.23,6.17,s<0?0x687d7c:0x9d8b72);
    for(let i=0;i<10;i++) f.box(s*(w*.21+1.215),5.46,crateZ-2.67+i*.59,.055,2.04,.078,shadow);
    rails(f,rings.slice(-3).map(r=>r[s<0?0:1]),.78,.039);
  }
}

function galicia(f,{size:[w,l,h]}) {
  const rings=platedHull(f,w,l,[[-.5,.027,13.86],[-.441,.45,13.14],[-.36,.74,12.95],
    [-.22,.96,12.60],[-.04,1,11.51],[.16,1,10.58],[.39,.99,10.50],[.5,.88,10.48]]);
  f.box(0,14.31,-.084*l,w*.91,7.68,.478*l,grey);
  f.box(0,18.43,-.200*l,w*.82,5.04,.216*l,grey);
  bridge(f,0,20.72,-.237*l,w*.88,.074*l,2.85);
  f.box(0,16.79,.082*l,w*.87,9.23,.177*l,grey);
  f.box(0,15.19,.171*l,w*.59,6.20,.16,shadow);
  for(let j=0;j<8;j++) f.box(0,12.52+j*.75,.172*l,w*.56,.09,.16,grey);
  for (const [t,height] of [[-.184,h],[-.046,32.7]]) {
    const y=t<-.1?21.23:18.03;
    f.rod([0,y,t*l],[0,y+3.1,t*l],1.04,pale,.61);
    mast(f,0,y+2.9,t*l,height-y-2.9);
  }
  for(const s of sides){
    f.box(s*w*.307,22.21,.027*l,3.36,6.03,7.24,grey);
    f.box(s*w*.307,25.17,.029*l,3.28,.70,6.63,shadow);
    // Open side galleries interrupt the long, otherwise pale, block.
    for(const t of [-.156,-.113,-.070]) {
      f.box(s*w*.458,15.97,t*l,.09,2.01,4.3,shadow);
      f.egg(s*w*.462,15.47,t*l,.58,.61,3.57,pale);
    }
    rails(f,rings.slice(-3).map(r=>r[s<0?0:1]),.83,.046);
  }
  for (const t of [.269,.405]) padRing(f,t*l,10.65,w*.344);
  f.box(0,5.0,.500*l+.05,w*.64,6.58,.15,shadow);
  f.box(0,4.85,.500*l+.14,w*.57,5.68,.12,grey);
}

function juanCarlos(f,{size:[w,l,h]}) {
  platedHull(f,w,l,[[-.5,.026,17.9],[-.454,.46,18.55],[-.376,.80,18.92],[-.245,.97,19.0],
    [-.06,.99,19.00],[.21,1,19.0],[.412,.99,18.99],[.5,.89,18.90]]);
  const outline=[[-.50,-.326],[.392,-.326],[.49,-.231],[.498,.435],[.417,.495],[-.453,.495],[-.50,.459]];
  f.slab(outline.map(([x,t])=>[x*w,t*l]),18.91,.48,deck);
  const ramp=[[-.326,19.39],[-.367,19.56],[-.403,20.24],[-.437,21.21],[-.470,22.60],[-.487,23.49]];
  for(let n=1;n<ramp.length;n++){
    const [a,b]=ramp.slice(n-1,n+1);
    panel(f,[[-w*.50,a[1],a[0]*l],[w*.090,a[1],a[0]*l],[w*.090,b[1],b[0]*l],[-w*.50,b[1],b[0]*l]],deck);
    for(const x of [-w*.50,w*.09])panel(f,[[x,a[1],a[0]*l],[x,b[1],b[0]*l],[x,18.81,b[0]*l],[x,18.81,a[0]*l]],grey);
  }
  panel(f,[[-w*.5,23.49,-.487*l],[w*.09,23.49,-.487*l],[w*.09,18.81,-.487*l],[-w*.50,18.81,-.487*l]],pale);
  const x=w*.292;
  f.box(x,22.53,.035*l,w*.315,6.30,.365*l,grey);
  for(const [t,length] of [[-.094,.113],[.154,.093]]){
    f.box(x,26.62,t*l,w*.26,5.31,l*length,grey);
    bridge(f,x,29.08,t*l,w*.329,l*length*1.03,2.58);
  }
  for(const [t,top] of [[-.039,h],[.152,47.78]]){
    const from=t<0?25.62:31.53;
    f.rod([x,from,t*l],[x,from+4.7,t*l],1.58,grey,.98);
    mast(f,x,from+4.45,t*l,top-from-4.45);
  }
  for (const t of [.008,.083]){
    f.box(x,28.27,t*l,w*.239,5.59,l*.030,grey);
    f.box(x,31.12,t*l+.28,w*.227,.88,l*.027,shadow,.13);
  }
  for(const s of sides){
    for(const t of [-.124,.020,.214,.326]){
      const xx=s*w*.491,zz=t*l,depth=t<0?5.8:8.1;
      f.box(xx,14.36,zz,.21,2.73,depth,shadow);
      f.box(xx+s*.05,12.96,zz,.54,.27,depth+.34,pale);
    }
    for(let i=0;i<7;i++)f.box(s*w*.49,16.19,l*(-.092+i*.031),.14,.66,.97,shadow);
  }
  for(let i=0;i<6;i++) {
    const z=l*(-.211+.116*i),xx=-w*.174;
    f.box(xx,19.42,z,.22,.05,8.32,chalk);
    for(const s of sides)seam(f,[[xx+s*3.11,19.44,z-1.82],[xx+s*3.11,19.44,z+1.82],[xx+s*2.08,19.44,z+1.82]],.09,chalk);
  }
  f.box(w*.054,19.43,l*.031,.17,.05,l*.687,0xb7a77b);
}

export const spanishVessels = {
  "s-81-isaac-peral": isaacPeral,
  "p-41-meteoro": meteoro,
  "l-51-galicia": galicia,
  juancarlos: juanCarlos
};
