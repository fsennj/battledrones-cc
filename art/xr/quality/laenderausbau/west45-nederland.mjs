import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {c130,danishServiceExterior} from "./west45-dk-dienst.mjs";
import {instructor,dutchTint} from "./west45-nl-lucht.mjs";
import {watersideYard,islandGable,reachStacker} from "./west45-nl-werf.mjs";
import {lighthouse,gracht,polderHouse,gateHouse,rdmWorkshop} from "./west45-nl-bouw.mjs";
import {express,dutchDaf,amarok,bushmaster,cv} from "./west45-nl-verkeer.mjs";
import {workwear,pump,buoy,cabinet,capstan,gpu,rescueLitter} from "./west45-nl-haven.mjs";
import {warship,submarine,launch} from "./west45-nl-schepen.mjs";
import {museumBatavia} from "./west45-nl-batavia.mjs";
const sides=[-1,1],grey=0x879397,black=0x414849,linen=0xdcd8bf;
const draw={"knrm-stretcher":rescueLitter,halle:watersideYard,rotterdam:reachStacker,hafenfertigung:rdmWorkshop,batavia:museumBatavia,
  "zr-ms-de-zeven-provincien":warship,"walrusklasse":submarine,"zr-ms-karel-doorman":warship,"cv9035nl":cv,bushmaster,"volkswagen-amarok":amarok,"daf-ya-328":dutchDaf,"ns-1200":express,
  "c-130h-30":(f,r)=>c130(f,r,"NL"),"fokker-s-11-instructor":instructor,"paard-van-marken":lighthouse,"amsterdamer-grachtenhaus":gracht,marken:islandGable,polder:polderHouse,"polder-pump":pump,waddenzee:buoy,"kaispill-mit-seiltrommel":capstan,hafenkai:cabinet,
  "koninklijke-marechaussee":workwear,luftwaffe:workwear,"rotterdamer-hafenlotse":workwear,knrm:workwear,crew:workwear,deck:workwear,wagen:gpu,station:gateHouse,holland:warship,boot:launch
};
export function dutchDrawing(f,r){const make=draw[r.id];if(!make)return false;make(f,r);return true;}
export function dutchFinish(f,{id,size:[w,l,h]}){
  if(id==="f35")danishServiceExterior(f,{id,size:[w,l,h]},"NL");
  if(id==="brandweer")dutchTint(f,{[0x354857]:0xac9676,[0xd1b967]:0xc5c455,[0xc6b66b]:0x4881a0,[0xd9d350]:0xd8d665});
  if(id==="vector"){dutchTint(f,{[0x656951]:0xa5977a,[0x697250]:0xa5977a});
    for(const s of sides){const p=[[s*.024*w,h*.817,-l*.19],[s*.36*w,h*.817,-l*.19],[s*.367*w,h*.590,-l*.222],[s*.024*w,h*.590,-l*.222]];
      panel(f,p,0x56707c);seam(f,[...p,p[0]],.032,0x9d927a);
      f.rod([s*w*.397,h*.349,l*.063],[s*w*.408,h*.779,l*.063],.041,0x908675);
      f.box(s*w*.38,h*.448,-l*.376,w*.13,.13,.064,linen);}}
  if(id==="pilatus-pc-7"){for(const s of sides){
    seam(f,[[s*.15,h*.460,-l*.474],[s*.49,h*.401,-l*.356],[s*.58,h*.398,-l*.128],[s*.382,h*.452,l*.257]],.045,0xceaf4f);
    panel(f,[[s*.06,h*.77,l*.373],[s*.06,h*.84,l*.391],[s*.06,h*.793,l*.411],[s*.06,h*.743,l*.39]],0xd2b84d);}
    f.egg(0,h*.48,-l*.456,.24,.25,.47,0xd0b24e);}
  if(id==="ah-64-apache"){const y=h*.43;for(const s of sides){
    f.egg(s*1.031,y+.492,-.096,.861,1.042,2.172,0x646b55);f.rod([s*1.031,y+.54,-.825],[s*1.031,y+.54,-1.145],.328,0x5e655a,.268);
    f.rod([s*1.031,y+.54,-1.142],[s*1.031,y+.54,-1.172],.189,0x3e4848);
    for(const [z,elev] of [[-3.48,.38],[-1.83,.85]]){const a=[[s*.038,y+elev+.47,z-.38],[s*.432,y+elev+.375,z-.27],[s*.505,y+elev-.07,z-.72],[s*.046,y+elev-.04,z-.83]];
      panel(f,a,0x526a73);seam(f,[...a,a[0]],.032,0x5a6551);}}}
  if(id==="f-16am"){const y=h*.382;f.egg(0,y-.368,-l*.085,1.32,.79,2.68,0x7c8589);f.egg(0,y-.369,-l*.167,1.05,.549,.21,black);}
  if(id==="mobile-wartungstreppe")dutchTint(f,{[0x757e7c]:0xdcb94b,[0x556669]:0xd4ad41,[0xdbad40]:0xe7c34c,[0x697a64]:0xd5b547,[0x737c80]:0xc5ad56,[0x798177]:0xc5ad56,[0xc67842]:0xd3b44a,[0x596162]:0xd3b44a});
  if(id==="fennek"){
    const base=.78,top=h*.89,front=-l*.352;
    f.parts=f.parts.filter(p=>{p.computeBoundingBox();const b=p.boundingBox;
      return !(b.min.z<front+.60&&b.max.z>front+.3&&b.min.y>base+.28&&b.max.y<top+.02&&b.max.x-b.min.x>w*.29);});
    const point=(x,k)=>[x*w,base+(top-base)*k,front+.71*k-.014];
    const wind=[point(-.284,.27),point(.284,.27),point(.284,.87),point(-.284,.87)];
    panel(f,wind,0x566d75);seam(f,[...wind,wind[0]],.030,black);
    for(const s of sides){
      f.box(s*w*.44,base+.051,l*.157,.104,.475,l*.221,0x656e53);
      const outer=x=>s*(w*.41-w*.095+.032*(1-x));
      const q=[point(s*.307,.27),point(s*.307,.87),[outer(.87)+s*.152,base+(top-base)*.87,front+.71*.87+.124],[outer(.27)+s*.167,base+(top-base)*.27,front+.71*.27+.130]];
      panel(f,q,0x566d75);seam(f,[...q,q[0]],.028,black);}}
  if(id==="boxer"){const z=l*.460;f.box(0,h*.539,z,w*.563,h*.49,.13,0x4e5b4a);
    for(const s of sides){f.box(s*w*.345,h*.478,z+.07,w*.14,.255,.102,0x565d55);
      f.box(s*w*.343,h*.454,z+.14,.19,.08,.038,0xa04a40);for(let j=0;j<3;j++)f.box(s*w*.285,h*(.41+j*.152),z+.137,.113,.093,.088,grey);}}
  if(id==="nh90"){for(const s of sides){const x=s*1.35;for(const [i,col] of [0xab5450,linen,0x4b6178].entries())f.box(x,h*.416-i*.052,.598,.045,.058,.27,col);
    f.egg(s*1.16,h*.258,.83,.71,.63,2.18,grey);}}
  if(id==="chinook"){for(const s of sides)for(let j=0;j<4;j++){const z=l*(-.149+j*.095);
    f.rod([s*1.37,h*.396,z],[s*1.44,h*.396,z],.205,0x748074);f.rod([s*1.437,h*.396,z],[s*1.459,h*.396,z],.164,0x4c6167);}}
}
