import {LatheGeometry,TorusGeometry,Vector2} from "three";
import {panel,seam,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],black=0x303536,iron=0x485458,silver=0xaeb7b6,gilt=0xc4a064;
const ivory=0xe9e5d6,blue=0x507b9a,cream=0xe1d6ad,wood=0x956d4c,velvet=0x9e3f4a;

function ring(f,x,y,z,r,t,ink,axis="z"){
  f.part(new TorusGeometry(r,t,6,24),ink,x,y,z,axis==="y"?Math.PI/2:0,axis==="x"?Math.PI/2:0);
}
function spoked(f,x,y,z,r,n,ink){
  ring(f,x,y,z,r,.041,black,"x");ring(f,x,y,z,r-.045,.041,ink,"x");
  f.rod([x-.076,y,z],[x+.076,y,z],.084,ink);
  for(let j=0;j<n;j++){
    const a=j*2*Math.PI/n;f.rod([x,y,z],[x,y+(r-.066)*Math.cos(a),z+(r-.066)*Math.sin(a)],.022,ink);
  }
}
// Polygonal cab section with bevelled corners; rings are in the horizontal plane.
function section(f,hx,hz,bevel,from,to,ink){
  const points=[[-hx+bevel,-hz],[hx-bevel,-hz],[hx,-hz+bevel],[hx,hz-bevel],[hx-bevel,hz],[-hx+bevel,hz],[-hx,hz-bevel],[-hx,-hz+bevel]];
  f.slab(points,from,to-from,ink);
}
function railcar(f){
  const a=1.22,z=7.63,bevel=.43;
  section(f,a,z,bevel,.96,1.91,blue);section(f,a,z,bevel,1.91,2.94,cream);
  section(f,a+.03,z+.03,bevel,1.87,1.922,ivory);
  section(f,a+.08,z+.04,bevel,2.94,3.07,0x666661);
  section(f,a-.03,z-.06,bevel,3.07,3.20,0xa7a496);
  section(f,a-.24,z-.23,bevel,3.20,3.25,0xb9b4a6);
  for(const s of sides){
    // Different panes mark both end vestibules and the long passenger saloon.
    for(const p of [-6.69,-5.62,-4.46,-3.19,-1.94,-.69,.56,1.81,3.06,4.31,5.59,6.69]){
      const door=Math.abs(p)>6.4,w=door?.58:Math.abs(p)>5?.86:1.02;
      f.box(s*(a+.011),2.48,p,.044,.763,w+.074,0x67695f);
      f.box(s*(a+.037),2.48,p,.031,.678,w,"glass");
      f.box(s*(a+.061),2.63,p,.029,.028,w,cream);
      if(door){
        for(const t of sides)f.box(s*(a+.031),1.91,p+t*.45,.041,1.91,.035,silver);
        f.box(s*(a+.055),1.84,p+.32,.060,.109,.035,black);
        f.box(s*(a+.087),.89,p,.20,.10,1.00,iron);
      }
    }
    for(const end of sides){
      const x=s*.377,zz=end*(z+.023);
      f.box(x,2.50,zz,.60,.75,.04,0x6c706a);
      f.box(x,2.5,zz+end*.031,.52,.66,.032,"glass");
      f.box(x,2.36,zz+end*.052,.032,.31,.025,black,0,0,s*.40);
      f.rod([s*.72,1.57,zz],[s*.72,1.57,zz+end*.105],.127,silver);
      f.rod([s*.72,1.57,zz+end*.106],[s*.72,1.57,zz+end*.121],.092,ivory);
      f.box(s*.65,1.07,zz+end*.145,.236,.15,.24,black);
    }
  }
  for(const pivot of [-5.0,5.0]){
    f.box(0,.61,pivot,1.72,.40,2.64,iron);
    for(const dz of [-.87,.87]){
      const zz=pivot+dz;f.rod([-.98,.459,zz],[.98,.459,zz],.095,black);
      for(const s of sides){
        const x=s*.84;f.rod([x-.097,.46,zz],[x+.097,.46,zz],.43,black);
        f.rod([x-.12,.46,zz],[x+.12,.46,zz],.26,iron);
        f.box(s*1.003,.54,zz,.14,.26,.33,0x635e52);
      }
    }
  }
  f.box(0,.69,-1.9,1.37,.47,2.15,black);f.box(0,.75,1.48,1.58,.36,2.69,iron);
  for(const z0 of [-3.83,3.83]){
    for(const s of sides)for(const t of sides)f.rod([s*.55,3.17,z0+t*.45],[s*.55,3.37,z0+t*.45],.095,0x655444);
    f.box(0,3.42,z0,1.36,.09,1.17,iron);
    for(const s of sides){
      const x=s*.48;
      seam(f,[[x,3.47,z0],[x,3.73,z0-.58],[x,4.10,z0],[x,3.73,z0+.58],[x,3.47,z0]],.039,iron);
    }
    f.rod([-.72,4.12,z0],[.72,4.12,z0],.041,silver);
  }
}
function cableCar(f){
  const w=1.25,d=2.04;
  section(f,w*.91,d*.96,.31,.02,.24,iron);section(f,w,d,.37,.24,.77,blue);
  section(f,w,d,.37,.77,2.11,black);section(f,w+.021,d+.021,.39,2.11,2.30,0xd5d8d2);
  for(const s of sides){
    for(const [z,width] of [[-1.29,.62],[-.51,.76],[.34,.76],[1.20,.73]]){
      f.box(s*(w+.009),1.48,z,.036,1.19,width,"glass");
      f.box(s*(w+.029),1.12,z,.024,.022,width,silver);
    }
    for(const x of [-.499,.499])f.box(x,1.49,s*(d+.009),.87,1.17,.034,"glass");
    f.box(0,.49,s*(d+.017),1.65,.071,.035,ivory);
    for(const t of sides){
      panel(f,[[s*(w-.356),.88,t*(d+.012)],[s*(w+.012),.88,t*(d-.356)],[s*(w+.012),2.04,t*(d-.356)],[s*(w-.356),2.04,t*(d+.012)]],"glass");
    }
    f.box(s*(w+.039),1.31,-.07,.023,1.75,.037,silver);
  }
  f.box(0,2.37,0,1.21,.15,1.67,iron);
  for(const z of [-.51,.51]){
    seam(f,[[0,2.41,z],[.75,2.84,z],[.78,4.10,z],[.16,4.75,z]],.091,silver);
  }
  for(const z of [-.74,-.23,.23,.74]){f.rod([-.14,4.79,z],[.14,4.79,z],.145,iron);f.rod([-.16,4.79,z],[.16,4.79,z],.067,silver);}
  f.box(0,4.66,0,.27,.16,1.79,iron);
}
function luggageCart(f){
  const r=.29;for(const z of [-.66,.67]){
    f.rod([-.49,r,z],[.49,r,z],.065,black);
    for(const s of sides)spoked(f,s*.48,r,z,r,9,0x877760);
  }
  f.box(0,.53,0,.99,.094,1.84,iron);
  for(let i=-2;i<=2;i++)f.box(i*.197,.606,0,.185,.069,1.85,wood);
  for(const s of sides){
    for(const z of [-.86,.86])f.rod([s*.464,.62,z],[s*.464,1.05,z],.034,iron);
    f.rod([s*.457,.39,-.67],[s*.055,.83,-1.73],.034,iron);
    f.rod([- .464,1.05,s*.86],[.464,1.05,s*.86],.034,iron);
  }
  ring(f,0,.85,-1.79,.087,.022,iron,"y");
}
function bench(f){
  for(const z of [-.72,.72]){
    seam(f,[[-.30,.014,z],[-.19,.43,z],[.18,.43,z],[.28,.014,z]],.046,iron);
    f.rod([.18,.40,z],[.31,.92,z],.037,iron);
    f.rod([-.24,.57,z],[.23,.59,z],.037,iron);
  }
  for(let i=0;i<5;i++)f.box(-.23+i*.101,.46,0,.092,.073,2.09,wood);
  for(let i=0;i<3;i++)f.box(.215+i*.030,.625+i*.113,0,.062,.104,2.09,wood,0,0,-.23);
}
function stationBell(f){
  const brass=0xbea06a, profile=[[.024,0],[.172,.022],[.236,-.022],[.25,-.058],[.249,-.091],[.197,-.078],[.161,-.126],[.119,-.232],[.099,-.323],[.078,-.356],[.030,-.361],[.023,-.324],[.065,-.315],[.088,-.227],[.133,-.108],[.179,-.048],[.024,-.043]];
  f.box(0,1.055,.22,.17,2.11,.18,wood);f.box(0,.109,.22,.32,.218,.31,iron);
  seam(f,[[0,1.62,.213],[0,1.81,.176],[0,2.03,-.15],[0,2.17,-.219]],.037,iron);
  seam(f,[[0,2.02,.218],[0,2.13,.098],[0,2.17,-.219]],.033,iron);
  f.part(new LatheGeometry(profile.map(([x,y])=>new Vector2(x,-y)),32),brass,0,1.63,-.177);
  f.rod([0,1.995,-.177],[0,2.141,-.177],.025,black);
  f.rod([0,1.929,-.177],[0,1.61,-.177],.018,iron);f.egg(0,1.61,-.177,.080,.095,.080,iron);
  seam(f,[[.046,1.87,-.160],[.132,1.95,-.121],[.143,1.84,-.093],[.142,.98,-.092]],.009,wood);
}
function popeVehicle(f,closed){
  const l=closed?4.63:3.78,w=closed?1.91:1.63,r=closed?.383:.344,roof=closed?1.90:1.71;
  f.box(0,.444,0,w*.79,.235,l*.856,iron);
  f.box(0,.80,-.02,w*.92,.52,l*.884,ivory);
  for(const s of sides){
    for(const z of [-l*.286,l*.296]){
      const x=s*w*.438;f.wheel(x,r,z,r,.209);
      f.rod([x+s*.11,r,z],[x+s*.117,r,z],r*.552,ivory);
      for(let j=0;j<5;j++){const a=j*Math.PI/2.5;f.rod([x+s*.117,r+Math.sin(a)*r*.27,z+Math.cos(a)*r*.27],[x+s*.131,r+Math.sin(a)*r*.27,z+Math.cos(a)*r*.27],.027,silver);}
      const arch=Array.from({length:11},(_,i)=>{const a=Math.PI*i/10;return [s*w*.487,r+Math.sin(a)*(r+.086),z+Math.cos(a)*(r+.086)];});
      seam(f,arch,.068,closed?black:ivory);
    }
    f.box(s*w*.46,.91,l*.177,.084,.42,l*.499,ivory);
    f.box(s*w*.50,.57,.08,.129,.097,l*.321,silver);
    f.box(s*w*.461,1.13,-l*.098,.115,.123,.204,ivory);
    f.egg(s*w*.536,1.45,-l*.154,.081,.185,.126,black);
  }
  const front=-l*.438,bc=-l*.168;
  f.box(0,1.077,(front+bc)/2,w*.888,.215,bc-front,ivory);
  const gz=front-.025;f.box(0,.894,gz,w*.58,.286,.077,black);
  if(closed){
    for(let i=0;i<5;i++)f.box(0,.787+i*.052,gz-.045,w*.552,.017,.018,silver);
    ring(f,0,.897,gz-.061,.086,.012,silver);
    for(let j=0;j<3;j++){const a=j*2*Math.PI/3;f.rod([0,.897,gz-.077],[Math.sin(a)*.081,.897+Math.cos(a)*.081,gz-.077],.008,silver);}
  }else{
    for(let j=0;j<4;j++)f.box(0,.786+j*.067,gz-.047,w*.57,.026,.023,ivory);
    for(const s of sides){f.box(s*w*.383,.933,gz-.061,.235,.177,.032,iron);f.box(s*w*.383,.933,gz-.083,.181,.13,.025,0xede6c8);f.box(s*w*.387,1.056,gz-.06,.198,.053,.035,0xb28343);}
  }
  for(const s of sides){
    if(closed)f.rod([s*w*.383,.929,gz+.012],[s*w*.383,.929,gz-.049],.104,silver);
    if(closed)f.rod([s*w*.383,.929,gz-.05],[s*w*.383,.929,gz-.064],.081,0xf1e7c3);
    f.box(s*w*.399,1.101,gz,.077,.046,.035,0xba7741);
  }
  f.box(0,.622,gz-.052,w*.978,.127,.145,closed?black:ivory);
  const lo=1.175,hi=roof-.09,z0=bc+.026,z1=z0+.163,ww=w*.401;
  const screen=[[-ww,lo,z0],[ww,lo,z0],[ww,hi,z1],[-ww,hi,z1]];
  panel(f,screen,"glass");seam(f,[...screen,screen[0]],.036,ivory);
  const face=y=>z0+.163*(y-lo)/(hi-lo)-.022;
  for(const s of sides)parkedWiper(f,s*ww*.45,ww*.77,lo+.025,face);
  for(const s of sides){
    f.box(s*w*.245,1.025,-.28,.42,.096,.42,0x9d927b);
    f.box(s*w*.245,1.19,-.055,.41,.357,.095,0x9d927b,.090);
  }
  f.rod([-.37,1.1,bc+.168],[-.37,1.31,bc+.273],.032,iron);
  ring(f,-.37,1.31,bc+.29,.135,.016,black);
  const y=closed?1.28:1.16;
  f.box(0,y,l*.214,w*.48,.16,.52,0xbfaa79);
  f.box(0,y+.31,l*.268,w*.49,.58,.15,0xc8b687,.08);
  for(const s of sides)f.box(s*w*.251,y+.156,l*.208,.075,.079,.39,gilt);
  if(closed){
    f.box(0,roof,(z1+ l*.019)/2,w*.878,.098,l*.019-z1,ivory);
    for(const s of sides)f.rod([s*ww,1.10,l*.012],[s*ww,roof,l*.012],.044,ivory);
    const base=1.16,upper=2.77,a=-l*.026,b=l*.438,x=w*.421;
    for(const s of sides){
      // Slender perimeter reflections leave the elevated seat visible through the enclosure.
      for(const z of [a,b])f.rod([s*x,base,z],[s*x,upper,z],.039,silver);
      for(const yy of [base,upper])f.rod([s*x,yy,a],[s*x,yy,b],.036,silver);
      panel(f,[[s*x,upper-.091,a+.054],[s*x,upper-.091,b-.061],[s*x,upper-.201,b-.061],[s*x,upper-.128,a+.054]],0xa6c3c9);
      panel(f,[[s*x,base+.095,a+.075],[s*x,base+.095,b-.068],[s*x,base+.134,b-.068],[s*x,base+.184,a+.075]],0x849da5);
    }
    for(const z of [a,b])for(const yy of [base,upper])f.rod([-x,yy,z],[x,yy,z],.039,silver);
    f.box(0,upper+.046,(a+b)/2,w*.90,.096,b-a+.11,ivory);
    for(let j=0;j<3;j++)f.box(0,.507+j*.164,l*.474-j*.061,w*.72,.085,.156,iron);
  }else{
    const z=l*.193;seam(f,[[-w*.415,1.02,z],[-w*.415,1.84,z],[w*.415,1.84,z],[w*.415,1.02,z]],.036,ivory);
    for(const s of sides)f.rod([s*w*.418,1.32,l*.009],[s*w*.418,1.32,l*.395],.029,silver);
    f.box(0,.674,l*.481,w*.77,.117,.172,silver);
  }
}
function berlin(f){
  const bronze=0xaa8451;
  f.box(0,.936,.03,.91,.17,3.17,black);
  for(const [z,r] of [[-1.33,.55],[1.22,.77]]){
    f.rod([-.89,r,z],[.89,r,z],.097,iron);
    for(const s of sides){
      spoked(f,s*.81,r,z,r,14,bronze);
      for(let j=0;j<3;j++)seam(f,[[s*.63,1.04+j*.035,z-.43],[s*.63,r+.16+j*.035,z],[s*.63,1.04+j*.035,z+.43]],.037,black);
    }
  }
  section(f,.677,1.07,.135,1.05,1.24,gilt);section(f,.76,1.105,.134,1.24,1.78,0x302c2b);
  section(f,.778,1.123,.14,1.77,1.84,gilt);section(f,.727,1.08,.13,1.84,2.43,0x3f3531);
  for(const s of sides){
    for(const z of [-.707,0,.707]){
      f.box(s*.735,2.122,z,.047,.493,.544,bronze);f.box(s*.764,2.122,z,.036,.408,.468,"glass");
      f.box(s*.765,1.52,z,.025,.331,.541,bronze);f.box(s*.786,1.52,z,.023,.267,.470,0x35302c);
    }
    f.egg(s*.80,1.54,0,.05,.186,.136,gilt);
    for(const z of [-.941,.941]){
      f.rod([s*.653,2.47,z],[s*.674,2.63,z],.034,gilt);
      f.egg(s*.674,2.65,z,.117,.13,.115,gilt);
    }
    f.box(s*.80,.956,-.135,.271,.066,.742,black);
    f.rod([s*.54,.91,-1.25],[s*.47,.65,-2.46],.055,wood);
    for(const z of [-1.135,1.13]){
      f.rod([s*.69,1.84,z],[s*.86,2.23,z],.031,gilt);
      f.box(s*.86,2.23,z,.12,.16,.12,ivory);
      f.box(s*.86,2.324,z,.14,.038,.14,gilt);
    }
  }
  f.box(0,1.405,-1.32,.949,.143,.44,velvet);
  section(f,.779,1.134,.16,2.433,2.53,gilt);section(f,.71,1.056,.177,2.53,2.608,black);
  for(const end of sides)f.box(0,2.124,end*1.086,.87,.422,.046,"glass");
  f.egg(0,2.666,0,.166,.18,.15,gilt);
}
function sedan(f){
  for(const s of sides){
    f.rod([s*.343,.241,-1.42],[s*.343,.241,1.42],.043,wood);
    for(const z of [-.431,.436]){
      f.rod([s*.344,.251,z],[s*.344,1.52,z],.034,gilt);
      f.egg(s*.344,1.54,z,.085,.107,.085,gilt);
    }
  }
  f.box(0,.297,.017,.704,.177,.875,0x473f36);f.box(0,.485,.091,.61,.154,.548,velvet);
  f.box(0,.831,.385,.62,.72,.124,velvet,.062);
  for(const s of sides){
    f.box(s*.302,.748,.071,.082,.088,.502,gilt);
    f.rod([s*.303,.441,-.112],[s*.303,.739,-.112],.024,gilt);
    for(let j=0;j<6;j++)f.egg(s*.246,.637+j*.075,.30+j*.003,.023,.020,.023,gilt);
  }
  f.box(0,1.543,0,.81,.077,1.03,gilt);f.box(0,1.601,.004,.764,.055,.976,velvet);
  for(const s of sides)for(let j=0;j<7;j++)f.egg(s*.384,1.497,-.42+j*.14,.048,.114,.154,velvet);
}
export function build(f,row){
  switch(row.id){
    case "ab03":return railcar(f);
    case "cable":return cableCar(f);
    case "cart":return luggageCart(f);
    case "bench":return bench(f);
    case "bell":return stationBell(f);
    case "popecar":return popeVehicle(f,true);
    case "campagnola":return popeVehicle(f,false);
    case "berlin":return berlin(f);
    case "chair":return sedan(f);
    default:throw Error("Unbekannte Museumsstudie "+row.id);
  }
}
