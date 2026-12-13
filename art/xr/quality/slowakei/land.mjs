import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {dutchTint} from "../laenderausbau/west45-nl-lucht.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {tracked as commonTracked,wheeled as commonWheeled} from "../tschechien/land.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

export const field=0x67745a;
const edge=0x485345,pale=0x849077,sides=[-1,1];
function hatch(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.055,z],r,edge);
  f.rod([x,y+.055,z],[x,y+.081,z],r*.90,field);
  seam(f,[[x-.072,y+.081,z],[x-.072,y+.142,z],[x+.072,y+.142,z],[x+.072,y+.081,z]],.018,"metal");
}
function vision(f,x,y,z,width=.25){
  f.box(x,y,z,width,.16,.19,edge);
  f.box(x,y+.012,z-.10,width*.78,.070,.024,"glass");
}
function doors(f,w,z,base,top){
  const h=top-base;
  for(const s of sides){
    f.box(s*w*.211,base+h/2,z,w*.409,h,.09,edge);
    f.box(s*w*.211,base+h/2,z+.06,w*.383,h-.085,.052,field);
    for(const t of sides)f.box(s*w*.382,base+h*(.50+t*.31),z+.10,.13,.07,.041,"metal");
    f.box(s*w*.064,base+h*.53,z+.10,.085,.14,.045,edge);
  }
}
function grating(f,x,y,z,w,d,count){
  f.box(x,y,z,w,.035,d,edge);
  for(let i=0;i<count;i++)f.box(x,y+.033,z+d*((i+.5)/count-.5),w*.95,.038,d*.51/count,pale);
}
function medicalSign(f,s,x,y,z,size){
  f.box(s*x,y,z,.045,size,size,"white");
  f.box(s*(x+.027),y,z,.020,size*.72,size*.23,"red");
  f.box(s*(x+.028),y,z,.020,size*.23,size*.72,"red");
}
function clearance(f){
  running(f,2.27,3.35,1.31,.56,2);
  panelBody(f,1.94,-.47,3.40,.56,1.62,1.84,.54,.12,field);
  panelBody(f,1.66,.62,3.21,1.53,1.93,2.12,.22,.13,edge);
  for(const s of sides){
    f.box(s*1.01,1.16,1.5,.136,.21,2.98,pale);
    seam(f,[[s*.69,1.19,-.14],[s*.91,.96,-1.58],[s*1.04,.70,-3.13]],.147,field);
    f.rod([s*.63,1.54,-.11],[s*.85,1.03,-1.83],.067,"metal");
    f.box(s*1.02,.64,-3.08,.13,.71,.71,edge);
  }
  grating(f,0,2.10,2.57,1.24,.79,8);
  f.rod([-1.60,.61,-3.24],[1.60,.61,-3.24],.35,"metal");
  for(let j=0;j<19;j++)f.box((j-9)*.163,.32,-3.43,.080,.22,.12,edge,.31);
  f.box(0,.98,-3.24,3.28,.11,.93,pale,.16);
  f.box(0,1.20,-2.73,3.24,.52,.095,field,-.30);
}
function bvpOne(f,{size:[w,l]}){
  const deck=1.49;
  running(f,w*.96,l*.89,0,.315,6);
  panelBody(f,w*.956,-l*.49,l*.48,.61,deck-.09,deck,l*.23,.10,field);
  f.egg(0,1.65,-.08,1.36,.46,1.35,field);
  f.rod([0,1.69,-.63],[0,1.70,-2.12],.069,edge,.052);
  hatch(f,-.085,1.85,-.04,.237);hatch(f,-.57,deck-.06,-1.57,.24);
  vision(f,-.57,1.52,-1.85);grating(f,.58,1.46,-1.13,.65,.88,7);
  for(const s of sides){
    for(const z of [.92,1.94]){
      f.box(s*.51,deck+.035,z,.83,.068,.77,edge);
      f.box(s*.51,deck+.078,z,.77,.041,.70,field);
    }
    for(let j=0;j<5;j++)f.box(s*w*.466,1.15,-2.25+j*1.11,.12,.19,1.06,field);
    f.box(s*w*.36,1.25,-2.42,.17,.12,.15,"cream");
  }
  doors(f,w,l*.48,.59,1.44);
}
export function tracked(f,row){
  if(row.id==="bozena")return clearance(f);
  if(row.id==="bvp1")return bvpOne(f,row);
  const type={leo:"leo",t72:"t72m1",bvp2:"bvp"}[row.id];
  commonTracked(f,{...row,id:type});
  if(row.id==="t72"){
    for(const s of sides){
      f.box(s*1.27,1.81,.55,.32,.31,1.08,field);
      f.rod([s*.91,1.48,2.70],[s*.91,1.48,3.40],.28,edge);
    }
    f.egg(.53,2.09,-.82,.32,.28,.36,"dark");
  }
}
function tatrapan(f,{id,size:[w,l]}){
  const amb=id==="tatrapanamb",front=-l*.475,top=amb?3.05:2.80;
  chassis(f,w,l,.53,[-.337,-.082,.321]);
  f.box(0,1.26,0,w*.88,.35,l*.91,field);
  cab(f,w*.93,front,-l*.18,1.15,2.83,.59,field);
  // A distinct gap separates the removable rear body from the cab.
  panelBody(f,w*.95,-l*.156,l*.478,1.29,top,top,.13,.070,field);
  doors(f,w,l*.478,1.32,top-.10);
  f.box(0,1.12,l*.476,w*.67,.085,.29,"metal");
  lamps(f,w,1.41,front+.04);
  for(const s of sides){
    f.box(s*w*.455,1.03,-2.05,.18,.105,.75,"metal");
    for(let i=0;i<4;i++){
      const z=-.65+i*1.21;
      if(!amb||i===0)vision(f,s*w*.469,2.38,z,.17);
      f.box(s*w*.48,1.48,z,.043,.18,.09,edge);
    }
    if(amb)medicalSign(f,s,w*.478,2.31,.95,.80);
    else{
      for(let i=0;i<3;i++)f.box(s*w*.477,2.39,-.27+i*1.33,.047,.17,.46,"frame");
      seam(f,[[s*w*.479,1.68,.41],[s*w*.498,1.67,.41],[s*w*.498,1.67,1.62],[s*w*.479,1.68,1.62]],.026,pale);
    }
  }
  if(amb)f.box(0,top+.052,1.45,.81,.12,.73,pale);
  else for(const z of [.11,2.10])hatch(f,0,top,z,.34);
}
function patria(f,{id,size:[w,l]}){
  const amb=id==="patria",deck=2.13,front=-l*.49,back=l*.474;
  chassis(f,w,l,.56,[-.333,-.125,.135,.337]);
  panelBody(f,w*.966,front,back,.86,deck-.12,deck,1.22,.12,field);
  // Follow the sloping front plate so that its seams meet the edge in profile.
  const bow=(x,t)=>[x,.86+t*(deck-.12-.86)+.018,front+1.22*t-.025];
  const access=[bow(-.66,.26),bow(.63,.26),bow(.66,.86),bow(-.59,.86)];
  panel(f,access,pale);seam(f,[...access,access[0]],.020,edge);
  for(const s of sides){
    for(let j=0;j<5;j++){
      const z=-2.65+j*1.23;
      f.box(s*w*.47,1.71,z,.125,.56,1.16,j%2?field:pale);
      for(const t of sides)f.box(s*w*.497,1.89,z+t*.38,.033,.066,.068,edge);
    }
    f.box(s*w*.356,1.51,front+.62,.23,.13,.095,"cream");
  }
  hatch(f,-.60,deck-.094,-2.21,.265);vision(f,-.61,deck+.053,-2.54);
  grating(f,.63,deck-.046,-1.85,.73,.73,7);
  if(amb){
    panelBody(f,w*.905,-1.23,back-.03,deck-.13,2.87,2.95,.54,.12,field);
    for(const s of sides)medicalSign(f,s,w*.454,2.53,1.16,.75);
    for(const z of [.37,2.34])f.box(0,2.94,z,.77,.10,.63,pale);
    doors(f,w,back,1.10,2.85);
    dutchTint(f,{[field]:0xb1a680,[pale]:0xc5b79a});
  }else{
    panelBody(f,1.67,-.87,1.34,deck,2.91,2.99,.37,.18,field);
    f.box(-.73,2.68,.30,.39,.43,.86,edge);
    f.rod([0,2.64,-.82],[0,2.66,-3.27],.069,"metal",.046);
    vision(f,.51,2.97,-.19,.35);hatch(f,-.23,3.00,.36,.21);
    doors(f,w,back,1.02,2.04);
  }
}
function zuzana(f){
  const w=3.11,l=9.44;
  chassis(f,w,l,.606,[-.342,-.144,.185,.362]);
  f.box(0,1.35,.10,2.85,.42,l*.92,field);
  cab(f,1.37,-4.49,-2.88,1.30,2.57,.37,field);
  for(const s of sides){
    f.box(s*.96,1.56,-3.65,.63,.46,1.36,edge);
    const start=f.parts.length;
    panelBody(f,1.18,-1.64,2.21,1.58,3.12,3.26,.68,.19,field);
    for(const p of f.parts.slice(start))p.translate(s*.778,0,0);
    hatch(f,s*.79,3.22,1.16,.27);
    for(const z of [.04,.81])f.box(s*1.38,2.56,z,.08,.40,.54,edge);
    f.box(s*.84,1.83,3.05,1.14,.63,2.12,field);
    grating(f,s*.84,2.18,3.22,.83,1.31,10);
    f.box(s*1.20,1.30,-4.04,.25,.14,.109,"cream");
  }
  f.egg(0,2.57,-1.15,.64,.66,.79,edge);
  f.rod([0,2.58,-1.27],[0,2.65,-9.71],.102,field,.080);
  f.rod([0,2.58,-1.27],[0,2.61,-5.06],.133,edge,.113);
}
function bed(f,w,a,b,y){
  f.box(0,y,(a+b)/2,w*.94,.14,b-a,"wood");
  for(const s of sides){
    f.box(s*w*.46,y+.25,(a+b)/2,.075,.51,b-a,field);
    for(let j=0;j<5;j++)f.box(s*w*.477,y+.25,a+(b-a)*(j+.25)/5,.057,.53,.074,edge);
  }
  for(const z of [a,b])f.box(0,y+.25,z,w*.94,.51,.075,field);
}
function lorry(f,{id,size:[w,l,h]}){
  const heavy=id==="kolos";
  chassis(f,w,l,heavy?.58:.49,heavy?[-.337,-.139,.18,.355]:[-.318,.317]);
  const front=-l*.48,end=-l*(heavy?.125:.171);
  cab(f,w*.93,front,end,heavy?1.04:.96,heavy?2.70:2.78,heavy?.21:.34,field);
  for(const s of sides){
    if(heavy){
      f.box(s*w*.472,2.18,(front+end)/2,.075,.69,.085,field);
      f.box(s*w*.473,1.55,(front+end)/2,.047,.48,.027,edge);
      f.box(s*w*.471,1.76,end-.26,.055,.054,.17,"metal");
    }
    f.box(s*w*.47,.91,end-.40,.17,.09,.66,"metal");
  }
  lamps(f,w,1.35,front-.04);
  for(let j=0;j<5;j++)f.box(0,1.51+j*.067,front+.015,w*.49,.033,.096,edge);
  f.box(0,.91,front-.011,w*.96,.16,.18,edge);
  bed(f,w,end+.19,l*.46,heavy?1.43:1.22);
  canvasBody(f,w,l,h,heavy?1.43:1.22);
  if(heavy)f.rod([.92,1.72,end+.14],[.92,1.72,end+.41],.53,"rubber");
}
function scout(f,{size:[w,l]}){
  chassis(f,w,l,.49,[-.29,.30]);
  panelBody(f,w*.92,-l*.47,l*.47,.75,1.43,1.64,.42,.11,field);
  cab(f,w*.78,-l*.275,l*.317,1.42,2.09,.45,field);
  hatch(f,-.07,2.09,.40,.25);
  for(const s of sides){
    f.box(s*w*.399,1.85,.37,.055,.31,.10,field);
    f.box(s*w*.43,1.25,-.06,.105,.18,1.24,edge);
    f.box(s*w*.35,1.21,-l*.399,.22,.12,.11,"cream");
  }
  doors(f,w*.75,l*.466,.91,1.57);
}
function skot(f,{size:[w,l]}){
  chassis(f,w,l,.46,[-.349,-.168,.161,.342]);
  panelBody(f,w*.97,-l*.49,l*.477,.76,1.51,1.98,.94,.15,field);
  panelBody(f,w*.85,-.63,l*.46,1.47,1.95,1.98,.49,.11,field);
  doors(f,w,l*.477,.87,1.91);
  for(const s of sides){
    hatch(f,s*.49,1.64,-1.87,.246);
    vision(f,s*.49,1.70,-2.11,.30);
    for(const z of [.39,1.49,2.51])f.box(s*.46,1.989,z,.73,.058,.73,edge);
    f.box(s*w*.36,1.25,-l*.405,.18,.14,.10,"cream");
  }
}
export function wheeled(f,row){
  if(row.id==="praga")return commonWheeled(f,row);
  if(row.id.startsWith("tatrapan"))return tatrapan(f,row);
  if(row.id.startsWith("patria"))return patria(f,row);
  if(row.id==="zuzana")return zuzana(f);
  if(row.id==="skot")return skot(f,row);
  if(row.id==="aligator")return scout(f,row);
  return lorry(f,row);
}
