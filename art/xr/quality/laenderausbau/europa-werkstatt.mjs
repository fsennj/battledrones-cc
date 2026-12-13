import {TorusGeometry} from "three";
import {seam,panel} from "../bundesheer/modelloberflaechen.mjs";
const wood=0xa58158,iron=0x536064,stone=0xb9ae99,linen=0xe3d8bb,sides=[-1,1];
function ring(f,x,y,z,r,t,colour,axis="x"){
  const g=new TorusGeometry(r,t,6,36);if(axis==="x")g.rotateY(Math.PI/2);if(axis==="y")g.rotateX(Math.PI/2);
  f.part(g,colour,x,y,z);
}
function equipment(f,id){
  if(id==="kamst"){
    const oak=0x645140,axle=0x524739,ferrule=0x50524d;
    for(const x of [-.20,.20]){
      for(let j=0;j<40;j++){
        const a=j*Math.PI/20;
        f.box(x,1.61+1.41*Math.cos(a),1.41*Math.sin(a),.083,.207,.235,oak,a);
        if(j%4===0)f.rod([x*1.18,1.61+1.40*Math.cos(a),1.40*Math.sin(a)],[x*1.26,1.61+1.40*Math.cos(a),1.40*Math.sin(a)],.023,ferrule);
      }
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        f.box(x,1.61+.81*Math.cos(a),.81*Math.sin(a),.108,1.26,.096,oak,a);
        f.box(x,1.61+.68*Math.cos(a)+.28*Math.sin(a),.68*Math.sin(a)-.28*Math.cos(a),.096,.82,.069,oak,a-.52);
      }
    }
    for(let j=0;j<40;j++){const a=j*Math.PI/20;f.box(0,1.61+1.41*Math.cos(a),1.41*Math.sin(a),.40,.22,.039,0x765d45,a+.43);}
    f.rod([-.36,1.61,0],[.36,1.61,0],.162,axle);
    for(const s of sides)f.rod([s*.295,1.61,0],[s*.315,1.61,0],.165,ferrule);
  }else if(id==="dreibein"){
    for(let j=0;j<3;j++){const a=j*2*Math.PI/3,end=[Math.sin(a)*.83,.05,Math.cos(a)*.83],mid=[end[0]*.55,1,end[2]*.55];
      f.rod(end,mid,.035,0xb1b3ad);f.rod(mid,[0,2.06,0],.051,0x92999b);f.box(end[0],.038,end[2],.16,.065,.16,iron);}
    f.box(0,2.055,0,.18,.12,.17,0xa9afad);
    f.box(.24,1.37,-.14,.15,.27,.18,0x497b98);
    ring(f,0,1.96,0,.075,.017,iron);f.rod([0,1.9,0],[0,.52,0],.010,iron);ring(f,0,.47,0,.045,.012,iron);
    f.rod([-.10,1.38,.28],[.10,1.38,.28],.103,iron);f.rod([.12,1.38,.28],[.12,1.48,.34],.022,iron);
  }else if(id==="briccola"){
    for(let i=0;i<3;i++){
      const a=i*2*Math.PI/3,x=Math.cos(a)*.22,z=Math.sin(a)*.22,h=2+i*.061;
      const axis=t=>[x*(1.52-.52*t),h*t,z*(1.52-.52*t)];
      f.rod(axis(0),axis(.23),.164,0x50534a,.16);
      f.rod(axis(.23),axis(.63),.16,[0x88644a,0x766b5e,0x866c53][i],.143);
      f.rod(axis(.63),axis(.88),.143,0x817f74,.117);
      f.rod(axis(.88),axis(1),.117,0x77786c,.084);
      f.box(x*1.20+.141*Math.cos(a),h*.81,z*1.2+.14*Math.sin(a),.077,.083,.035,linen,0,Math.PI/2-a);
    }
    for(const y of [1.12,1.39]){
      const band=[];
      for(let j=0;j<3;j++){
        const a=j*2*Math.PI/3,dist=.22*(1.52-.52*y/(2+j*.061));
        for(let k=0;k<=8;k++){
          const t=a-Math.PI/3+k*Math.PI/12;
          band.push([dist*Math.cos(a)+.147*Math.cos(t),dist*Math.sin(a)+.147*Math.sin(t)]);
        }
      }
      for(let j=0;j<band.length;j++){
        const [x,z]=band[j],[xx,zz]=band[(j+1)%band.length];
        panel(f,[[x,y-.028,z],[xx,y-.028,zz],[xx,y+.028,zz],[x,y+.028,z]],0x6b5c4e);
      }
    }
  }else if(id==="gemeskut"){
    for(let j=0;j<9;j++){const a=j*2*Math.PI/9;f.box(.42*Math.sin(a),.24,1.20+.42*Math.cos(a),.32,.48,.13,stone,0,a);}
    f.rod([0,0,0],[0,1.52,0],.09,wood);
    for(const s of sides)f.rod([0,1.20,0],[s*.12,1.75,0],.05,wood);
    f.rod([0,1.10,-1.61],[0,2.21,1.36],.067,wood,.038);f.rod([0,2.19,1.34],[0,.67,1.24],.021,wood);
    f.rod([0,.47,1.23],[0,.67,1.23],.12,iron,.155);
    f.box(.91,.16,.59,.46,.10,1.87,wood);for(const s of sides)f.box(.91+s*.23,.27,.59,.07,.26,1.88,wood);
  }else if(id==="betina"){
    for(const x of [-.48,.48])f.box(x,.12,0,.14,.21,3.83,wood,-.057);
    f.box(0,.36,0,.091,.14,3.55,wood);
    for(let j=0;j<13;j++){const z=-1.63+j*.27,w=.16+.59*Math.cos(z*.84);
      seam(f,[[-w,.94,z],[-w*.75,.57,z],[0,.38,z],[w*.75,.57,z],[w,.94,z]],.046,wood);
      if(j%3===0)for(const s of sides)f.rod([s*.88,.10,z],[s*w*.88,.73,z],.047,wood);}
    for(const s of sides)seam(f,Array.from({length:13},(_,j)=>{const z=-1.63+j*.27;return [s*(.16+.59*Math.cos(z*.84)),.95,z];}),.039,wood);
  }else{
    f.box(0,.085,0,1.22,.17,1.98,stone);f.box(0,.52,0,.96,.73,1.70,stone);
    for(const s of sides){panel(f,[[s*.51,.88,-.88],[0,1.22,-.88],[0,1.22,.88],[s*.51,.88,.88]],stone);
      panel(f,[[-.51,.88,s*.88],[0,1.22,s*.88],[.51,.88,s*.88]],stone);
      ring(f,s*.483,.57,0,.19,.023,0x948976);
      for(let j=0;j<6;j++){const a=j*Math.PI/3;f.rod([s*.49,.57,0],[s*.49,.57+.14*Math.cos(a),.14*Math.sin(a)],.015,0x948976);}
      f.box(s*.486,.80,0,.029,.055,1.61,0x9c917c);}
  }
}
function people(f,id){
  const diver=id==="palombaro",suit=diver?0xb8a47b:linen,skin=0xba916e,boot=0x433f38;
  for(const s of sides){
    const x=s*.11;f.box(x,.073,-.025,.173,.14,diver?.32:.24,boot);f.rod([x,.145,0],[x*.9,.82,0],diver?.101:.077,diver?suit:0x35475a,.115);
    const arm=[s*.232,1.30,0],elbow=diver?[s*.285,1.08,-.05]:s<0?[-.336,1.30,-.07]:[.271,1.08,-.202];
    const hand=diver?[s*.23,.98,-.105]:s<0?[-.185,1.284,-.096]:[.11,1.14,-.414];
    f.rod(arm,elbow,.081,suit,.064);f.rod(elbow,hand,.059,diver?suit:skin);f.egg(...hand,.105,.122,.11,diver?boot:skin);
  }
  f.egg(0,1.095,0,.47,.68,.32,suit);
  if(diver){
    f.egg(0,1.405,0,.44,.23,.36,0xad7a48);f.egg(0,1.63,0,.397,.406,.388,0xb48150);
    for(const [x,z,a] of [[0,-.187,0],[-.175,-.018,Math.PI/2],[.175,-.018,Math.PI/2]]){
      f.part(new TorusGeometry(.083,.016,6,24).rotateY(a),0xbc925e,x,1.64,z);
      f.egg(x,1.64,z,a?.030:.14,.14,a?.14:.030,"glass");}
    f.box(0,1.25,-.157,.25,.21,.07,iron);for(const s of sides)f.box(s*.164,.08,-.068,.081,.10,.26,iron);
  }else{
    f.egg(0,1.54,0,.224,.285,.225,skin);f.egg(0,1.54,-.109,.048,.065,.061,skin);
    f.rod([0,1.64,0],[0,1.66,0],.195,wood);f.rod([0,1.66,0],[0,1.742,0],.133,wood,.118);
    f.rod([0,1.67,0],[0,1.69,0],.134,0xb4443f);
    for(let j=0;j<7;j++){
      const low=.91+j*.066,high=low+.032;
      const at=(y,t)=>{const k=Math.sqrt(1-((y-1.095)/.34)**2);return [.242*k*Math.cos(t),y,.172*k*Math.sin(t)];};
      for(let n=0;n<20;n++){const a=n*Math.PI/10,b=(n+1)*Math.PI/10;panel(f,[at(low,a),at(low,b),at(high,b),at(high,a)],0xb23f3c);}
    }
    const top=[-.361,1.370,.094],end=[2.43,.008,-2.915];
    const at=t=>top.map((v,k)=>v+(end[k]-v)*t);
    f.rod(top,at(.79),.024,wood,.029);
    const rim=(t,d)=>{const p=at(t);return [p[0]+d,p[1],p[2]+d*.93];};
    panel(f,[rim(.77,-.024),rim(.86,-.073),rim(1,-.08),rim(1,.08),rim(.86,.073),rim(.77,.024)],wood);
  }
}
export const workshopDesigns={kamst:equipment,dreibein:equipment,briccola:equipment,gemeskut:equipment,betina:equipment,stecak:equipment,palombaro:people,gondolier:people};
