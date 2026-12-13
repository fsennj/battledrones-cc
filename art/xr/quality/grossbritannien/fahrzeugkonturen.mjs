import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],olive=0x5d6452, sand=0xad9877, shadow=0x53594e;
export function vehicleFinish(f,{id,size:[w,l,h]}) {
  if(id==="challenger"||id==="challenger3"){
    const proto=id==="challenger3",y=h-.29;
    for(const s of sides){
      const shape=[[s*.34,y-.77,-1.69],[s*1.22,y-.71,-1.74],[s*1.52,y-.60,-1.15],[s*1.49,y-.60,-.04],
        [s*1.36,y-.05,-.10],[s*1.19,y-.02,-1.45],[s*.38,y-.11,-1.59]];
      panel(f,shape,proto?0x727963:0x5d6150);
      panel(f,[shape[0],shape[1],shape[5],shape[6]],proto?0x777d65:olive);
      if(proto){
        f.box(s*1.45,y-.36,.09,.19,.59,.78,olive);
        f.box(s*.68,y+.17,-.14,.44,.28,.39,olive);f.box(s*.68,y+.20,-.35,.27,.12,.029,0x405352);
      }else{
        for(let j=0;j<7;j++){
          const z=.41+j*.22;
          f.rod([s*1.35,y-.42,z],[s*1.62,y-.13,z],.032,shadow);
        }
        f.rod([s*1.62,y-.13,.40],[s*1.62,y-.13,1.76],.036,olive);
        f.egg(s*1.32,y-.22,.99,.43,.33,.79,0x6a6957);
      }
    }
    return;
  }
  if(id==="warrior"||id==="ajax"){
    const warrior=id==="warrior",hull=warrior?1.82:1.93;
    for(const s of sides){
      for(let j=0;j<(warrior?6:5);j++){
        const step=l*(warrior?.137:.16),z=-l*.345+j*step;
        const x=s*w*(warrior?.487:.504);
        f.box(x,hull*(warrior?.91:.94),z,w*(warrior?.062:.087),hull*(warrior?.53:.37),step*.975,warrior?(j%3===0?0xaf9e71:0xb8a378):olive);
        for(const y of [-.24,.24])for(const dz of [-.35,.35])
          f.rod([x,hull*(warrior?.91:.94)+y,z+dz*step],[x+s*w*.039,hull*(warrior?.91:.94)+y,z+dz*step],.029,shadow);
      }
      if(!warrior){
        for(const z of [-.49,.22,.93])f.box(s*w*.34,h-.67,z,.34,.29,.62,0x69715c);
        f.box(s*w*.277,h-.26,.52,.45,.26,.56,olive);
      }
    }
    return;
  }
  if(id==="jackal"||id==="coyote"){
    const long=id==="coyote",a=l*(long?.14:.18),b=l*.456;
    for(const s of sides){
      const x=s*w*.465;
      if(long){
        for(const y of [1.32,1.58,1.81])f.rod([x,y,a],[x,y,b],.043,sand);
        for(let i=0;i<6;i++)f.rod([x,1.08,a+(b-a)*i/5],[x,1.81,a+(b-a)*i/5],.041,sand);
        f.box(s*.33,1.49,l*.32,.52,.50,1.04,s===1?0x7d7e65:0x75796a);
      }else{
        const pts=[[x,1.06,l*.046],[x,1.62,l*.046],[x,1.89,l*.150],[x,1.71,l*.337],[x,1.20,b]];
        panel(f,pts,0xa48b60);seam(f,[...pts,pts[0]],.039,sand);
        f.egg(x*.78,1.55,b-.31,.34,.35,.64,0x7c7456);
      }
      f.box(s*w*.397,1.60,-l*.13,.103,.70,.70,sand);
      f.rod([s*w*.49,1.34,-l*.40],[s*w*.49,1.70,-l*.295],.051,sand);
    }
    return;
  }
  if(id==="foxhound"){
    const z=-l*.488;
    panel(f,[[-.55,.65,z],[.55,.65,z],[.61,1.32,z+.06],[-.61,1.32,z+.06]],0x586365);
    for(let i=0;i<9;i++)f.box(0,.70+i*.075,z-.012+i*.004,1.09,.028,.041,0x899796);
    for(const s of sides){
      f.rod([0,.66,z-.06],[s*.60,1.29,z+.012],.049,sand);
      const x=s*w*.484,ax=-l*.318;
      const pts=[[x,.76,ax-.63],[x,1.23,ax-.43],[x,1.33,ax+.33],[x,.9,ax+.59]];
      for(let i=1;i<pts.length;i++)panel(f,[[pts[i-1][0]*.78,...pts[i-1].slice(1)],pts[i-1],pts[i],[pts[i][0]*.78,...pts[i].slice(1)]],sand);
      f.egg(s*.89,1.48,l*.26,.44,.54,.79,0x75694a);
    }
    return;
  }
  if(id==="mastiff"){
    const x=w*.502,back=l*.482,sideFront=l*.009;
    for(let j=0;j<14;j++){
      const y=1.19+j*.104;
      f.rod([-x,y,back],[x,y,back],.024,sand);
      for(const s of sides)f.rod([s*x,y,sideFront],[s*x,y,back],.023,sand);
    }
    for(const s of sides){
      for(let j=0;j<=4;j++){const z=sideFront+j*(back-sideFront)/4;f.rod([s*x,1.15,z],[s*x,2.60,z],.038,shadow);}
      const cx=s*(x+.035),z=l*.19;
      f.box(cx,2.16,z,.068,.66,.72,0xd4d3bf);
      f.box(cx+s*.043,2.16,z,.027,.475,.158,0xbc4a46);
      f.box(cx+s*.045,2.16,z,.031,.158,.48,0xbc4a46);
    }
    return;
  }
  if(id==="man"){
    const z=-l*.483;
    f.box(0,1.71,z,w*.88,.49,.114,0x707866);
    f.box(0,1.25,z-.11,w*.95,.204,.21,0x3e4943);
    f.box(0,2.78,z+.21,w*.84,.107,.18,0x444c41);
    for(const s of sides){
      f.box(s*w*.397,1.67,z-.088,.30,.18,.12,0x525d57);
      f.box(s*w*.397,1.68,z-.156,.22,.125,.02,0xc0c6b6);
      f.box(s*w*.445,1.89,z-.11,.111,.134,.039,0xb97f39);
      f.box(s*.057,2.28,z+.04,.033,.78,.073,0x3d4743,-.094);
      f.rod([s*w*.23,2.06,z+.015],[s*w*.10,2.37,z+.075],.015,0x343936);
    }
    f.box(0,1.61,z-.087,.38,.108,.028,0xd4cfb3);
  }
}
