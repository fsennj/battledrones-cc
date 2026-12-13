import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {blades,wheel,fin} from "../bundesheer/luftfahrt.mjs";
import {bridge,rails} from "../kroatien/jadran.mjs";
import {lettering} from "./aserbaidschan-rettung5.mjs";

const sides=[-1,1],white=0xe4e4df,steel=0x728284,black=0x363b3e,glass=0x405663;
const tricolor=[0x5396b0,0xbc4c48,0x487f4e];

export function tufan(f){
  const frames=[[-31,.04,5.65,3.37],[-27.1,1.56,5.46,2.07],[-21.8,2.68,5.15,.88],
    [-13,3.54,4.87,.28],[-4,3.80,4.65,.12],[8,3.81,4.49,.06],[20,3.66,4.38,.08],[31,3.19,4.34,.37]];
  const upper=0x2d5149, keel=0x393c3a, deck=0x526361, line=0xd5dbcf;
  const profile=([z,x,top,bottom])=>{
    const water=2.36,rake=Math.max(0,-z-19)*.27,chine=Math.min(1.68,.48+bottom*.56);
    return [[-x,top,z],[x,top,z],[x*.94,water+.082,z+.26+rake],[x*.935,water,z+.28+rake],
      [x*.70,chine,z+.45+rake*1.63],[0,Math.min(1.09,bottom),z+.55+rake*2.0],
      [-x*.70,chine,z+.45+rake*1.63],[-x*.935,water,z+.28+rake],[-x*.94,water+.082,z+.26+rake]];
  };
  const rings=frames.map(profile);
  for(let j=1;j<rings.length;j++)for(let i=0;i<9;i++){
    const k=(i+1)%9,a=rings[j-1],b=rings[j],c=i===0?deck:[1,8].includes(i)?upper:[2,7].includes(i)?line:keel;
    panel(f,[a[i],a[k],b[k],b[i]],c);
  }
  panel(f,rings.at(-1),upper);
  function skin(z,y,s){
    const i=frames.findIndex(r=>r[0]>=z),a=frames[Math.max(0,i-1)],b=frames[i],t=(z-a[0])/(b[0]-a[0]);
    const w=a[1]+t*(b[1]-a[1]),top=a[2]+t*(b[2]-a[2]),v=(y-2.36)/(top-2.36);
    return [s*(w*(.936+.064*v)+.034),y,z+.28*(1-v)];
  }
  for(const s of sides){
    const edge=rings.map(r=>r[s===1?1:0]);
    seam(f,edge,.074,upper);rails(f,edge,.68,.04);
    for(let i=0;i<tricolor.length;i++){
      const z=-12+i*1.08;
      panel(f,[skin(z,2.46,s),skin(z+1.05,2.46,s),skin(z+1.05,4.83,s),skin(z,4.84,s)],tricolor[i]);
    }
    lettering(f,"S-206",.96,line,(u,v)=>skin(-19.1-s*u,3.16+v,s));
    lettering(f,"SAHİL MÜHAFİZƏSİ",.55,line,(u,v)=>skin(1.0-s*u,3.21+v,s));
  }
  f.box(0,5.46,1.28,5.08,1.82,26.3,upper);
  for(const s of sides){
    f.box(s*2.96,7.04,-3.42,.16,.19,16.8,steel);
    for(const z of [-10.7,-7.7,-4.2,-.9,2.1])f.rod([s*2.94,4.63,z],[s*2.94,7.03,z],.098,upper);
    for(const z of [-7,-4.3,-1.6,1.2,4.0])f.box(s*2.56,5.87,z,.11,.43,1.15,glass);
  }
  f.box(0,6.88,-3.6,6.02,1.12,15.8,steel);
  bridge(f,0,7.42,-6.25,5.93,8.55,1.77);
  f.box(0,9.28,-5.6,5.26,.19,6.20,steel);
  f.box(0,9.74,-4.20,1.77,.78,1.71,steel);
  f.rod([0,10.03,-4.16],[0,10.64,-4.16],.09,black);
  f.box(0,10.70,-4.16,1.87,.073,.17,steel);
  for(const s of sides)f.box(s*2.89,4.49,24.1,.089,.055,6.08,line);
  f.rod([0,5.59,-30.6],[0,7.44,-30.88],.053,steel);
}

export function fhnMi17(f,{size:[rotorDiameter]}){
  const sections=[[-6.30,.08,2.15,.10],[-6.05,.70,2.13,.49],[-5.56,1.05,2.21,.81],[-4.77,1.24,2.34,1.13],
    [-3.76,1.28,2.36,1.20],[-2.2,1.30,2.30,1.15],[1.66,1.30,2.32,1.19],[2.77,1.21,2.43,1.08],
    [3.61,.98,2.65,.86],[4.62,.68,2.87,.58],[5.75,.47,3.05,.42],[11.45,.25,3.53,.25],[12.21,.22,3.57,.22]];
  f.hull(sections,white,22);
  // Compute markings on the same changing elliptical sections as the shell.
  function section(z){
    const i=sections.findIndex(r=>r[0]>=z),a=sections[i-1],b=sections[i],t=(z-a[0])/(b[0]-a[0]);
    return a.map((v,k)=>v+(b[k]-v)*t);
  }
  function skin(s,z,y,gap=.022){
    const [,w,cy,h]=section(z);
    return [s*(w*Math.sqrt(Math.max(.002,1-((y-cy)/h)**2))+gap),y,z];
  }
  function canopy(s,z,angle){
    const [,w,cy,h]=section(z),a=angle*Math.PI/180;return [s*(w+.065)*Math.sin(a),cy+(h+.063)*Math.cos(a),z];
  }
  for(const s of sides){
    for(const [a,b,near,far] of [[3,43,-6.01,-5.14],[46,77,-5.96,-5.05],[76,92,-5.77,-5.08],[57,95,-5.01,-4.18]]){
      for(let i=0;i<6;i++)for(let j=0;j<5;j++){
        const z0=near+(far-near)*i/6,z1=near+(far-near)*(i+1)/6;
        const a0=a+(b-a)*j/5,a1=a+(b-a)*(j+1)/5;
        panel(f,[canopy(s,z0,a0),canopy(s,z0,a1),canopy(s,z1,a1),canopy(s,z1,a0)],glass);
      }
    }
    const porthole=skin(s,-5.20,1.97,.043);
    f.rod(porthole,[porthole[0]+s*.039,porthole[1],porthole[2]],.25,glass);
    for(let i=0;i<3;i++){
      const y=2.57-i*.12;
      for(let z=-4.10;z<3.85;z+=.4){
        const t=(z+4.1)/8.0;
        const lo=y+.055*t, next=y+.055*(t+.05);
        panel(f,[skin(s,z,lo),skin(s,z+.40,next),skin(s,z+.40,next+.12),skin(s,z,lo+.12)],tricolor[i]);
      }
    }
    for(const z of [-3.50,-2.33,-1.16,.04,1.23]){
      const p=skin(s,z,2.55,.058);
      f.rod(p,[p[0]+s*.030,p[1],p[2]],.209,glass);
    }
    const low=s*1.24;
    f.hull([[-3.20,.13,1.60,.18],[-2.92,.34,1.59,.34],[.91,.36,1.58,.35],[1.37,.23,1.60,.23],[1.51,.08,1.61,.09]],white,16);
    f.parts.at(-1).translate(low,0,0);
    for(const z of [-2.21,-.71,.63])f.rod([low,1.58,z],[low,1.58,z+.042],.35,0x9ca3a1);
    const axle=[s*2.10,.33,1.74];
    f.rod([s*1.00,1.67,1.21],axle,.07,white);f.rod([s*.98,1.46,2.31],axle,.055,white);wheel(f,...axle,.34);
    f.egg(s*.55,3.52,-.95,.96,1.01,4.49,white);
    f.rod([s*.55,3.61,-2.90],[s*.55,3.63,-3.27],.37,white);
    f.rod([s*.55,3.63,-3.28],[s*.55,3.63,-3.30],.232,black);
    f.egg(s*.59,3.58,.61,1.02,.89,2.39,0x414847);
    lettering(f,"FHN-04",.31,black,(u,v)=>skin(s,8-s*u,3.22+v,.031));
  }
  const sideTank=1.43;
  f.rod([sideTank,2.86,-.45],[sideTank,2.86,1.36],.405,white);
  for(const z of [-.45,1.36])f.egg(sideTank,2.86,z,.80,.80,.32,white);
  f.rod([sideTank,2.35,-.24],[sideTank,2.67,-.24],.05,steel);
  f.rod([sideTank,2.35,1.10],[sideTank,2.67,1.10],.05,steel);
  f.rod([0,1.30,-4.60],[0,.29,-4.40],.075,white);
  for(const s of sides)wheel(f,s*.153,.255,-4.4,.256);
  fin(f,0,3.49,10.81,1.59,1.39,white,.70);
  f.slab([[-1.70,9.15],[1.70,9.15],[1.48,9.65],[-1.48,9.65]],3.49,.06,white);
  f.rod([0,4.48,12.25],[-.49,4.48,12.25],.13,steel);blades(f,-.50,4.48,12.25,1.955,3,"tail",black);
  f.rod([0,3.82,-.40],[0,4.97,-.40],.16,steel);blades(f,0,4.99,-.4,rotorDiameter/2,5,"main",black);
}
