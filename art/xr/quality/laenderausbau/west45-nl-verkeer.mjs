import {chassis} from "../bundeswehr/land.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {tracked} from "../schweiz/land.mjs";

const sides=[-1,1],steel=0x727a77,dark=0x41484a,glass=0x52737f,linen=0xd5c9a6;
export function express(f,{size:[w,l,h]}){
  const blue=0x34547e,cream=0xd0b676,roof=0x526078;
  const base=h*.233,top=h*.861;
  const ring=(v,s)=>v.map(([x,y,z])=>[x*w,y*h,z*l*s]);
  f.box(0,h*.236,0,w*.89,h*.12,l*.933,0x3e4649);
  f.box(0,(base+top)*.5,0,w*.925,top-base,l*.623,blue);
  f.box(0,top,0,w*.90,h*.048,l*.63,roof);
  for(const s of sides){
    const sections=[[.3,.47,.233,.861],[.365,.452,.233,.854],[.390,.439,.233,.841],[.410,.441,.235,.741],[.452,.403,.237,.727],[.476,.351,.239,.706],[.489,.221,.239,.685],[.494,.095,.239,.672]];
    const shape=sections.map(([z,half,low,high])=>[[-half,low,z],[-half,high-.043,z],[-half*.826,high,z],[half*.826,high,z],[half,high-.043,z],[half,low,z]]);
    for(let k=1;k<shape.length;k++)for(let j=0;j<shape[0].length;j++){const next=(j+1)%shape[0].length;panel(f,ring([shape[k-1][j],shape[k][j],shape[k][next],shape[k-1][next]],s),blue);}
    panel(f,ring(shape.at(-1),s),blue);
    for(const t of sides){
      const wind=ring([[t*.018,.851,.365],[t*.319,.831,.366],[t*.331,.755,.405],[t*.021,.758,.406]],s);
      panel(f,wind,glass);seam(f,[...wind,wind[0]],.029,0x638291);
      const side=ring([[t*.460,.838,.352],[t*.474,.84,.289],[t*.474,.722,.289],[t*.461,.735,.359]],s);
      panel(f,side,glass);
      seam(f,ring([[t*.469,.455,.002],[t*.468,.455,.316],[t*.424,.451,.389],[t*.409,.451,.45],[t*.352,.438,.477],[t*.227,.420,.490],[0,.365,.496]],s),.047,cream);
      f.rod([t*w*.28,h*.475,s*l*.484],[t*w*.28,h*.475,s*l*.491],.119,linen);
      f.rod([t*w*.25,h*.647,s*l*.488],[t*w*.25,h*.647,s*l*.494],.087,linen);
      f.box(t*w*.425,h*.235,s*l*.490,.20,h*.110,.225,0x9c4542);}
    f.box(0,h*.234,s*l*.486,w*.794,h*.094,.214,0x9d4642);
    for(const t of sides){const z=s*l*.274;f.box(t*w*.407,h*.177,z,.164,h*.138,l*.244,0x515958);
      for(const off of [-.078,0,.078]){f.wheel(t*w*.385,h*.107,z+l*off,h*.110,.24);f.box(t*w*.432,h*.158,z+l*off,.136,.16,.27,steel);}
      const xx=t*.39,zz=s*l*.226;seam(f,[[xx,h*.856,zz-.71],[xx,h*.927,zz],[xx,h*.855,zz+.71]],.042,steel);
      seam(f,[[xx,h*.927,zz],[xx,h*.983,zz+.433],[xx,h*.993,zz-.307]],.037,steel);}
    const zz=s*l*.226;f.rod([-w*.285,h*.985,zz+.047],[w*.285,h*.985,zz+.047],.039,steel);
    for(let k=0;k<14;k++){const x=s*w*.468,z=l*(-.249+k*.0376);f.box(x,h*.686,z,.075,.44,l*.028,0x3f5061);
      for(let j=0;j<3;j++)f.box(s*w*.483,h*.646+j*.111,z,.034,.019,l*.028,0x747d79);}}
}
export function dutchDaf(f,{size:[w,l,h]}){
  const grey=0x71766b,cloth=0x84877b,rail=0x61675d;
  chassis(f,w,l,h*.172,[-.316,.19,.367]);
  panelBody(f,w*.85,-l*.467,-l*.14,h*.219,h*.407,h*.788,l*.115,.12,grey);
  f.box(0,h*.794,-l*.207,w*.87,.093,l*.261,cloth);
  for(const s of sides){const p=[[s*.032*w,h*.771,-l*.326],[s*.349*w,h*.773,-l*.326],[s*.332*w,h*.574,-l*.369],[s*.032*w,h*.574,-l*.369]];
    panel(f,p,glass);seam(f,[...p,p[0]],.027,grey);
    f.box(s*w*.427,h*.616,-l*.218,.067,h*.258,l*.185,grey);
    f.box(s*w*.449,h*.702,-l*.205,.031,h*.116,l*.152,0x3e4844);
    f.rod([s*w*.37,h*.444,-l*.435],[s*w*.456,h*.502,-l*.304],.054,rail);
    f.wheel(s*w*.43,h*.36,-l*.067,h*.128,.178);
    f.box(s*w*.438,h*.564,l*.231,.084,h*.24,l*.49,grey);
    for(let j=0;j<6;j++)f.box(s*w*.459,h*.549,l*(.008+j*.086),.071,.452,.088,rail);}
  f.box(0,h*.403,l*.216,w*.86,.113,l*.565,rail);f.box(0,h*.756,l*.218,w*.86,h*.37,l*.561,cloth);
  f.hull([[-l*.062,w*.436,h*.892,h*.101],[l*.49,w*.436,h*.892,h*.101]],cloth,10);
  for(const s of sides)for(let k=0;k<7;k++)f.box(s*w*.435,h*.740,l*(-.039+k*.083),.045,h*.314,.053,0x686e63);
  f.box(0,h*.425,-l*.451,w*.483,h*.29,.075,dark);
  for(let j=-5;j<=5;j++)f.box(j*w*.041,h*.431,-l*.458,.038,h*.255,.039,grey);
  for(const s of sides)f.rod([s*.27,h*.451,-l*.445],[s*.27,h*.451,-l*.471],.076,linen);
}
export function bushmaster(f,{size:[w,l,h]}){
  const sand=0xac9475;chassis(f,w,l,h*.187,[-.313,.300]);
  panelBody(f,w*.88,-l*.456,l*.427,h*.236,h*.418,h*.693,l*.122,.14,sand);
  panelBody(f,w*.825,-l*.343,l*.407,h*.415,h*.773,h*.808,l*.12,.13,sand);
  f.box(0,h*.807,l*.068,w*.752,.079,l*.664,sand);
  for(const s of sides){const x=s*w*.18;
    const p=[[x-w*.153,h*.744,-l*.262],[x+w*.153,h*.744,-l*.262],[x+w*.163,h*.556,-l*.331],[x-w*.163,h*.556,-l*.331]];panel(f,p,glass);seam(f,[...p,p[0]],.039,0x535755);
    for(let j=0;j<4;j++)f.box(s*w*.416,h*.671,l*(-.178+j*.14),.055,h*.102,l*.097,dark);
    for(const zz of [-.326,.309]){
      const z=l*zz;f.box(s*w*.407,h*.409,z,w*.194,.104,l*.157,sand);
      f.box(s*w*.43,h*.365,z+l*.082,.187,.244,.108,sand,-.24);}
    f.wheel(s*w*.421,h*.652,l*.329,h*.147,.145);}
  f.box(0,h*.474,-l*.441,w*.507,h*.295,.152,dark);for(let j=0;j<7;j++)f.box(0,h*(.353+j*.039),-l*.452,w*.438,.026,.039,0x61645d);
  f.box(0,h*.867,-l*.095,w*.283,h*.123,l*.099,sand);f.box(.091,h*.959,-l*.098,w*.201,h*.087,l*.089,sand);
}
export function amarok(f,{size:[w,l,h]}){
  const green=0x657962;chassis(f,w,l,h*.174,[-.315,.295]);
  panelBody(f,w*.89,-l*.467,l*.434,h*.262,h*.435,h*.463,l*.066,.091,green);
  panelBody(f,w*.814,-l*.227,l*.152,h*.433,h*.802,h*.821,l*.118,.096,green);
  f.box(0,h*.435,-l*.326,w*.80,.126,l*.265,green);
  f.hull([[.147*l,.389*w,h*.573,h*.259],[.398*l,.385*w,h*.563,h*.252],[.449*l,.353*w,h*.534,h*.205]],green,8);
  for(const s of sides){const x=s*w*.173;const pn=[[x-.165*w,h*.765,-l*.129],[x+.165*w,h*.765,-l*.129],[x+.174*w,h*.493,-l*.227],[x-.174*w,h*.493,-l*.227]];
    panel(f,pn,glass);seam(f,[...pn,pn[0]],.021,green);
    for(const [z,len] of [[-.049,.148],[.085,.093]])f.box(s*w*.411,h*.648,z*l,.049,h*.19,l*len,glass);
    f.box(s*w*.22,h*.862,.022*l,.047,.073,l*.276,dark);
    f.egg(s*w*.421,h*.584,-l*.114,.21,.11,.18,dark);
    f.box(s*w*.33,h*.420,-l*.463,w*.215,.108,.084,linen);}
  f.box(0,h*.402,-l*.471,w*.458,.207,.065,dark);
  for(const y of [.367,.419])f.box(0,h*y,-l*.48,w*.468,.022,.041,steel);
  f.egg(0,h*.402,-l*.486,.094,.095,.04,steel);f.box(0,h*.273,-l*.485,w*.81,.129,.097,dark);
}
export function cv(f,r){tracked(f,{...r,id:"cv90"});const [w,l]=r.size;for(const s of sides)for(let j=0;j<6;j++){const z=l*(-.35+j*.143),x=s*w*.477;
  f.box(x,1.451,z,.132,.652,l*.137,[0x616b54,0x585f56,0x796b53,0x515856][(j+(s>0?1:0))%4]);}}

