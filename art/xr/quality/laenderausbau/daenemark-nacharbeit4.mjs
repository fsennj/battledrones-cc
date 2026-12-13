import {crossSection} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],rubber=0x333a3b,metal=0x969c99,olive=0x626d55;

export function historicHangar(f,{size:[w,d,h]}){
  const ochre=0xcf9a47,frame=0x413f36,eave=h*.72,span=w*.303,side=span*1.5;
  for(let j=-1;j<=1;j++){
    const x=j*span;
    f.box(x,eave/2,0,span,eave,d,ochre);
    const arc=Array.from({length:19},(_,i)=>{
      const t=i/9-1;return [t*span*.5,eave+h*.273*(1-t*t)];
    });
    crossSection(f,arc,x,0,d,ochre);
    for(let i=1;i<arc.length;i++){
      const [a,b]=[arc[i-1],arc[i]];
      panel(f,[[x+a[0],a[1]+.04,-d/2],[x+b[0],b[1]+.04,-d/2],[x+b[0],b[1]+.04,d/2],[x+a[0],a[1]+.04,d/2]],0x72756c);
    }
    for(const s of sides){
      const z=s*(d/2+.041);
      f.box(x,eave*.745,z,span*.915,eave*.294,.069,frame);
      for(let i=-3;i<=3;i++)f.box(x+i*span*.122,eave*.745,z+s*.042,.063,eave*.291,.06,0x69655a);
    }
    f.box(x,eave*.744,-d/2-.078,span*.915,.057,.06,0x69655a);
  }
  for(const s of sides){
    f.box(s*(side+.032),eave*.743,0,.08,eave*.243,d*.96,frame);
    for(let i=-4;i<=4;i++)f.box(s*(side+.085),eave*.74,i*d*.10,.08,eave*.244,.10,ochre);
  }
  const x=-(side+w*.047);
  f.box(x,h*.159,.15,w*.095,h*.318,d*.98,ochre);
  f.box(x,h*.331,.15,w*.105,.16,d*.993,0x777b70);
  for(let i=-3;i<=3;i++)f.box(x-w*.048,h*.181,i*d*.133,.08,h*.107,d*.069,frame);
  f.box(-span*.98,h*.096,d/2+.054,.91,h*.192,.077,frame);
  // Present the glazed side annexe in the initial three-quarter view.
  for(const part of f.parts)part.rotateY(Math.PI);
}

export function rescueBrage(f){
  const orange=0xdd743e,deck=0x585e5e;
  const sections=[[-3.65,.025,.76,.06],[-3.26,.57,.52,.35],[-2.52,.98,.44,.36],[-1.60,1.13,.40,.35],[1.80,1.14,.38,.32],[2.91,1.05,.38,.29]];
  f.hull(sections,rubber,14);
  f.slab([[-.015,-3.43],[-.48,-3.12],[-.90,-2.35],[-1.01,-1.48],[-1.01,2.72],[1.01,2.72],[1.01,-1.48],[.90,-2.35],[.48,-3.12]],.69,.06,deck);
  for(const s of sides){
    const pts=[[0,.85,-3.50],[s*.63,.82,-3.18],[s*.98,.76,-2.55],[s*1.10,.75,-1.52],[s*1.10,.75,2.68],[s*1.08,.73,3.01]];
    for(let i=1;i<pts.length;i++){f.rod(pts[i-1],pts[i],.22,rubber);f.egg(...pts[i],.44,.44,.44,rubber);}
    f.box(s*1.304,.751,.02,.03,.131,2.75,orange);
    for(const z of [-2.53,-1.50,.58,2.02]){
      const x=Math.abs(z)>2.5?.99:1.10;
      f.rod([s*(x+.15),.87,z],[s*(x+.18),.72,z],.029,orange);
    }
    const x=s*.54;
    seam(f,[[x,.76,.65],[x,2.14,.65],[x,2.29,.41],[x,2.29,-.13]],.046,metal);
    seam(f,[[s*.94,.80,2.34],[s*.94,1.65,2.40],[s*.73,1.98,2.17]],.04,metal);
    f.box(s*.421,1.02,3.15,.46,.56,.48,0x3f474b,-.12);
    f.rod([s*.421,.81,3.20],[s*.421,.32,3.32],.078,rubber);
  }
  for(const z of [.65,-.13])f.rod([-.54,2.29,z],[.54,2.29,z],.04,metal);
  f.rod([-.73,1.98,2.17],[.73,1.98,2.17],.042,metal);
  f.box(0,1.065,.13,.93,.70,.76,0x53585a);
  f.box(0,1.66,-.146,.89,.48,.055,0x4e6267,-.16);
  for(const x of [-.462,.462])f.rod([x,1.40,-.20],[x,1.91,-.11],.034,metal);
  f.box(0,.84,-1.46,.63,.18,.86,0xa0a8a6);f.box(0,.97,-1.48,.68,.10,.89,0x788a90);
  for(const x of [-.25,.25]){
    f.box(x,1.00,1.14,.42,.20,.62,rubber);f.box(x,1.24,1.40,.41,.43,.10,rubber,-.12);
  }
}

export function hxDemonstrator(f){
  const tyre=0x383b38,body=0x65715a,frame=0x404740,window=0x526264,casePaint=0x626f54;
  f.box(0,1.04,.41,1.48,.31,8.83,frame);
  for(const z of [-3.03,-1.27,1.86,3.27]){
    for(const s of sides){
      const x=s*.969;
      f.wheel(x,.633,z,.624,.411);
      f.rod([s*1.175,.633,z],[s*1.212,.633,z],.331,body,.315);
      for(let j=0;j<8;j++){const a=j*Math.PI/4;f.rod([s*1.20,.633+.204*Math.sin(a),z+.204*Math.cos(a)],[s*1.221,.633+.204*Math.sin(a),z+.204*Math.cos(a)],.022,tyre);}
      f.box(x,1.31,z,.49,.095,.87,body);
    }
  }
  const z=-3.52;
  f.box(0,1.68,z,2.30,.73,1.72,body);
  f.box(0,2.35,z+.07,2.23,.77,1.57,body);
  f.box(0,2.87,z+.08,2.33,.27,1.70,olive);
  f.box(0,3.065,z+.18,1.88,.13,.76,body);
  f.box(0,1.53,z-.866,2.17,.23,.083,frame);
  for(const s of sides){
    f.box(s*.515,2.42,z-.75,.968,.54,.063,window,-.065);
    f.box(s*1.122,2.415,z+.04,.05,.51,1.09,window);
    f.box(s*1.156,2.415,z+.16,.04,.49,.042,frame);
    panel(f,[[s*1.154,2.115,z-.71],[s*1.154,2.115,z+.72],[s*1.154,1.72,z+.49],[s*1.154,1.52,z-.53]],0x566251);
    f.box(s*1.174,2.035,z+.32,.036,.053,.16,frame);
    f.rod([s*.16,2.171,z-.802],[s*.46,2.49,z-.82],.017,frame);
    f.box(s*1.17,1.51,z-.54,.14,.20,.37,metal);
    f.rod([s*1.11,2.48,z-.55],[s*1.33,2.56,z-.67],.032,frame);
    f.box(s*1.33,2.46,z-.68,.072,.27,.17,frame);
    f.box(s*.92,1.72,z-.88,.22,.135,.06,0xe3c394);
  }
  f.box(0,1.32,z-.93,2.26,.28,.30,frame);
  f.box(0,1.75,z-.875,1.04,.27,.09,frame);
  for(const y of [1.69,1.77,1.85])f.box(0,y,z-.93,.92,.028,.036,0x747b6d);
  f.box(0,1.91,-1.90,2.10,1.17,1.13,body);
  f.box(0,2.60,-1.94,1.97,.17,.95,0x53604f);
  for(const s of sides)for(let i=0;i<7;i++)f.box(s*1.065,1.94,-2.29+i*.128,.046,1.04,.047,frame);
  const cz=1.61,length=5.81;
  f.box(0,2.34,cz,2.32,1.92,length,casePaint);
  for(const s of sides){
    for(let j=0;j<25;j++)f.box(s*1.173,2.35,cz-length*.473+j*length*.0394,.064,1.68,.077,0x55624d);
    for(const y of [1.42,3.26])f.box(s*1.16,y,cz,.11,.10,length+.02,body);
    f.box(s*.61,2.32,cz+length/2+.035,1.10,1.73,.055,body);
    f.rod([s*.33,1.52,cz+length/2+.09],[s*.33,3.15,cz+length/2+.09],.025,metal);
    f.box(s*.99,1.04,.34,.37,.45,1.33,olive);
  }
}
