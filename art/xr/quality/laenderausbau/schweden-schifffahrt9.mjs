import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {rails} from "../kroatien/jadran.mjs";
import {TorusGeometry} from "three";

const sides=[-1,1],ivory=0xdedbc8,coal=0x343b3c;
function surface(f,rings,colours,open=false) {
  for(let n=1;n<rings.length;n++)for(let j=open?1:0;j<rings[0].length;j++){
    const a=rings[n-1],b=rings[n],k=(j+1)%a.length;
    panel(f,[a[j],a[k],b[k],b[j]],colours[j]);
  }
  panel(f,rings[0],colours[1]);panel(f,rings.at(-1),colours[1]);
}

export function sanktErik(f,{size:[w,l,h]}) {
  const cream=0xcfcfc2,deck=0x867c68;
  const stations=[[-.5,.015,8.25,4.15],[-.47,.31,8.11,2.48],[-.385,.67,7.36,1.53],[-.263,.90,6.65,.42],
    [-.09,1,6.35,0],[.15,.993,6.18,0],[.32,.93,6.0,.38],[.429,.68,5.92,1.16],[.492,.193,6.01,2.06]];
  const rings=stations.map(([t,b,y,low])=>{
    const z=l*t,x=w*b/2,setback=t<-.30?(-.30-t)*l*.40:0;
    return [[-x,y,z],[x,y,z],[x*.995,low+(y-low)*.47,z+setback*.15],[x*.89,low+(y-low)*.245,z+setback*.44],
      [x*.48,low,z+setback],[-x*.48,low,z+setback],[-x*.89,low+(y-low)*.245,z+setback*.44],[-x*.995,low+(y-low)*.47,z+setback*.15]];
  });
  surface(f,rings,[deck,coal,coal,0x985e4d,0x805646,0x985e4d,coal,coal]);
  for(const s of sides){
    const edge=rings.map(r=>r[s<0?0:1]);
    seam(f,edge,.110,0x526069);rails(f,edge.slice(1,-1),.70,.043);
    for(const t of [-.22,-.13,-.04,.05,.14,.23]) {
      const row=stations.findIndex(([z])=>z>t),a=stations[row-1],b=stations[row],v=(t-a[0])/(b[0]-a[0]);
      const xx=s*w*.5*(a[1]+(b[1]-a[1])*v);
      f.rod([xx-s*.08,5.50,t*l],[xx+s*.05,5.50,t*l],.145,0x969990);
    }
  }
  f.box(0,7.51,l*.045,w*.686,2.72,l*.592,cream);
  f.box(0,8.97,l*.062,w*.802,.24,l*.635,deck);
  f.box(0,10.05,-l*.076,w*.61,2.10,l*.27,cream);
  f.box(0,11.20,-l*.081,w*.703,.21,l*.31,deck);
  f.box(0,12.02,-l*.089,w*.639,1.62,l*.208,cream);
  for(const s of sides){
    for(let i=0;i<8;i++)f.box(s*w*.324,12.18,l*(-.176+i*.024),.09,.77,.89,0x576a6d);
    for(let i=0;i<5;i++)f.box(s*w*.345,7.61,l*(-.148+i*.09),.10,.66,.80,0x566165);
    f.egg(s*w*.324,9.34,l*.244,1.34,.74,5.32,0xad6c50);
  }
  for(let i=-3;i<=3;i++)f.box(w*i*.082,12.17,-l*.194,.82,.77,.09,0x576a6d);
  f.rod([0,8.82,l*.062],[0,16.76,l*.084],1.29,0xc0ad83,1.25);
  f.rod([0,15.10,l*.078],[0,17.05,l*.085],1.278,coal);
  for(const [t,base,top]of [[-.215,7.1,h],[.299,8.82,h*.77]]){
    const z=l*t;f.rod([0,base,z],[0,top,z+.42],.183,0xb7a381,.074);
    for(const s of sides)seam(f,[[s*w*.342,base+.06,z+1.6],[0,top-.69,z+.38],[s*w*.255,base+.08,z-4.1]],.03,0x5d6260);
  }
}

export function vasa(f,{size:[w,l,h]}) {
  const oak=0x5a4a39,stain=0x433d32,carving=0x897054,deck=0x80715b;
  // The aft stations climb to the preserved stern galleries. The bowsprit adds to the overall length.
  const stations=[[-.324,.034,9.62,3.8],[-.289,.46,9.42,1.14],[-.219,.83,9.06,.38],[-.115,.982,8.94,.04],
    [.031,1,9.11,0],[.162,.978,9.49,.18],[.291,.895,11.46,.75],[.397,.776,14.01,1.61],[.477,.714,16.45,3.19]];
  const rings=stations.map(([t,b,top,low])=>{
    const x=w*b*.475,z=t*l,d=top-low;
    return [[-x*.89,top,z],[x*.89,top,z],[x,low+d*.58,z],[x*.918,low+d*.299,z],
      [x*.40,low+.16,z],[-x*.40,low+.16,z],[-x*.918,low+d*.299,z],[-x,low+d*.58,z]];
  });
  surface(f,rings,[deck,oak,0x625441,stain,stain,stain,0x625441,oak]);
  function topside(s,t,frac,offset=0){
    const i=stations.findIndex(row=>row[0]>=t),a=stations[i-1],b=stations[i],k=(t-a[0])/(b[0]-a[0]);
    const val=n=>a[n]*(1-k)+b[n]*k,top=val(2),low=val(3),x=w*val(1)*.475;
    const beam=frac>=.58?1-.11*(frac-.58)/.42:.918+.082*(frac-.299)/(.58-.299);
    return [s*(x*beam+offset),low+(top-low)*frac,t*l];
  }
  for(const s of sides){
    for(const y of [.37,.44,.51,.611,.794,.96]){
      seam(f,stations.slice(1).map(([z])=>topside(s,z,y,.039)),y>.59?.101:.065,y>.59?stain:0x71614c);
    }
    for(const base of [.621,.813])for(let n=0;n<12;n++){
      const z=-.244+n*.0542,d=.0080;
      panel(f,[topside(s,z-d,base,.061),topside(s,z+d,base,.061),topside(s,z+d,base+.071,.066),topside(s,z-d,base+.071,.066)],0x302d28);
    }
    for(const frac of [.706,.865]){
      const points=[.292,.34,.391,.438,.477].map(t=>topside(s,t,frac,.296));
      seam(f,points,.229,carving);seam(f,points.map(([x,y,z])=>[x,y+.79,z]),.173,0x775e44);
      for(let j=0;j<11;j++){
        const [x,y,z]=topside(s,.301+j*.0168,frac,.34);
        f.rod([x,y+.03,z],[x+s*.083,y+.63,z],.115,0x997d59,.095);
        f.egg(x+s*.092,y+.71,z,.28,.31,.25,carving);
      }
    }
  }
  const stern=l*.479;
  f.box(0,16.57,stern,w*.565,3.92,.43,oak);
  for(const y of [15.15,16.16,17.20,18.19])f.box(0,y,stern+.23,w*.575,.154,.20,carving);
  for(let i=-5;i<=5;i++)for(const y of [15.65,16.67,17.70])
    f.egg(i*w*.049,y,stern+.31,.321,.642,.182,i%2?carving:0x796248);
  for(const [t,base,top]of [[-.198,9.07,29.3],[.039,9.10,h],[.283,11.60,25.1]]) {
    const z=t*l;f.rod([0,base,z],[0,top,z+.74],.339,0x8e795d,.182);
    f.rod([0,top-1.10,z+.71],[0,top-.87,z+.74],1.17,oak);
    for(const s of sides)for(let q=0;q<5;q++){
      const anchor=topside(s,t+.013+q*.012,.962,.126);
      f.rod(anchor,[0,top-1.19,z+.70],.034,0x716753);
    }
  }
  f.rod([0,8.90,-.288*l],[0,15.1,-.520*l],.31,0x8b7659,.145);
}

export function tenderQueen(f,{size:[w,l,h]}) {
  const rows=[[-.50,.021,1.26,.596],[-.473,.278,1.256,.309],[-.399,.608,1.196,.143],[-.28,.85,1.105,.035],
    [-.09,.991,.980,0],[.141,1,.935,.017],[.310,.964,.932,.04],[.468,.822,.930,.068]];
  const rings=rows.map(([t,b,y,low])=>{const x=w*b*.494,z=t*l;return [[-x,y,z],[x,y,z],[x*.79,low+.205,z],[0,low,z],[-x*.79,low+.205,z]]});
  surface(f,rings,[ivory,ivory,0xc5c5b7,0xc5c5b7,ivory],true);
  for(const s of sides){
    seam(f,rings.map(r=>r[s<0?0:1]),.063,0xb39d74);
    const floor=rows.map(([t,b,y])=>[s*w*b*.31,Math.max(.39,y-.53),l*t]);
    for(let i=1;i<floor.length;i++){
      const a=floor[i-1],b=floor[i];
      panel(f,[a,b,rings[i][s<0?0:1],rings[i-1][s<0?0:1]],0xd7d5c6);
      panel(f,[a,b,[0,b[1],b[2]],[0,a[1],a[2]]],0xa18b69);
    }
    f.box(s*w*.343,.698,l*.121,.344,.212,l*.441,0xc1b39b);
    f.rod([s*.543,.661,l*.159],[s*.543,1.47,l*.159],.047,ivory);
  }
  f.box(0,.728,l*.006,.755,.662,.608,ivory);
  const wind=[[-.475,1.032,-.312],[.475,1.032,-.312],[.422,h*.991,-.198],[-.422,h*.991,-.198]];
  panel(f,wind,0x85999b);seam(f,[...wind,wind[0]],.021,0xb3b4a8);
  f.part(new TorusGeometry(.17,.016,7,24),coal,.11,1.059,.194,-.29);
  f.box(0,.75,-l*.300,w*.503,.192,l*.173,0xc0b29b);
  f.box(0,.366,l*.480,w*.52,.094,l*.054,0xa08c70);
}
