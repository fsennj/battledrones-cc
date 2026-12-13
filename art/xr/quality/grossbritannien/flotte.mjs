import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], navy=0x293449, orange=0xc85530, steel=0x828e94, dark=0x39464d;
function loft(f,rings,surface) {
  for(let i=1;i<rings.length;i++)for(let j=0;j<rings[i].length;j++){
    const k=(j+1)%rings[i].length;
    panel(f,[rings[i-1][j],rings[i][j],rings[i][k],rings[i-1][k]],surface(j));
  }
  panel(f,rings[0],surface(1));panel(f,rings.at(-1),surface(1));
}
function hull(f,stations,ink,deck) {
  const rings=stations.map(([z,w,y])=>[[-w,y,z],[w,y,z],[w*.93,y*.68,z],[w*.64,y*.18,z],[0,.02,z],[-w*.64,y*.18,z],[-w*.93,y*.68,z]]);
  loft(f,rings,i=>i===0?deck:ink);return rings;
}
function shannon(f) {
  const stations=[[-6.74,.06,2.44],[-5.86,1.05,2.19],[-4.15,1.83,1.85],[-2.08,2.20,1.57],[1.04,2.25,1.47],[4.34,2.11,1.43],[6.68,1.88,1.37]];
  hull(f,stations,navy,0x55595a);
  const cabin=[[-4.59,1.17,1.70,2.17],[-2.75,1.67,1.56,2.48],[-2.11,1.77,1.52,3.10],[-1.71,1.79,1.50,3.30],[2.86,1.72,1.44,3.28],[3.77,1.57,1.42,3.05],[4.07,1.53,1.42,2.88]];
  const rings=cabin.map(([z,w,y,t])=>[[-w,y,z],[w,y,z],[w*.995,t*.83,z],[w*.90,t-.075,z],[w*.81,t,z],[-w*.81,t,z],[-w*.90,t-.075,z],[-w*.995,t*.83,z]]);
  loft(f,rings,()=>orange);
  for(const s of sides){
    const rubber=stations.map(([z,w,y])=>[s*w,y+.035,z]);seam(f,rubber,.113,0x292d30);
    seam(f,stations.map(([z,w,y])=>[s*w*.96,y*.75,z]),.027,0xe4ac42);
    for(const [z,len] of [[-1.42,1.03],[-.04,1.19],[1.34,1.06]]) {
      const w=z>1?1.77:1.795;
      const side=(y,zz)=>[s*(w*(1-.09*(y-2.67)/.55)+.028),y,zz];
      const pane=[side(2.56,z-len/2),side(2.56,z+len/2),side(2.67,z+len*.55),side(3.12,z+len*.45),side(3.15,z-len*.38),side(3.02,z-len*.53)];
      panel(f,pane,0x43545b);seam(f,[...pane,pane[0]],.045,0x272e31);
    }
    const front=[ [s*.06,2.51,-2.74],[s*1.52,2.51,-2.74],[s*1.41,3.06,-2.13],[s*.06,3.13,-2.10] ];
    panel(f,front,0x455b60);seam(f,[...front,front[0]],.038,0x30383a);
    const rail=stations.slice(1).map(([z,w,y])=>[s*w*.95,y+.62,z]);
    seam(f,rail,.028,steel);
    for(const [x,y,z] of rail)f.rod([x,y-.62,z],[x,y,z],.030,steel);
    f.rod([s*.75,3.05,3.49],[s*.56,4.36,3.69],.052,steel);
  }
  f.rod([-.57,4.35,3.69],[.57,4.35,3.69],.052,steel);
  f.rod([-.35,4.36,3.69],[-.35,5.25,3.72],.036,steel);
  f.rod([.41,3.18,2.69],[.41,5.4,2.65],.022,dark);
}
function daring(f) {
  const grey=0x858f97;
  hull(f,[[-75,.13,12.5],[-63,4.35,11.8],[-44,8.52,10.6],[-20,10.35,10.1],[12,10.58,9.85],[41,10.41,9.42],[75.4,9.25,8.90]],grey,0x646e72);
  const houses=[[-24.2,6.8,10,16.9],[-18.0,8.9,10,20.0],[-10,9.20,10,20.8],[5.3,8.61,10,19.1],[14.5,8.85,10,18.3],[29.4,8.97,9.5,16.7],[39.5,8.55,9.5,16.7]];
  loft(f,houses.map(([z,w,y,t])=>[[-w,y,z],[w,y,z],[w*.79,t,z],[-w*.79,t,z]]),i=>i===2?0x687379:grey);
  const bridge=[[-23.2,5.45,17.4,20.4],[-20.6,7.40,17.9,21.4],[-15,7.44,17.9,21.3]];
  loft(f,bridge.map(([z,w,y,t])=>[[-w,y,z],[w,y,z],[w*.987,t,z],[-w*.987,t,z]]),()=>steel);
  for(const s of sides){
    for(let i=0;i<4;i++)f.box(s*(.75+i*1.28),19.80,-23.25,1,.86,.15,dark);
    for(const z of [-20,-18.3,-16.6])f.box(s*7.42,20.11,z,.13,.86,1.19,dark);
    for(const z of [40.7,47.5,54.3,61.1,68,74.9])f.rod([s*9.41,9.30,z],[s*9.41,10.43,z],.097,steel);
    f.rod([s*9.41,10.43,40.7],[s*9.41,10.43,74.9],.10,steel);
    for(let i=0;i<3;i++)f.box(s*(3.25+i*1.41),6.49,75.44,.86,.65,.14,dark);
  }
  for(const [z,wide,top] of [[-9.1,4.51,37.5],[19.1,3.32,31.8]]){
    const rings=[[19.0,wide],[top-4,wide*.62],[top,wide*.47]].map(([y,r])=>[[-r,y,z-r],[r,y,z-r],[r,y,z+r],[-r,y,z+r]]);
    loft(f,rings,()=>grey);
    f.box(0,top+.46,z,wide*1.43,.93,wide*1.29,dark);
  }
  f.egg(0,41.02,-9.1,5.4,5.38,5.4,0x929da2);
  f.box(0,34.60,19.1,6.7,3.62,1.48,dark);f.rod([0,31.9,19.1],[0,41.1,19.1],.25,steel);
  for(const z of [2.4,10.2]){f.rod([0,18.7,z],[0,25.9,z+.66],2.20,grey,1.87);f.rod([0,25.4,z+.61],[0,26.2,z+.74],1.92,dark);}
  f.box(0,12.86,39.58,9.17,6.09,.24,0x69757a);
}
function astute(f) {
  const ink=0x42494b;
  f.hull([[-48.5,.20,5.32,.19],[-46.9,2.94,5.48,2.53],[-43.6,4.65,5.51,4.03],[-37.7,5.43,5.54,5.04],[-26,5.63,5.58,5.41],[13.0,5.65,5.58,5.52],[26.8,5.17,5.35,5.05],[36.3,3.88,5.14,3.77],[45.20,1.31,5.10,1.44],[47.4,.91,5.11,.96]],ink,26);
  const outline=[[-2.17,-40],[-3.14,-31],[-3.14,16],[-2.46,27],[0,34],[2.46,27],[3.14,16],[3.14,-31],[2.17,-40],[0,-42]];
  f.slab(outline,9.80,.43,ink);
  f.hull([[-24.0,.07,12.27,2.35],[-23.1,1.27,12.41,2.92],[-20.7,1.97,12.67,3.45],[-16.1,2.03,12.69,3.49],[-12.7,1.84,12.53,3.33],[-10.8,1.14,12.29,2.96],[-10.15,.12,12.03,2.38]],ink,22);
  for(const [z,h] of [[-20.6,17.28],[-18.4,18.0],[-15.72,17.13]])f.rod([0,15.77,z],[0,h,z],.16,0x343b3c);
  for(const s of sides){f.slab([[s*1.13,32],[s*5.40,36],[s*5.49,38.5],[s*1.18,37.2]],5.06,.39,ink);}
  f.rod([0,5.12,45.21],[0,5.12,48.5],1.16,0x51585a,.96);
}
export const fleet={shannon,daring,astute};
