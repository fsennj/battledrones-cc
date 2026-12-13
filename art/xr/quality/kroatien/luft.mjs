import {blades,fin,wheel,helicopter} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {glazing} from "../schweiz/luft.mjs";
import {trainer,rotor} from "../tschechien/luft.mjs";
import {fastJet} from "../frankreich/luft.mjs";
import {rotary as jetRanger} from "../slowenien/luft.mjs";

const sides=[-1,1],gold=0xf1ba32,red=0xb83a37,blue=0x325581,white=0xe5e4d9;
function checks(f,x,y,z,r,subdued=false){
  const a=subdued?0x798388:red,b=subdued?0xa0a9ab:white,cell=r*.56;
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)f.box(x+i*cell,y+.014,z+j*cell,cell,.022,cell,(i+j)%2?a:b);
}
function sideMark(f,x,y,z,r){
  const start=f.parts.length;checks(f,0,0,0,r);
  for(const p of f.parts.slice(start))p.rotateZ(-Math.sign(x)*Math.PI/2).translate(x,y,z);
}
function floatHull(f,x,z,l,w,y){
  // Separate forebody and afterbody leave the step visible in profile.
  const offset=f.parts.length;
  f.hull([[-l*.50,.028,y+.30,.054],[-l*.39,w*.40,y+.075,.21],[-l*.16,w*.51,y,.34],[.035*l,w*.50,y,.36]],gold,8);
  f.hull([[l*.033,w*.49,y+.085,.22],[l*.31,w*.34,y+.12,.19],[l*.48,.12,y+.16,.095]],gold,8);
  for(const p of f.parts.slice(offset))p.translate(x,0,z);
}
function canadair(f){
  const hi=4.55,sections=[[-9.25,.16,2.24,.19],[-8.16,.99,2.37,1.03],[-6.55,1.51,2.55,1.65],[-4.04,1.69,2.51,1.79],[2.52,1.54,2.66,1.69],[5.50,.99,3.04,1.03],[8.96,.22,3.84,.29]];
  f.hull(sections,gold,12);
  f.hull([[-9.15,.16,2.01,.10],[-7.73,1.15,1.71,.59],[-4.10,1.55,1.43,.77],[.66,1.55,1.48,.75]],red,8);
  f.hull([[.65,1.41,1.54,.43],[3.63,1.14,1.83,.33],[6.45,.58,2.74,.18]],red,8);
  f.rod([0,3.37,7.60],[0,6.49,7.80],.29,gold,.17);
  fin(f,0,3.67,5.04,4.02,4.15,gold,.53);
  for(const s of sides){
    for(const [a,b] of [[.11,.64],[.69,1.07],[1.13,1.55]])glazing(f,sections.slice(1,3),s,a,b,.06,.97,gold);
    for(let i=0;i<3;i++)f.egg(s*1.635,3.01,-2.92+i*1.40,.12,.46,.43,"glass");
    const wing=[[0,-3.13],[s*10.2,-2.91],[s*14.30,-1.86],[s*14.27,-.57],[s*10.8,.14],[0,1.03]];
    f.slab(wing,hi,.23,gold);
    f.slab([[s*12.43,-2.36],[s*14.30,-1.86],[s*14.27,-.57],[s*12.43,-.18]],hi+.233,.018,red);
    const x=s*4.43;
    f.egg(x,hi+.35,-1.69,1.31,1.53,4.30,gold);
    f.rod([x,hi+.37,-3.76],[x,hi+.37,-3.94],.50,red);
    blades(f,x,hi+.37,-4.03,1.90,4,"prop","dark");
    f.egg(x,hi+.37,-4.05,.63,.63,.75,gold);
    const fx=s*11.45;
    for(const offset of [-.56,.60])f.rod([fx,hi,offset-1.34],[fx,2.75,offset-1.30],.093,gold);
    floatHull(f,fx,-1.19,3.15,.84,2.49);
    f.slab([[0,6.18],[s*4.45,7.02],[s*4.44,7.98],[0,7.71]],6.22,.102,gold);
    fin(f,s*3.66,6.13,6.50,1.24,1.18,red,.32);
    f.rod([s*1.31,2.31,-1.70],[s*1.95,.79,-1.42],.14,"metal");
    wheel(f,s*1.95,.60,-1.42,.60);
  }
  wheel(f,0,.41,-6.62,.41);
}
function airTractor(f,row){
  const floats=row.id==="fireboss",lift=floats?.73:0,y=1.74+lift;
  f.hull([[-5.0,.27,y,.31],[-4.49,.50,y,.49],[-2.85,.62,y,.57],[-1.56,.78,y+.10,.80],[.81,.69,y+.11,.77],[3.67,.21,y+.22,.30],[4.87,.10,y+.25,.14]],gold,12);
  f.box(0,y+.79,-.52,.91,.14,1.45,gold);
  const canopy={y:y+.73,z:.45,width:1.13,height:1.23,depth:1.94};
  f.egg(0,canopy.y,canopy.z,canopy.width,canopy.height,canopy.depth,"glass");canopyFrame(f,canopy,[-.55,.26,.68],gold);
  for(const s of sides){
    f.slab([[0,-1.60],[s*8.62,-1.28],[s*9.02,-.99],[s*9.02,-.11],[s*8.72,.30],[0,1.01]],y-.49,.16,gold);
    f.slab([[s*7.93,-1.31],[s*8.62,-1.28],[s*9.02,-.99],[s*9.02,-.11],[s*8.72,.30],[s*7.93,.36]],y-.325,.013,red);
    f.slab([[0,3.41],[s*2.31,3.84],[s*2.23,4.71],[0,4.65]],y+.22,.092,gold);
    if(floats){
      const x=s*1.61;
      floatHull(f,x,-.20,7.70,.96,.52);
      for(const z of [-1.51,1.09])f.rod([s*.56,y-.37,z],[x,.78,z+.34],.084,"metal");
      f.rod([-x,.85,-1.15],[x,.85,-1.15],.054,"metal");
      wheel(f,x+s*.46,.49,.16,.24);
    }else{
      f.rod([s*.54,1.42,-1.12],[s*1.41,.54,-1.34],.103,"metal");wheel(f,s*1.41,.44,-1.34,.44);
    }
  }
  if(!floats)wheel(f,0,.19,4.21,.19);
  fin(f,0,y+.18,2.95,2.04,1.67,gold,.43);
  blades(f,0,y,-5.01,1.45,5,"prop","rubber");f.egg(0,y,-5.09,.60,.60,.69,red);
}
function pilatus(f){
  const y=1.31;
  f.hull([[-4.72,.23,y,.23],[-3.69,.41,y,.44],[-1.57,.55,y,.56],[.91,.50,y+.04,.53],[3.53,.21,y+.16,.28],[4.83,.083,y+.25,.12]],white,16);
  const c={y:1.79,z:-.41,width:.95,height:.92,depth:3.09};f.egg(0,c.y,c.z,c.width,c.height,c.depth,"glass");canopyFrame(f,c,[-.10,.65],blue);
  for(const s of sides){
    f.slab([[0,-1.31],[s*4.74,-.44],[s*5.06,-.19],[s*4.82,.52],[0,1.08]],1.02,.116,white);
    f.slab([[s*1.21,-.94],[s*4.76,-.40],[s*4.96,-.22],[s*1.33,-.66]],1.14,.013,red);
    f.slab([[0,2.96],[s*1.87,3.49],[s*1.85,4.24],[0,4.14]],1.55,.075,red);
    seam(f,[[s*.387,1.26,-3.72],[s*.55,1.21,-1.44],[s*.50,1.27,.88],[s*.19,1.52,3.57]],.058,blue);
    wheel(f,s*1.12,.228,.22,.228);f.rod([s*.56,1.03,-.012],[s*1.12,.228,.22],.051,"metal");
    // Follow the fin's sweep with alternating fields.
    for(let j=0;j<4;j++)for(let k=0;k<3;k++)if((k+j)%2===0){
      const z=2.72+j*.20+k*.216;f.box(s*.056,1.76+j*.25,z,.014,.222,.206,red);
    }
  }
  fin(f,.047,1.52,2.34,2.14,1.64,white,.52);
  blades(f,0,y,-4.75,1.03,4,"prop","dark");f.egg(0,y,-4.83,.42,.42,.48,red);wheel(f,0,.17,-2.41,.17);
}
export function aircraft(f,row){
  switch(row.id){
    case "rafale":return fastJet(f,row,(...args)=>checks(...args,true));
    case "pc9":return pilatus(f);
    case "zlin":{
      trainer(f,row,checks,3);
      const stations=[[-.46,.225,.27],[-.34,.41,.39],[-.14,.56,.50],[.12,.50,.45],[.47,.088,.12]];
      for(const s of sides){
        for(const [a,b] of stations.slice(1).map((v,i)=>[stations[i],v])){
          const point=([z,r,depth],angle)=>[s*(r+.012)*Math.cos(angle),1.12+(z>.12?.20:0)+depth*Math.sin(angle),z*row.size[1]];
          for(const [lo,hi,c] of [[-.40,-.13,blue],[-.05,.24,red]])
            panel(f,[point(a,lo),point(b,lo),point(b,hi),point(a,hi)],c);
        }
        const x=s*.105;
        panel(f,[[x,1.43,2.92],[x,2.36,2.50],[x,2.36,2.61],[x,1.43,3.03]],red);
        panel(f,[[x,1.45,2.80],[x,2.25,2.44],[x,2.30,2.50],[x,1.45,2.91]],blue);
      }
      return;
    }
    case "cl415":return canadair(f);
    default:return airTractor(f,row);
  }
}
export function rotary(f,row){
  if(row.id==="mi171")return rotor(f,row,checks);
  if(row.id==="bell206")return jetRanger(f,row,sideMark);
  if(row.id==="blackhawk")return helicopter(f,{...row,family:"hawk"});
  const h=3.30;
  helicopter(f,{family:"kiowa",size:[10.67,9.81,h]});
  f.parts=f.parts.filter(p=>p.userData.joint!=="mainRotor");
  const y=h*.945;
  blades(f,0,y,0,5.335,4,"main","dark");
  f.rod([0,y+.07,0],[0,y+.41,0],.12,"metal");
  f.egg(0,y+.62,0,.64,.63,.67,0x58614e);f.egg(0,y+.65,-.26,.35,.25,.16,"glass");
}
export function drone(f){
  const ink=0xaaaead;
  f.hull([[-2.77,.11,1.04,.13],[-2.24,.42,1.15,.39],[-.78,.54,1.21,.48],[1.27,.45,1.28,.40],[1.65,.27,1.35,.24]],ink,14);
  f.egg(0,.68,-1.45,.41,.44,.43,"grey");
  for(const s of sides){
    f.slab([[0,-.56],[s*5.94,.23],[s*6.01,.48],[s*5.89,.71],[0,.86]],1.41,.10,ink);
    f.rod([s*1.43,1.45,.13],[s*1.47,1.51,3.38],.090,ink,.052);
    f.rod([s*1.47,1.51,3.38],[0,2.22,3.05],.104,ink);
    wheel(f,s*.88,.20,.23,.20);f.rod([s*.32,1.00,-.26],[s*.88,.20,.23],.05,"metal");
  }
  blades(f,0,1.33,1.82,.86,2,"prop","dark");wheel(f,0,.147,-2.03,.147);
}
