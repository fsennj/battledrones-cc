import {Color} from "three";
import {blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {chassis,cab} from "../bundeswehr/land.mjs";
import {minskFire,scoreniFire} from "./europa-ost45-feuerwehr.mjs";
import {rotor} from "../tschechien/luft.mjs";
import {mig,rotary,aircraft} from "../slowakei/luft.mjs";
import {wheeled} from "../usa/land.mjs";
import {vehicle as van} from "../liechtenstein/fahrzeuge.mjs";
import {vessel} from "../albanien/schiffe.mjs";
import {building} from "../griechenland/bauten.mjs";
import {equipment} from "../griechenland/ausruestung.mjs";
import {person} from "../slowakei/standort.mjs";

const sides=[-1,1],white=0xe1e2dc,blue=0x3270a1,yellow=0xe1b741,dark=0x465057;
const colours={UA:[blue,yellow],BY:[0xa64041,0x426f50],MD:[0x3c5989,yellow,0xb54741]};
function recolour(f,colours){
  const sample=new Color();
  for(const p of f.parts){
    const c=p.attributes.color,ink=colours[sample.fromBufferAttribute(c,0).getHex()];
    if(ink===undefined)continue;sample.setHex(ink);
    for(let i=0;i<c.count;i++)c.setXYZ(i,sample.r,sample.g,sample.b);
  }
}
function band(f,sections,s,dy,width,ink){
  const points=sections.map(([z,x,y])=>[s*(x+.012),y+dy,z]);
  for(let j=1;j<points.length;j++){
    const a=points[j-1],b=points[j];
    panel(f,[a,b,[b[0],b[1]-width,b[2]],[a[0],a[1]-width,a[2]]],ink);
  }
}
function mriya(f){
  const rings=[[-42,.22,5.6,.4],[-40.7,1.83,6.0,2.0],[-36.7,3.45,6.55,3.22],[-29.6,3.86,6.87,4.15],[-18,3.97,6.87,4.22],[14.5,3.97,6.88,4.18],[25,3.42,7.45,3.49],[33,2.25,9.07,2.23],[40.1,.34,10.57,.39]];
  f.hull(rings,white,32);
  f.egg(0,9.52,-32.0,6.4,3.65,9.4,white);
  for(const s of sides){
    const glass=[[s*.11,9.98,-36.52],[s*2.43,9.86,-35.63],[s*2.25,10.69,-34.72],[s*.13,10.95,-35.57]];
    panel(f,glass,"glass");seam(f,[glass[0],glass[3]],.075,dark);
    panel(f,[[s*2.48,9.89,-35.59],[s*3.12,9.88,-33.66],[s*2.90,10.55,-33.43],[s*2.24,10.62,-34.70]],"glass");
    band(f,rings.slice(1,-1),s,.05,.44,blue);band(f,rings.slice(1,-1),s,-.48,.36,yellow);
    f.slab([[s*2.0,-10.6],[s*13.3,-6.5],[s*29.1,3.13],[s*44.2,13.1],[s*43.8,15.25],[s*28,10.68],[s*12.2,5.6],[s*2,4.8]],9.63,.75,white);
    for(const [x,z] of [[12.6,-6.90],[23.7,-.69],[33.9,5.71]]){
      f.rod([s*x,9.72,z+1.94],[s*x,7.55,z+.71],.54,0xa8afb1);
      f.hull([[z-2.76,1.32,6.65,1.35],[z-2.30,1.53,6.65,1.53],[z-.45,1.51,6.65,1.59],[z+1.7,1.06,6.71,1.08],[z+2.32,.77,6.77,.79]],white,18);
      f.parts.at(-1).translate(s*x,0,0);
      f.rod([s*x,6.65,z-2.78],[s*x,6.65,z-2.86],1.17,dark);
      f.egg(s*x,6.65,z-2.88,.62,.63,.39,0x858c8e);
    }
    f.slab([[s*.43,30.60],[s*13.15,32.9],[s*15.4,35.43],[s*15.4,38.1],[s*.2,36.94]],9.9,.51,white);
    fin(f,s*12.60,10.11,31.89,6.43,8.18,white,.47);
    for(let i=0;i<7;i++){
      const z=-6.9+i*1.78;
      f.rod([s*2.95,3.7,z],[s*3.24,.77,z],.25,0x999d9a);
      for(const xx of [3.04,3.49])f.wheel(s*xx,.75,z,.75,.35);
    }
    for(const xx of [.64,1.13])f.wheel(s*xx,.69,-25.8,.69,.33);
    f.rod([s*.93,3.61,-25.1],[s*.93,.72,-25.8],.18,"metal");
  }
}
function antonov(f,row){
  const airliner=row.id==="an24",w=row.size[0],ink=row.country==="BY"?0xa1a9a4:row.country==="MD"?0xd5d6cc:0xa5aeae;
  const sec=[[-11.9,.13,2.51,.22],[-11.22,.85,2.47,.70],[-9.65,1.36,2.61,1.21],[-7.9,1.46,2.86,1.49],[4.96,1.46,2.86,1.49],[7.76,1.12,3.25,1.06],[10.92,.40,3.79,.43],[11.74,.09,4.05,.12]];
  f.hull(sec,ink,22);
  for(const s of sides){
    panel(f,[[s*.05,3.22,-10.72],[s*1.03,3.15,-10.02],[s*1.00,3.86,-9.20],[s*.05,3.98,-9.56]],"glass");
    panel(f,[[s*1.04,3.17,-10.0],[s*1.34,3.20,-9.10],[s*1.31,3.77,-8.65],[s*1.00,3.87,-9.18]],"glass");
    f.slab([[0,-2.92],[s*w*.22,-2.15],[s*w*.496,-.78],[s*w*.50,.35],[s*w*.42,.92],[0,1.44]],4.2,.20,ink);
    const x=s*4.54;f.egg(x,3.56,-.20,1.36,1.55,5.61,ink);
    blades(f,x,3.58,-2.89,1.94,4,"prop","rubber");f.egg(x,3.58,-2.97,.58,.58,.66,ink);
    for(let j=0;j<(airliner?11:4);j++){
      const z=airliner?-7.12+j*1.02:-4.87+j*2.39;
      f.rod([s*1.438,3.13,z],[s*1.493,3.13,z],airliner?.204:.219,"glass");
    }
    f.rod([x,2.98,.02],[x,.54,.23],.11,"metal");
    for(const dx of [-.23,.23])f.wheel(x+dx,.47,.23,.47,.32);
    f.slab([[0,8.11],[s*5.11,9.33],[s*5.30,10.55],[s*.40,10.01]],4.23,.14,ink);
    if(!airliner)seam(f,[[s*1.34,2.50,5.05],[s*.99,2.83,7.36],[s*.55,3.32,9.54]],.031,0x606966);
  }
  fin(f,0,3.81,6.14,5.11,4.5,ink,.57);wheel(f,0,.34,-7.98,.34);
}
function tractor(f){
  const red=0xaf4941;f.box(0,.92,.09,.81,.42,3.45,0x47525a);
  for(const s of sides){
    f.wheel(s*.78,.76,1.01,.76,.43);f.wheel(s*.70,.47,-1.29,.47,.31);
    for(const [z,y,r] of [[1.01,.76,.76],[-1.29,.47,.47]]){
      const x=s*(z>0?.78:.70);
      for(let k=0;k<16;k++){const a=k*Math.PI/8;f.box(x,y+Math.cos(a)*r,z+Math.sin(a)*r,z>0?.40:.29,.075,.114,"rubber",a,0,s*.18);}
    }
    f.box(s*.76,1.58,.97,.50,.088,1.65,red);
    for(const z of [.09,1.39])f.box(s*.60,2.12,z,.066,1.01,.068,dark);
    f.box(s*.605,2.13,.71,.032,.83,1.23,"glass");f.box(s*.64,2.13,.70,.033,.87,.052,dark);
  }
  f.box(0,1.31,-.83,.86,.68,1.81,red);f.box(0,1.34,-1.758,.70,.48,.047,dark);
  for(let j=0;j<7;j++)f.box(-.29+j*.096,1.35,-1.79,.026,.39,.025,"metal");
  f.box(0,1.52,.78,1.18,.47,1.46,red);f.box(0,2.15,.091,1.13,.89,.068,"glass",-.08);
  f.box(0,2.15,1.40,1.13,.87,.066,"glass");f.box(0,2.67,.76,1.44,.15,1.69,white);
  f.rod([.34,1.63,-.53],[.34,2.59,-.53],.052,"metal");
}
function carrier(f,row){
  const [w,l,h]=row.size,ukr=row.id==="btr4",ink=ukr?0x6b7755:0x718164;
  chassis(f,w,l,.52,[-.34,-.15,.135,.33]);panelBody(f,w*.92,-l*.48,l*.475,.64,1.85,2.04,.64,.13,ink);
  if(ukr)cab(f,w*.82,-l*.43,-l*.19,1.41,2.10,.36,ink);
  for(const s of sides){
    for(let j=0;j<4;j++)f.box(s*w*.457,1.51,-l*.09+j*l*.132,.074,.48,l*.104,ink);
    f.box(s*w*.242,1.40,l*.474,w*.39,1.11,.092,ink);
  }
  f.rod([0,2.06,.39],[0,2.25,.39],w*.276,0x4d5748);panelBody(f,w*.52,-.50,1.25,2.24,h-.20,h-.11,.20,.17,ink);
  f.rod([0,h-.29,-.36],[0,h-.29,-l*.35],.074,dark,.065);
}
export function build(f,row){
  const {country,id,category}=row;
  if(category==="Gebäude"){
    building(f,row);recolour(f,{[0x466a7f]:country==="UA"?0x647e85:country==="BY"?0x677969:0x7c776a});return;
  }
  if(category==="Geräte und Systeme")return equipment(f,row);
  if(category==="Figuren"){
    person(f,{id:({medic:"zdravotnik",crew:"pilot",infantry:"strelec",technician:"mechanik"})[id]});
    const col=colours[country];for(const [j,c] of col.entries()){
      const vert=country==="MD";f.box(.276,vert?1.285:1.303-j*.023,vert?(j-1)*.025:0,.017,vert?.054:.023,vert?.025:.075,c);}
    return;
  }
  switch(id){
    case "mriya":return mriya(f);
    case "an26":case "an24":return antonov(f,row);
    case "mig29":return mig(f,row,()=>{},false);
    case "l29":{
      aircraft(f,{...row,id:"delfin"});
      // The shared trainer places a Slovak crest over its right wing. Keep the museum airframe bare.
      const x=row.size[0]*.32;
      f.parts=f.parts.filter(g=>{
        g.computeBoundingBox();const {min,max}=g.boundingBox;
        return !(min.x>x-.25&&max.x<x+.25&&min.z>-.322&&max.z<.19&&min.y>1.27&&max.y<1.35);
      });
      return;
    }
    case "mi2":rotary(f,row);recolour(f,{[0x84917e]:country==="MD"?0xc8cec8:0x848b76});return;
    case "mi8":return rotor(f,{...row,id:"mi171"},()=>{});
    case "tractor":return tractor(f);
    case "btr4":case "piranha":return carrier(f,row);
    case "humvee":wheeled(f,row);recolour(f,{[0xaaa080]:0x7a8064,[0xbeb18b]:0x888d73});return;
    case "appliance":return country==="BY"?minskFire(f,row):scoreniFire(f,row);
    case "rescuevan":return van(f,{...row,id:"sprinter"});
    case "rescue-boat":return vessel(f,row);
    default:throw Error("Unbekanntes Modell "+country+"/"+id);
  }
}
