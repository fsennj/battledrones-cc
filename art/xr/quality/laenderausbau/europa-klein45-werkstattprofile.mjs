import {CylinderGeometry,TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {sides,dark,metal,light,wood,ring} from "./europa-klein45-form.mjs";

function monoSki(f){
  const c=0xb6473e;
  f.box(0,.038,.02,.16,.065,1.74,dark);
  f.rod([0,.04,-.85],[0,.15,-1.01],.055,dark);
  for(const s of sides){
    f.rod([s*.045,.10,-.12],[s*.24,.52,.16],.029,metal);f.rod([s*.045,.12,.32],[s*.24,.48,-.17],.029,metal);
    panel(f,[[s*.22,.52,-.24],[s*.23,.53,.26],[s*.24,.91,.28],[s*.23,.68,-.23]],c);
    f.rod([s*.14,.56,-.23],[s*.12,.31,-.68],.027,metal);
  }
  f.box(0,.52,0,.47,.11,.54,c);f.box(0,.77,.24,.45,.56,.10,c,-.11);
  f.box(0,.28,-.69,.35,.045,.20,metal);
}
function rescueSled(f){
  const rim=0xcb704b;
  f.box(0,.21,.1,.63,.105,1.70,rim);
  for(const s of sides){
    f.rod([s*.272,.052,-.91],[s*.272,.062,.92],.046,metal);
    f.rod([s*.272,.052,-.91],[s*.247,.25,-1.04],.046,metal);
    for(const z of [-.58,.59])f.rod([s*.26,.065,z],[s*.27,.21,z],.031,metal);
    panel(f,[[s*.313,.23,-.76],[s*.37,.47,-.70],[s*.37,.47,.86],[s*.313,.23,.93]],rim);
    f.rod([s*.32,.31,-.73],[s*.12,.40,-1.23],.023,dark);
  }
  panel(f,[[-.313,.23,-.76],[.313,.23,-.76],[.30,.48,-.98],[-.30,.48,-.98]],rim);
  f.egg(0,.32,.06,.53,.21,1.45,0x606662);
  for(const z of [-.42,.20,.57])f.box(0,.42,z,.49,.035,.064,dark);
}
function stone(f,r,c){
  if(r.id==="elies"){
    f.rod([0,.01,0],[0,.22,0],.87,c);ring(f,0,.23,0,.81,.064,c,"y");
    f.rod([0,.19,0],[0,1.19,0],.112,wood);
    for(const s of sides){f.rod([s*.29,.60,0],[s*.54,.60,0],.37,c);f.rod([0,.60,0],[s*.61,.60,0],.062,metal);}
  }else{
    for(const y of [.035,.297]){
      f.part(new CylinderGeometry(.67,.67,.24,36,1,true),c,0,y+.12,0);
      f.part(new CylinderGeometry(.108,.108,.24,20,1,true),dark,0,y+.12,0);
      for(let j=0;j<32;j++){
        const a=j*Math.PI/16,b=a+Math.PI/16,at=(t,rad,dy)=>[rad*Math.cos(t),y+dy,rad*Math.sin(t)];
        for(const dy of [0,.24])panel(f,[at(a,.108,dy),at(a,.67,dy),at(b,.67,dy),at(b,.108,dy)],c);
        if(j%2===0)f.rod(at(a,.18,.242),at(a+.15,.62,.242),.012,0x908a7c);
      }
    }
  }
}
function wheelset(f,r){
  const rail=r.id!=="asse",rr=.475,offset=rail?.78:.68;
  f.rod([-offset-.12,rr,0],[offset+.12,rr,0],rail?.068:.078,rail?metal:wood);
  for(const s of sides){
    const x=s*offset;
    if(rail&&r.id==="bosht"){
      f.rod([x-.039,rr,0],[x+.039,rr,0],rr,metal);
      f.rod([x-s*.032,rr,0],[x-s*.061,rr,0],rr*1.065,metal);
      f.rod([x,rr,0],[x+s*.088,rr,0],.115,metal);
    }else{
      ring(f,x,rr,0,rr,.045,rail?metal:wood,"x");
      ring(f,x,rr,0,rr+.029,.019,metal,"x");
      for(let j=0;j<12;j++){const a=j*Math.PI/6;f.rod([x,rr,0],[x,rr+.449*Math.sin(a),.449*Math.cos(a)],rail?.021:.027,rail?metal:wood);}
      f.rod([x-.059,rr,0],[x+.059,rr,0],.087,rail?metal:wood);
    }
  }
}
function lifering(f,r,c){
  const [w,d,h]=r.size,rad=w*.385,t=w*.074,y=h-w*.471;
  f.box(0,.049,0,w*.51,.098,d,metal);f.rod([0,.065,.052],[0,y+w*.22,.052],.035,metal);
  ring(f,0,y,-.05,rad,t,c);
  for(let j=0;j<4;j++)f.part(new TorusGeometry(rad,t*1.02,8,6,.35),light,0,y,-.05,0,0,j*Math.PI/2-.17);
  for(let j=0;j<4;j++){
    const a=j*Math.PI/2+.11,b=(j+1)*Math.PI/2-.11,q=(ang,rr)=>[Math.sin(ang)*rr,y+Math.cos(ang)*rr,-.05];
    seam(f,[q(a,rad+t),q((a+b)*.5,(rad+t)*1.09),q(b,rad+t)],.014,light);
  }
}
function capstan(f,r,c){
  f.rod([0,.015,0],[0,.13,0],.35,metal);
  for(const [yl,yt,a,b] of [[.13,.20,.31,.26],[.20,.32,.26,.20],[.32,.53,.20,.22],[.53,.63,.22,.30],[.63,.69,.30,.26]])f.rod([0,yl,0],[0,yt,0],a,c,b);
  f.rod([0,.69,0],[0,.73,0],.12,dark);f.box(.15,.75,0,.43,.038,.045,metal);f.rod([.34,.74,0],[.34,.86,0],.036,wood);
}
function telescope(f){
  for(let j=0;j<3;j++){const a=j*Math.PI*2/3;f.rod([.66*Math.cos(a),.03,.66*Math.sin(a)],[0,.99,0],.048,wood);}
  f.box(0,1.03,0,.31,.17,.29,metal);f.rod([0,1.01,0],[0,1.36,.14],.082,metal);
  f.rod([-.27,1.44,.08],[.25,1.23,.02],.071,metal); f.egg(.29,1.20,.02,.20,.18,.18,metal);
  f.rod([-.21,1.13,-.75],[-.21,1.81,.77],.096,0xb1a27d,.145);
  f.rod([-.21,1.76,.65],[-.21,1.85,.84],.153,metal);f.rod([-.21,1.84,.834],[-.21,1.854,.855],.121,"glass");
  f.rod([-.21,1.15,-.71],[-.21,1.08,-.89],.045,dark);
  for(const z of [-.18,.21])f.rod([-.24,1.38+z*.44,z],[-.24,1.62+z*.44,z],.035,metal);
  f.rod([-.24,1.51,-.36],[-.24,1.75,.2],.046,metal);
}
function bell(f,r,c){
  if(r.id==="cloche"){
    f.box(0,1.33,.25,.11,.53,.092,metal);f.rod([0,1.50,.24],[0,1.50,-.12],.049,metal);
  }else{
    for(const s of sides){f.box(s*.72,.75,0,.12,1.5,.2,wood);f.box(s*.72,.075,0,.34,.15,.83,wood);}
    f.box(0,1.49,0,1.56,.24,.23,wood);
  }
  f.rod([0,1.29,0],[0,1.53,-.04],.058,metal);
  const profile=[[.38,.56],[.47,.50],[.61,.390],[.92,.29],[1.17,.246],[1.25,.19],[1.30,.07]];
  for(let i=1;i<profile.length;i++){
    const [a,ra]=profile[i-1],[b,rb]=profile[i];
    f.part(new CylinderGeometry(rb,ra,b-a,24,1,true),c,0,(a+b)/2,0);
  }
  ring(f,0,.39,0,.533,.029,c,"y");f.rod([0,.46,0],[0,1.26,0],.036,dark);f.egg(0,.425,0,.15,.19,.15,dark);
}
function pottery(f,r,c){
  const pithos=r.id==="pithari";
  for(let j=0;j<(pithos?2:3);j++){
    const x=j===2?0:(j-.5)*1.04,z=j===2?.89:0,rad=pithos?.50:.385,h=pithos?1.26:1.33;
    const profile=pithos?[[0,.43],[.16,.57],[.47,1],[.75,.95],[.88,.81],[.96,.72],[1,.77]]:[[0,.12],[.13,.32],[.46,1],[.68,.98],[.78,.72],[.84,.34],[.96,.34],[1,.43]];
    for(let i=1;i<profile.length;i++){
      const [a,ra]=profile[i-1],[b,rb]=profile[i];
      f.part(new CylinderGeometry(rb*rad,ra*rad,(b-a)*h,22,1,true),c,x,(a+b)*h*.5,z);
    }
    const lip=rad*profile.at(-1)[1];ring(f,x,h,z,lip,.029,c,"y");f.rod([x,h-.06,z],[x,h-.052,z],lip*.9,0x593f33);
    if(pithos)for(const y of [.48,.62,.76])ring(f,x,h*y,z,rad*(y<.65?.998:.946),.021,c,"y");
    for(const s of sides)seam(f,[[x+s*rad*.67,h*.79,z],[x+s*rad*.92,h*.80,z],[x+s*rad*.79,h*.93,z],[x+s*rad*(pithos?.72:.36),h*.94,z]],pithos?.036:.032,c);
  }
}
function bassTrap(f,r,c){
  const outer=[[0,.62],[.14,.66],[.46,.48],[.51,.30]],entry=[[.50,.27],[.39,.21],[.23,.14]];
  for(const [y,rad] of [...outer,...entry])ring(f,0,y+.03,0,rad,.022,c,"y");
  for(let j=0;j<26;j++){
    const a=j*Math.PI/13;
    for(const levels of [outer,entry]){
      const points=levels.map(([y,rad],k)=>[rad*Math.cos(a+k*.039),y+.03,rad*Math.sin(a+k*.039)]);seam(f,points,.013,c);
    }
  }
  for(let j=-4;j<=4;j++){const x=j*.126,length=Math.sqrt(.62**2-x*x);f.rod([x,.03,-length],[x,.03,length],.016,c);}
}
function fan(f,r,c){
  f.box(0,.18,.1,1.18,.19,.91,metal);for(const s of sides){
    f.box(s*.57,.69,.15,.104,1.03,.17,metal);
    f.rod([s*.54,.20,.39],[s*.54,1.18,-.11],.06,metal);
  }
  const z=-.49,cy=1.42;
  f.part(new CylinderGeometry(.65,.59,.97,24,1,true),c,0,cy,0,Math.PI/2);
  ring(f,0,cy,z,.633,.049,metal);
  for(const rad of [.22,.42,.57])ring(f,0,cy,z-.012,rad,.016,metal);
  f.egg(0,cy,-.27,.28,.28,.28,dark);
  for(let j=0;j<9;j++){
    const a=j*2*Math.PI/9,point=(rr,angle,depth)=>[rr*Math.cos(angle),cy+rr*Math.sin(angle),depth];
    panel(f,[point(.11,a,-.27),point(.53,a+.30,-.25),point(.57,a+.55,-.20),point(.13,a+.27,-.23)],dark);
    f.rod(point(0,0,z-.01),point(.61,a,z-.01),.014,metal);
  }
}
export const specificEquipment={canons:fan,hummer:bassTrap,nassa:bassTrap,amforeis:pottery,keramika:pottery,pithari:pottery,monoesqui:monoSki,sanka:rescueSled,gebla:stone,elies:stone,bosht:wheelset,asse:wheelset,ruote:wheelset,bjarghringur:lifering,poste:lifering,cabestan:capstan,telescopio:telescope,cloche:bell,campana:bell};

