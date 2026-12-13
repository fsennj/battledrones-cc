import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {chassis} from "../bundeswehr/land.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],olive=0x747767,shadow=0x414840,dust=0x858778,trim=0x5c6358,glass=0x42565a;

// Cross-sections describe the visible outer contour from end to end.
// Columns are station, lower width and height, shoulder width and height, roof width and height.
function shell(f,sections,ink,topInk=ink){
  const rings=sections.map(([z,b,lo,m,y,t,hi])=>[[-b,lo,z],[b,lo,z],[m,y,z],[t,hi,z],[-t,hi,z],[-m,y,z]]);
  for(let i=1;i<rings.length;i++)for(let j=0;j<6;j++){
    const k=(j+1)%6;panel(f,[rings[i-1][j],rings[i][j],rings[i][k],rings[i-1][k]],j===3?topInk:ink);
  }
  panel(f,rings[0],ink);panel(f,rings.at(-1),ink);
}
function roundLid(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.065,z],r,trim);
  f.rod([x,y+.066,z],[x,y+.10,z],r*.90,olive);
}
function lamp(f,x,y,z,r){
  f.box(x,y,z,r*2.9,r*2.15,.095,shadow);
  f.box(x,y,z-.063,r*2.05,r*1.36,.043,0xd4d3ae);
}
function leo(f){
  running(f,3.54,7.36,0,.392,7);
  shell(f,[[-3.83,1.12,.77,1.48,.99,1.45,1.11],[-3.13,1.37,.64,1.77,1.18,1.68,1.41],[-1.85,1.41,.63,1.78,1.33,1.69,1.56],[2.55,1.42,.64,1.78,1.32,1.71,1.65],[3.77,1.21,.68,1.71,1.34,1.65,1.66]],olive,dust);
  for(const s of sides){
    for(let i=0;i<8;i++){const a=-3.43+i*.90,b=a+.885,x=s*1.78;
      panel(f,[[x,1.39,a],[x,1.43,b],[x+s*.018,.95,b],[x+s*.03,.93,a+.07]],i%2?olive:0x797d70);
      if(i<3)f.box(x+s*.018,1.53,(a+b)/2,.12,.23,.88,olive);
    }
    lamp(f,s*.94,1.13,-3.66,.111);
    for(const z of [1.73,2.38,3.04])f.box(s*.86,1.67,z,.73,.079,.52,trim);
  }
  shell(f,[[-2.25,.42,1.94,.76,2.08,.61,2.27],[-1.48,1.05,1.72,1.58,2.10,1.26,2.56],[-.67,1.28,1.68,1.68,2.06,1.46,2.61],[.80,1.36,1.74,1.59,2.11,1.43,2.63],[2.60,1.05,1.94,1.34,2.26,1.30,2.55]],0x717263,dust);
  for(const s of sides){
    const edge=[[s*.57,2.11,-2.16],[s*1.48,2.12,-1.47],[s*1.68,2.09,-.63]];
    seam(f,edge,.039,0x53594e);
    for(let i=0;i<6;i++)f.box(s*1.40,2.33,.79+i*.21,.24,.25,.13,trim,-.22);
    for(let i=0;i<4;i++){const z=1.95+i*.26;f.rod([s*1.36,1.97,z],[s*1.41,2.57,z],.031,shadow);}
    for(const y of [2.01,2.28,2.55])f.rod([s*1.41,y,1.96],[s*1.41,y,2.74],.035,shadow);
  }
  for(const s of sides)roundLid(f,s*.58,2.59,.23,.33);
  f.box(.42,2.83,-.47,.56,.27,.25,trim);f.box(.42,2.84,-.609,.42,.127,.022,glass);
  // Simplified projected silhouette. No internal or functional parts.
  f.rod([0,2.12,-1.88],[0,2.12,-2.74],.235,trim,.18);
  f.rod([0,2.12,-2.73],[0,2.12,-6.99],.146,olive,.097);
  for(let i=0;i<3;i++){const z=-6.93+i*.115;f.rod([0,2.12,z],[0,2.12,z+.052],.105,0xc65843);}
}
function pizarro(f){
  running(f,3.05,6.17,.03,.35,7);
  shell(f,[[-3.35,.96,.58,1.22,.91,1.28,1.12],[-2.81,1.13,.53,1.50,1.13,1.42,1.28],[-1.19,1.19,.53,1.53,1.49,1.41,1.69],[2.47,1.18,.54,1.53,1.54,1.42,1.73],[3.34,1.01,.57,1.45,1.51,1.37,1.69]],0x737a6f,0x838a7e);
  for(const s of sides){
    for(let j=0;j<5;j++){
      const a=-2.83+j*1.19,b=a+1.174,x=s*1.51;
      panel(f,[[x,1.45,a],[x,1.47,b],[x+s*.03,.91,b-.08],[x+s*.03,.87,a+.11]],olive);
    }
    seam(f,[[s*1.43,1.30,-2.72],[s*1.44,1.66,-1.09],[s*1.43,1.73,1.93],[s*1.41,1.55,2.78]],.055,trim);
    f.box(s*1.24,1.08,-3.10,.44,.28,.18,0x676c63);
  }
  shell(f,[[-.99,.48,1.82,.74,2.02,.52,2.30],[-.53,.81,1.76,.99,2.00,.84,2.38],[.55,.85,1.75,1,2.06,.83,2.39],[1.29,.62,1.85,.78,2.09,.70,2.31]],0x646c62,0x798075);
  roundLid(f,-.49,2.35,.17,.27);roundLid(f,.40,2.36,.59,.32);
  for(const s of sides){f.box(s*.47,2.49,-.40,.31,.22,.28,trim);f.box(s*.47,2.50,-.551,.20,.099,.028,glass);}
  f.rod([0,2.06,-.88],[0,2.06,-2.79],.085,trim,.048);
  for(const z of [1.67,2.39])f.box(-.55,1.76,z,.81,.083,.46,dust);
}
function centauro(f){
  const l=7.48,w=3.05;chassis(f,w,l,.56,[-.35,-.118,.128,.344]);
  shell(f,[[-3.73,.92,.75,1.31,1.27,1.28,1.37],[-2.72,1.13,.55,1.49,1.35,1.37,1.65],[-1.45,1.18,.53,1.49,1.36,1.38,1.78],[2.50,1.20,.56,1.48,1.36,1.36,1.82],[3.64,1.09,.63,1.36,1.33,1.26,1.65]],olive,0x828579);
  for(const s of sides){
    lamp(f,s*1.05,1.40,-3.44,.138);
    for(const z of [-2.57,-.89,.96,2.55])f.box(s*1.38,1.26,z,.29,.12,1.22,trim);
    f.rod([s*.72,.75,-3.74],[s*.75,.90,-3.75],.053,trim);
  }
  shell(f,[[-.66,.44,1.94,.85,2.14,.75,2.40],[-.09,.93,1.78,1.31,2.09,1.11,2.52],[.95,1.04,1.79,1.34,2.08,1.16,2.54],[2.31,.86,1.91,1.13,2.17,1.05,2.47]],0x69715f,0x7d8470);
  for(const s of sides){
    panel(f,[[s*.29,2.04,-.71],[s*1.11,2.05,-.51],[s*1.27,2.16,-.10],[s*1.10,2.48,-.10],[s*.42,2.42,-.62]],olive);
    roundLid(f,s*.55,2.51,.97,.27);
  }
  f.box(.43,2.65,.53,.26,.24,.26,trim);f.box(.43,2.68,.389,.15,.13,.025,glass);
  f.rod([0,2.20,-.44],[0,2.20,-1.44],.186,trim,.15);
  f.rod([0,2.20,-1.42],[0,2.20,-4.96],.12,olive,.078);
}
function bmr(f){
  const l=6.15;chassis(f,2.50,l,.51,[-.32,.006,.326]);
  shell(f,[[-3.07,.90,.70,1.18,1.24,1.12,1.30],[-2.25,.99,.54,1.24,1.27,1.04,1.85],[-1.79,1.02,.54,1.24,1.28,.96,2.03],[1.90,1.03,.54,1.24,1.31,.98,2.01],[3.02,.96,.60,1.18,1.27,.99,1.86]],0x7d8170,0x898c79);
  // The pane lies on the first sloping roof facet up to its 1.85 m break.
  const nose = y => -3.07 + .82 * (y - 1.30) / .55;
  const pts=[[.12,1.56,nose(1.56)-.045],[.94,1.56,nose(1.56)-.045],[.89,1.84,nose(1.84)-.047],[.13,1.84,nose(1.84)-.047]];
  panel(f,pts,glass);seam(f,[...pts,pts[0]],.047,trim);
  for(const s of sides){
    for(const z of [-1.12,.02,1.15])f.box(s*1.177,1.57,z,.10,.26,.17,trim,-.22);
    for(let i=0;i<4;i++)f.rod([s*(.87+.066*i),1.02,-3.078],[s*(.91+.058*i),1.22,-3.083],.027,shadow);
    f.rod([s*.49,.83,-3.02],[s*.49,.92,-3.11],.052,trim);
    f.box(s*1.19,1.57,-2.38,.13,.28,.32,shadow,-.30);
    f.egg(s*1.24,1.59,-2.46,.11,.14,.12,0xd3cda9);
    for(const z of [-1.97,1.92])f.box(s*1.12,1.15,z,.26,.13,.68,trim);
  }
  f.box(.116,2.07,-1.23,1.30,.074,.80,olive);
  f.box(-.33,2.05,1.02,.73,.072,1.04,trim);roundLid(f,.29,2.01,1.99,.30);
  f.rod([.90,1.37,-2.84],[1.16,2.03,-2.38],.032,trim);f.egg(1.17,2.08,-2.39,.16,.28,.11,trim);
}
export const spanishLandDrawings={leopardo:leo,pizarro,centauro,"pegaso-bmr-600":bmr};
