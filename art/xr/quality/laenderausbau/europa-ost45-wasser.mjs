import {Color,TorusGeometry} from "three";
import {bridge,hull,mast,rails} from "../kroatien/jadran.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const wood=0x997348,linen=0xe4dfcf,iron=0x424c51,red=0xac443c,ochre=0xc6a36b,steel=0x718689;
const sides=[-1,1];
export const flags={BG:[linen,0x508264,red],BY:[red,red,0x487955],EE:[0x4b85aa,iron,linen],LT:[0xe0bd52,0x498464,red],LV:[0x903f4a,linen,0x903f4a],MD:[0x42619b,0xeac551,red],RO:[0x405992,0xe8bc51,red],RU:[linen,0x4f70a4,red],UA:[0x487cae,0xe4c153],KZ:[0x4ba4b3,0x4ba4b3,0xe3bf56],AM:[red,0x426697,0xd99a53],AZ:[0x469eb7,red,0x4c8461],GE:[linen,red,linen]};
export function paint(f,map){
  const swatch=new Color();
  for(const g of f.parts){
    const attr=g.getAttribute("color"),ink=map[swatch.fromBufferAttribute(attr,0).getHex()];
    if(ink===undefined)continue;
    swatch.setHex(ink);for(let i=0;i<attr.count;i++)attr.setXYZ(i,swatch.r,swatch.g,swatch.b);
  }
}
function ring(f,x,y,z,r,c,axis){
  const g=new TorusGeometry(r,r*.16,6,20);
  if(axis==="x")g.rotateY(Math.PI/2);if(axis==="y")g.rotateX(Math.PI/2);
  f.part(g,c,x,y,z);
}
function small(f,{size:[w,l,h]},kind){
  if(kind==="raft"||kind==="rhib"){
    const large=kind==="rhib",tube=w*.123;
    f.slab([[-w*.32,-l*.36],[0,-l*.49],[w*.32,-l*.36],[w*.43,l*.42],[-w*.43,l*.42]],tube*.50,tube*.50,iron);
    for(const s of sides){
      const p=[[s*w*.38,tube*1.24,l*.44],[s*w*.38,tube*1.24,-l*.25],[s*w*.29,tube*1.48,-l*.39],[0,tube*1.65,-l*.47]];
      seam(f,p,tube,large?0x58656a:0xba6541);
      for(const z of [-.21,.03,.26]){ring(f,s*w*.38,tube*1.2,z*l,tube,iron); f.rod([s*w*.47,tube*1.4,(z-.079)*l],[s*w*.47,tube*1.4,(z+.079)*l],tube*.065,linen);}
    }
    if(large){
      bridge(f,0,tube*1.1,-l*.15,w*.36,l*.13,h*.46);
      f.egg(0,h*.30,.08*l,w*.31,h*.24,l*.13,iron);
      seam(f,[[-w*.36,tube*1.4,l*.32],[-w*.31,h*.95,l*.33],[w*.31,h*.95,l*.33],[w*.36,tube*1.4,l*.32]],tube*.18,steel);
      f.egg(0,h*.25,l*.45,w*.23,h*.39,l*.1,iron);
    }else for(const z of [-.23,.04,.27])f.rod([-w*.33,tube*1.45,l*z],[w*.33,tube*1.45,l*z],tube*.85,0xad7758);
    return;
  }
  const kayak=kind==="kayak",main=kind==="yawl"?wood:kayak?red:0x977353;
  f.hull([[-.5,.015,.76,.12],[-.32,.34,.57,.32],[-.06,.49,.51,.44],[.23,.46,.51,.41],[.45,.19,.63,.23],[.5,.01,.74,.11]].map(([z,x,y,d])=>[z*l,x*w,y*(kind==="yawl"?w*.43:h),d*(kind==="yawl"?w*.43:h)]),main,12);
  const y=kind==="yawl"?w*.42:h*.92;
  if(kayak){
    f.egg(0,y,-.01,w*.67,h*.16,l*.32,iron);
    const a=[-w*.8,y*.86,-l*.20],b=[w*.89,y*1.29,l*.21];f.rod(a,b,w*.024,wood);
    for(const s of sides)f.egg(s*w*.74,y*(s<0?.88:1.26),s*l*.18,w*.30,h*.24,l*.17,ochre);
  }else{
    f.egg(0,y*.97,-l*.015,w*.81,y*.11,l*.76,0x614d39);
    const n=l>10?6:3;for(let i=0;i<n;i++)f.box(0,y*1.02,(i/(n-1)-.5)*l*.62,w*(.76-.14*Math.abs(2*i/(n-1)-1)),y*.08,l*.043,wood);
    if(kind!=="yawl")for(const s of sides){
      f.rod([s*w*.23,y*.99,-l*.13],[s*w*1.05,y*1.65,l*.27],w*.022,ochre);
      f.egg(s*w*1.05,y*1.65,l*.27,w*.14,y*.15,l*.10,wood);
    }
  }
  if(kind==="yawl"){
    // Curonian lagoon boats have a flat floor, side board and a short foremast.
    paint(f,{[wood]:0x453c34});
    f.box(0,y*.39,0,w*.51,y*.20,l*.62,0x51473d);
    f.rod([0,y,-l*.09],[0,h,-l*.09],w*.035,wood,w*.018);
    panel(f,[[0,h*.85,-l*.16],[0,h*.97,l*.15],[w*.11,y*1.55,l*.35],[w*.04,y*1.40,-l*.09]],0xb38e76);
    f.rod([0,h*.84,-l*.175],[0,h*.978,l*.159],w*.025,wood);
    f.rod([0,y,-l*.34],[0,h*.66,-l*.34],w*.020,wood,w*.009);
    panel(f,[[0,h*.65,-l*.34],[0,y*1.23,-l*.43],[w*.07,y*1.38,-l*.18]],0xa47f64);
    f.egg(w*.466,y*.65,l*.04,w*.073,y*1.26,l*.205,darkBoard);
    f.rod([0,h,-l*.09],[0,h*1.055,-l*.09],w*.01,wood);
    f.box(0,h*1.035,-l*.105,.034,h*.018,l*.10,0x665b45);
    for(const z of [-.14,-.09,-.052])f.box(0,h*1.047,l*z,.034,h*.025,l*.012,ochre);
  }
}
const darkBoard=0x795a39;
function sailing(f,row){
  const [width,l,h]=row.size,w=row.country==="RU"?14.04:width,d=w*.33,rings=hull(f,w,l,d);
  const n=row.country==="RU"?4:row.country==="BG"?3:2;
  paint(f,{[0x738385]:row.country==="BG"?linen:0x454846,[0x606e70]:wood});
  for(const s of sides)rails(f,rings.map(r=>r[s<0?0:1]),d*.18,w*.006);
  if(row.country==="RU")for(const s of sides){
    const k=s<0?0:1, portPoints=rings.map(r=>[r[k][0]*.952,r[k][1]*.67,r[k][2]]);
    seam(f,portPoints,.255,linen);
    for(let j=0;j<23;j++){
      const z=l*(-.235+j*.0227),x=s*w*(.466+Math.min(0,.10-Math.abs(z/l))*.16);
      f.box(x,d*.691,z,.09,.49,.79,iron);
    }
  }
  f.rod([0,d*1.1,-l*.39],[0,d*1.52,-l*.56],w*.026,wood,w*.013);
  if(row.country==="LV"){
    f.box(0,d*1.25,l*.28,w*.72,d*.60,l*.22,wood);
    for(const s of sides)for(const z of [.22,.28,.34])f.box(s*w*.365,d*1.32,l*z,.045,d*.26,l*.032,ochre);
  }
  let previous=[0,d*1.52,-l*.56];
  for(let j=0;j<n;j++){
    const z=l*(-.26+.56*j/(n-1)),top=h*(j===n-1?.83:.98),tip=[0,top,z+l*.013];
    f.rod([0,d,z],tip,w*.025,wood,w*.009);f.rod(previous,tip,w*.0038,iron);previous=tip;
    for(const s of sides)for(const dz of [-.02,.025])f.rod([s*w*.45,d*1.02,z+l*dz],tip,w*.0035,iron);
    if(j===n-1){f.rod([0,top*.41,z],[0,top*.62,z+l*.11],w*.015,wood);
      if(row.country==="RU")panel(f,[[0,d*1.55,z],[0,top*.81,z+.43],[.55,top*.55,z+l*.102],[1.01,d*1.53,z+l*.14]],linen);
      continue;
    }
    const set=row.country==="RU",courses=set?6:4;
    for(let i=0;i<courses;i++){
      const span=set?w*(.955-.078*i):w*(.88-.112*i),y=top*(set?.338+i*.121:.44+i*.152);
      f.rod([-span,y,z],[span,y,z],w*.012,wood);
      if(set){
        const low=y-top*.095;
        for(const s of sides)panel(f,[[0,y,z],[s*span*.96,y,z],[s*span*.89,low+.43,z-.69],[0,low,z-1.16]],linen);
      }else f.egg(0,y-w*.015,z,span*1.87,w*.049,w*.046,linen);
    }
  }
}
function suurToll(f,{size:[w,l,h]}){
  const deck=4.45,rings=hull(f,w,l,deck);
  paint(f,{[0x738385]:0x30383c,[0x606e70]:0x926f52});
  for(const s of sides)rails(f,rings.map(r=>r[s<0?0:1]),.91,.051);
  // The funnels stand clear of the bridge. The aft deck carries open boat handling gear.
  f.box(0,deck+1.11,-l*.184,w*.64,2.22,l*.20,linen);
  bridge(f,0,deck+2.23,-l*.175,w*.61,l*.17,1.60);
  paint(f,{[0x738385]:0x74624f});
  bridge(f,0,deck+3.91,-l*.163,w*.49,l*.13,1.25);
  paint(f,{[0x738385]:0x796c56});
  for(const z of [-.071,.112]){
    f.rod([0,deck,l*z],[0,deck+8.10,l*z+.72],1.60,ochre,1.53);
    f.rod([0,deck+8.10,l*z+.72],[0,deck+9.22,l*z+.82],1.56,iron);
    for(const s of sides)f.rod([s*w*.32,deck,l*z+2],[s*.95,deck+7.72,l*z+.73],.036,iron);
  }
  for(const [z,hh] of [[-.301,h],[.311,h*.92]]){
    f.rod([0,deck,l*z],[0,hh,l*z+.52],.19,ochre,.064);
    for(const s of sides)f.rod([s*w*.345,deck,l*z+1.5],[0,hh*.77,l*z+.30],.032,iron);
  }
  for(const s of sides){
    f.box(s*w*.274,deck+1.21,l*.234,w*.11,2.42,l*.192,linen);
    f.egg(s*w*.327,deck+3.21,l*.238,w*.124,1.22,l*.111,ochre);
    for(const z of [.201,.275])seam(f,[[s*w*.261,deck,l*z],[s*w*.262,deck+3.46,l*z],[s*w*.341,deck+4.17,l*z]],.116,ochre);
  }
}
function varma(f,{size:[w,l,h]}){
  const deck=5.9,rings=hull(f,w,l,deck);
  paint(f,{[0x738385]:0x39434a,[0x606e70]:0x728082});
  for(const s of sides)rails(f,rings.map(r=>r[s<0?0:1]),.90,.047);
  const wall=0xded6bd;
  for(const [y,ww,zz,dd] of [[deck,.76,.015,.64],[deck+2.48,.72,-.005,.51],[deck+4.96,.69,-.128,.225]]){
    const width=w*ww,depth=l*dd,z=l*zz;
    f.slab([[-width*.43,z-depth*.5],[width*.43,z-depth*.5],[width*.5,z-depth*.42],[width*.5,z+depth*.5],[-width*.5,z+depth*.5],[-width*.5,z-depth*.42]],y,2.48,wall);
    for(const s of sides)for(let j=0;j<9;j++)f.box(s*width*.502,y+1.57,z+depth*(-.37+j*.105),.051,.65,1.02,"glass");
  }
  const cabin=deck+7.44;
  bridge(f,0,cabin,-l*.131,w*.64,l*.141,1.79);
  paint(f,{[0x738385]:wall});
  const funnel=l*.057;
  f.rod([0,deck+4.9,funnel],[0,deck+10.87,funnel+.52],2.48,wall,2.04);
  f.rod([0,deck+10.87,funnel+.52],[0,deck+12.35,funnel+.68],2.04,iron,1.98);
  for(const [z,bottom,top] of [[-.138,cabin+1.80,h],[.199,deck+5.0,h*.981]]){
    f.rod([0,bottom,l*z],[0,top,l*z+.19],.18,z<0?wall:iron,.089);
    for(const yy of [.34,.67,.92])f.box(0,bottom+(top-bottom)*yy,l*z,w*(yy===.92?.30:.19),.109,.18,metalGrey);
  }
  f.egg(w*.11,cabin+3.44,-l*.144,.94,1.42,.94,linen);
  for(const side of sides){
    f.box(side*w*.384,deck+.76,l*.266,.135,1.14,l*.134,wall);
    for(const z of [.21,.29])f.rod([side*w*.36,deck+1.47,l*z],[side*w*.36,deck+2.67,l*z],.084,wall);
  }
}
const metalGrey=0x82898a;
function drazkiMuseum(f,{size:[w,l,h]}){
  const d=2.32,gray=0x899290,brick=0x96594c;
  const rz=[[-.5,.018,1.035],[-.397,.53,1.172],[-.239,.89,1.12],[-.05,.99,1.025],[.18,1,.99],[.38,.79,.94],[.476,.42,.93],[.5,.075,.92]];
  const rows=rz.map(([z,b,hi])=>[[0,-.04,z*l],[-w*b*.36,d*.37,z*l],[-w*b*.49,d*hi,z*l],[0,d*(hi+.08),z*l],[w*b*.49,d*hi,z*l],[w*b*.36,d*.37,z*l]]);
  for(let k=1;k<rows.length;k++)for(let j=0;j<6;j++){const n=(j+1)%6;panel(f,[rows[k-1][j],rows[k][j],rows[k][n],rows[k-1][n]],j===0||j===5?brick:gray);}
  for(const s of sides){
    const path=rows.map(q=>q[s<0?2:4]);rails(f,path,.69,.034);
    const stripe=rows.map(q=>{const a=q[s<0?1:5],b=q[s<0?2:4];return [a[0]+(b[0]-a[0])*.12+s*.012,a[1]+(b[1]-a[1])*.12,a[2]];});seam(f,stripe,.029,linen);
    for(const zz of [-.30,-.235,-.165,.04,.125,.235])f.egg(s*w*(.407+.059*Math.cos(zz*3.5)),d*.846,l*zz,.049,.115,.175,iron);
  }
  f.rod([0,d,-l*.21],[0,d+1.19,-l*.21],w*.191,gray,w*.177);
  for(const s of sides){f.egg(s*.32,d+.85,-l*.21-.723,.30,.15,.060,iron);}
  for(const z of [-.10,-.004]){f.rod([0,d*.98,l*z],[0,d+1.83,l*z+.053],w*.096,gray,w*.09);f.rod([0,d+1.83,l*z+.053],[0,d+1.90,l*z+.055],w*.098,iron);}
  f.rod([0,d,-l*.145],[0,h,-l*.123],.069,steel,.033);
  for(const s of sides)f.rod([s*w*.36,d+.32,-l*.223],[0,h*.96,-l*.126],.018,iron);
  f.egg(0,d*1.02,l*.355,w*.63,.56,l*.120,gray);
  f.box(0,d*1.045,l*.122,w*.38,.24,l*.073,gray);
}
export function watercraft(f,row,kind){
  if(kind==="patrol"&&row.country==="BG")return drazkiMuseum(f,row);
  if(kind==="ice"&&row.country==="EE")return suurToll(f,row);
  if(kind==="ice"&&row.country==="LV")return varma(f,row);
  if(["kayak","raft","rhib","rowing","yawl"].includes(kind))return small(f,row,kind);
  if(kind==="schooner")return sailing(f,row);
  const [overall,l,h]=row.size,w=kind==="paddle"?7.60:overall;
  if(kind==="sub"){
    f.hull([[-.5,.02,.43,.05],[-.43,.33,.43,.28],[-.28,.48,.47,.39],[.18,.49,.47,.40],[.36,.31,.48,.26],[.498,.025,.48,.055]].map(([z,x,y,r])=>[z*l,x*w,y*w,r*w]),0x454e4b,20);
    f.box(0,w*.85,0,w*.57,.13,l*.65,iron);
    f.hull([[-l*.13,w*.07,w*.99,w*.23],[-l*.086,w*.19,w*1.04,w*.29],[l*.018,w*.19,w*1.04,w*.29],[l*.065,w*.055,w*.99,w*.24]],0x57635d,12);
    for(const z of [-.08,-.045,.001]){f.rod([0,w*1.16,z*l],[0,h*(z===-.08?.99:.92),z*l],w*.014,iron);}
    for(const s of sides){f.slab([[0,l*.345],[s*w*.64,l*.366],[s*w*.65,l*.41],[0,l*.416]],w*.48,w*.04,iron);}
    f.box(0,w*.51,l*.43,w*.049,w*.71,l*.065,iron);return;
  }
  const flat=kind==="barge"||kind==="ferry", d=kind==="paddle"?2.40:Math.min(h*.36,w*(kind==="ice"?.40:flat?.19:.31));
  const rings=hull(f,w,l,d,flat);
  const colour=kind==="research"&&row.country==="UA"?red:kind==="ice"&&row.country==="RU"?0x333b3c:kind==="paddle"?0x323c40:kind==="patrol"||kind==="monitor"?0x768785:kind==="trawler"?0x667f7c:kind==="liner"||kind==="hydrofoil"?linen:kind==="tanker"?0x414a4f:0x596169;
  paint(f,{[0x738385]:colour,[0x606e70]:kind==="paddle"?wood:0x85867c});
  for(const s of sides){rails(f,rings.map(r=>r[s<0?0:1]),Math.min(.92,h*.09),Math.max(.023,w*.005));
    for(const z of [-.31,.28])f.rod([s*w*.39,d*1.02,z*l],[s*w*.39,d*1.17,z*l],w*.018,iron);}
  if(kind==="barge"){for(let j=0;j<5;j++){f.box(0,d*1.19,l*(-.32+j*.16),w*.80,d*.36,l*.15,0x777764);for(const s of sides)f.box(s*w*.28,d*1.38,l*(-.32+j*.16),w*.016,.05,l*.14,steel);}return;}
  if(kind==="ferry"){
    const rail=row.country==="KZ"||row.country==="GE"||row.country==="AZ";
    for(const s of sides){
      for(let j=0;j<4;j++)f.box(s*w*.40,d*1.59,(-.32+j*.21)*l,w*.10,d*1.18,.026*l,linen);
      f.box(s*w*.399,d*2.31,0,w*.18,d*.31,l*.77,linen);
      if(rail)for(const offset of [-.045,.045])f.box((s*.18+offset)*w,d*1.05,0,w*.014,.065,l*.94,iron);
    }
    bridge(f,0,d*2.49,-l*.27,w*.88,l*.17,h*.14);
    if(rail){f.box(0,d*2.45,l*.12,w*.93,d*.16,l*.28,linen);for(const s of sides)f.box(s*w*.35,d*2.87,l*.122,w*.16,h*.17,l*.07,red);}
    f.box(0,d*1.025,l*.46,w*.63,.15,l*.10,steel,-.10);
    mast(f,0,d*2.49+h*.14,-l*.24,h*.22);return;
  }
  if(kind==="liner"||kind==="hydrofoil"||kind==="paddle"){
    const hydro=kind==="hydrofoil",paddle=kind==="paddle",y=d*1.01;
    f.box(0,y+h*.12,0,w*.83,h*.24,l*.68,linen);f.box(0,y+h*.251,0,w*.88,h*.04,l*.70,linen);
    for(const s of sides)for(let j=0;j<13;j++)f.box(s*w*.417,y+h*.143,l*(-.29+j*.048),w*.018,h*.137,l*.035,"glass");
    bridge(f,0,y+h*.27,-l*.17,w*.63,l*.20,h*.18);
    if(hydro){for(const z of [-.31,.21]){for(const s of sides)f.rod([s*w*.40,d*.56,z*l],[s*w*.62,-d*.36,z*l],w*.022,steel);f.box(0,-d*.35,z*l,w*1.35,d*.10,l*.035,steel);}}
    if(paddle){for(const s of sides){
      const inner=s*w*.43,outer=s*overall*.496,zc=l*.073,rr=3.47,axis=d*.89;
      const centre=s*(w*.5+overall*.5)*.50;
      f.box(centre,axis,zc,Math.abs(outer-inner),.35,rr*2,iron);
      ring(f,centre,axis,zc,rr*.87,ochre,"x");
      for(let j=0;j<12;j++){const a=j*Math.PI/6;f.box(centre,axis+rr*.76*Math.cos(a),zc+rr*.76*Math.sin(a),Math.abs(outer-inner)*.77,.27,.65,wood,-a);}
      const rim=[];
      for(let j=0;j<=16;j++){
        const a=j*Math.PI/16,dy=axis+.80*rr*Math.sin(a),dz=zc+rr*Math.cos(a);
        rim.push([outer,dy,dz]);
        if(j){const last=rim[j-1];panel(f,[[inner,last[1],last[2]],last,[outer,dy,dz],[inner,dy,dz]],linen);}
      }
      panel(f,rim,linen);
      for(const x of [inner,outer])f.box(x,axis-.36,zc,.094,.73,rr*2,iron);
    }
      // The real Radetzky carries a white aft saloon and a railed promenade.
      f.box(0,y+h*.337,l*.147,w*.67,h*.17,l*.245,linen);
      f.box(0,y+h*.431,l*.147,w*.76,h*.024,l*.266,ochre);
      for(const s of sides){
        for(let j=0;j<5;j++)f.box(s*w*.337,y+h*.352,l*(.052+j*.047),.035,h*.09,l*.032,"glass");
        for(let j=0;j<15;j++)f.rod([s*w*.422,y+h*.275,l*(-.334+j*.0475)],[s*w*.422,y+h*.365,l*(-.334+j*.0475)],w*.005,linen);
        f.rod([s*w*.422,y+h*.365,-l*.335],[s*w*.422,y+h*.365,l*.335],w*.006,wood);
      }
      f.rod([0,y+h*.37,l*.119],[0,h*.80,l*.128],w*.092,linen);
      f.rod([0,h*.765,l*.127],[0,h*.835,l*.130],w*.094,iron);
      f.rod([0,y,-l*.32],[0,h,-l*.32],w*.011,wood);
      for(const s of sides)f.rod([s*w*.40,y,-l*.28],[0,h*.83,-l*.32],w*.003,iron);
    }
    return;
  }
  const trawl=kind==="trawler",stern=kind==="tanker",ice=kind==="ice",research=kind==="research",tow=kind==="tug",combat=kind==="monitor"||kind==="patrol";
  const z=l*(stern?.32:trawl?-.17:research?-.14:tow?-.085:0);
  const cabinW=w*(stern?.82:tow?.66:.75), cabinL=l*(tow?.44:stern?.21:ice?.56:.40);
  const levels=ice&&row.country==="RU"?3:ice||research||stern?2:1,step=Math.min(h*.165,w*.32);
  for(let j=0;j<levels;j++){
    const leninUpper=ice&&row.country==="RU"&&j>0;
    const ww=cabinW*(1-.13*j),dd=cabinL*(leninUpper?.58-.10*j:1-.19*j),zz=z-(leninUpper?.141:j*.018)*l;
    f.box(0,d+step*(j+.52),zz,ww,step,dd,combat?steel:linen);f.box(0,d+step*(j+1.01),zz,ww*1.065,step*.08,dd*1.04,steel);
    for(const s of sides)for(let i=0;i<6;i++)f.box(s*ww*.506,d+step*(j+.64),zz+dd*(-.37+i*.147),w*.014,step*.43,dd*.083,"glass");
  }
  const by=d+step*levels,bh=step*.78;
  bridge(f,0,by,z-cabinL*.22,cabinW*.91,cabinL*.40,bh);
  if(kind!=="launch"){if(!(ice&&row.country==="RU"))mast(f,0,by+bh,z-cabinL*.13,h*.28);
    if(!(ice&&row.country==="RU")&&!(research&&row.country==="UA")){
      f.rod([0,by,z+cabinL*.23],[0,by+step*1.33,z+cabinL*.27],w*.081,ice?ochre:steel,w*.069);
      f.rod([0,by+step*1.24,z+cabinL*.27],[0,by+step*1.4,z+cabinL*.272],w*.073,iron);
    }}
  if(tow){for(const s of sides)for(let j=0;j<6;j++)ring(f,s*w*.48,d*.72,l*(-.26+j*.104),w*.061,iron,"x");f.rod([0,d,l*.32],[0,d*1.48,l*.32],w*.046,iron);}
  if(ice&&row.country==="RU"){
    const fore=-l*.26,aft=l*.27;
    f.box(0,d+step*1.53,.171*l,w*.59,step*1.03,l*.228,linen);
    for(const s of sides)for(let j=0;j<7;j++)f.box(s*w*.297,d+step*1.64,l*(.078+j*.029),.095,step*.23,.65,"glass");
    for(const [z,scale] of [[fore,.84],[aft,1]]){
      f.rod([0,d,z],[0,h*scale,z+l*.013],w*.013,ochre,w*.006);
      for(const s of sides)f.rod([s*w*.34,d*1.02,z+l*.043],[0,h*scale*.81,z+l*.01],w*.0028,iron);
      f.box(0,h*scale*.79,z+l*.01,w*.22,.12,.14,steel);
    }
    for(const s of sides){for(const z of [.11,.205]){f.egg(s*w*.345,d+step*1.64,l*z,w*.137,step*.34,l*.075,z>.20?0xb96c46:linen);
      for(const off of [-.038,.038])f.rod([s*w*.28,d+step*1.11,l*(z+off)],[s*w*.345,d+step*1.84,l*(z+off)],.122,steel);}
      f.box(s*w*.37,by+step*.22,-l*.116,w*.075,step*.39,l*.24,linen);}
    f.rod([0,by+step*.22,-l*.221],[0,h*.924,-l*.322],w*.019,ochre,w*.010);
    f.rod([0,h*.924,-l*.322],[0,by+step*.1,-l*.322],.070,iron);
  }
  if(trawl||research){
    for(const s of sides)f.rod([s*w*.36,d,l*.31],[s*w*.29,h*.63,l*.34],w*.025,ochre);
    f.rod([-w*.29,h*.63,l*.34],[w*.29,h*.63,l*.34],w*.03,ochre);
    f.rod([-w*.16,d*1.38,l*.23],[w*.16,d*1.38,l*.23],w*.095,iron);
    if(research){f.box(w*.15,d*1.38,l*.17,w*.29,d*.62,l*.10,0xb26145);f.rod([-w*.27,d,l*.18],[-w*.27,h*.55,l*.18],w*.055,red);f.rod([-w*.27,h*.55,l*.18],[-w*.34,h*.67,l*.34],w*.035,red);}
    if(research&&row.country==="UA"){
      f.box(0,by+step*.58,.009*l,w*.29,step*1.45,l*.095,ochre);
      f.box(0,by+step*1.33,.009*l,w*.29,step*.13,l*.095,iron);
      for(const [x,z,y,rr] of [[w*.143,-l*.100,h*.859,w*.077],[-w*.226,-l*.204,h*.662,w*.041]]){
        f.rod([x,by-.15,z],[x,y,z],.20,linen);
        f.egg(x,y,z,rr*2,rr*2,rr*2,linen);
      }
      for(const s of sides){f.egg(s*w*.339,by-step*.22,-l*.011,w*.13,step*.41,l*.092,0xc97443);
        f.rod([s*w*.285,d,l*.399],[s*w*.25,h*.48,l*.443],w*.027,linen);}
      f.rod([-w*.25,h*.48,l*.443],[w*.25,h*.48,l*.443],w*.028,linen);
    }
  }
  if(stern){for(const s of sides){f.rod([s*w*.13,d*1.20,-l*.40],[s*w*.13,d*1.20,l*.17],w*.025,steel);for(let j=0;j<5;j++)f.rod([s*w*.28,d,-l*(.36-j*.11)],[s*w*.28,d*1.23,-l*(.36-j*.11)],w*.07,red);}}
  if(kind==="monitor"||row.country==="BG"&&kind==="patrol"){const yy=d*1.14;f.rod([0,yy,-l*.34],[0,yy+step*.5,-l*.34],w*.123,steel,w*.095);
    if(kind==="monitor")f.rod([0,yy+step*.3,-l*.36],[0,yy+step*.38,-l*.45],w*.011,iron);}
}

