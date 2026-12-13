import {Color} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {person as field} from "../slowakei/standort.mjs";
import {person as navalDress} from "../serbien/ljudi.mjs";
import {person as rescue} from "../liechtenstein/figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],linen=0xe6e4d8,shade=0xc8c8bd,navy=0x283b4b,thread=0xb69e6c;
function pleatedSkirt(f){
  // The alternating crests and troughs are real folds, visible from either side.
  const folds=36,ring=(i,y,rx,rz)=>{
    const a=i*Math.PI/folds,k=i%2?.86:1;
    return [Math.sin(a)*rx*k,y,Math.cos(a)*rz*k];
  };
  for(let i=0;i<folds*2;i++){
    const hip=j=>ring(j,.978,.189,.139);
    const hem=j=>ring(j,.681+.009*(j%2),.320,.242);
    panel(f,[hip(i),hip(i+1),hem(i+1),hem(i)],i%2?linen:shade);
    panel(f,[hem(i),hem(i+1),[0,.697,0]],shade);
  }
}
function evzone(f){
  figure(f,{family:"militia",headwear:"bare"});
  f.parts=f.parts.filter(p=>p.userData.joint==="head");
  for(const s of sides){
    const x=s*.111;
    f.egg(x,.076,-.064,.184,.125,.296,0x864c3f);
    f.egg(x,.115,-.198,.131,.116,.134,0x26292b);
    f.rod([x,.10,0],[x,.48,.014],.071,linen,.084);
    f.rod([x,.482,.014],[s*.104,.85,0],.085,linen,.113);
    f.rod([x,.466,.013],[x,.489,.014],.086,navy);
    f.rod([x+s*.072,.477,0],[x+s*.088,.373,-.004],.013,navy,.019);
    // Loose shirt sleeves bell at the elbow, then gather at the cuff.
    f.rod([s*.177,1.345,.012],[s*.248,1.13,.015],.094,linen,.113);
    f.rod([s*.248,1.13,.015],[s*.239,.982,-.041],.113,linen,.051);
    seam(f,[[s*.27,1.298,-.004],[s*.33,1.135,.044],[s*.297,1.015,.093]],.025,shade);
    f.egg(s*.24,.947,-.051,.092,.108,.094,"skin");
  }
  f.hull([[.948,.186,0,.141],[1.065,.188,0,.139],[1.323,.228,.003,.158],[1.413,.132,0,.099]],linen,16);
  f.parts.at(-1).rotateX(-Math.PI/2);
  pleatedSkirt(f);
  for(const s of sides){
    const flap=[[s*.059,1.385,-.100],[s*.165,1.372,-.103],[s*.225,1.302,-.059],[s*.169,1.015,-.097],[s*.093,1.037,-.147],[s*.132,1.214,-.153]];
    panel(f,flap,navy);seam(f,[...flap,flap[0]],.009,thread);
    for(let j=0;j<5;j++)f.egg(s*(.147+j*.002),1.079+j*.044,-.142,.023,.036,.016,thread);
  }
  f.hull([[.951,.198,0,.152],[1.011,.194,0,.153]],0x3e3731,20);f.parts.at(-1).rotateX(-Math.PI/2);
  f.rod([0,1.681,0],[0,1.757,.006],.137,0xa4473d,.116);
  f.egg(0,1.757,.006,.236,.035,.221,0xa4473d);
  seam(f,[[.011,1.773,.008],[.110,1.743,.037],[.132,1.565,.064],[.149,1.439,.062]],.014,navy);
  f.egg(.148,1.411,.064,.037,.095,.039,navy);
}
function sailor(f){
  navalDress(f,{id:"mornar"});
  const white=new Color(linen);
  for(const g of f.parts){
    const color=g.attributes.color;
    if(new Color().fromBufferAttribute(color,0).getHex()!==0x30445b)continue;
    for(let i=0;i<color.count;i++)color.setXYZ(i,white.r,white.g,white.b);
  }
  for(const s of sides)panel(f,[[s*.052,1.393,-.116],[s*.165,1.341,-.107],[0,1.185,-.176]],navy);
}
function flagPatch(f){
  f.box(.284,1.295,.006,.018,.060,.086,0x375985);
  for(let j=0;j<3;j++)f.box(.295,1.314-j*.017,.015,.008,.005,.057,linen);
  f.box(.296,1.31,-.017,.008,.025,.005,linen);f.box(.297,1.31,-.017,.008,.005,.025,linen);
}
export function person(f,row){
  switch(row.id){
    case "evzone":return evzone(f);
    case "sailor":return sailor(f);
    case "pilot":
      figure(f,{family:"pilot"});f.egg(0,1.545,-.137,.153,.118,.089,"frame");
      seam(f,[[.059,1.53,-.162],[.087,1.46,-.183],[.113,1.41,-.19],[.142,1.32,-.154]],.022,"dark");break;
    case "rescuer":
      rescue(f,{id:"flugretter"});
      for(const s of sides)f.egg(s*.115,1.258,-.115,.108,.266,.105,0xc97942);
      break;
    default:field(f,{id:({infantry:"strelec",medic:"zdravotnik",technician:"mechanik"})[row.id]});
  }
  flagPatch(f);
}
