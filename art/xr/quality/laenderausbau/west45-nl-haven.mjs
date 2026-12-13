import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {danishLegacy} from "./west45-dk-hafen.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
const sides=[-1,1],metal=0x747c7b,cream=0xe2dfcf,navy=0x374959,dark=0x40484a;
export function rescueLitter(f,{size:[w,l,h]}){
  const cloth=0xda6936,strap=0x343b3c,rail=0xbfc3be;
  const stations=[[-.479,.234,.534],[-.435,.376,.688],[-.32,.434,.778],[-.14,.465,.838],[.09,.474,.836],[.268,.442,.822],[.395,.372,.765],[.455,.238,.647]];
  const cover=stations.map(([z,b,top])=>[[-b*.94,.31],[-b,.47],[-b*.79,top],[-b*.29,top+.084],[b*.30,top+.099],[b*.84,top-.024],[b,.46],[b*.94,.30]].map(([x,y])=>[w*x,h*y,l*z]));
  for(let j=1;j<cover.length;j++)for(let k=0;k<8;k++){
    const n=(k+1)%8;panel(f,[cover[j-1][k],cover[j-1][n],cover[j][n],cover[j][k]],k===7?0xb95e37:cloth);}
  panel(f,cover[0],cloth);panel(f,cover.at(-1),cloth);
  // Two runners and their short spacers are visible below the wrapped stretcher in the transfer photographs.
  for(const s of sides){
    const x=s*w*.49;seam(f,[[s*w*.228,h*.315,-l*.49],[s*w*.425,h*.314,-l*.452],[x,h*.301,-l*.37],[x,h*.30,l*.36],[s*w*.416,h*.30,l*.442],[s*w*.245,h*.305,l*.476]],.016,rail);
    seam(f,[[s*w*.373,h*.299,-l*.429],[s*w*.373,h*.068,-l*.346],[s*w*.373,h*.062,l*.336],[s*w*.373,h*.297,l*.426]],.013,rail);
    for(const z of [-.267,-.106,.083,.251])f.rod([s*w*.373,h*.064,z*l],[x,h*.312,z*l],.011,rail);
    for(const z of [-.30,-.077,.151,.337]){
      const x=s*w*(z>.3?.406:.455);
      const loop=Array.from({length:13},(_,j)=>[x,h*(.353+.266*Math.sin(j*Math.PI/12)),l*z+.051*Math.cos(j*Math.PI/12)]);
      seam(f,loop,.007,strap);}
  }
  const foot=-l*.494;
  seam(f,[[-w*.234,h*.31,foot],[-w*.282,h*.594,foot],[ -w*.232,h*.91,foot+.024],[w*.232,h*.91,foot+.024],[w*.282,h*.594,foot],[w*.234,h*.31,foot]],.016,rail);
  f.rod([-w*.237,h*.31,l*.475],[w*.237,h*.31,l*.475],.016,rail);
  for(const [z,b,hi] of [[-.23,.452,.838],[0,.483,.894],[.239,.458,.854]]){
    const pts=[[-w*(b+.01),h*.267,z*l],[-w*(b+.018),h*.513,z*l],[-w*b*.79,h*hi,z*l],[-w*b*.29,h*(hi+.092),z*l],[w*b*.30,h*(hi+.108),z*l],[w*b*.84,h*(hi-.018),z*l],[w*(b+.018),h*.505,z*l],[w*(b+.01),h*.267,z*l]];
    for(let j=1;j<pts.length;j++){const a=pts[j-1],b=pts[j],shift=p=>[p[0],p[1],p[2]+.055];panel(f,[a,b,shift(b),shift(a)],strap);}
    f.box(-w*.158,h*(hi+.104),z*l+.027,.053,.023,.065,0xa4a8a2);}
}
export function workwear(f,{id}){
  if(id==="crew"){danishLegacy(f,{id:"crew"});return;}
  const rescue=id==="knrm",deck=id==="deck",guard=id==="koninklijke-marechaussee",pilot=id==="luftwaffe";
  figure(f,{family:pilot?"pilot":"engineer",headwear:pilot?"standard":"bare"});
  f.parts=f.parts.filter(p=>p.userData.joint!=="torso");
  const cloth=pilot?0x687155:rescue?0xc15242:guard?0x333c4b:deck?0x405974:0x353e44;
  dutchTint(f,{[0x818368]:cloth,[0x55604c]:cloth,[0xd3c6ac]:0x495252,[0x3d483e]:cloth,[0xc0ac83]:0xbd9978});
  function jacket(rows,c){f.hull(rows,c,14);f.parts.at(-1).rotateX(-Math.PI/2);}
  jacket([[.904,.19,0,.142],[1.06,.217,0,.149],[1.32,.241,0,.157],[1.409,.142,0,.109]],cloth);
  if(guard){f.egg(0,1.695,0,.287,.108,.245,0x3d5875);f.egg(-.033,1.713,.003,.256,.085,.262,0x3d5875);
    jacket([[1.252,.237,0,.158],[1.269,.239,0,.158]],cream);
    for(const s of sides){f.box(s*.259,1.242,-.022,.129,.026,.14,cream,0,0,s*.19);f.box(s*.104,1.189,-.145,.119,.084,.032,cloth);}return;}
  if(rescue||deck){f.egg(0,1.69,.003,.305,.164,.282,rescue?cream:0x4379a0);f.egg(0,1.658,-.033,.32,.047,.308,rescue?cream:0x4379a0);}
  if(pilot){for(const s of sides){f.egg(s*.132,1.598,-.012,.089,.141,.135,dark);
    f.box(s*.105,1.23,-.143,.135,.267,.076,0x5b6454);seam(f,[[s*.11,1.403,-.083],[s*.149,1.245,-.192],[s*.104,1.015,-.155]],.025,0x495349);}return;}
  if(rescue){for(const part of f.parts){part.computeBoundingBox();if(part.boundingBox.max.y<.983)dutchTint({parts:[part]},{[cloth]:0x46494b});}}
  if(rescue||deck){for(const s of sides){
    const high=rescue?0xcbd346:0x334458;
    f.rod([s*.222,1.333,.006],[s*.272,1.166,.002],.088,high,.067);
    f.egg(s*.108,1.235,-.133,.141,.343,.113,deck?0x303d48:0xbb4840);
    f.box(s*.115,1.285,-.191,.089,.055,.016,rescue?cream:0xdcc447);
    if(rescue){f.egg(s*.251,1.261,-.017,.176,.186,.180,high);f.egg(s*.286,1.106,-.011,.15,.129,.153,high);}
    if(rescue)seam(f,[[s*.133,1.404,.058],[s*.157,1.421,-.052],[s*.151,1.35,-.161],[s*.125,1.045,-.196]],.032,0x383e40);}
    f.box(0,.999,-.035,.414,.067,.27,dark);return;}
  f.rod([.115,1.255,-.152],[.115,1.37,-.15],.036,dark);
}
export function cabinet(f,{size:[w,l,h]}){
  const col=0x3c6b91;f.box(0,h*.512,0,w*.907,h*.784,l*.891,col);f.box(0,h*.918,0,w*.967,h*.067,l*.976,dark);
  for(let j=0;j<8;j++){const y=h*(.208+.084*j);
    f.box(0,y,-l*.457,w*.838,h*.068,.053,0x456f93);f.box(0,y+h*.028,-l*.491,w*.754,.020,.038,metal);}
  for(const s of sides){for(const z of [-.327,.327])f.wheel(s*w*.414,h*.089,l*z,h*.089,.064);
    f.box(s*w*.47,h*.903,.049,.034,.035,l*.819,metal);}
}
export function pump(f,{size:[w,l,h]}){
  const o=0xc6703c;f.box(0,h*.295,0,w*.919,h*.166,l*.964,o);f.box(0,h*.635,.022*l,w*.887,h*.539,l*.887,o);
  f.box(0,h*.925,l*.019,w*.922,h*.060,l*.917,o);for(const s of sides){f.wheel(s*w*.437,h*.172,l*.186,h*.17,.136);
    f.box(s*w*.455,h*.629,l*.13,.029,h*.443,l*.46,0xbc6539);for(let j=0;j<7;j++)f.box(s*w*.477,h*(.482+j*.048),l*.332,.028,.020,l*.151,dark);
    f.rod([s*w*.321,h*.292,-l*.413],[0,h*.25,-l*.517],.048,metal);}
  f.rod([0,h*.30,-l*.448],[0,h*.30,-l*.513],.142,metal);
  f.rod([0,h*.891,.38*l],[0,h*.993,.38*l],.076,dark);
}
export function buoy(f,{size:[w,horiz,h]}){
  const blk=0x343c3d,yellow=0xd5af53;
  function drum(a,b,ra,rb,col){f.rod([0,h*a,0],[0,h*b,0],w*ra,col,w*rb);}
  drum(.0,.184,.256,.44,yellow);drum(.183,.343,.44,.467,blk);drum(.341,.484,.467,.410,blk);
  drum(.482,.636,.41,.165,yellow);drum(.632,.69,.171,.126,yellow);drum(.688,.802,.055,.051,blk);
  drum(.792,.88,.117,.019,blk);drum(.909,.994,.019,.117,blk);
}
export function gpu(f,{size:[w,l,h]}){
  const white=0xd9dacf,blue=0x477a95;
  f.box(0,h*.385,0,w*.922,h*.320,l*.926,dark);
  f.hull([[-l*.448,w*.345,h*.594,h*.290],[-l*.351,w*.451,h*.618,h*.313],[l*.354,w*.451,h*.618,h*.313],[l*.459,w*.357,h*.576,h*.261]],blue,8);
  for(const s of sides){for(const a of [-.29,.301])f.wheel(s*w*.416,h*.162,a*l,h*.162,.135);
    f.box(s*w*.432,h*.71,0,.047,h*.268,l*.604,white);
    f.box(s*w*.461,h*.485,l*.022,.044,h*.129,l*.556,0x414b4d);
    for(const zz of [-.23,.24])f.box(s*w*.45,h*.711,zz*l,.026,.09,.046,metal);}
  seam(f,[[-w*.34,h*.60,-l*.425],[-w*.36,h*.31,-l*.459],[-w*.309,h*.084,-l*.478],[w*.034,h*.04,-l*.477],[w*.24,h*.072,-l*.463],[w*.344,h*.269,-l*.442],[w*.351,h*.436,-l*.419]],.042,0xe5b73c);
}
export function capstan(f,{size:[w,l,h]}){
  const green=0x496c56;f.box(0,.069,0,w*.92,.138,l*.9,metal);f.box(0,h*.39,0,w*.279,h*.66,l*.28,green);
  for(const s of sides)for(const t of sides)f.rod([s*w*.38,.105,t*l*.32],[s*w*.111,h*.62,t*l*.105],.042,green);
  f.rod([0,h*.64,0],[0,h*.805,0],w*.27,green,w*.22);f.rod([0,h*.804,0],[0,h*.909,0],w*.163,green);
  f.rod([0,h*.898,0],[0,h*.974,0],w*.22,green);f.rod([0,h*.970,0],[0,h*.99,0],w*.192,0xb95443);
  f.rod([-w*.486,h*.846,0],[w*.487,h*.846,0],.037,cream);
}

