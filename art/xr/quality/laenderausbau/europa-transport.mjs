import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],cream=0xe0d4ac,red=0xb64741,dark=0x343b3e,wood=0x966b46;
function rim(f,x,y,z,r,t,col){
  f.part(new TorusGeometry(r,t,6,32).rotateY(Math.PI/2),col,x,y,z);
}
function spokeWheel(f,x,y,z,r,ink){
  rim(f,x,y,z,r,r*.078,ink);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;f.rod([x,y,z],[x,y+r*Math.sin(a),z+r*Math.cos(a)],r*.034,ink);}
  f.rod([x-.045,y,z],[x+.045,y,z],r*.13,ink);
}
function windows(f,x,y,start,end,count,w,h,body){
  for(const s of sides)for(let i=0;i<count;i++){
    const z=start+(i+.5)*(end-start)/count;
    f.box(s*x,y,z,.018,h+.055,w+.048,body);f.box(s*(x+.012),y,z,.017,h,w,"glass");
  }
}
function railStock(f,id){
  const tram=id==="t3",caroline=id==="caroline",log=id==="lesna";
  const zs=tram?[-1.42,-1.02,1.02,1.42]:caroline?[-.87,.87]:log?[-1.33,-.91,.91,1.33]:[-1.63,-.98,-.42,.16,1.03,1.64];
  for(const z of zs)for(const s of sides)spokeWheel(f,s*.48,.25,z,.245,tram?dark:0x8c463c);
  if(log){
    for(const z of [-1.12,1.12]){f.box(0,.47,z,1.22,.24,.83,dark);for(const s of sides)f.rod([s*.64,.51,z],[s*.64,1.35,z],.048,dark);}
    for(const [x,y,r] of [[-.37,.76,.19],[0,.76,.19],[.37,.76,.18],[-.18,1.04,.17],[.17,1.04,.16]])
      f.rod([x,y,-2.02+x*.25],[x,y,1.98+x*.49],r,wood,r*.91);
  }else if(tram){
    f.hull([[-2.05,.40,.82,.35],[-1.89,.59,.82,.40],[-1.55,.64,.82,.40],[1.55,.64,.82,.40],[1.89,.59,.82,.40],[2.05,.40,.82,.35]],red,10);
    f.box(0,1.19,0,1.22,.51,3.62,cream);
    for(const s of sides){f.box(0,1.21,s*1.85,1.04,.35,.12,"glass");f.egg(0,.77,s*1.99,.14,.14,.09,cream);}
    windows(f,.616,1.22,-1.67,1.67,8,.33,.34,cream);f.box(0,1.48,0,1.23,.1,3.79,cream);
    for(const s of sides)seam(f,[[s*.20,1.53,.10],[s*.20,1.92,-.28],[s*.20,2.22,.15],[s*.20,1.91,.58],[s*.20,1.53,.10]],.025,dark);
    f.rod([-.44,2.22,.15],[.44,2.22,.15],.024,"metal");
  }else if(caroline){
    f.box(0,.50,0,1.29,.32,2.94,0x335247);
    f.rod([0,.82,-1.25],[0,.82,.61],.38,dark);funnel(f,0,.99,-.86,.46);
    for(const s of sides){f.box(s*.615,.78,0,.05,.36,2.60,0x3d6251);for(const z of [-1.28,-.42,.42,1.28])f.box(s*.59,1.11,z,.045,.89,.046,wood);}
    f.box(0,1.57,0,1.35,.105,3.02,0x626966);
  }else{
    f.box(0,.43,0,1.11,.22,3.96,dark);f.rod([0,.85,-1.68],[0,.85,-.18],.40,dark);
    for(const z of [-1.22,-.79,-.30])f.rod([0,.85,z],[0,.85,z+.027],.405,"metal");
    funnel(f,0,1.16,-1.51,.37);f.egg(0,1.21,-.74,.27,.29,.28,"metal");
    f.box(0,.96,.14,1.07,.80,.66,0x374542);windows(f,.541,1.15,-.14,.44,1,.41,.29,cream);
    f.box(0,1.41,.14,1.19,.065,.84,dark);f.box(0,.69,1.36,1.08,.49,1.20,0x414443);
    for(let k=0;k<9;k++)f.egg((k%3-1)*.28,1.01,1.04+Math.floor(k/3)*.28,.39,.21,.35,0x363638);
    for(const s of sides)f.rod([s*.53,.24,-1.62],[s*.53,.24,.16],.049,"metal");
  }
}
function funnel(f,x,y,z,h){f.rod([x,y,z],[x,y+h,z],.085,dark);f.rod([x,y+h-.06,z],[x,y+h,z],.13,dark);}
function aircraft(f,id){
  const jet=id==="regajet",glider=id==="blanik",float=id==="mc72",biplane=id==="sva";
  const fuselage=jet?0xe4dfd3:float?red:glider?0xb6c0bf:0xb38b5c;
  f.hull([[-2.18,.07,.82,.08],[-1.84,.20,.85,.20],[-1.20,.29,.85,.27],[.20,.30,.83,.26],[1.31,.16,.85,.16],[2.02,.055,.91,.067]],fuselage,14);
  const z=jet?0:glider?-.20:-.45,tip=glider?2.96:jet?1.99:1.84,sweep=jet?.79:glider?-.12:.10;
  for(const s of sides){
    const plan=[[s*.13,z-.29],[s*tip,z+sweep-.12],[s*tip,z+sweep+.07],[s*.83,z+.38],[s*.13,z+.51]];
    f.slab(plan,jet?.71:.80,.074,fuselage);
    f.slab([[s*.035,1.38],[s*.84,1.67],[s*.84,1.86],[s*.05,1.79]],jet?1.53:.93,.055,fuselage);
    if(biplane){
      f.slab(plan.map(([x,p])=>[x*1.04,p-.17]),1.49,.06,cream);
      for(const x of [.64,1.30])seam(f,[[s*(x-.16),1.49,z-.20],[s*x,.85,z+.07],[s*(x+.16),1.49,z+.20]],.028,wood);
    }
  }
  panel(f,[[0,.91,1.18],[0,jet?1.64:1.40,1.62],[0,jet?1.58:1.32,1.90],[0,.91,2.0]],jet?red:fuselage);
  if(jet){
    for(const s of sides){
      f.hull([[.66,.13,1,.125],[.85,.15,1,.14],[1.38,.12,1,.12],[1.47,.095,1,.095]],cream);f.parts.at(-1).translate(s*.34,0,0);
      for(let k=0;k<8;k++)f.egg(s*.284,.94,-.91+k*.215,.036,.11,.118,"glass");
      f.box(s*.28,.82,-.10,.016,.065,1.92,red);
      f.box(s*tip,.84,z+sweep-.03,.046,.25,.141,red);
    }
    f.egg(0,.998,-1.49,.43,.13,.45,"glass");
  }else if(glider){
    f.egg(0,1.038,-.73,.42,.28,1.18,"glass");f.box(0,1.14,-.67,.389,.027,.038,"metal");
  }else{
    f.egg(0,1.056,.04,.31,.08,.35,dark);
    const zProp=-2.16;
    if(float){
      for(let k=0;k<2;k++)for(const s of sides){
        const a=.35+k*1.12+(s<0?Math.PI:0),z=zProp-k*.10;
        const blade=[[0,.04],[.041,.09],[.067,.34],[.018,.55],[-.027,.59],[-.038,.41],[-.028,.12]];
        panel(f,blade.map(([x,y])=>[x*Math.cos(a)-y*Math.sin(a),.83+x*Math.sin(a)+y*Math.cos(a),z+.045*y]),dark);
      }
      f.rod([0,.83,zProp-.06],[0,.83,zProp-.32],.12,"grey",.016);
    }else f.box(0,.83,zProp,.092,1.05,.045,wood,0,0,.44);
    if(float){
      for(const s of sides){
        f.hull([[-2.27,.035,.23,.045],[-1.66,.17,.21,.16],[-.31,.21,.20,.19],[.55,.17,.17,.14],[1.31,.055,.17,.066]],red);
        f.parts.at(-1).translate(s*.63,0,0);
        for(const p of [-.83,.46])f.rod([s*.16,.70,p],[s*.63,.31,p+.17],.032,"metal");
        for(let k=0;k<8;k++)f.box(s*(.36+k*.155),.887,-.42,.13,.012,.43,0xc5a05f);
      }
    }
  }
  if(!float){for(const [x,p] of glider?[[0,-.29]]:jet?[[-.55,.06],[.55,.06],[0,-1.47]]:[[-.52,-.71],[.52,-.71]]){
    f.rod([x*.45,.71,p],[x,.24,p],.034,"metal");f.rod([x-.06,.20,p],[x+.06,.20,p],.18,dark);
  }}
}
function motorCar(f){
  const body=0xb4b8b2;
  f.hull([[-2,.30,.54,.20],[-1.71,.64,.60,.26],[-.96,.74,.60,.29],[.68,.75,.62,.31],[1.60,.54,.58,.25],[1.95,.28,.48,.14]],body,12);
  f.hull([[-1,.51,.87,.10],[-.62,.61,.99,.30],[.44,.63,1.0,.33],[1.57,.42,.71,.10]],body,12);
  for(const s of sides){
    panel(f,[[s*.555,.95,-.98],[s*.566,1.205,-.60],[s*.62,1.20,-.11],[s*.68,.94,-.16]],"glass");
    panel(f,[[s*.68,.95,-.09],[s*.62,1.21,-.05],[s*.57,1.21,.44],[s*.642,.95,.78]],"glass");
    panel(f,[[s*.045,1.23,-.636],[s*.472,1.22,-.603],[s*.55,.986,-1.046],[s*.026,.99,-1.074]],"glass");
    for(const z of [-1.15,1.10]){
      f.rod([s*.58,.33,z],[s*.72,.33,z],.281,dark);f.rod([s*.72,.33,z],[s*.735,.33,z],.189,body);
      const arch=Array.from({length:15},(_,i)=>[s*.737,.33+.315*Math.sin(i*Math.PI/14),z+.315*Math.cos(i*Math.PI/14)]);
      seam(f,arch,.043,body);
    }
    const skirt=[[.729,.25,.72],[.767,.61,.76],[.74,.73,.91],[.71,.75,1.24],[.71,.60,1.56],[.754,.25,1.55]];
    const lip=skirt.map(([x,y,z])=>[s*(x+.045),y,z]);
    panel(f,lip,body);
    for(let k=0;k<lip.length;k++){
      const next=(k+1)%lip.length;
      panel(f,[lip[k],lip[next],[s*.61,lip[next][1],lip[next][2]],[s*.61,lip[k][1],lip[k][2]]],body);
    }
    seam(f,[[s*.23,.36,-2.0],[s*.50,.37,-1.91],[s*.60,.37,-1.67]],.033,"grey");
    f.egg(s*.445,.69,-1.73,.29,.31,.49,body);
  }
  for(const x of [-.445,0,.445]){
    const z=x===0?-2.011:-1.963,y=x===0?.70:.715;
    f.rod([x,y,z+.074],[x,y,z-.018],.112,"metal",.108);
    f.egg(x,y,z-.023,.181,.174,.069,cream);
  }
  panel(f,[[0,.69,.44],[0,1.39,.77],[0,.67,1.89]],body);
}
function carriage(f){
  for(const s of sides)for(const [z,r] of [[-.89,.33],[.87,.46]])spokeWheel(f,s*.67,r,z,r,0x834b37);
  f.box(0,.53,0,1.1,.12,2.04,dark);
  for(const [z,h] of [[-.77,.85],[.04,.68],[.80,.68]]){
    f.box(0,h,z,.99,.11,.40,0x693e31);f.box(0,h+.17,z+(z===.04?-.18:.18),.99,.31,.08,0x684338);
  }
  for(const s of sides){
    seam(f,[[s*.64,.53,-1.32],[s*.64,.79,-1.08],[s*.64,.79,-.67],[s*.64,.55,-.41],[s*.64,.56,.42],[s*.64,1.03,.71],[s*.64,1.04,1.11]],.047,dark);
    f.rod([s*.40,.48,-.76],[s*.48,.59,-2.04],.036,wood);
  }
}
export const transportDesigns={mc72:aircraft,sva:aircraft,blanik:aircraft,regajet:aircraft,caroline:railStock,
  t3:railStock,lesna:railStock,sargan:railStock,t87:motorCar,kocija:carriage};
