import {LatheGeometry,Vector2} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {person as field} from "../slowakei/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],navy=0x30445b,blue=0x578ba2,gold=0xc0a466;
function instrument(f){
  const brass=0xbda064,light=0xd1b778,x=-.17,z=-.262;
  const bell=[ [.033,0],[.042,.126],[.066,.224],[.103,.303],[.153,.353],[.151,.360],[.100,.315],[.056,.225],[.031,.13] ];
  f.part(new LatheGeometry(bell.map(([r,y])=>new Vector2(r,y)),24),brass,x,1.16,z,0,0,.21);
  const u=(xx,top,bottom,width)=>{
    const bend=[];
    for(let j=0;j<=12;j++){const a=Math.PI*j/12;bend.push([xx-width*Math.cos(a),bottom-width*Math.sin(a),z]);}
    seam(f,[[xx-width,top,z],...bend,[xx+width,top,z]],.025,brass);
  };
  u(-.028,1.19,.96,.144);u(.041,1.23,1.02,.080);
  seam(f,[[.112,1.17,z],[.136,1.35,z],[.056,1.40,-.225],[.02,1.52,-.153]],.014,light);
  for(let i=0;i<3;i++){const xx=-.055+i*.046;f.rod([xx,1.052,z-.035],[xx,1.204,z-.035],.022,brass);f.rod([xx,1.20,z-.035],[xx,1.237,z-.035],.012,light);}
}
function uniform(f,id,summer=false){
  const sailor=id==="mornar",band=id==="muzika",coat=summer?0xe2e2d9:sailor?navy:band?0x3f5e79:blue,trousers=summer?coat:navy;
  figure(f,{family:"militia",headwear:"bare"});f.parts=f.parts.filter(p=>p.userData.joint==="head");
  f.hull([[.87,.212,0,.145],[1.055,.184,.004,.141],[1.33,.228,.003,.151],[1.41,.137,.007,.113]],coat,14);
  f.parts.at(-1).rotateX(-Math.PI/2);
  for(const s of sides){
    const x=s*.104;
    f.egg(x,.08,-.045,.179,.147,.282,summer?0xd1d2c9:"rubber");f.rod([x,.116,.01],[x,.53,.015],.082,trousers,.096);f.rod([x,.51,.015],[x,.943,0],.096,trousers,.116);
    const elbow=[s*.246,1.117,band?-.041:.012],hand=[s*(band?.112:.246),band?1.177:.95,band?-.277:-.017];
    f.rod([s*.198,1.338,.003],elbow,.078,coat,.064);f.rod(elbow,hand,.066,summer?"skin":coat,.047);
    f.egg(...hand,.101,.112,.10,band||sailor?"skin":"white");
    if(summer){
      f.box(s*.146,1.381,.002,.112,.025,.065,navy);
      f.box(s*.146,1.396,.002,.044,.011,.051,gold);
      f.box(s*.099,1.228,-.145,.085,.040,.013,0xc4c7c0);
    }else if(sailor)panel(f,[[s*.034,1.397,-.109],[s*.161,1.36,-.093],[0,1.182,-.165]],0xd3d9d2);
    else{
      f.box(s*.159,1.376,.003,.119,.025,.091,gold);
      if(!band)f.rod([s*.174,.207,.001],[s*.199,.876,-.001],.010,0xa43f42);
    }
  }
  for(let j=0;j<5;j++)f.egg(0,1.024+j*.064,-.145,.022,.022,.017,gold);
  f.egg(0,1.682,-.045,.293,.043,.308,summer?"rubber":sailor?"white":"frame");
  f.rod([0,1.68,0],[0,1.77,.013],.138,sailor?"white":coat,.165);
  if(!sailor){f.box(0,1.725,-.145,.052,.041,.019,gold);seam(f,[[.164,1.37,-.043],[.21,1.28,-.081],[.194,1.22,-.122],[.13,1.25,-.143],[.109,1.366,-.115]],.014,gold);}
  if(band)instrument(f);
}
export function person(f,row){
  if(["mornar","garda","muzika"].includes(row.id))return uniform(f,row.id,row.summer===true);
  field(f,{id:({pesadija:"strelec",padobranac:"vysadkar",sanitet:"zdravotnik",pilot:"pilot"})[row.id]});
  for(const [j,ink] of [0xa84f48,0x455569,0xd5d3bd].entries())f.box(.260,1.314-j*.017,.004,.027,.017,.079,ink);
}
