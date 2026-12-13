import {bombersVehicles} from "../laenderausbau/europa-klein45-bombers.mjs";
import {tint} from "../laenderausbau/europa-klein45-form.mjs";
import {wheeled as humvee} from "../usa/land.mjs";
import {husar} from "../bundesheer/husar.mjs";
import {wheeled as engineer} from "../bosnien-herzegowina/land.mjs";
import {wheeled as support} from "../montenegro/vozila.mjs";
import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],khaki=0xa59977,edge=0x6c6c56;
function maxxpro(f,{size:[w,l]}){
  chassis(f,w,l,.59,[-.309,.29]);
  // Raised passenger box over the separate short bonnet and wheel arches.
  panelBody(f,w*.91,-1.17,2.62,1.22,2.99,2.98,.39,.12,khaki);
  panelBody(f,w*.70,-2.96,-1.01,1.12,1.58,1.80,.11,.06,khaki);
  const zFace=y=>-1.17+(y-1.22)*.39/1.77;
  for(const s of sides){
    const a=s*.073,b=s*.96,y0=2.16,y1=2.79;
    for(const [margin,offset,ink] of [[0,-.024,"frame"],[.044,-.047,"glass"]]){
      const x0=a+s*margin,x1=b-s*margin,lo=y0+margin,hi=y1-margin;
      panel(f,[[x0,lo,zFace(lo)+offset],[x1,lo,zFace(lo)+offset],[x1,hi,zFace(hi)+offset],[x0,hi,zFace(hi)+offset]],ink);
    }
    f.rod([s*.20,y0+.08,zFace(y0+.08)-.068],[s*.67,y0+.16,zFace(y0+.16)-.068],.019,"rubber");
    const x=s*w*.458;
    for(const z of [-.44,.54,1.44]){
      f.box(x,2.44,z,.096,.57,.69,edge);
      f.box(x+s*.057,2.44,z,.029,.409,.53,"glass");
    }
    f.box(x,1.83,-.16,.07,.07,.20,"dark");
    seam(f,[[x,1.98,-.89],[x,1.31,-.74],[x,1.31,.05],[x,2.83,.05]],.022,edge);
    for(const [yy,xx] of [[.71,1.15],[1.00,1.11]])f.box(s*xx,yy,-.35,.29,.078,1.22,"metal");
    f.rod([x,2.56,-.71],[s*1.31,2.56,-1.12],.034,edge);f.box(s*1.31,2.53,-1.13,.11,.30,.16,"frame");
    for(const z of [-2.00,1.87]){
      const vertices=[[-.81,1.04],[-.57,1.46],[-.40,1.52],[.43,1.52],[.66,1.32],[.76,1.07]];
      for(let i=1;i<vertices.length;i++){
        const [a,y]=vertices[i-1],[b,h]=vertices[i];
        panel(f,[[s*1.23,y,z+a],[s*.83,y+.06,z+a],[s*.83,h+.06,z+b],[s*1.23,h,z+b]],khaki);
      }
    }
    f.box(s*.52,2.06,2.647,.95,1.49,.072,edge);f.box(s*.52,2.06,2.692,.87,1.39,.035,khaki);
    f.box(s*.52,2.50,2.72,.40,.30,.04,"glass");
  }
  f.box(0,1.31,-2.95,1.23,.54,.09,edge);
  for(let j=-4;j<=4;j++)f.box(j*.111,1.32,-3.003,.04,.40,.03,khaki);
  lamps(f,w*.94,1.28,-2.97);f.box(0,.87,-3.03,2.27,.21,.22,khaki);
  f.rod([0,2.94,.40],[0,3.07,.40],.52,edge);
  for(let i=0;i<3;i++)f.box(0,.48+i*.22,3.04-i*.16,1.27,.064,.24,"metal");
}
function cargo(f,row){
  const [w,l,h]=row.size;chassis(f,w,l,.52,[-.34,.19,.35]);const front=-l*.47;
  cab(f,w*.91,front,front+1.89,1.07,2.95,.18,0x5c6955);lamps(f,w,.99,front-.05);
  f.box(0,.79,front-.06,2.27,.20,.23,"dark");f.box(0,1.41,front-.007,1.37,.48,.09,"frame");
  for(let j=0;j<4;j++)f.box(0,1.25+j*.101,front-.073,1.21,.034,.037,"metal");
  const z0=-l*.146,z1=l*.473;
  f.box(0,1.16,(z0+z1)/2,w*.94,.16,z1-z0);
  for(const s of sides)f.box(s*w*.463,1.40,(z0+z1)/2,.087,.44,z1-z0,0x596850);
  f.box(0,1.40,z1,w*.93,.44,.083,0x596850);
  canvasBody(f,w,l,h,1.18);
}
export function vehicle(f,row){
  switch(row.id){
    case "humvee":return humvee(f,row);
    case "lince":husar(f);f.box(0,2.231,.10,.65,.061,.16,0x344a69);return;
    case "maxxpro":return maxxpro(f,row);
    case "cargo":return cargo(f,row);
    case "ambulance":
      bombersVehicles.ambulance(f);tint(f,[0xba3c36],0xe4e2d9);
      for(const side of sides){f.box(side*.994,1.19,.61,.045,.23,4.14,0xb64039);f.box(side*.978,1.19,-1.34,.041,.23,1.71,0xb64039);}
      return;
    case "kipper":case "loader":return engineer(f,{...row,id:row.id==="loader"?"lader":"kipper"});
    default:return support(f,{...row,id:({ambulance:"vmc",tanker:"cisterna",firetruck:"vatrogasci"})[row.id]});
  }
}
