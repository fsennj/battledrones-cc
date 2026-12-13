import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {rails,mast} from "../kroatien/jadran.mjs";
import {hullLabel} from "./schiffskennungen.mjs";

const red=0xb33735, lower=0x893b36, white=0xe3e3da, window=0x345663, green=0x4f7970, orange=0xd95832;
const sides=[-1,1];
function container(f,x,y,z,ink,roof){
  f.box(x,y+1.24,z,2.43,2.48,6.05,ink);
  f.box(x,y+2.50,z,2.44,.09,6.05,roof);
  for(const s of sides){
    for(let j=0;j<12;j++)f.box(x+s*1.212,y+1.21,z+(j-5.5)*.48,.065,2.25,.055,ink);
    f.rod([x+s*.54,y+.16,z-3.055],[x+s*.54,y+2.32,z-3.055],.039,0xa9a69a);
  }
}
export function icebreaker(f,{size:[w,l]}){
  const deck=15.3;
  const stations=[[-.5,.07,1.18],[-.47,.44,1.15],[-.385,.80,1.055],[-.27,.94,1],[-.18,.985,1],[.15,1,1],[.245,.988,.976],[.275,.982,.780],[.424,.88,.758],[.5,.64,.75]];
  const rings=stations.map(([z,beam,sheer])=>{
    const x=beam*w/2,h=deck*sheer;
    return [[-x,h,z*l],[x,h,z*l],[x*.93,h*.41,z*l],[x*.64,.25,z*l],[-x*.64,.25,z*l],[-x*.93,h*.41,z*l]];
  });
  for(let j=1;j<rings.length;j++)for(let k=0;k<6;k++){
    const next=(k+1)%6,a=rings[j-1],b=rings[j];
    panel(f,[a[k],a[next],b[next],b[k]],k===0?red:(k===2||k===3||k===4)?lower:red);
  }
  panel(f,rings[0],red);panel(f,rings.at(-1),lower);
  for(const s of sides){
    for(let j=1;j<rings.length;j++){
      const strip=(r,y)=>{const a=r[s>0?1:0],b=r[s>0?2:5];return [a[0]*(1-y)+b[0]*y+s*.03,a[1]*(1-y)+b[1]*y,a[2]]};
      const a=rings[j-1],b=rings[j];
      if(j<=3)panel(f,[strip(a,.12),strip(b,.12),strip(b,.153),strip(a,.153)],white);
    }
    rails(f,rings.map(r=>r[s<0?0:1]),.76,.046);
  }
  hullLabel(f,rings,"CHINARE",l*.073,deck*.777,2.36,white);
  hullLabel(f,rings,"XUE LONG 2",-l*.36,deck*.824,1.12,white);
  // The container bay and the red knuckle-boom crane are forward of the bridge.
  // The white working hull continues below the deckhouse towards the narrow aft flight deck.
  for(const s of sides){
    const plank=(z,beam,y)=>[s*w*beam*.5,y,l*z];
    panel(f,[plank(-.117,.987,deck*.80),plank(.246,.974,deck*.80),plank(.246,.992,deck),plank(-.117,1.001,deck)],white);
    for(const z of [.146,.170,.194,.218])f.box(s*w*.491,deck+.95,l*z,.15,.50,.56,window);
    f.box(s*w*.494,deck*.907,l*.082,.14,1.35,6.8,0x505456);
    f.box(s*w*.489,deck*1.08,l*.071,.16,2.87,8.35,0x505456);
    f.egg(s*w*.498,deck*1.073,l*.071,1.15,1.36,6.84,orange);
  }
  const foreZ=-l*.272;
  f.box(0,deck+.10,foreZ,w*.81,.28,l*.194,green);
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)
    container(f,(i-2)*2.51,deck+.24,foreZ+(j-.5)*6.19,i%2===0?0xb54d41:0x8b534c,[0xc6a04d,white,0xa95945][(i+j)%3]);
  const x=w*.214,z=-l*.362;
  f.rod([x,deck,z],[x,deck+1.69,z],1.56,orange);
  f.rod([x,deck+1.65,z],[x,deck+6.42,z],.94,orange,.83);
  f.box(x,deck+6.45,z,2.72,2.28,3.15,orange);
  f.rod([x,deck+7.07,z],[x-1.56,deck+10.14,z+8.8],.49,orange,.37);
  f.rod([x-1.56,deck+10.14,z+8.8],[x-2.31,deck+10.33,z+16.4],.36,orange,.27);
  f.rod([x-2.31,deck+10.3,z+16.4],[x-2.31,deck+6.5,z+16.4],.043,"metal");

  // The stepped hotel block stands forward of the midships helideck.
  const level=2.94;
  for(let j=0;j<5;j++){
    const front=l*(-.205+.005*j),rear=l*(.158-.015*j),width=w*(.90-.025*j);
    const y=deck+level*(j+.5);
    f.box(0,y,(front+rear)/2,width,level,rear-front,white);
    for(const s of sides){
      for(let i=0;i<12;i++)f.box(s*(width/2+.04),y+.19,front+(i+.66)*(rear-front)/12,.10,.79,.72,window);
      if(j>=2){const x=s*width*.508,ledge=y-level*.43;
        f.box(x,ledge,(front+rear)/2,1.16,.20,rear-front,white);
        rails(f,[[x+s*.48,ledge,front],[x+s*.48,ledge,rear]],.83,.052);}
    }
    for(let i=-4;i<=4;i++)f.box(i*1.83,y+.16,front-.055,.67,.93,.12,window);
  }
  const top=deck+5*level,bz=-l*.116,bridgeDepth=l*.143;
  f.box(0,top+.30,bz,w*.97,.60,bridgeDepth,white);
  const zFront=bz-bridgeDepth/2, zBack=bz+bridgeDepth/2;
  for(const s of sides){
    const x=s*w*.486;
    panel(f,[[x,top+.40,zFront],[x,top+.40,zBack],[x+s*.12,top+2.70,zBack],[x+s*.12,top+2.70,zFront-.98]],window);
    for(let i=0;i<=8;i++){const z=zFront+i*bridgeDepth/8;f.rod([x,top+.44,z],[x+s*.13,top+2.73,z-(1-i/8)*.98],.068,white);}
  }
  panel(f,[[-w*.486,top+.48,zFront],[w*.486,top+.48,zFront],[w*.49,top+2.72,zFront-.97],[-w*.49,top+2.72,zFront-.97]],window);
  for(let i=-6;i<=6;i++)f.rod([i*w*.081,top+.44,zFront-.04],[i*w*.0815,top+2.73,zFront-1],.071,white);
  f.box(0,top+2.78,bz-.47,w*.997,.34,bridgeDepth+1.10,white);
  f.box(0,top+3.0,bz-.47,w*.986,.1,bridgeDepth+1.06,green);
  mast(f,0,top+3.05,bz+.55,12.9);
  for(const s of sides){
    const xx=s*w*.225,zz=l*.056;
    const funnel=0xeeeeeb;
    f.box(xx,top+1.42,zz,2.74,4.17,4.10,funnel,-.07);
    for(let i=-1;i<=1;i++)f.rod([xx,top+2.81,zz+i*.92],[xx,top+4.45,zz+i*.92+.61],.37,0x40484a);
    f.rod([xx+s*1.39,top+1.68,zz],[xx+s*1.45,top+1.68,zz],.78,0x618ba2);
    const boatZ=l*.071;
    for(const end of sides)f.rod([s*w*.427,deck+4.48,boatZ+end*4],[s*w*.492,deck+2.42,boatZ+end*3.6],.14,white);
  }
  const padY=deck+5.53,padZ=l*.19;
  f.box(0,deck+2.61,padZ,w*.83,5.25,l*.179,white);
  f.box(0,padY,padZ,w*.92,.32,l*.185,green);
  for(const s of sides)rails(f,[[s*w*.438,padY+.14,padZ-l*.084],[s*w*.438,padY+.14,padZ+l*.086]],.66,.04);
  f.part(new TorusGeometry(w*.301,.104,6,36),0xe6bc61,0,padY+.14,padZ,Math.PI/2);
  for(const s of sides)f.box(s*1.35,padY+.17,padZ,.29,.045,3.93,white);
  f.box(0,padY+.18,padZ,2.76,.045,.29,white);
  const sternY=deck*.77;
  f.box(0,sternY+.09,l*.387,w*.66,.20,l*.186,green);
  for(const s of sides){
    const x=s*w*.31;
    seam(f,[[x,sternY,l*.43],[x,sternY+3.8,l*.452],[x*.28,sternY+3.8,l*.452]],.39,orange);
    f.rod([x,sternY+.30,l*.371],[x,sternY+2.93,l*.390],.39,orange);
    f.rod([x,sternY+2.93,l*.390],[x*.74,sternY+4.27,l*.471],.49,orange);
    f.rod([x*.74,sternY+4.27,l*.471],[x*.72,sternY+2.92,l*.445],.33,orange);
    for(let i=0;i<4;i++)f.box(s*w*.448,deck*.93,-l*.12+i*2.01,.12,.54,.74,window);
  }
  const bowY=deck*1.15,bowZ=-l*.46;
  f.box(0,bowY+.95,bowZ,4.9,.24,4.35,green);
  for(const s of sides){f.rod([s*1.72,bowY-.15,bowZ],[s*1.72,bowY+.84,bowZ],.15,white);
    rails(f,[[s*2.37,bowY+1.06,bowZ+2.02],[s*2.37,bowY+1.06,bowZ-2.02],[0,bowY+1.06,bowZ-2.02]],.76,.047);}
}
