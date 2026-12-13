import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {ring} from "./europa-klein45-form.mjs";

const green=0x254a3c, leather=0x433c35, alloy=0xa7aba5, rubber=0x302f2e;

// Flat-bottomed GP body sections: straight side panels below a crowned bonnet.
function body(f,stations,colour){
  const sections=stations.map(([z,w,shoulder,crown])=>[
    [-w*.86,.28,z],[-w,shoulder,z],[-w*.7,crown-.025,z],[0,crown,z],
    [w*.7,crown-.025,z],[w,shoulder,z],[w*.86,.28,z]
  ]);
  for(let i=1;i<sections.length;i++)for(let j=0;j<7;j++){
    const k=(j+1)%7;
    panel(f,[sections[i-1][j],sections[i][j],sections[i][k],sections[i-1][k]],colour);
  }
  panel(f,sections[0],colour);panel(f,sections.at(-1),colour);
}
function castWheel(f,x,z){
  const y=.355;
  ring(f,x,y,z,.300,.055,rubber,"x");
  ring(f,x,y,z,.253,.020,alloy,"x");
  const side=Math.sign(x);
  f.rod([x-side*.045,y,z],[x+side*.056,y,z],.075,alloy,.056);
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4;
    f.box(x,y+Math.cos(a)*.146,z+Math.sin(a)*.146,.050,.212,.044,alloy,a);
  }
  f.rod([x+side*.057,y,z],[x+side*.068,y,z],.030,0x5b6260);
}
function raceNumber(f,s,z,y,scale,stations){
  // The white 12 is painted directly on the sides in the photograph of the 1929 race.
  const strokes=[[[0,.72],[.22,1],[.22,0]],[[.47,.79],[.57,1],[.87,1],[1,.81],[.98,.64],[.46,0],[1.03,0]]];
  function onPanel([u,v]){
    const pz=z-s*scale*u,py=y+scale*v;
    const i=stations.findIndex(row=>row[0]>=pz);
    const a=stations[i-1],b=stations[i],t=(pz-a[0])/(b[0]-a[0]);
    const width=a[1]+t*(b[1]-a[1]), shoulder=a[2]+t*(b[2]-a[2]);
    return [s*(width*(.86+.14*(py-.28)/(shoulder-.28))+.004),py,pz];
  }
  for(const line of strokes)for(let i=1;i<line.length;i++){
    f.rod(onPanel(line[i-1]),onPanel(line[i]),scale*.050,0xe7e2ce);
  }
}
export function bugatti35b(f){
  const front=-1.2,rear=1.2;
  f.box(0,.27,.14,.63,.12,2.85,green);
  const bonnet=[[-1.29,.24,.67,.82],[-1.12,.31,.72,.89],[-.62,.36,.74,.93],
    [-.12,.405,.77,.96],[.05,.415,.77,.94]];
  const tail=[[.84,.41,.69,.84],[1.1,.385,.72,.85],[1.50,.29,.64,.75],
    [1.83,.115,.54,.63],[2.00,.030,.48,.53]];
  body(f,bonnet,green);body(f,tail,green);
  for(const s of [-1,1]){
    const x=s*.397;
    panel(f,[[x,.32,.04],[x,.92,.04],[x,.64,.22],[x,.60,.52],[x,.65,.70],[x,.82,.86],[x,.32,.86]],green);
    for(let j=0;j<15;j++){
      const z=-1.09+j*.057,w=.319+(z+1.09)*.091;
      f.box(s*w,.617,z,.013,.134,.012,0x203c32,0,0,-s*.055);
    }
    f.rod([s*.31,.26,-1.68],[s*.33,.28,-.64],.026,green);
    f.rod([s*.31,.26,-1.68],[s*.51,.32,-1.21],.022,alloy);
    f.rod([s*.32,.27,.57],[s*.50,.32,1.20],.026,alloy);
  }
  // Horseshoe radiator, inset mesh and narrow brass badge.
  const rim=[[-.222,.32],[-.236,.66],[-.195,.754],[-.105,.804],[0,.82],
    [.105,.804],[.195,.754],[.236,.66],[.222,.32]];
  panel(f,rim.map(([x,y])=>[x,y,-1.305]),0x333637);
  for(let j=0;j<rim.length;j++){
    const [x,y]=rim[j],[xx,yy]=rim[(j+1)%rim.length];
    f.rod([x,y,-1.317],[xx,yy,-1.317],.019,alloy);
  }
  for(let j=-4;j<=4;j++)f.box(j*.047,.529,-1.315,.006,.367,.006,0x5f6160);
  f.egg(0,.774,-1.331,.069,.032,.011,0xa0473b);
  for(const z of [front,rear]){
    f.rod([-.60,.355,z],[.60,.355,z],.039,alloy);
    for(const s of [-1,1])castWheel(f,s*.600,z);
  }
  f.box(0,.396,.45,.74,.06,.86,leather);
  for(const s of [-1,1]){
    f.box(s*.185,.471,.51,.32,.097,.40,leather);
    f.box(s*.185,.627,.739,.32,.32,.089,leather,-.13);
  }
  f.rod([.183,.58,.035],[.183,.851,.22],.023,alloy);
  ring(f,.183,.855,.225,.122,.012,leather);
  for(const z of [.32,.47])f.rod([.412,.35,z],[.446,.72,z-.059],.012,alloy);
  for(const s of [-1,1]){
    raceNumber(f,s,s>0?1.13:.93,.48,.19,tail);
    raceNumber(f,s,s>0?-.67:-.865,.54,.165,bonnet);
  }
}
