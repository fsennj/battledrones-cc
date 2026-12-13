import {glazing,fenestron} from "../schweiz/luft.mjs";
import {blades} from "../bundesheer/luftfahrt.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const yellow=0xdcc630,blue=0x28598a,frame=0x344956;
export function ec135(f,{size:[diam,len]}){
  const nose=-2.70,y=1.41,tail=len-diam*.5-.83;
  const sections=[[nose,.10,1.25,.17],[-2.27,.67,1.33,.56],[-1.39,.92,y,.78],[.75,.94,1.40,.77],[1.58,.79,1.50,.62],[2.24,.50,1.66,.39],[4.14,.26,1.87,.23],[tail-.73,.115,2.08,.134]];
  f.hull(sections,yellow,20);
  // Fit the two-colour sweep directly to the elliptical fuselage stations.
  function surface(sec,s,a){const [z,w,cy,h]=sec;return [s*(w+.014)*Math.sin(a),cy+(h+.014)*Math.cos(a),z];}
  const breakLine=[1.72,1.70,1.75,1.67,1.52,1.46,1.30,1.21];
  for(const s of [-1,1]){
    for(let j=1;j<sections.length;j++)for(let k=0;k<7;k++){
      const a=sections[j-1],b=sections[j],ta=breakLine[j-1],tb=breakLine[j];
      const at=(cut,index)=>cut+(Math.PI-cut)*index/7;
      panel(f,[surface(a,s,at(ta,k)),surface(b,s,at(tb,k)),surface(b,s,at(tb,k+1)),surface(a,s,at(ta,k+1))],blue);
    }
    for(const [a,b] of [[.085,.68],[.71,1.10],[1.14,1.63]])glazing(f,sections.slice(1,3),s,a,b,0,1,yellow);
    for(const [z,d] of [[-.86,.83],[.16,.92]]){
      f.box(s*.929,1.59,z,.07,.61,d,frame);f.box(s*.970,1.59,z,.027,.53,d-.083,"glass");
      f.box(s*.95,1.18,z+.27,.042,.052,.13,frame);
    }
    seam(f,[[s*.994,.34,-1.96],[s*1.07,.13,-1.55],[s*1.07,.13,1.45],[s*1.02,.22,1.70]],.064,blue);
    for(const z of [-.91,.88])f.rod([s*.61,.88,z],[s*1.061,.144,z],.062,blue);
    f.egg(s*.41,2.18,.42,.76,.63,1.82,blue);
    f.rod([s*.46,2.27,.76],[s*.49,2.31,1.36],.158,"metal");
    f.rod([s*.49,2.31,1.36],[s*.49,2.31,1.38],.12,frame);
    f.slab([[0,3.69],[s*1.66,3.96],[s*1.60,4.48],[0,4.32]],2.11,.075,blue);
    panel(f,[[s*1.59,2.10,3.96],[s*1.60,2.50,4.18],[s*1.60,2.53,4.49],[s*1.59,2.10,4.48]],yellow);
  }
  fenestron(f,2.24,tail,yellow);
  f.egg(0,2.24,.14,1.12,.50,1.67,blue);
  f.rod([0,2.28,0],[0,2.88,0],.15,"metal",.09);blades(f,0,2.88,0,diam/2,4,"main","rubber");
  seam(f,[[.55,2.08,-.32],[.86,2.29,-.32],[1.12,2.30,-.32]],.053,frame);
  f.egg(1.12,2.24,-.32,.31,.26,.47,yellow);
  f.rod([1.12,2.13,-.37],[1.12,1.87,-.37],.019,frame);
  f.egg(1.12,1.83,-.37,.082,.113,.053,"metal");
}
