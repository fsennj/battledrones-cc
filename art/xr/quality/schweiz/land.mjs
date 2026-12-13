import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {chassis,cab,lamps,wolf} from "../bundeswehr/land.mjs";
import {seam,panel} from "../bundesheer/modelloberflaechen.mjs";

export const green=0x626d55;
const edge=0x424d43,light=0x788268,sides=[-1,1];
function hatch(f,x,y,z,r){
  f.rod([x,y-.035,z],[x,y+.059,z],r,edge);
  f.rod([x,y+.056,z],[x,y+.091,z],r*.926,green);
  seam(f,[[x-.077,y+.089,z],[x-.077,y+.14,z],[x+.077,y+.14,z],[x+.077,y+.089,z]],.016,"metal");
}
function periscope(f,x,y,z,w){
  f.box(x,y+.077,z,w,.16,.19,light);f.box(x,y+.092,z-.104,w*.79,.073,.025,"glass");
}
function rear(f,w,y,z,h){
  f.box(0,y,z,w*.715,h,.088,edge);f.box(0,y,z+.056,w*.682,h-.086,.046,green);
  f.box(-w*.093,y,z+.095,w*.291,h*.81,.036,edge);f.box(-w*.093,y,z+.12,w*.26,h*.76,.024,green);
  for(const s of sides){f.box(s*w*.293,y-h*.431,z+.12,.21,.089,.094,"metal");f.box(s*w*.41,y+.37*h,z,.15,.087,.089,"red");}
}
function glacis(f,w,z0,inset,base,top){
  const on=(x,t)=>[x,base+(top-base)*t+.012,z0+inset*t-.021];
  const lid=[on(-w*.29,.17),on(w*.29,.17),on(w*.25,.77),on(-w*.25,.77)];
  panel(f,lid,light);seam(f,[...lid,lid[0]],.018,edge);
  for(const s of sides){
    const [x,y,z]=on(s*w*.352,.77);
    f.box(x,y,z,.234,.166,.13,edge);f.box(x,y,z-.081,.167,.099,.038,"cream");
    seam(f,[[x-.14,y-.056,z-.08],[x-.14,y+.128,z-.08],[x+.14,y+.128,z-.08],[x+.14,y-.056,z-.08]],.017,"metal");
  }
}
function blade(f,w,y,z){
  const v=[[0,y-.27,z-.18],[0,y+.35,z+.05],[w*.49,y+.31,z+.15],[w*.49,y-.25,z-.085]];
  for(const s of sides){
    const pts=v.map(([x,y,z])=>[s*x,y,z]);panel(f,pts,green);seam(f,pts.slice(1,3),.044,edge);
    f.rod([s*w*.25,y-.055,z+.12],[s*w*.30,y+.14,z+.96],.095,"metal");
    f.rod([0,y-.26,z-.175],[s*w*.49,y-.25,z-.085],.067,"metal");
  }
}
export function tracked(f,{id,size:[w,total,h]}){
  const tank=id==="leo",recovery=id==="buffel",cv=id==="cv90";
  const l=tank?7.88:recovery?8.02:total,deck=tank?1.46:recovery?1.55:cv?1.87:1.76;
  const z0=-l*.478,z1=l*.472,inset=l*(tank?.13:.119);
  running(f,w*.96,l*.91,0,cv?.337:id==="spz"?.32:.375,id==="spz"?5:7);
  panelBody(f,w*.957,z0,z1,.60,deck,deck+.055,inset,.084,green);
  glacis(f,w,z0,inset,.60,deck);
  for(const s of sides){
    const n=tank||cv||recovery?7:5;
    for(let i=0;i<n;i++){
      const z=l*((i+.52)/n-.5)*.89,d=l*.862/n;
      f.box(s*w*.465,deck*.782,z,.145,deck*.34,d,green);
      for(const k of sides)f.box(s*w*.485,deck*.878,z+k*d*.33,.043,.048,.073,"metal");
    }
    for(let i=0;i<8;i++)f.box(s*w*.257,deck+.054,l*.291+i*.081,w*.278,.030,.043,edge);
  }
  hatch(f,(tank?1:-1)*w*.219,deck-.011,-l*.257,.245);periscope(f,(tank?1:-1)*w*.219,deck,-l*.29,.31);
  if(recovery){
    const start=f.parts.length;
    panelBody(f,w*.60,-l*.30,l*.18,deck-.028,h-.30,h-.27,.33,.13,green);
    f.parts[start].translate(-w*.139,0,0);hatch(f,-w*.19,h-.30,-.36,.265);
    for(let j=0;j<3;j++)periscope(f,-w*.30+j*.20,h-.37,-l*.215,.14);
    const x=w*.29;
    f.rod([x,deck,-.84],[x,2.15,-.84],.36,edge);
    f.box(x,2.26,.53,.44,.45,3.59,green,-.058);
    f.box(x,2.36,l*.292,.33,.31,1.76,light,-.058);f.rod([x,2.31,2.85],[x,2.00,3.01],.073,"metal");
    blade(f,w*.98,.66,z0-.43);return;
  }
  const tw=w*(tank?.81:cv?.61:.35),d=l*(tank?.42:cv?.30:.23),tz=tank?.06:cv?.23:-.49,tx=id==="spz"?-.29:0,base=deck+.08,top=h-.21;
  f.rod([tx,deck-.008,tz],[tx,base,tz],tw*.399,edge);
  const i=f.parts.length;
  panelBody(f,tw,tz-d*.5,tz+d*.5,base,top-.10,top,tank?.18:.29,.10,green);f.parts[i].translate(tx,0,0);
  const y=base+(top-base)*.51,end=tank?-(total-l*.48):cv?-l*.51:-l*.37;
  f.egg(tx,y,tz-d*.48,tw*.33,(top-base)*.63,.45,light);
  f.rod([tx,y,tz-d*.50],[tx,y+.023,end],tank?.104:.061,edge,tank?.081:.041);
  if(tank||cv)f.rod([tx,y,tz-d*.51],[tx,y+.01,(end+tz-d*.50)/2],tank?.141:.079,green);
  hatch(f,tx-tw*.211,top-.034,tz+.12,tw*.12);periscope(f,tx+tw*.211,top-.035,tz-.16,tw*.17);
  if(tank){
    for(const s of sides){
      f.box(s*tw*.49,top-.31,tz+d*.14,.28,.44,d*.59,light);
      for(let k=0;k<3;k++)f.box(s*(tw*.49+.147),top-.28,tz+d*(-.045+k*.157),.032,.17,.041,edge);
    }
    f.box(0,top-.26,tz+d*.53,tw*.88,.44,.40,green);
  }else{rear(f,w,1.21,z1,1.16);hatch(f,.44,deck+.052,l*.293,.265);}
}
function piranha(f,{id,size:[w,l,h]}){
  const med=id==="san",cmd=id==="fuehrung",eng=id==="sappeur",deck=eng?2.02:1.83;
  const front=-l*(eng?.439:.486),end=l*.469;
  chassis(f,w,l,eng?.569:.486,med?[-.315,.088,.338]:[-.313,-.105,.13,.342]);
  panelBody(f,w*.953,front,end,.78,deck,deck+.083,l*.145,.09,green);glacis(f,w,front,l*.145,.78,deck);
  for(const s of sides){
    f.box(s*w*.468,1.19,0,.12,.19,l*.84,edge);
    for(let i=0;i<4;i++){
      const z=l*(-.224+i*.168),x=s*w*.471;
      f.box(x,1.53,z,.088,.39,l*.14,light);
      seam(f,[[x,1.78,z-.19],[x+s*.067,1.79,z-.19],[x+s*.067,1.79,z+.19],[x,1.78,z+.19]],.026,"metal");
    }
  }
  hatch(f,-w*.211,deck-.014,-l*.25,.247);periscope(f,-w*.211,deck,-l*.29,.298);
  if(med||cmd){
    panelBody(f,w*.897,-l*.13,end,deck-.068,h-.20,h-.17,.35,.061,green);
    for(const s of sides){
      if(med){
        const x=s*w*.454;f.box(x,2.20,l*.168,.048,.69,.70,"white");
        f.box(x+s*.033,2.20,l*.168,.025,.49,.152,"red");f.box(x+s*.034,2.20,l*.168,.026,.15,.49,"red");
      }else{
        f.box(s*w*.258,h-.134,l*.22,.58,.21,1.09,edge);
        for(const z of [.02,.30])f.rod([s*w*.37,h-.17,z*l],[s*w*.37,h+.10,z*l],.045,"metal",.022);
      }
    }
  }else{
    hatch(f,-.39,deck+.07,l*.20,.31);hatch(f,.39,deck+.07,l*.30,.31);
    const top=eng?deck+.32:deck+.41;
    f.rod([.08,deck+.008,-.37],[.08,top,-.37],eng?.30:.42,green,eng?.25:.345);
    f.box(.08,top+.055,-.37,.51,.15,.48,light);periscope(f,-.06,top+.08,-.45,.16);
    if(eng){
      blade(f,w,.69,-l*.521);
      const x=w*.299;
      f.rod([x,deck,-.58],[x,deck+.37,-.58],.28,edge);
      f.rod([x,deck+.34,-.58],[x,h-.29,1.44],.15,green,.12);
      f.rod([x,h-.29,1.44],[x+.10,deck+.43,2.70],.117,light,.095);
      f.rod([x-.10,deck+.26,-.39],[x-.10,h-.35,1.32],.057,"metal");
      f.box(x+.09,deck+.29,2.75,.45,.32,.43,edge,-.24);
    }else{
      f.box(.22,top+.13,-.53,.17,.16,.29,edge);
      f.rod([.22,top+.15,-.62],[.22,top+.16,-1.21],.038,edge);
    }
  }
  rear(f,w,(med||cmd)?1.66:1.34,end+.01,(cmd||med)?1.68:1.09);
}
function touring(f,row){
  if(row.id==="puch")return wolf(f,row);
  const {id,size:[w,l,h]}=row,arm=id==="eagle",r=arm?.485:.377,roof=h-.14;
  chassis(f,w,l,r,[-.31,.30]);
  panelBody(f,w*.88,-l*.46,l*.445,r*1.68,h*.52,h*.56,.079,.043,green);
  panelBody(f,w*(arm?.79:.77),-l*.455,-l*.185,h*.43,h*.549,h*.601,.07,.04,green);
  cab(f,w*.88,-l*.213,l*.192,h*.44,roof,arm?.26:.195,green);
  panelBody(f,w*.872,l*.17,l*.455,h*.49,arm?roof-.19:roof,arm?roof-.22:roof,.026,.03,green);
  for(const s of sides){
    const x=s*w*.449;
    for(const z of [-.080,.102]){
      f.box(x,h*.730,z*l,.079,h*.41,l*.165,green);
      f.box(x+s*.047,h*.775,z*l,.045,h*.217,l*.138,"frame");f.box(x+s*.074,h*.775,z*l,.024,h*.166,l*.119,"glass");
      f.box(x+s*.061,h*.614,l*(z+.053),.039,.056,.139,edge);
    }
    if(!arm){f.box(x,h*.771,l*.319,.061,h*.226,l*.190,"frame");f.box(x+s*.038,h*.773,l*.319,.030,h*.178,l*.170,"glass");}
    f.box(s*w*.45,h*.336,0,.21,.09,l*.44,"metal");
  }
  f.box(0,h*.478,-l*.461,w*.48,h*.12,.09,edge);
  for(let i=0;i<4;i++)f.box(0,h*(.443+i*.024),-l*.47,w*.44,.020,.029,light);
  lamps(f,w,h*.501,-l*.467);f.box(0,h*.348,-l*.473,w*.93,.15,.18,edge);
  if(arm){
    f.box(0,roof+.07,l*.23,.78,.14,.57,edge);hatch(f,0,roof+.039,-.10,.25);
    for(const s of sides){
      for(const z of [-l*.31,l*.30]){
        f.box(s*w*.432,r*1.96,z,w*.195,.14,r*1.76,light);
        f.box(s*w*.442,r*1.76,z-r*.82,w*.178,r*.52,.10,green,-.37);
      }
      f.box(s*w*.398,1.26,l*.273,.21,.42,.77,light);
      for(const j of [-.23,.23])f.box(s*w*.448,1.38,l*.273+j,.027,.12,.059,edge);
    }
    seam(f,[[-w*.365,h*.382,-l*.485],[-w*.345,h*.571,-l*.485],[w*.345,h*.571,-l*.485],[w*.365,h*.382,-l*.485]],.042,edge);
  }
  else{f.rod([.19,1.19,l*.449],[.19,1.19,l*.501],.345,"rubber");f.rod([.19,1.19,l*.498],[.19,1.19,l*.508],.231,green);}
}
function lorry(f,{id,size:[w,l,h]}){
  const duro=id==="duro",big=id==="saurer10",r=duro?.436:.55,deck=duro?1.06:1.32,ink=duro?green:0x60685b;
  chassis(f,w,l,r,big?[-.323,.169,.350]:[-.299,.306]);
  const front=-l*.472,back=-l*(duro?.171:.196),roof=h*(duro?.881:.877);
  cab(f,w*(duro?.854:.925),front,back,duro?.83:1.04,roof,duro?.35:.154,ink);
  f.box(0,deck+.06,front+.037,w*(duro?.48:.68),duro?.31:.43,.16,edge);
  for(let i=0;i<(duro?4:6);i++)f.box(0,deck-.064+i*.053,front-.054,w*(duro?.44:.65),.023,.032,ink);
  lamps(f,w,deck+.045,front-.038);f.box(0,deck-.29,front-.062,w*.946,.17,.216,edge);
  const near=back+.12,end=l*.464,d=end-near,mid=(near+end)*.5;
  f.box(0,deck,mid,w*.94,.17,d,edge);f.box(0,deck+.10,mid,w*.88,.042,d-.06,0x897d67);
  for(const s of sides){
    f.box(s*w*.450,deck+.33,mid,.083,.45,d,ink);
    for(let i=0;i<7;i++)f.box(s*w*.472,deck+(big?.49:.32),near+d*(i+.24)/7,.038,big?.78:.48,.069,light);
    for(let i=0;i<2;i++)f.box(s*w*.42,deck-.63+i*.22,back-.20,.22,.061,.46,"metal");
    const x=s*w*(duro?.431:.464);
    f.box(x,roof-.78,back-.27,.053,.062,.17,edge);
    seam(f,[[x,roof-.51,back-.139],[x,deck-.04,back-.139],[x,deck-.04,front+.32]],.016,edge);
  }
  f.box(0,deck+.33,end,w*.92,.45,.083,ink);
  canvasBody(f,w,l,h,deck);
}
export function wheeled(f,row){
  if(["piranha","fuehrung","sappeur","san"].includes(row.id))return piranha(f,row);
  if(["puch","eagle","g300"].includes(row.id))return touring(f,row);
  return lorry(f,row);
}
