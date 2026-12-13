import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],wood=0x9b704e,beam=0x76543f,stone=0xa39b85,iron=0x484848;

export function pileHouse(f,{size:[w,l,h]}){
  const floor=.78,upper=h*.475,eave=h*.755,ridge=h-.11,water=-l*.42,land=l*.46;
  for(const s of sides)for(const fraction of [-.415,-.242,-.01,.222,.45]){
    const z=l*fraction;
    f.rod([s*w*.433,0,z],[s*w*.433,floor,z],.256,stone,.232);
    f.box(s*w*.433,(floor+eave)/2,z,.223,eave-floor,.24,beam);
  }
  // Three berths open to the water below the gallery. Each post stands over a masonry pile.
  for(const x of [-w*.146,w*.146]){
    f.rod([x,0,water],[x,floor,water],.244,stone);
    f.box(x,(floor+upper)/2,water,.262,upper-floor,.264,beam);
    for(const s of sides)f.rod([x,upper-.84,water],[x+s*.53,upper-.14,water],.083,beam);
  }
  f.box(0,upper,0,w*.905,.24,l*.914,beam);
  f.box(0,upper-.19,water,w*.944,.28,.25,wood);
  // Narrow timber landings run beside the berths. Open water remains between them.
  for(const offset of [-.393,-.146,.146,.393]){
    const x=w*offset,span=l*.64,z=water+span/2;
    f.box(x,floor-.10,z,.54,.19,span,beam);
    for(let i=0;i<23;i++)f.box(x,floor+.018,water+(i+.5)*span/23,.60,.055,span/23-.023,wood);
  }
  for(const s of sides){
    const half=.66,cy=floor+.44,z=water+.22;
    f.hull([[z,half*.11,cy+.08,.21],[z+.72,half*.75,cy,.32],[z+2,half,cy,.37],
      [z+4,half*.92,cy,.36],[z+5.05,half*.60,cy+.03,.28]],s<0?0x77828a:0xa29b80,10);
    f.parts.at(-1).translate(s*w*.284,0,0);
  }
  for(const s of sides){
    const near=water+.23,end=land,span=end-near;
    f.box(s*w*.446,(eave+floor)/2,(near+end)/2,.134,eave-floor,span,wood);
    for(let i=0;i<Math.floor(span/.214);i++)f.box(s*w*.455,(eave+floor)/2,near+.16+i*.214,.031,eave-floor,.032,0x855e41);
    const zz=l*.234,wx=s*w*.465;
    f.box(wx,upper+.27,zz,.06,.68,.56,0xe4dbc3);
    f.box(wx+s*.04,upper+.27,zz,.035,.557,.427,"glass");
    f.box(wx+s*.066,upper+.27,zz,.03,.55,.034,0xe4dbc3);
    f.box(wx+s*.067,upper+.27,zz,.03,.033,.43,0xe4dbc3);
    f.box(s*w*.44,upper*.55,water+.12,.15,.14,l*.078,beam);
  }
  f.box(0,(eave+floor)/2,land,w*.907,eave-floor,.145,wood);
  const gutter=w*.493,ridgeHalf=w*.127;
  const roofColour=0x53585b;
  for(const s of sides){
    const a=[s*gutter,eave,water-.42],b=[s*gutter,eave,land+.31],
      c=[0,ridge,land+.31],d=[0,ridge,water+.81];
    panel(f,[a,b,c,d],roofColour);
    for(let i=1;i<=22;i++){
      const pct=i/23,outerZ=a[2]*(1-pct)+b[2]*pct,innerZ=d[2]*(1-pct)+c[2]*pct;
      f.rod([s*gutter,eave+.024,outerZ],[0,ridge+.024,innerZ],.025,0x44494b);
    }
    // Clipped front eave over a recessed open gallery.
    const outer=[s*ridgeHalf,ridge-.26,water-.42];
    panel(f,[a,d,outer],roofColour);
    f.rod(a,outer,.074,0x555b61);
    f.box(s*w*.445,(upper+eave)/2,water-.10,.151,eave-upper,.158,beam);
  }
  panel(f,[[-ridgeHalf,ridge-.26,water-.42],[ridgeHalf,ridge-.26,water-.42],[0,ridge,water+.81]],roofColour);
  panel(f,[[-w*.438,eave,land],[w*.438,eave,land],[0,ridge,land]],wood);
  f.box(0,(eave+upper)/2,water+1.38,w*.897,eave-upper,.133,0x634839);
  for(const s of sides)f.box(s*w*.28,(eave+upper)/2,water+1.30,w*.143,(eave-upper)*.84,.055,0x382e29);
  for(const z of [water-.355,water+.035]){
    f.box(0,upper+.095,z,w*.915,.126,.167,beam);
  }
  for(let i=0;i<=6;i++)f.box(w*(i/6-.5)*.894,upper+.533,water-.334,.076,1.01,.077,wood);
  for(const y of [.29,.61,.99])f.box(0,upper+y,water-.334,w*.911,.059,.072,wood);
  // Dormer on the long shore-side elevation.
  const x=w*.338,cy=eave+(ridge-eave)*.30,cz=-l*.106;
  f.box(x,cy+.241,cz,w*.123,.77,1.29,wood);
  f.box(x+w*.065,cy+.26,cz,.066,.582,.907,"cream");f.box(x+w*.070,cy+.26,cz,.052,.484,.778,"glass");
  f.box(x+w*.075,cy+.26,cz,.029,.48,.038,"cream");f.box(x,cy+.672,cz,w*.16,.094,1.49,roofColour,0,0,-.128);
}

export function workshopSteps(f,{size:[w,l,h]}){
  const top=h*.59,start=-l*.465,landing=l*.221,end=l*.482,steel=0x899296,edge=0xc59945;
  const rail=h-top-.049,stepCount=8,frontY=.087;
  for(const s of sides){
    const x=s*w*.419;
    f.box(x,.19,0,.049,.070,l*.953,steel);
    for(const z of [start+.12,end-.05]){
      f.rod([x,.148,z],[x,.251,z],.028,iron);f.wheel(x,.086,z,.081,.059);
    }
    f.rod([x,.18,start+.18],[x,top-.051,landing],.039,steel);
    f.rod([x,.19,end-.045],[x,top-.05,landing-.30],.039,steel);
    f.rod([x,.21,start+.23],[x,top-.05,end-.14],.029,steel);
    f.rod([x,.21,end-.11],[x,frontY+(top-frontY)*.47-.04,start+(landing-start)*.47],.030,steel);
    for(const t of [0,.5,1]){
      const z=start+(landing-start)*t,y=frontY+(top-frontY)*t;
      f.rod([x,y,z],[x,y+rail,z],.020,steel);
    }
    for(const off of [.44,1])seam(f,[[x,frontY+rail*off,start],[x,top+rail*off,landing],[x,top+rail*off,end]],.021,steel);
    f.rod([x,top,end],[x,top+rail,end],.020,steel);
  }
  for(let i=0;i<stepCount;i++){
    const t=i/stepCount,z=start+(landing-start)*t,y=frontY+(top-frontY)*t;
    for(let slat=0;slat<4;slat++)f.box(0,y,z+(slat-1.5)*.051,w*.88,.055,.039,steel);
    f.box(0,y+.018,z-.09,w*.872,.021,.027,edge);
  }
  f.box(0,top,(landing+end)/2,w*.895,.073,end-landing+.110,steel);
  for(const z of [start+.135,end-.075])f.box(0,.19,z,w*.856,.058,.066,steel);
}

export function stockAnchor(f){
  const rust=0x795344;
  f.rod([0,.161,0],[0,2.031,0],.095,iron,.049);
  f.part(new TorusGeometry(.120,.027,8,20),iron,0,2.143,0);
  seam(f,[[0,1.791,-.679],[0,1.878,-.624],[0,1.915,-.522],[0,1.915,.608]],.039,iron);
  for(const [y,z] of [[1.785,-.69],[1.915,.628]])f.egg(0,y,z,.129,.13,.13,rust);
  for(const s of sides){
    seam(f,[[0,.16,0],[s*.22,.142,0],[s*.469,.225,0],[s*.603,.348,0],[s*.688,.51,0]],.073,rust);
    const tip=[s*.722,.688,-.003],root=[s*.444,.239,0],spine=[s*.600,.404,-.085],backSpine=[s*.600,.404,.041];
    for(const z of [-.193,.193]){
      const shoulder=[s*.656,.483,z];
      panel(f,[root,shoulder,spine],iron);panel(f,[tip,spine,shoulder],iron);
      panel(f,[root,shoulder,backSpine],rust);panel(f,[tip,backSpine,shoulder],rust);
    }
  }
}

export function quayRing(f){
  const orange=0xdf6638,caseColour=0xac4536,rail=0x74898f,white=0xe5dfca;
  const y=.791;
  for(const side of sides){
    f.box(side*.465,.70,.139,.038,1.40,.039,rail);
    f.box(side*.465,1.405,.138,.055,.046,.056,rail);
  }
  for(const yy of [.157,1.39])f.box(0,yy,.14,.978,.046,.057,rail);
  const shell=Array.from({length:49},(_,i)=>[Math.cos(i*Math.PI/24)*.464,y+Math.sin(i*Math.PI/24)*.47]);
  panel(f,shell.slice(0,-1).map(([x,y])=>[x,y,.066]),caseColour);
  for(let i=1;i<shell.length;i++){
    const [a,b]=[shell[i-1],shell[i]];
    panel(f,[[...a,.068],[...b,.068],[...b,-.116],[...a,-.116]],caseColour);
  }
  const cap=shell.slice(4,21).map(([x,y])=>[x,y,-.122]);
  panel(f,cap,caseColour);
  f.part(new TorusGeometry(.291,.079,12,40),orange,0,y-.059,-.047);
  for(let j=0;j<4;j++)f.part(new TorusGeometry(.291,.080,12,9,.305),white,0,y-.059,-.047,0,0,j*Math.PI/2+.55);
  f.box(.006,y+.006,-.071,.076,.28,.034,0xe3ddc8,0,0,.071);
  f.egg(.016,y+.152,-.071,.134,.079,.051,white);
  f.egg(-.004,y-.132,-.071,.124,.048,.049,white);
  seam(f,[[.207,y+.179,-.14],[.032,y+.11,-.149],[-.242,y+.176,-.143],[-.347,y-.028,-.141],[-.329,y-.236,-.14],
    [-.163,y-.397,-.138],[.124,y-.425,-.136],[.307,y-.286,-.136],[.339,y-.061,-.142],[.267,y+.162,-.142]],.008,white);
}

