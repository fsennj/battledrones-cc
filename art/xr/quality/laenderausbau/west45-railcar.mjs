import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],steel=0x646b6b,black=0x43484a,pale=0xd9d8c8;
export function electricLocomotive(f,{country,size:[w,l,h]}){
  const swedish=country==="SE",ink=swedish?0x343d40:0xd5d6ce,glass=0x475b62;
  const sections=[[-.486,.39,.681],[-.449,.457,.824],[-.397,.484,.862],[.397,.484,.862],[.449,.457,.824],[.486,.39,.681]];
  const ring=([z,width,roof])=>[[-width*w,h*.294,z*l],[width*w,h*.294,z*l],[width*w,roof*h,z*l],[width*w*.91,(roof+.031)*h,z*l],[-width*w*.91,(roof+.031)*h,z*l],[-width*w,roof*h,z*l]];
  for(let j=1;j<sections.length;j++){
    const a=ring(sections[j-1]),b=ring(sections[j]);for(let k=0;k<6;k++)panel(f,[a[k],a[(k+1)%6],b[(k+1)%6],b[k]],k===3?steel:ink);
  }
  for(const s of sides){
    panel(f,ring(sections[s<0?0:sections.length-1]),ink);
    for(const x of [-.187,.187]){f.box(x*w,h*.651,l*s*.488,w*.317,h*.166,.041,glass);
      f.box(x*w,h*.445,l*s*.489,.192,.132,.055,pale);}
    f.box(0,h*.787,s*.453*l,.158,.138,.092,pale);
    f.box(0,h*.262,s*.478*l,w*.873,h*.077,l*.038,swedish?0xab4e48:0x714b65);
    f.box(0,h*.282,s*.501*l,w*.299,.139,.098,black);
    for(const x of [-.316,.316])f.box(x*w,h*.298,s*.499*l,.31,.203,.12,black);
    for(let j=0;j<12;j++){
      const z=l*(-.31+j*.055);
      for(let k=0;k<(swedish?8:4);k++)f.box(s*w*.487,h*(.48+k*.026),z,.026,.024,l*.047,swedish?0x515a5d:0x989d99);
    }
    for(const end of sides){const z=end*l*.421;f.box(s*w*.469,h*.692,z,.036,h*.15,.63,glass);
      f.box(s*w*.485,h*.498,z-end*.718,.045,h*.364,.057,swedish?pale:steel);}
    for(const end of sides){const z=end*l*.304;f.box(s*w*.328,h*.171,z,.31,h*.168,l*.206,black);
      for(const k of sides)f.wheel(s*w*.342,h*.122,z+k*l*.061,h*.121,w*.107);}
    const z=s*l*.276;for(const x of [-w*.125,w*.125]){
      f.rod([x,h*.893,z-l*.058],[x,h*.968,z+l*.033],.040,swedish?0x974c42:steel);
      f.rod([x,h*.968,z+l*.033],[x,h*1.019,z-l*.033],.034,steel);}
    f.box(0,h*1.022,z-l*.033,w*.624,.052,.15,steel);
  }
  f.box(0,h*.202,0,w*.641,h*.144,l*.624,black);
  if(!swedish)for(const s of sides)f.box(s*w*.486,h*.344,0,.032,h*.035,l*.8,0x74536c);
}

