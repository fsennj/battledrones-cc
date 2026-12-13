import {Color,LatheGeometry,Vector2,TorusGeometry} from "three";
import {ship} from "./china-schiffe.mjs";
import {land} from "./china-land.mjs";
import {air} from "./china-luft.mjs";
import {building} from "./china-bauten.mjs";
import {equipment as portable} from "../griechenland/ausruestung.mjs";
import {person as local} from "../liechtenstein/figuren.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam,panel} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],white=0xe1e1d5,grey=0xa0a9a6,graphite=0x424b50,red=0xb95041,gold=0xb59656,lightGold=0xc1ac66,cell=0x354c74;
function mark(f,x,y,z,s){
  f.box(x,y,z,.017,s,s*1.45,red);f.box(x+.011,y+s*.17,z-s*.31,.011,s*.27,s*.27,0xe3c35e);
}
function tint(f,from,to){
  const c=new Color(to),value=new Color();
  for(const p of f.parts){const a=p.attributes.color;if(!from.includes(value.fromBufferAttribute(a,0).getHex()))continue;for(let i=0;i<a.count;i++)a.setXYZ(i,c.r,c.g,c.b);}
}
function person(f,{id}){
  if(id==="feitian"){
    for(const s of sides){
      const x=s*.131;f.egg(x,.093,-.074,.239,.178,.370,graphite);f.egg(x,.166,-.037,.226,.219,.331,white);
      f.rod([x,.18,.02],[x,.47,.02],.095,white,.118);f.egg(x,.51,-.018,.245,.205,.239,grey);f.rod([x,.52,.015],[x,.90,.015],.118,white,.140);
      for(const y of [.266,.312,.614,.665])f.rod([x,y,.019],[x,y+.018,.019],y>.5?.124:.106,grey);
      f.rod([x,.76,.012],[x,.804,.012],.133,red);
      f.rod([s*.225,1.331,0],[s*.337,1.144,-.018],.122,white,.097);
      f.egg(s*.342,1.121,-.032,.203,.184,.197,grey);f.rod([s*.342,1.10,-.033],[s*.357,.964,-.112],.094,white,.088);
      f.egg(s*.36,.911,-.125,.169,.195,.155,white);f.rod([s*.332,1.155,-.018],[s*.347,1.126,-.036],.104,red);
    }
    f.egg(0,1.09,.003,.556,.689,.413,white);f.box(0,1.176,.246,.49,.65,.28,white);
    f.box(0,1.105,-.219,.338,.277,.102,grey);for(let j=0;j<3;j++)f.egg(-.09+j*.09,1.132,-.277,.029,.03,.018,j===1?red:graphite);
    f.rod([0,1.382,0],[0,1.459,0],.226,grey);f.egg(0,1.601,0,.476,.47,.45,white);
    f.egg(0,1.608,-.151,.391,.326,.222,graphite);f.egg(0,1.608,-.186,.343,.281,.177,0xa88a4e);
    f.box(.258,1.245,-.008,.041,.206,.18,white);mark(f,.279,1.257,-.011,.078);
  }else if(id==="waldretter"){
    local(f,{id:"feuerwehr"});
    tint(f,[0x354857,0xb59c73],0xc85835);tint(f,[0xe0dec8],0xc74634);
    f.box(0,1.15,.239,.36,.48,.21,0xd78b36);
    f.box(0,1.39,.218,.22,.06,.13,0xc8752e);
    for(const side of sides)seam(f,[[side*.14,1.00,.29],[side*.16,1.29,.27],[side*.15,1.41,.105],[side*.13,1.35,-.125],[side*.15,1.04,-.151]],.019,graphite);
    mark(f,.27,1.313,0,.06);
  }else if(id==="einweiser"){
    figure(f,{family:"engineer",headwear:"bare"});f.parts=f.parts.filter(p=>!["armL","armR"].includes(p.userData.joint));
    const yellow=0xd6b64f;
    const legs=f.parts.filter(p=>/^(thigh|shin)/.test(p.userData.joint));
    for(const p of legs){const a=p.attributes.color,tone=new Color().fromBufferAttribute(a,0);if(tone.r+tone.g+tone.b<.035)continue;
      tone.setHex(0x3c4143);for(let i=0;i<a.count;i++)a.setXYZ(i,tone.r,tone.g,tone.b);}
    f.egg(0,1.713,.008,.30,.20,.29,yellow);
    for(const s of sides){
      f.egg(s*.145,1.624,-.002,.079,.134,.099,yellow);
      f.rod([s*.216,1.334,0],[s*.323,1.217,-.037],.083,yellow,.068);
      f.rod([s*.323,1.217,-.037],[s*.456,1.32,-.144],.066,yellow,.049);
      f.egg(s*.481,1.35,-.16,.091,.116,.091,"white");
      f.box(s*.105,1.201,-.169,.134,.36,.075,yellow,0,0,s*.09);f.box(s*.11,1.20,-.21,.122,.031,.026,white);}
  }else{
    figure(f,{family:"pilot"});f.egg(0,1.548,-.132,.165,.113,.098,graphite);
    seam(f,[[.046,1.54,-.164],[.083,1.49,-.186],[.113,1.44,-.198],[.137,1.37,-.17],[.15,1.30,-.163]],.02,graphite);mark(f,.275,1.307,0,.057);
  }
}
function solar(f,x,y,z,w,d,rows=3,cols=5){
  f.box(x,y,z,w,.047,d,grey);f.box(x,y+.032,z,w*.978,.031,d*.971,cell);
  for(let i=1;i<rows;i++)f.box(x,y+.056,z+d*(i/rows-.5),w*.974,.010,.013,grey);
  for(let j=1;j<cols;j++)f.box(x+w*(j/cols-.5),y+.057,z,.015,.011,d*.969,grey);
}
function rover(f){
  f.box(0,.482,0,.70,.38,1.01,gold);f.box(0,.692,0,.73,.061,1.02,graphite);
  for(const s of sides){
    const xx=s*.469;
    for(const z of [-.531,.012,.529]){
      f.rod([s*.339,.428,z*.64],[xx,.18,z],.033,graphite);
      f.rod([xx-.06,.177,z],[xx+.06,.177,z],.168,grey);
      for(let j=0;j<12;j++){const a=j*Math.PI/6;f.box(xx,.177+.166*Math.sin(a),z+.166*Math.cos(a),.128,.021,.037,graphite,-a);}
    }
    const a=s*.23,start=f.parts.length;solar(f,0,0,0,.48,.87,4,3);
    for(const p of f.parts.slice(start))p.rotateZ(a).translate(s*.635,.705,0);
  }
  solar(f,0,.718,.155,.69,.61,4,4);
  f.rod([-.17,.71,-.357],[-.17,1.06,-.357],.045,gold);f.box(-.17,1.091,-.357,.23,.112,.111,grey);
  for(const s of sides)f.egg(-.17+s*.065,1.09,-.423,.041,.040,.041,graphite);
  f.rod([.19,.74,-.33],[.23,.956,-.30],.025,lightGold);f.egg(.231,.965,-.30,.21,.051,.20,ivory);
}
const ivory=0xe0dbc8;
function capsule(f){
  const skin=0x7e6e5d;
  f.part(new LatheGeometry([[.11,.06],[1.09,.06],[1.276,.22],[1.25,.49],[1.08,1.35],[.84,2.00],[.66,2.29],[.49,2.37],[.14,2.39]].map(([r,y])=>new Vector2(r,y)),36),skin);
  f.rod([0,.035,0],[0,.20,0],1.15,graphite,1.28);
  f.rod([0,2.32,0],[0,2.43,0],.61,grey,.57);
  f.rod([0,1.33,-.97],[0,1.33,-1.06],.41,graphite);
  f.rod([0,1.34,-1.054],[0,1.34,-1.096],.333,0x947f68);
  f.egg(0,1.43,-1.103,.25,.21,.05,"glass");
  for(let i=0;i<18;i++){const a=i*Math.PI/9;f.rod([1.19*Math.cos(a),.39,1.19*Math.sin(a)],[.89*Math.cos(a),1.76,.89*Math.sin(a)],.009,0x655c52);}
  for(const s of sides)f.egg(s*.69,1.55,-.751,.165,.165,.081,graphite);
}
function core(f){
  const c=0xd3d6cf;
  f.hull([[-6.17,.48,0,.48],[-5.89,1.42,0,1.42],[-5.45,1.54,0,1.54],[-1.38,1.54,0,1.54],[-.68,2.10,0,2.10],[5.73,2.10,0,2.10],[6.10,1.63,0,1.63]],c,28);
  f.egg(0,0,-6.49,3.22,3.22,3.21,c);
  for(const [x,y,z] of [[0,0,-8.04],[1.49,0,-6.49],[-1.49,0,-6.49],[0,-1.48,-6.49]]){const n=[x*.16,y*.16,(z+6.49)*.16];
    f.rod([x,y,z],[x+n[0],y+n[1],z+n[2]],.67,grey);f.rod([x+n[0],y+n[1],z+n[2]],[x+n[0]*1.08,y+n[1]*1.08,z+n[2]*1.08],.54,graphite);}
  for(const s of sides){f.rod([s*1.58,.44,-2.9],[s*3.81,.44,-2.9],.14,gold);
    for(let j=0;j<5;j++)solar(f,s*(5.03+j*2.91),.45,-2.9,2.84,3.90,6,4);}
  for(const z of [-4.63,-2.01,1.14,4.31])f.part(new TorusGeometry(z<-.69?1.54:2.10,.048,7,36),grey,0,0,z);
  for(const s of sides)for(let j=0;j<5;j++)f.box(s*2.04,.13,-.31+j*1.13,.14,.94,.96,c);
}
function glider(f){
  const yellow=0xd3ae37;
  f.hull([[-1.14,.014,0,.014],[-1.04,.096,0,.096],[-.75,.137,0,.137],[.59,.139,0,.139],[.98,.071,0,.07],[1.10,.019,0,.019]],yellow,18);
  for(const s of sides)f.slab([[0,-.20],[s*.64,.15],[s*.68,.27],[s*.58,.33],[0,.12]],0,.025,0xcdcdc1);
  f.hull([[-.13,.139,0,.139],[.10,.140,0,.14]],0xdddcd0,18);
  panel(f,[[0,.06,.67],[0,.31,1.06],[0,.28,1.13],[0,.047,.99]],yellow);
  f.rod([0,.09,-.82],[0,.20,-.92],.015,graphite);f.rod([0,0,-1.10],[0,0,-1.17],.027,graphite);
}
function satellite(f){
  f.box(0,0,0,1.96,1.71,1.68,gold);f.box(0,.89,0,2.03,.095,1.76,ivory);
  for(const s of sides){
    f.rod([s*.94,.10,0],[s*1.46,.10,0],.095,graphite);
    for(let j=0;j<3;j++)solar(f,s*(1.96+j*1.25),.12,0,1.21,1.97,6,3);
    f.box(s*.99,-.10,0,.043,.72,1.17,lightGold);}
  for(const x of [-.64,-.21,.21,.64])for(const z of [-.56,0,.56])f.rod([x,.93,z],[x,1.06,z],.134,white,.105);
  f.rod([0,-.83,0],[0,-1.18,0],.25,graphite,.43);f.rod([0,-1.18,0],[0,-1.22,0],.37,"rubber");
}
function basket(f){
  const a=.37,b=.76;
  f.box(0,.074,0,a*2,.065,b*2,graphite);
  for(const s of sides){
    for(const x of [-a,0,a])f.rod([x,.087,s*b],[x,.513,s*b],.024,grey);
    for(const z of [-b,-b*.47,0,b*.47,b])f.rod([s*a,.086,z],[s*a,.513,z],.024,grey);
    for(const y of [.20,.345]){
      f.rod([s*a,y,-b],[s*a,y,b],.013,grey);
      f.rod([-a,y,s*b],[a,y,s*b],.013,grey);
    }
    f.rod([s*a,.51,-b],[s*a,.51,b],.034,grey);
    f.rod([-a,.51,s*b],[a,.51,s*b],.034,grey);
    for(const x of [-a,a])f.rod([x,.52,s*b],[0,1.06,0],.014,graphite);}
  f.part(new TorusGeometry(.055,.012,8,16),grey,0,1.09,0);
}
function equipment(f,row){
  if(row.id==="motorpumpe"){portable(f,{id:"pump"});tint(f,[0x848e8d,0x747e7c,0x707b7d],0x547695);return;}
  ({yutu:rover,shenzhou:capsule,tianhe:core,haiyi:glider,beidou:satellite,rettungskorb:basket})[row.id](f);
}
const builders={Wasserfahrzeuge:ship,Radfahrzeuge:land,Kettenfahrzeuge:land,Flugzeuge:air,Hubschrauber:air,Figuren:person,Gebäude:building,"Geräte und Systeme":equipment};
export function build(f,row){builders[row.category](f,row);}
