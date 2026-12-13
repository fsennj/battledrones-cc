import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], white=0xe6e4da, red=0xc14643, black=0x333a3d, glass=0x4d6670;
const strokes={
  F:["00 04 34","02 22"],H:["00 04","02 32","30 34"],N:["00 04 30 34"],X:["00 34","04 30"],
  İ:["10 13","14 14"],I:["10 14"],L:["04 00 30"],A:["00 14 24 30","01 31"],
  Ü:["03 00 30 33","04 04","34 34"],Z:["04 34 00 30"],S:["34 04 02 32 30 00"],E:["30 00 04 34","02 22"],T:["04 34","14 10"],
  M:["00 04 12 34 30"],Ə:["04 34 30 00 02 32"],Q:["04 34 30 00 04","11 30"],
  "0":["04 34 30 00 04"],"2":["04 34 32 02 00 30"],"6":["34 04 00 30 32 02"],
  "4":["04 02 32","34 30"],"-":["02 32"]," ":[]
};
export function lettering(f,word,h,color,point){
  const width=h*.83,begin=-word.length*width/2;
  [...word].forEach((letter,i)=>{
    for(const stroke of strokes[letter]??[]){
      const pts=stroke.split(" ").map(pair=>point(begin+i*width+Number(pair[0])*h*.21,Number(pair[1])*h*.25));
      if(pts.every(p=>p.every((v,j)=>v===pts[0][j])))pts[1][1]+=.016;
      seam(f,pts,h*.051,color);
    }
  });
}

export function shikhStation(f){
  const w=7.75,d=2.85,base=.22,top=2.98,front=-d/2;
  f.box(0,base/2,0,8.98,base,3.65,0x9bc2cc);
  f.box(0,(top+base)/2,0,w,top-base,d,white);
  for(const s of sides){
    f.box(s*w/2,top-.01,0,.076,.13,d+.07,white);
    for(const end of sides)f.box(s*(w/2-.026),(base+top)/2,end*(d/2+.014),.060,top-base,.04,0xc7c9c3);
  }
  f.box(0,top,0,w+.07,.10,d+.08,0xd3d4cd);
  for(const x of [1.75,-1.19]){
    f.box(x,1.36,front-.019,.79,2.06,.042,0xacafa8);
    f.box(x,1.37,front-.044,.73,2.00,.046,white);
    f.box(x,2.45,front-.10,.84,.047,.21,0xc4c4b7);
    f.box(x+.27,1.21,front-.081,.022,.084,.045,black);
  }
  f.box(-.29,2.63,front-.028,.39,.34,.082,0xc9ccc5);
  f.box(-.29,2.63,front-.075,.22,.17,.02,glass);
  f.box(-w/2-.024,1.72,.22,.061,.99,.77,0xb5b7b0);
  f.box(-w/2-.066,1.72,.22,.041,.90,.67,glass);
  f.box(-w/2-.17,2.49,.21,.40,.49,.70,0xcdcdc1);
  for(const k of [-2,-1,0,1,2])f.box(-w/2-.38,2.49+k*.065,.22,.026,.024,.43,0xa3a69f);
  const ink=0x39496e;
  for(const [x,word,h] of [[-2.95,"FHN",.30],[-.27,"XİLASETMƏ",.225],[2.75,"MƏNTƏQƏSİ",.218]])
    lettering(f,word,h,ink,(u,v)=>[-x-u,1.89+v,front-.032]);
}

function ring(z,half,base,belt,roof,roofHalf){
  return [[-half*.83,base,z],[half*.83,base,z],[half,base+.12,z],[half,belt,z],
    [roofHalf+.045,roof-.075,z],[roofHalf,roof,z],[-roofHalf,roof,z],[-roofHalf-.045,roof-.075,z],[-half,belt,z],[-half,base+.12,z]];
}
function shell(f,sections,color){
  const rings=sections.map(r=>ring(...r));
  for(let j=1;j<rings.length;j++)for(let i=0;i<rings[j].length;i++){
    const k=(i+1)%rings[j].length,a=rings[j-1],b=rings[j];panel(f,[a[i],a[k],b[k],b[i]],color);
  }
  for(const r of [rings[0],rings.at(-1)])panel(f,r,color);
}
export function doblo(f){
  const front=-2.375,rear=2.381;
  shell(f,[[front,.65,.32,.57,.74,.57],[-2.24,.79,.28,.75,.90,.69],[-1.91,.87,.31,.85,.99,.77],
    [-1.49,.905,.31,.94,1.04,.85],[-1.12,.916,.29,1.11,1.40,.80],[-.77,.916,.29,1.13,1.80,.77],
    [-.33,.916,.29,1.13,1.82,.79],[2.17,.916,.29,1.13,1.81,.79],[rear,.858,.33,1.14,1.75,.76]],white);
  shell(f,[[-.78,.735,1.75,1.78,1.81,.66],[-.53,.779,1.76,1.87,2.065,.67],
    [-.06,.794,1.77,1.97,2.125,.67],[2.04,.79,1.77,1.99,2.125,.68],[2.27,.76,1.72,1.91,2.04,.66]],white);
  const wf=(u,t)=>[u*(.827-.071*t),1.095+.716*t,-1.474+.683*t];
  panel(f,[wf(-1,0),wf(1,0),wf(1,1),wf(-1,1)],black);
  panel(f,[wf(-.947,.049),wf(.947,.049),wf(.947,.95),wf(-.947,.95)].map(([x,y,z])=>[x,y+.01,z-.015]),glass);
  for(const s of sides){
    seam(f,[wf(.85*s,.055),wf(.18*s,.097)],.017,black);
    const cabin=[[-1.39,1.13],[-.755,1.755],[-.14,1.755],[-.15,1.125]];
    const rearPane=[[-.018,1.137],[-.014,1.73],[.93,1.73],[.93,1.137]];
    for(const shape of [cabin,rearPane]){
      const points=shape.map(([z,y])=>[s*(.939-.108*(y-1.13)),y,z]);panel(f,points,glass);seam(f,[...points,points[0]],.017,black);
    }
    for(const z of [-1.47,1.635]){
      const x=s*.833,r=.333;
      f.rod([s*.75,r,z],[s*.947,r,z],r,black);
      f.rod([s*.948,r,z],[s*.959,r,z],r*.64,0xa6abaa);
      f.rod([s*.960,r,z],[s*.971,r,z],r*.23,black);
      for(let n=0;n<8;n++){const a=n*Math.PI/4;f.rod([s*.96,r+Math.cos(a)*.143,z+Math.sin(a)*.143],[s*.967,r+Math.cos(a)*.143,z+Math.sin(a)*.143],.023,black);}
    }
    panel(f,[[-1.78,.89],[-.18,1.10],[2.26,1.10],[2.26,.94],[-.18,.92],[-1.78,.72]].map(([z,y])=>[s*.925,y,z]),red);
    f.box(s*.923,.56,.53,.021,.068,1.61,black);
    f.box(s*.925,1.01,-.11,.041,.133,.057,black);f.box(s*.925,1.01,.008,.041,.133,.057,black);
    f.rod([s*.88,1.12,-1.10],[s*.993,1.22,-1.10],.025,black);
    f.box(s*1.002,1.25,-1.10,.105,.16,.14,black);
    f.box(s*.734,1.21,rear+.007,.094,.53,.08,red);
    f.box(s*.45,1.41,rear+.012,.62,.42,.029,glass);
    for(let a=0;a<3;a++){
      f.box(s*.902,1.46,1.66,.023,.35,.092,0x4c6689,a*Math.PI/3);
    }
  }
  f.box(0,1.09,rear+.027,.014,1.47,.018,black);
  panel(f,[[-.58,.756,front-.011],[.58,.756,front-.011],[.69,.914,-2.237],[-.69,.914,-2.237]],red);
  for(const s of sides)panel(f,[[s*.73,.833,-2.25],[s*.813,.918,-2.12],[s*.79,.968,-1.94],[s*.74,.954,-1.92]],red);
  f.box(0,.635,front-.045,1.42,.065,.042,red);
  f.box(0,.514,front-.081,.43,.10,.019,0xd9dacd);
  f.box(0,.55,front-.01,1.04,.19,.05,black);
  f.box(0,.735,front-.038,1.10,.115,.046,black);
  f.rod([0,.736,front-.059],[0,.736,front-.074],.060,0xafb3ab);
  for(const s of sides){
    f.egg(s*.661,.813,-2.341,.316,.135,.131,black);
    f.egg(s*.657,.829,-2.374,.259,.092,.10,0xc1c8bf);
    f.box(s*.54,.46,front-.026,.18,.085,.045,black);
  }
  f.box(0,2.135,-.15,1.12,.042,.20,black);
  f.box(-.32,2.195,-.15,.48,.085,.19,0x567fa4);f.box(.32,2.195,-.15,.48,.085,.19,0xb75962);
}
