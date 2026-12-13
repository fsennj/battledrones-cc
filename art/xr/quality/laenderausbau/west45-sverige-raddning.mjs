import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";

const sides=[-1,1],dark=0x283133,metal=0xaeb0ad;
export function nilsson(f,{size:[w,l,h]}){
  const lemon=0xdde148,green=0x35755e,glass=0x344953,r=.383;
  // Body width excludes the mirrors. Roof heights follow the Nilsson raised rear conversion.
  const stations=[[-.49,.379,.414],[-.455,.423,.452],[-.377,.445,.474],[-.26,.449,.516],
    [-.111,.45,.752],[-.032,.449,.876],[.082,.447,.953],[.199,.445,.973],[.451,.44,.971],[.489,.407,.912]];
  const shape=z=>{let i=1;while(i<stations.length-1&&stations[i][0]<z)i++;
    const [za,wa,ya]=stations[i-1],[zb,wb,yb]=stations[i],q=(z-za)/(zb-za);return [wa+(wb-wa)*q,ya+(yb-ya)*q];};
  const sidePoint=(s,z,y,d=0)=>{const [half,roof]=shape(z),frac=Math.max(0,(y-.426)/Math.max(.02,roof-.426));return [s*(w*(half-.048*frac)+d),y*h,z*l];};
  for(let i=1;i<stations.length;i++){
    const prev=stations[i-1],next=stations[i];
    const corners=station=>{const [z,b,top]=station;return [[-w*b,h*.366,z*l],[-w*b,h*.426,z*l],[-w*(b-.048),h*top,z*l],[0,h*(top+.008),z*l],[w*(b-.048),top*h,z*l],[w*b,h*.426,z*l],[w*b,h*.366,z*l]];};
    const a=corners(prev),b=corners(next);for(let k=0;k<a.length-1;k++)panel(f,[a[k],a[k+1],b[k+1],b[k]],lemon);
    if(i===1)panel(f,a,lemon);if(i===stations.length-1)panel(f,b,lemon);}
  const wheelZ=[-.298,.308];
  // Vertical skirts follow both tyre arches; the cut-outs remain open below the wings.
  const skirt=z=>{let bottom=.165*h;for(const axle of wheelZ){const dz=(z-axle)*l,arc=r+.046;if(Math.abs(dz)<arc)bottom=Math.max(bottom,r+Math.sqrt(arc*arc-dz*dz));}return bottom;};
  for(const s of sides){
    const hullSide=(z,y)=>sidePoint(s,z,y,.004);
    for(let j=0;j<88;j++){const za=-.489+j*.977/88,zb=za+.977/88;
      const points=[[za,skirt(za)/h],[zb,skirt(zb)/h],[zb,.432],[za,.432]];panel(f,points.map(([z,y])=>hullSide(z,y)),lemon);}
    for(const axle of wheelZ){const z=axle*l,x=s*w*.386;
      f.rod([x-s*.106,r,z],[x+s*.103,r,z],r,0x292d2c);
      f.rod([x+s*.101,r,z],[x+s*.109,r,z],r*.665,0x696c69);
      for(let j=0;j<5;j++){const a=j*2*Math.PI/5;f.rod([x+s*.112,r,z],[x+s*.115,r+r*.573*Math.cos(a),z+r*.573*Math.sin(a)],.030,metal);}
      f.rod([x+s*.10,r,z],[x+s*.136,r,z],.062,metal);
      const arch=[];for(let j=0;j<=12;j++){const a=j*Math.PI/12,zz=axle+Math.cos(a)*(r+.04)/l,yy=(r+Math.sin(a)*(r+.04))/h;arch.push(sidePoint(s,zz,yy,.013));}seam(f,arch,.017,0x819046);}
    const sidePanel=(outline,col,offset=.018)=>panel(f,outline.map(([z,y])=>sidePoint(s,z,y,offset)),col);
    sidePanel([[-.224,.517],[-.119,.702],[-.039,.777],[-.023,.783],[-.029,.521]],glass);
    sidePanel([[.053,.521],[.063,.862],[.146,.915],[.442,.915],[.445,.729],[.261,.729],[.168,.552]],0x223238);
    for(let j=0;j<9;j++){const za=-.258+j*.08,zb=za+.075;
      const bottom=Math.max(skirt(za+.03)/h,.182),mid=.342,top=.482;
      if(j%2===0)sidePanel([[za,mid],[zb,mid],[zb,top],[za,top]],green);
      else if(bottom<mid)sidePanel([[za,bottom],[zb,bottom],[zb,mid],[za,mid]],green);}
    const stripe=stations.filter(v=>v[0]>=-.111);for(let j=1;j<stripe.length;j++){
      const [za,,ya]=stripe[j-1],[zb,,yb]=stripe[j];sidePanel([[za,ya-.061],[zb,yb-.061],[zb,yb-.039],[za,ya-.039]],green,.020);}
    for(const z of [-.041,.054,.418])f.box(...sidePoint(s,z,.482,.035),.047,.048,.126,dark);
    f.rod(sidePoint(s,-.172,.554,.008),[s*w*.467,h*.537,-l*.172],.023,dark);
    for(const zSpan of [[-.468,-.371],[-.224,.23],[.382,.476]]){
      const [a,b]=zSpan,y=.173;
      sidePanel([[a,y],[b,y],[b,y+.028],[a,y+.028]],0x414840,.023);}
    f.box(s*w*.477,h*.558,-l*.166,w*.065,.094,.138,dark);
    f.box(s*w*.420,h*.493,l*.484,.068,.53,.092,0xac433a);
    for(const a of [0,Math.PI/3,-Math.PI/3]){const cz=.384,cy=.834;
      const ends=[-1,1].map(k=>sidePoint(s,cz+k*.017*Math.sin(a),cy+k*.046*Math.cos(a),.043));
      f.rod(ends[0],ends[1],.021,0x6cacca);}}
  // Sloping windscreen spans the width of the original Volvo front.
  const screen=(s,z,y)=>[s*w*(z<-.18?.398:.361),y*h+.019,z*l];
  panel(f,[screen(-1,-.245,.54),screen(1,-.245,.54),screen(1,-.105,.765),screen(-1,-.105,.765)],glass);
  for(const s of sides){f.rod([s*w*.315,h*.555,-l*.238],[s*w*.066,h*.559,-l*.237],.009,dark);}
  for(const s of sides){const hood=(x,z)=>[s*w*x,(shape(z)[1]+.016)*h,z*l];
    panel(f,[hood(.245,-.463),hood(.32,-.46),hood(.351,-.285),hood(.299,-.301)],green);}
  const bonnetY=shape(-.377)[1]*h+.045;
  for(const a of [0,Math.PI/3,-Math.PI/3])f.rod([-.09*Math.cos(a),bonnetY,-.377*l-.09*Math.sin(a)], [.09*Math.cos(a),bonnetY,-.377*l+.09*Math.sin(a)],.016,0x5687ac);
  f.box(0,h*.252,-l*.489,w*.869,h*.193,.085,lemon);
  f.box(0,h*.349,-l*.495,w*.441,h*.142,.042,dark);
  for(let j=0;j<10;j++)f.box(w*(-.197+j*.044),h*.348,-l*.500,.010,h*.115,.018,0x626d70);
  f.rod([-w*.178,h*.284,-l*.505],[w*.178,h*.411,-l*.505],.012,metal);
  f.rod([0,h*.351,-l*.501],[0,h*.351,-l*.511],.047,metal);
  for(const s of sides){
    const x=s*w*.312,z=-l*.498;
    panel(f,[[x-s*.178,h*.407,z-.005],[x+s*.174,h*.397,z+.015],[x+s*.153,h*.354,z+.014],[x-s*.145,h*.360,z-.005]],glass);
    seam(f,[[x-s*.153,h*.386,z-.015],[x+s*.058,h*.386,z-.012],[x+s*.151,h*.374,z+.003]],.012,0xe7e8d8);
    f.rod([x-s*.014,h*.371,z-.014],[x-s*.014,h*.397,z-.014],.010,0xe7e8d8);
    f.box(s*w*.316,h*.24,-l*.500,w*.164,.085,.034,0x35413e);}
  f.box(0,h*.206,-l*.495,w*.674,.079,.075,dark);
  for(const z of [-.081,.351]){const y=shape(z)[1]*h+.037;
    f.box(0,y,z*l,w*.579,.056,.091,0x455257);f.box(0,y+.034,z*l,w*.551,.032,.071,0x9dafb2);}
  f.box(0,h*.274,l*.489,w*.80,h*.19,.046,lemon);
  f.box(0,h*.706,l*.491,w*.665,h*.276,.038,glass);
  f.box(0,h*.501,l*.496,.018,h*.64,.017,0x646b50);
  f.box(0,h*.196,l*.494,w*.781,.073,.074,dark);
  f.box(0,h*.237,0,w*.662,.156,l*.905,dark);
}

export function sanmit(f,{size:[w,l,h]}){
  const red=0xab302e,black=0x292b2c,stainless=0x999e9e;
  for(const s of sides){const x=s*w*.469;
    seam(f,[[x,h*.065,-l*.444],[x,h*.908,-l*.444],[x,h*.962,-l*.388],[x,h*.962,l*.373],[x,h*.919,l*.445],[x,h*.075,l*.445]],.009,stainless);
    for(const k of sides){const z=k*l*.442;f.rod([x,.005,z],[x,h*.083,z],.019,black);f.rod([-w*.47,h*.079,z],[w*.47,h*.079,z],.008,stainless);}
    f.box(x*.797,h*.091,0,w*.216,.030,l*.875,stainless);
    f.rod([x,h*.396,-l*.44],[x,h*.396,l*.44],.008,stainless);}
  for(const t of [-.415,.346])f.rod([-w*.469,h*.959,t*l],[w*.469,h*.959,t*l],.010,stainless);
  f.box(0,h*.165,l*.077,w*.66,h*.099,l*.502,black);
  f.egg(0,h*.384,l*.087,w*.585,h*.432,l*.409,stainless);
  for(let k=0;k<6;k++)f.box(w*.219,h*(.31+k*.044),l*.139,w*.238,.009,l*.244,stainless);
  f.box(-w*.112,h*.677,l*.028,w*.560,h*.208,l*.373,0xe1dfd5);
  f.egg(-w*.11,h*.762,l*.033,w*.502,.048,l*.341,0xe1dfd5);
  f.rod([-w*.102,h*.786,l*.06],[-w*.102,h*.805,l*.06],.026,black);
  for(const s of sides){f.box(s*w*.226,h*.611,l*.186,w*.242,h*.258,l*.235,black);
    for(let j=0;j<5;j++)f.box(s*w*.35,h*(.511+j*.039),l*.186,.006,.006,l*.164,0x444644);}
  f.egg(0,h*.430,-l*.197,w*.571,h*.424,l*.255,red);
  f.box(0,h*.315,-l*.185,w*.483,h*.172,l*.175,red);
  f.rod([0,h*.443,-l*.23],[0,h*.443,-l*.396],.059,red);
  f.rod([0,h*.443,-l*.368],[0,h*.443,-l*.405],.054,stainless);
  f.rod([0,h*.443,-l*.406],[0,h*.443,-l*.408],.040,black);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;f.rod([Math.cos(a)*.052,h*.443+Math.sin(a)*.052,-l*.252],[Math.cos(a)*.052,h*.443+Math.sin(a)*.052,-l*.272],.005,stainless);}
  f.box(-w*.286,h*.397,-l*.182,.012,h*.136,l*.166,0xd7d6cb);
  f.box(-w*.300,h*.403,-l*.183,.006,h*.032,l*.125,0x58686b);
  f.rod([0,h*.531,-l*.191],[0,h*.710,-l*.191],.041,black);
  for(const s of sides){f.rod([0,h*.682,-l*.190],[s*w*.32,h*.682,-l*.190],.045,black);
    f.rod([s*w*.307,h*.682,-l*.190],[s*w*.343,h*.682,-l*.190],.046,0xb1a05a);}
}

export function gripenCrew(f){
  const green=0x53604b,helmet=0x8b958b,visor=0x232c32;
  figure(f,{family:"pilot",headwear:"bare",suitColour:green,fieldEquipment:false});
  f.joint="head";f.egg(0,1.654,.005,.286,.271,.282,helmet);
  for(const s of sides){f.egg(s*.119,1.612,.014,.065,.136,.135,helmet);
    f.rod([s*.14,1.621,.006],[s*.14,1.628,-.02],.017,dark);}
  f.egg(0,1.652,-.104,.263,.138,.138,visor);
  f.egg(0,1.537,-.133,.187,.161,.14,0x38413e);
  panel(f,[[-.064,1.543,-.187],[0,1.607,-.151],[.066,1.543,-.187],[.042,1.501,-.195],[-.041,1.501,-.195]],0x4b524b);
  for(const s of sides)f.rod([s*.062,1.54,-.157],[s*.135,1.559,-.05],.017,0x353e38);
  f.rod([.047,1.547,-.154],[.081,1.527,-.17],.038,dark);
  const hose=[[.078,1.53,-.174],[.129,1.497,-.187],[.183,1.413,-.177],[.174,1.33,-.16],[.158,1.263,-.132]];
  seam(f,hose,.020,dark);
  for(let j=1;j<hose.length;j++){const a=hose[j-1],b=hose[j];for(let i=1;i<5;i++){const q=i/5,point=a.map((v,k)=>v+q*(b[k]-v));
    f.egg(...point,.045,.017,.043,0x687166);}}
  f.joint="torso";
  for(const s of sides){seam(f,[[s*.157,1.417,.082],[s*.196,1.404,-.053],[s*.162,1.271,-.163],[s*.115,1.099,-.173]],.048,0x697658);
    f.box(s*.123,1.162,-.182,.068,.060,.028,0x404b43);
    f.box(s*.128,1.088,-.177,.124,.143,.046,0x66735b);}
  f.joint="armL";f.box(-.308,1.275,.002,.020,.050,.072,0x3b5c7d);
  f.box(-.32,1.275,-.005,.009,.050,.011,0xc3a555);f.box(-.32,1.274,.002,.009,.010,.072,0xc3a555);
  f.joint="torso";
}
