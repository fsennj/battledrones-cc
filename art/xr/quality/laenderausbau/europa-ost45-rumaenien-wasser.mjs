import {hull,bridge,rails} from "../kroatien/jadran.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
const sides=[-1,1],steel=0x57686a,wood=0x554b3e;
export function lotca(f,{size:[w,l,h]}){
  const sect=[[-.5,.018,.98],[-.42,.43,.75],[-.24,.84,.62],[0,1,.60],[.22,.86,.63],[.40,.42,.76],[.5,.014,1.0]];
  for(const s of sides)for(let i=1;i<sect.length;i++){
    const pt=([z,b,y],t)=>[s*w*b*(t===2?.18:t===1?.413:.50),t===2?.053:t===1?h*.28:h*y,l*z];
    const a=sect[i-1],b=sect[i];for(let t=0;t<2;t++)panel(f,[pt(a,t),pt(b,t),pt(b,t+1),pt(a,t+1)],t===0?wood:0x433d35);
    f.rod(pt(a,0),pt(b,0),.033,0x6a5c47);panel(f,[pt(a,2),pt(b,2),[0,.050,l*b[0]],[0,.050,l*a[0]]],wood);
  }
  for(const z of [-.237,.012,.249])f.box(0,h*.52,l*z,w*(z===.012?.86:.71),.069,l*.06,0x9a8868);
  for(const s of sides){f.rod([s*w*.313,h*.57,-l*.26],[s*w*.167,h*.50,l*.26],.023,0xa28b66);f.egg(s*w*.18,h*.50,l*.237,.126,.047,.54,0x8d7654);}
}
export function tomis(f,{size:[w,l,h]}){
  const deck=h*.20,r=hull(f,w,l,deck);
  paint(f,{[0x738385]:0x447987,[0x606e70]:0x6b736d});
  for(const s of sides)rails(f,r.map(r=>r[s<0?0:1]),.77,.047);
  const z=-l*.082;
  f.box(0,deck+.66,z,w*.66,1.27,l*.28,0x557e85);
  bridge(f,0,deck+1.20,z,w*.65,l*.198,1.35);paint(f,{[0x738385]:0xc1d1c8,[0x606e70]:0x608489});
  const top=h*.96,base=deck+.15;
  for(const s of sides){
    f.rod([s*w*.365,base,l*.272],[s*w*.326,top,l*.333],.087,steel);
    f.rod([s*w*.403,base,l*.39],[s*w*.326,top,l*.333],.063,steel);
    f.rod([s*w*.326,top,l*.333],[0,h*.52,l*.349],.030,wood);
  }
  f.rod([-w*.326,top,l*.333],[w*.326,top,l*.333],.088,steel);
  // The collapsed shellfish net hangs low between the stern gantry's uprights.
  for(let i=0;i<=10;i++){const x=w*(i/10-.5)*.63,low=h*(.384+.099*Math.abs(i-5)/5);
    f.rod([x,h*.77,l*.335],[x*.87,low,l*.354],.019,wood);}
  for(let i=0;i<5;i++){const y=h*(.48+i*.065);f.rod([-w*.27,y,l*.345],[0,y-.49,l*.356],.018,wood);f.rod([0,y-.49,l*.356],[w*.27,y,l*.345],.018,wood);}
  f.rod([0,deck+2.4,z],[0,h*.835,z],.056,steel);f.box(0,h*.757,z,w*.55,.06,.12,steel);
}
