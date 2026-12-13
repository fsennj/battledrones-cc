import {chassis} from "../bundeswehr/land.mjs";
import {panel,seam,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";

export function reliefTruck(f,{size:[w,l]}){
  const olive=0x5c6752,canvas=0x70775b,shadow=0x515944,metal=0x4b514c;
  chassis(f,w,l,.51,[-.31,.297]);
  const front=-l*.467,back=-l*.199;
  const ring=(y,x,z,r)=>[[-x+r,y,z],[x-r,y,z],[x,y,z+r],[x,y,back-.10],[x-.10,y,back],[-x+.10,y,back],[-x,y,back-.10],[-x,y,z+r]];
  const rings=[ring(.96,w*.438,front+.05,.14),ring(1.59,w*.47,front,.15),ring(1.71,w*.47,front+.01,.15),ring(2.54,w*.449,front+.103,.18),ring(2.706,w*.409,front+.149,.19)];
  for(let j=1;j<rings.length;j++)for(let i=0;i<8;i++){
    const k=(i+1)%8;
    panel(f,[rings[j-1][i],rings[j-1][k],rings[j][k],rings[j][i]],j===3&&[0,1,7].includes(i)?0x384b52:olive);
  }
  panel(f,rings.at(-1),olive);
  for(const s of [-1,1]){
    panel(f,[[s*w*.471,1.72,front+.27],[s*w*.471,1.72,back-.23],[s*w*.45,2.52,back-.23],[s*w*.45,2.52,front+.34]],0x46575d);
    f.rod([s*w*.398,2.50,front+.227],[s*w*.529,2.48,front+.09],.029,metal);
    f.box(s*w*.523,2.29,front+.11,.11,.35,.12,metal);
    parkedWiper(f,s*.42,.75,1.731,y=>front+.010+(y-1.71)*.111);
    f.rod([s*.672,1.006,front-.11],[s*.672,1.654,front-.11],.041,0x333d3b);
    f.rod([s*.672,1.654,front-.11],[s*.986,1.616,front-.05],.038,0x333d3b);
  }
  for(const y of [1.12,1.34,1.558])f.rod([-.907,y,front-.128],[.907,y,front-.128],.034,0x333d3b);
  f.rod([0,1.40,front-.139],[0,1.40,front-.177],.105,0xa9b2ae);
  f.box(0,1.357,-l*.466,w*.65,.39,.084,metal);
  for(let j=0;j<5;j++)f.box(0,1.22+j*.065,-l*.474,w*.56,.031,.045,olive);
  f.box(0,.851,-l*.483,w*.996,.265,.192,metal);
  for(const s of [-1,1]){
    const x=s*w*.376;
    f.box(x,1.16,-l*.47,.34,.266,.13,metal);
    f.box(x,1.17,-l*.482,.242,.136,.046,0xd2d2af);
    f.box(x,1.321,-l*.476,.243,.047,.09,0xa78f57);
    f.rod([s*w*.339,1.09,-l*.488],[s*w*.339,1.48,-l*.488],.025,metal);
    f.rod([s*w*.449,1.075,-l*.484],[s*w*.449,1.48,-l*.484],.024,metal);
    f.box(x,.777,-l*.27,.30,.108,.73,metal);
  }

  f.box(0,1.257,l*.153,w,.237,l*.648,olive);
  for(const s of [-1,1]){
    f.box(s*w*.471,1.572,l*.151,.078,.566,l*.637,olive);
    for(let i=0;i<8;i++)f.box(s*w*.489,1.58,l*(-.144+i*.088),.058,.55,.044,metal);
  }
  const profile=[[-.479,1.79],[-.48,2.62],[-.44,2.95],[-.33,3.10],[0,3.16],[.33,3.10],[.44,2.95],[.48,2.62],[.479,1.79]];
  const canvasSection=(z,sag)=>profile.map(([x,y],i)=>[x*w*(1-sag*.14),y-sag*(i===0||i===8?.63:1),z]);
  let previous;
  for(let i=0;i<=14;i++){
    const cur=canvasSection(l*(-.173+.649*i/14),i%2?.045:0);
    if(previous)for(let j=0;j<cur.length-1;j++)panel(f,[previous[j],cur[j],cur[j+1],previous[j+1]],canvas);
    if(i===0||i===14)panel(f,cur,canvas);
    if(i%2===0)for(const s of [-1,1]){
      const x=s*w*.485,z=cur[0][2];
      seam(f,[[x,1.66,z],[x*1.01,2.08,z+.03],[x*.989,2.64,z-.16]],.015,shadow);
      if(previous)seam(f,[[x,2.23,z],[x*1.002,2.19,z-.16],[x,2.23,z-l*.044]],.019,canvas);
    }
    previous=cur;
  }
  f.box(0,1.58,l*.474,w*.933,.55,.087,olive);
}
