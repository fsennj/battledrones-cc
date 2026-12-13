import {panel, seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],olive=0x626d55,steel=0x525a56,shade=0x434a42,pale=0x788268;

function trackedFinish(f,{id,size:[w,l,h]}) {
  if(id==="leo"){
    const tz=.06,d=7.88*.42,tw=w*.81,top=h-.21;
    for(const s of sides){
      const pts=[[s*.57,top-.10,tz-d*.53],[s*1.25,top-.12,tz-d*.51],[s*tw*.52,top-.23,tz-d*.23],[s*tw*.49,top-.57,tz-d*.21],[s*.73,top-.55,tz-d*.55]];
      panel(f,pts,olive);seam(f,pts.slice(1,4),.026,shade);
      for(let j=0;j<5;j++)f.rod([s*tw*.50,top-.12,tz+.23+j*.25],[s*tw*.56,top-.17,tz+.24+j*.25],.044,steel);
      for(let j=0;j<6;j++){const pos=tz+.20+j*.21;f.rod([s*tw*.55,top-.42,pos],[s*tw*.55,top-.04,pos],.019,shade);}
      for(const y of [top-.4,top-.19,top-.04])f.rod([s*tw*.55,y,tz+.20],[s*tw*.55,y,tz+1.29],.021,shade);
    }
  } else if(id==="spz"){
    for(const s of sides){
      for(let k=0;k<6;k++){
        const y=1.05+k*.126,x=s*(w*.492-.017*Math.abs(k-2));
        panel(f,[[x,y,-l*.418],[x,y,l*.385],[x+s*.018,y+.054,l*.382],[x+s*.018,y+.054,-l*.415]],k%2?0x606856:0x515847);
      }
      f.box(s*w*.476,1.42,l*.365,.102,.84,.13,shade,-.12);
      f.rod([s*w*.42,1.93,l*.294],[s*w*.42,2.1,l*.345],.048,steel);
    }
  } else if(id==="cv90"){
    for(const s of sides){
      for(let k=0;k<5;k++) {
        const a=l*(-.42+.168*k),b=a+l*.16,x=s*w*.492;
        panel(f,[[x,1.74,a],[x,1.75,b],[x+s*.025,1.20,b-.05],[x+s*.035,1.05,a+.16]],olive);
      }
      const x=s*.86;
      panel(f,[[x,2.14,-.71],[s*1.05,2.25,-.40],[s*.91,2.66,-.25],[s*.49,2.76,-.70]],pale);
      f.box(s*.86,2.42,.97,.22,.33,.77,shade);
    }
  } else if(id==="buffel"){
    for(let k=0;k<4;k++)f.box(-1.06,2.37,1.04+k*.32,.81,.39,.29,k%2?olive:pale);
    f.box(-.98,2.55,-1.89,.96,.20,.43,olive,-.21);
    for(const x of [-1.29,-.99,-.69])f.box(x,2.58,-2.14,.20,.105,.065,0x405763);
    for(const side of sides){
      const z=-8.02*.478-.43;panel(f,[[side*.04,.40,z-.20],[side*1.72,.42,z-.13],[side*1.72,.87,z+.08],[side*.04,1.14,z+.048]],0x58634f);
    }
    f.rod([.98,2.51,.94],[.98,2.57,2.95],.17,0x656e57);
  }
}
function piranhaFinish(f,{id,size:[w,l]}){
  if(id==="piranha"){
    f.rod([.04,2.00,-.41],[.04,2.31,-.42],.61,olive,.49);
    for(const s of sides){
      f.box(s*.42,2.30,-.45,.23,.22,.69,shade);
      f.rod([s*.47,1.95,.45],[s*.47,2.04,.45],.36,pale);
      f.rod([s*.48,2.042,.45],[s*.48,2.075,.45],.31,olive);
    }
  } else if(id==="fuehrung"){
    for(const s of sides){
      const x=s*w*.36,z=-l*.443;
      f.box(x,1.35,z,.37,.22,.15,shade,-.29);
      f.rod([x,1.37,z-.067],[x,1.38,z-.121],.089,0xe5dfb1);
      const wx=s*.63;f.box(wx,1.91,-l*.32,.50,.22,.28,olive);
      f.box(wx,1.94,-l*.34,.40,.101,.056,0x455b61);
    }
  } else if(id==="sappeur"){
    for(const s of sides)for(const z of [.12,.29]){
      f.box(s*w*.47,1.84,l*z,.20,.59,1.15,olive);
      for(const off of [-.35,.35])f.box(s*w*.514,1.90,l*z+off,.044,.18,.082,steel);
    }
    const z=-l*.521;for(const s of sides){
      seam(f,[[s*1.21,.56,z+.14],[s*1.27,1.06,z+.29],[s*1.16,1.11,z+.41]],.065,steel);
    }
    f.box(.77,2.31,1.05,.47,.23,1.60,olive,-.072);
  }
}
function utilityFinish(f,{id,size:[w,l,h]}){
  const front=-l*.48;
  if(id==="eagle"){
    f.box(0,1.18,front,1.12,.54,.12,shade);
    for(let i=0;i<5;i++)f.box(0,1.01+i*.098,front-.069,1.03,.040,.051,0x9b9e8a);
    for(const s of sides){
      const x=s*w*.353;
      panel(f,[[x-s*.31,.75,front-.14],[x+s*.28,.80,front-.13],[x+s*.24,1.08,front-.01],[x-s*.29,1.03,front-.012]],0x75908b);
      for(const off of [-.09,.088])f.rod([x+off,1.22,front-.03],[x+off,1.22,front-.125],.072,0xe1dfb8);
    }
  } else if(id==="g300"){
    f.box(0,1.00,front-.015,w*.59,.28,.14,0x393e3d);
    for(let j=0;j<4;j++)f.box(0,.902+j*.067,front-.091,.99,.025,.040,0x656b65);
    for(const s of sides){
      const x=s*.69;f.box(x,1.02,front,.31,.34,.15,shade);
      f.rod([x,1.035,front-.075],[x,1.035,front-.15],.112,0xdedbc0);
      f.box(s*.66,1.22,front+.20,.16,.075,.17,0xb7955d);
    }
    f.box(0,.75,front-.08,w*.94,.13,.21,0x434744);
  } else if(id==="duro"){
    const coverSplit=-l*.10;for(const s of sides){
      f.box(s*w*.453,1.82,l*.274,.088,.78,1.17,0x756f5b);
      f.box(s*w*.482,1.91,l*.28,.028,.44,.69,shade);
      f.box(s*w*.493,1.93,l*.28,.018,.34,.59,0x60777b);
      f.box(s*w*.469,1.75,coverSplit+.47,.064,1.22,.75,shade);
      f.box(s*w*.471,1.07,coverSplit+.46,.17,.10,.82,steel);
      f.box(s*.68,1.05,front-.058,.29,.21,.08,0xa58c54);
    }
    f.box(0,1.36,front+.047,1.59,.23,.327,olive,-.28);
    f.box(0,2.36,-1.94,1.84,.086,1.54,shade);
  }
}
export function vehicleFinish(f,row){
  if(row.category==="Kettenfahrzeuge")trackedFinish(f,row);
  else if(["piranha","sappeur","fuehrung"].includes(row.id))piranhaFinish(f,row);
  else utilityFinish(f,row);
}
