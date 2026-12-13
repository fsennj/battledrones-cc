import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {wheel,red,metal,graphite,sides,yellow} from "./fahrgestell.mjs";

function loop(f,x,y,z,r,t,col,axis){
  f.part(new TorusGeometry(r,t,7,32),col,x,y,z,axis==="y"?Math.PI/2:0,axis==="x"?Math.PI/2:0);
}
function reel(f){
  const r=.27,z=.08;
  for(const s of sides){
    wheel(f,s*.39,r,z,r,.11);
    seam(f,[[s*.321,.07,-.47],[s*.321,.52,z],[s*.321,1.01,.44],[s*.321,1.01,.59]],.030,red);
    loop(f,s*.282,.54,z,.32,.018,metal,"x");
    for(let j=0;j<8;j++){
      const a=Math.PI*j/4;
      f.rod([s*.283,.54,z],[s*.283,.54+.318*Math.cos(a),z+.318*Math.sin(a)],.010,metal);
    }
  }
  f.rod([-.34,.54,z],[.34,.54,z],.095,graphite);
  for(let j=0;j<12;j++)loop(f,-.247+j*.045,.54,z,.236,.025,0x993d35,"x");
  seam(f,[[-.23,.34,-.043],[-.26,.22,-.18],[-.18,.12,-.34],[.03,.092,-.45]],.025,0x993d35);
  f.rod([0,.09,-.444],[.11,.09,-.49],.046,metal);
  f.rod([-.34,1.01,.59],[.34,1.01,.59],.035,graphite);
}
function pump(f){
  for(const s of sides){
    seam(f,[[s*.34,.13,-.49],[s*.34,.13,.48],[s*.34,.60,.48],[s*.34,.60,-.49],[s*.34,.13,-.49]],.031,metal);
    for(const z of [-.36,.35])f.box(s*.29,.066,z,.14,.079,.16,graphite);
  }
  f.box(0,.20,.022,.61,.101,.67,graphite);
  f.box(0,.48,.14,.48,.43,.48,red);
  for(let j=0;j<6;j++)f.box(0,.35+j*.053,.387,.35,.022,.031,graphite);
  f.egg(0,.39,-.155,.54,.43,.40,metal);
  f.rod([0,.403,-.19],[0,.403,-.53],.119,metal);
  f.rod([0,.403,-.527],[0,.403,-.541],.089,graphite);
  for(const s of sides){
    f.rod([s*.084,.46,-.11],[s*.265,.681,-.13],.063,metal);
    f.rod([s*.24,.66,-.13],[s*.31,.74,-.13],.084,red);
  }
  f.box(0,.72,.10,.29,.13,.27,0xbfc3bc);
}
function foxPump(f){
  const dark=0x353a3b;
  f.box(0,.21,.03,.51,.32,.70,dark);
  for(const side of sides){
    const x=side*.296;
    seam(f,[[x,.045,-.39],[x,.045,.39],[x,.24,.40],[x,.27,.30]],.025,dark);
    for(const z of [-.21,.20])f.rod([x,.28,z-.12],[x,.28,z+.12],.022,graphite);
    // The cowling stops above the base, with a visible cut-out in its side apron.
    panel(f,[[x,.38,-.13],[x,.39,-.025],[x,.51,-.025],[x,.51,.11],[x,.37,.11],[x,.37,.38],[x,.70,.38],[x,.73,-.13]],red);
    panel(f,[[x,.73,-.13],[x,.70,.38],[side*.24,.79,.33],[side*.24,.82,-.10]],red);
    panel(f,[[x,.38,-.13],[side*.22,.54,-.25],[side*.24,.82,-.10],[x,.73,-.13]],red);
    f.rod([side*.12,.46,-.19],[side*.23,.54,-.27],.069,metal);
    loop(f,side*.23,.54,-.275,.057,.010,graphite);
    f.rod([side*.18,.58,-.22],[side*.18,.71,-.22],.012,metal);
    loop(f,side*.18,.72,-.22,.032,.007,dark,"y");
  }
  panel(f,[[-.24,.82,-.10],[.24,.82,-.10],[.24,.79,.33],[-.24,.79,.33]],red);
  panel(f,[[-.296,.37,.38],[.296,.37,.38],[.296,.70,.38],[.24,.79,.33],[-.24,.79,.33],[-.296,.70,.38]],red);
  f.egg(0,.40,-.18,.42,.38,.31,graphite);
  f.rod([0,.366,-.26],[0,.366,-.43],.115,metal);
  f.rod([0,.366,-.427],[0,.366,-.438],.089,dark);
  loop(f,0,.366,-.439,.107,.011,metal);
  f.box(0,.69,-.21,.17,.11,.045,dark,-.30);
}
function fan(f,wheeled=false){
  const y=.385;
  for(const s of sides){
    seam(f,[[s*.25,.047,-.258],[s*.25,.047,.231],[s*.25,.43,.07],[s*.25,.047,-.258]],.023,red);
    f.rod([s*.267,y,.059],[s*.315,y,.059],.046,metal);
  }
  loop(f,0,y,-.037,.30,.039,red);
  loop(f,0,y,.096,.30,.023,graphite);
  for(let j=0;j<7;j++){
    const a=j*Math.PI*2/7;
    panel(f,[[.045,.02,.028],[.225,.111,.056],[.287,.015,.032],[.159,-.056,.013],[.046,-.02,.022]],graphite);
    f.parts.at(-1).rotateZ(a).translate(0,y,0);
  }
  for(const r of [.081,.155,.226,.277])loop(f,0,y,-.067,r,.006,metal);
  for(let j=0;j<5;j++){
    const a=j*Math.PI/5;f.rod([-.294*Math.cos(a),y-.294*Math.sin(a),-.064],[.294*Math.cos(a),y+.294*Math.sin(a),-.064],.005,metal);
  }
  f.rod([0,y,-.085],[0,y,.17],.060,graphite);
  f.box(0,.224,.208,.289,.189,.117,0x4b5b64);
  if(wheeled)for(const s of sides){
    wheel(f,s*.279,.101,.199,.101,.059);
    seam(f,[[s*.29,.047,-.25],[s*.29,.67,-.21],[s*.29,.73,-.15],[s*.29,.73,.16],[s*.29,.16,.20]],.019,graphite);
  }
}
function tower(f,paired=false){
  for(const s of sides){
    wheel(f,s*.62,.257,.16,.257,.141);
    f.rod([s*.53,.34,-.56],[0,.35,-1.49],.052,metal);
    f.rod([s*.54,.52,.74],[s*.64,.08,.81],.029,metal);
    f.box(s*.64,.051,.81,.15,.045,.16,graphite);
  }
  f.box(0,.66,.075,1.10,.60,1.55,0xdab84d);
  for(let j=0;j<9;j++)f.box(.556,.63,-.39+j*.095,.026,.20,.045,graphite);
  f.rod([0,.88,.27],[0,1.94,.27],.073,metal,.045);
  f.box(0,1.85,.27,1.03,.073,.08,graphite);
  for(const x of paired?[-.23,.23]:[-.39,-.13,.13,.39]){
    for(const y of paired?[1.77,2.12]:[2.02]){
      f.box(x,y,.25,.234,.237,.124,graphite,-.20);
      f.box(x,y+.01,.179,.195,.186,.033,"cream",-.20);
    }
  }
  loop(f,0,.36,-1.52,.059,.019,metal,"y");
}
function skip(f){
  const z0=-1.94,z1=1.98,bottom=.28;
  f.box(0,bottom,.06,1.99,.17,z1-z0,graphite);
  for(const s of sides){
    panel(f,[[s*.92,bottom,z0],[s*.92,bottom,z1],[s*1.09,.96,z1],[s*1.09,1.26,z0]],red);
    f.rod([s*1.09,1.26,z0],[s*1.09,.96,z1],.047,red);
    for(const z of [-1.50,-.48,.57,1.56])f.rod([s*.94,.30,z],[s*1.10,1.11-.075*z,z],.043,metal);
    f.rod([s*.71,.18,z1-.22],[s*.94,.18,z1-.22],.15,graphite);
  }
  f.box(0,.77,z0,2.05,.97,.105,red);
  seam(f,[[-.34,.50,z0-.10],[-.34,1.44,z0-.10],[.34,1.44,z0-.10],[.34,.50,z0-.10]],.064,metal);
  f.box(0,.59,z1,1.99,.59,.104,red);
}
function litter(f){
  loop(f,0,.261,0,.236,.025,graphite,"x");
  loop(f,0,.261,0,.212,.011,metal,"x");
  f.rod([-.075,.261,0],[.075,.261,0],.036,metal);
  for(let spoke=0;spoke<18;spoke++){
    const angle=2*Math.PI*spoke/18;
    f.rod([(spoke%2===0?1:-1)*.044,.261,0],[0,.261+.210*Math.cos(angle),.210*Math.sin(angle)],.007,metal);
  }
  for(const s of sides){
    f.rod([s*.078,.263,0],[s*.27,.638,.24],.029,metal);
    seam(f,[[s*.25,.77,-1.036],[s*.25,.71,-.78],[s*.31,.682,-.65],[s*.31,.682,.59],[s*.24,.75,.83],[s*.24,.79,1.033]],.031,red);
    for(const end of sides){
      f.rod([s*.24,.77,end*1.03],[s*.27,1.00,end*1.34],.023,red);
      seam(f,[[s*.27,1.00,end*1.34],[s*.34,1.04,end*1.41],[s*.35,1.11,end*1.48],[s*.27,1.14,end*1.52],[s*.22,1.09,end*1.45],[s*.27,1.00,end*1.34]],.017,red);
    }
  }
  const bed=[[-.19,-1],[-.255,-.65],[-.265,-.36],[-.25,.46],[-.19,1],[.19,1],[.25,.46],[.265,-.36],[.255,-.65],[.19,-1]];
  f.slab(bed,.699,.035,0x485051);
  for(const z of [-.67,-.28,.18,.61])f.box(0,.733,z,.48,.022,.052,graphite);
}
function sled(f){
  const sections=[[-1.10,.19,.37],[-.84,.26,.15],[-.52,.28,.08],[.52,.28,.08],[.84,.26,.15],[1.10,.19,.37]];
  for(const s of sides){
    for(let j=1;j<sections.length;j++){
      const [az,aw,ay]=sections[j-1],[bz,bw,by]=sections[j];
      const a=[s*aw*.76,ay,az],b=[s*bw*.76,by,bz];
      panel(f,[a,b,[0,by,bz],[0,ay,az]],metal);
      panel(f,[a,b,[s*bw,by+.15,bz],[s*aw,ay+.15,az]],metal);
      f.rod([s*aw*.72,ay-.04,az],[s*bw*.72,by-.04,bz],.022,graphite);
    }
    for(const end of sides){
      f.rod([s*.18,.34,end*.98],[s*.25,.92,end*2.47],.023,red);
      loop(f,s*.25,.93,end*2.50,.073,.015,red,"x");
    }
  }
  for(const z of [-.66,-.22,.22,.66])seam(f,[[-.255,.255,z],[-.12,.15,z],[.12,.15,z],[.255,.255,z]],.021,graphite);
}
function ropeKit(f,upright=false){
  const x=-.17;
  if(upright){
    const radius=.151;
    for(let i=0;i<16;i++){
      const point=(step,y,r)=>[x+r*Math.cos(step*Math.PI/8),y,r*Math.sin(step*Math.PI/8)];
      panel(f,[point(i,.017,radius),point(i+1,.017,radius),point(i+1,.36,radius),point(i,.36,radius)],i%4===0?graphite:0x374041);
    }
    loop(f,x,.36,0,radius,.012,graphite,"y");
    for(const s of sides)seam(f,[[x+s*.096,.34,-.099],[x+s*.096,.44,-.082],[x+s*.096,.47,0],[x+s*.096,.44,.082],[x+s*.096,.34,.099]],.013,metal);
  }else{
    f.hull([[-.24,.12,.196,.14],[-.13,.168,.213,.18],[.16,.162,.215,.18],[.23,.12,.20,.14]],red,12);
    f.parts.at(-1).translate(x,0,0);
    loop(f,x,.345,-.023,.129,.019,graphite,"y");
  }
  for(let j=0;j<5;j++)loop(f,.143,.039+j*.028,.035,.134,.015,0xc39b55,"y");
  f.egg(.172,.099,-.176,.24,.187,.228,0xd8c984);
  for(const z of [.109,.164]){loop(f,-.016,.041,z,.047,.008,metal,"y");f.parts.at(-1).scale(.70,1,1);}
}
function bags(f){
  for(let tier=0;tier<4;tier++)for(let row=0;row<(tier<2?3:2);row++){
    for(let j=0;j<6-(tier%2);j++){
      const x=(j-2.5+(tier%2)*.5)*.577+((row%2)-.5)*.065,z=(row-(tier<2?1:.5))*.30,y=.103+tier*.154;
      const col=[0xa2946e,0xb1a07c,0x958966][(j+row+tier)%3];
      f.egg(x,y,z,.635,.218,.377,col);
      f.rod([x-.229,y+.025,z-.111],[x-.229,y+.025,z+.111],.010,0x897e66);
    }
  }
}
function tent(f){
  const ink=0xe3dfc9,frame=0x797f79,d=6.55;
  for(const z of [-d/2,-1.09,1.09,d/2]){
    seam(f,[[-2.39,.07,z],[-2.39,1.99,z],[-1.71,2.63,z],[0,3.12,z],[1.71,2.63,z],[2.39,1.99,z],[2.39,.07,z]],.047,frame);
  }
  for(const s of sides){
    for(const [a,b] of [[[0,3.16],[1.72,2.67]],[[1.72,2.67],[2.45,2.02]],[[2.45,2.02],[2.45,.12]]]){
      panel(f,[[s*a[0],a[1],-d/2],[s*b[0],b[1],-d/2],[s*b[0],b[1],d/2],[s*a[0],a[1],d/2]],ink);
    }
    for(const z of [-2.10,0,2.10]){
      f.box(s*2.464,1.28,z,.041,.83,1.38,frame);f.box(s*2.492,1.28,z,.019,.72,1.25,0x8ba3a3);
      f.box(s*2.505,1.28,z,.022,.72,.044,ink);
    }
    panel(f,[[s*2.41,.12,-d/2],[s*.82,1.98,-d/2],[s*.82,2.91,-d/2],[s*2.41,2.02,-d/2]],ink);
  }
  panel(f,[[-2.44,.12,d/2],[2.44,.12,d/2],[2.44,2.02,d/2],[1.72,2.67,d/2],[0,3.16,d/2],[-1.72,2.67,d/2],[-2.44,2.02,d/2]],ink);
  panel(f,[[-.84,2.05,-d/2],[.84,2.05,-d/2],[.84,2.91,-d/2],[0,3.16,-d/2],[-.84,2.91,-d/2]],ink);
}
export function equipment(f,{id,variant}){
  if(variant==="fox")return foxPump(f);
  if(variant==="portable-fan")return fan(f,true);
  if(variant==="paired-lamps")return tower(f,true);
  if(variant==="rope-bucket")return ropeKit(f,true);
  ({haspel:reel,pumpe:pump,luefter:fan,licht:tower,mulde:skip,gebirgstrage:litter,akja:sled,seilsack:ropeKit,schutzdamm:bags,zelt:tent})[id](f);
}
