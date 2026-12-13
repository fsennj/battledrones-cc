import { upperBody, ulanShoulders, commandCab, evolutionFlanks, steyrBumper } from "./aussenkonturen-at.mjs";
import { pandur, tyre } from "./pandur.mjs";
import { sandviper } from "./sandviper.mjs";
import { dingo } from "./dingo.mjs";
import { husar } from "./husar.mjs";
import { excavatorArm, mv4Tools, mv10Body, mv10Tools } from "./pioniergeraete.mjs";
import { cargoTruck,wheelArch } from "./lastwagen.mjs";
import { panel,parkedWiper } from "./modelloberflaechen.mjs";
import { hydremaTrim, panelBody } from "./land-aussendetails.mjs";
import { running, trackedFinish, articulatedFinish, utilityTrackFinish } from "./kettenfahrwerk.mjs";

// Shared chassis features are dimensioned in metres; axles and superstructures follow the type.
export function road(f,row){
  const {family:k,size:[w,l,h]}=row;
  if(k==="patrol") return husar(f);
  if(k==="dingo" || k==="dingo-ac") return dingo(f,row);
  if(k==="open") return sandviper(f,w,l,h);
  if(k==="hydrema"){
    const austrian=row.country==="AT";
    for(const z of [-.26,.21])for(const s of [-1,1])tyre(f,s,s*w*.39,l*z,h*.24,w*.20);
    if(austrian){
      panelBody(f,w*.80,-l*.405,l*.065,h*.21,h*.56,h*.51,.11,.19,0xb9ab81);
      panelBody(f,w*.665,-l*.392,-l*.175,h*.43,h*1.015,h*.985,l*.038,.09,0xb9ab81);
      for(const z of [-.26,.21])for(const s of [-1,1])wheelArch(f,s*w*.395,l*z,h*.24,h*.272,w*.201,0xad9c74);
    }else{
      f.box(0,h*.38,-l*.17,w*.76,h*.37,l*.47,0xb9ab81);
      f.box(0,h*.72,-l*.27,w*.66,h*.61,l*.19,0xb9ab81);
    }
    const rake=austrian?Math.atan(l*.038/(h*.585)):-.13;
    f.box(0,h*.78,-l*.371,w*.58,h*.27,.071,"glass",rake);
    const sill=h*(.78-.135*Math.cos(rake));
    const screenZ=y=>-l*.371+(y-h*.78)*Math.tan(rake)-.0355/Math.cos(rake);
    for(const side of [-1,1]) parkedWiper(f,side*w*.145,w*.265,sill,screenZ);
    f.rod([0,h*.37,-l*.015],[0,h*.37,l*.14],.23,"rubber");
    if(austrian)panelBody(f,w*.77,l*.096,l*.421,h*.28,h*.67,h*.585,.075,.21,0xc7b185);
    else f.box(0,h*.47,l*.26,w*.72,h*.38,l*.32,0xd0bd8d);
    for(const s of [-1,1])f.rod([s*w*.32,h*.47,l*.19],[s*w*.40,h*.86,l*.40],.11,"dark");
    f.box(0,h*.83,l*.42,w*.96,.39,l*.12,0xb9ab81);
    hydremaTrim(f,w,l,h);
    return;
  }
  if (["apc","evo","ambulance"].includes(k)) {
    const roofHeight=row.country==="AT" && k==="evo" ? 2.2 : undefined;
    pandur(f,k,[w,l,h],roofHeight);
    if(roofHeight!==undefined) evolutionFlanks(f,w,l,roofHeight);
    return;
  }
  cargoTruck(f,k,w,l,h,row.country==="AT"&&k==="unimog");
  if(row.country==="AT" && k==="canvas") steyrBumper(f,w,l,h);
}

// Paired hatch brows on the M-88. Opaque layered glass keeps the narrow
// faces readable when all colours are baked into the catalogue's single mesh.
function m88VisionBlocks(f,w,l,roofY,roofFront,faceSlope) {
  const glass=0x253f47, glint=0x749399;
  for (const side of [-1,1]) {
    const cx=side*w*.167, cz=roofFront+l*.046;
    // The fixed vision block sits flush with the sloped front below each hatch.
    const blockY=roofY-.27, blockZ=roofFront-.27*faceSlope;
    const rake=Math.atan(faceSlope);
    f.box(cx,blockY,blockZ-.025,.40,.175,.072,"dark",rake);
    f.box(cx,blockY,blockZ-.067,.33,.106,.025,glass,rake);
    f.box(cx,blockY+.027,blockZ-.073,.31,.022,.016,glint,rake);
    f.rod([cx,roofY-.012,cz],[cx,roofY+.085,cz],.355,"dark");
    f.rod([cx,roofY+.085,cz],[cx,roofY+.118,cz],.33,"olive");
    f.box(cx,roofY+.13,cz+.20,.21,.048,.064,"dark");
    for (const angle of [-.69,0,.69]) {
      const nx=Math.sin(angle), nz=-Math.cos(angle);
      const yaw=-angle;
      function plate(radius,y,width,height,depth,colour) {
        f.box(cx+radius*nx,roofY+y,cz+radius*nz,width,height,depth,colour,0,yaw);
      }
      plate(.332,.093,.253,.166,.134,"olive");
      plate(.403,.099,.225,.116,.022,0x202928);
      plate(.416,.101,.182,.071,.012,glass);
      plate(.423,.125,.176,.015,.006,glint);
      plate(.371,.181,.261,.033,.126,"light");
    }
  }
}

function greifCab(f,w,l,h,z) {
  const roof=h*.805, front=z-l*.425, brow=front+l*.183;
  panelBody(f,w*.82,front,z+l*.205,h*.49,roof,roof,l*.183,l*.04,"light");
  // The glass is at the roof edge above the glacis. The two hatch openings
  // sit inboard of the stowed side crane, at slightly different heights.
  for(const [x,cz,r,rise] of [[-w*.196,brow+.22,.262,.07],[w*.058,brow+.43,.299,.11]]) {
    f.rod([x,roof-.01,cz],[x,roof+rise,cz],r,"dark");
    f.rod([x,roof+rise,cz],[x,roof+rise+.042,cz],r*.94,"olive");
    for(const side of [-1,1]){
      f.box(x+side*.071,roof+rise+.069,cz+r*.44,.030,.06,.033,"dark");
      f.rod([x+side*.103-.046,roof+rise+.045,cz+r*.82],
        [x+side*.103+.046,roof+rise+.045,cz+r*.82],.025,"light");
    }
    f.rod([x-.084,roof+rise+.099,cz+r*.44],[x+.084,roof+rise+.099,cz+r*.44],.015,"dark");
    for(const a of [-.89,0,.89]) {
      const s=Math.sin(a), c=Math.cos(a);
      const block=(offset,y,width,height,depth,ink)=>f.box(x+s*offset,roof+y,cz-c*offset,width,height,depth,ink,0,-a);
      block(r+.008,rise,.222,.132,.105,"dark");
      block(r+.065,rise+.003,.187,.078,.018,0x20323b);
      block(r+.076,rise+.023,.169,.018,.008,0x859b9d);
      block(r+.033,rise+.081,.233,.028,.12,"light");
      for(const end of [-1,1]) {
        const footX=x+s*(r+.04)+end*c*.109, footZ=cz-c*(r+.04)+end*s*.109;
        f.rod([footX,roof+rise+.090,footZ],[footX,roof+rise+.135,footZ],.012,"olive");
      }
      block(r+.04,rise+.138,.236,.022,.022,"olive");
    }
  }
  // Folding crane runs down one side of the cabin, leaving the roof visible.
  const x=w*.383;
  f.box(x,h*.715,z+l*.15,.24,.46,.40,"olive");
  f.box(x,h*.842,z-l*.022,.227,.205,l*.395,"dark");
  f.box(x,h*.90,z-l*.146,.203,.169,l*.21,"olive");
  f.rod([x-.14,h*.916,z-l*.238],[x+.14,h*.916,z-l*.238],.158,"dark");
  for(const s of [-1,1]) f.box(x+s*.131,h*.912,z-l*.238,.042,.27,.33,"light");
  f.box(0,h*.47,front-.07,w*.97,.24,.14,"metal",-.19);
  for(const side of [-1,1]) {
    const mx=side*w*.413;
    f.rod([mx,h*.60,front+.18],[mx*1.12,h*.845,front+.14],.020,"dark");
    f.box(mx*1.12,h*.86,front+.14,.093,.135,.040,"dark");
    f.box(mx*1.12,h*.86,front+.165,.075,.11,.014,0x8c9997);
  }
}

export function tracked(f,{family:k,size:[w,l,h],country}){
  if(k==="mv4" || k==="mv10"){
    const big=k==="mv10";running(f,w*.86,l*.65,l*.13,h*.19,big?6:5);
    if(big){
      mv10Body(f,w,l,h);
      mv10Tools(f,w,l,h);
    }else{
      f.hull([[-l*.21,w*.30,h*.55,h*.20],[-l*.11,w*.39,h*.56,h*.30],[l*.36,w*.38,h*.57,h*.32],[l*.47,w*.29,h*.50,h*.20]],"olive",8);
      for(let i=0;i<5;i++)f.box(0,h*.84,(-.01+i*.04)*l,w*.50,.055,.065,"dark");
      utilityTrackFinish(f,k,w,l,h);
      mv4Tools(f,w,l,h);
    }
    return;
  }
  if(k.startsWith("tandem")){
    const viking=country==="AT"&&k==="tandem";
    for(const [z,d] of [[-.275,.44],[.26,.46]]){
      running(f,w,l*d,l*z,h*.13,4);
      const front=l*(z-d*.45), rear=l*(z+d*.45), base=h*.265, top=h*.77;
      const inset=z<0?l*d*(k==="tandem-light"?.065:.123):.063;
      panelBody(f,w*.91,front,rear,base,top,top,inset,.101,k==="tandem-light"?"canvas":"olive");
      if(viking){
        panelBody(f,w*.976,front-.115,rear+.018,base-.04,h*.453,h*.478,.13,.057,0x56604e);
        for(const side of [-1,1]){
          const belt=side*w*.487,roof=side*w*.454;
          const flank=(fraction,height)=>[height===0?belt:roof,h*(height===0?.457:.761),
            front+(rear-front)*fraction+(z<0&&height!==0?inset*(1-fraction):0)];
          panel(f,[flank(.07,0),flank(.92,0),flank(.95,1),flank(.10,1)],0x556250);
          panel(f,[flank(.24,0),flank(.55,0),flank(.68,1),flank(.43,1)].map(([px,y,pz])=>[px+side*.003,y,pz]),0x62564b);
          if(z<0){
            const upper=[roof+side*.018,h*.686,front+(rear-front)*.33+inset*.68];
            f.box(upper[0],upper[1],upper[2],.045,h*.134,l*d*.161,0x343e39,0,0,side*.10);
          }
        }
      }
      panelBody(f,w*.90,front+inset-.045,rear-.059,top-.034,top+.075,top+.075,.045,.048,"light");
      if(z<0){
        const y=h*.63, angle=Math.atan(inset/(top-base));
        const glassZ=front+(y-base)*inset/(top-base)-.039;
        for(const s of [-1,1]) {
          f.box(s*w*.205,y,glassZ,w*(viking?.311:.385),h*(viking?.163:.206),.034,"frame",angle);
          f.box(s*w*.205,y,glassZ-.021,w*(viking?.282:.351),h*(viking?.132:.174),.018,"glass",angle);
        }
        if(k==="tandem-light"){
          panelBody(f,w*.88,front-.084,front+.19,h*.285,h*.515,h*.537,.032,.022,"olive");
          f.box(0,h*.45,front-.102,w*.376,.191,.032,"dark");
          for(let i=0;i<5;i++)f.box(0,h*.45+(i-2)*.034,front-.128,w*.334,.012,.026,"metal");
        }else{
          panelBody(f,w*.83,front-.21,front+.16,h*.288,h*.43,h*.545,.104,.026,"olive");
          for(const side of [-1,1])f.rod([side*w*.37,h*.41,front-.06],[side*w*.29,h*.53,front+.08],.048,"metal");
        }
      }
    }
    f.rod([0,h*.33,-l*.08],[0,h*.33,l*.06],.18,"rubber");f.egg(0,h*.81,-l*.18,.65,.25,.65,"dark");
    articulatedFinish(f,k,w,l,h,viking);
    return;
  }
  const turret=["tank","howitzer","ifv"].includes(k), body=turret?(k==="tank"?.79:k==="howitzer"?.69:.96):.96;
  const z=(1-body)*l*.5, r=Math.min(h*.19,w*.17);
  running(f,w,l*body,z,r,k==="tank"||k==="howitzer"||k==="ifv"||(country==="AT"&&k==="command")?7:6);
  f.hull([[z-l*body*.52,w*.39,r*1.80,r*.43],[z-l*body*.34,w*.5,h*.45,h*.16],[z+l*body*.45,w*.50,h*.45,h*.17],[z+l*body*.50,w*.45,h*.41,h*.12]],"olive",8);
  if(country==="AT" && k==="ifv") ulanShoulders(f,w,l,h,z);
  if(turret){
    f.joint="turret";
    const tz=z+(k==="howitzer"?.14:-.07)*l, width=w*(k==="ifv"?.33:.44);
    if(k==="howitzer"){
      panelBody(f,w*.78,tz-l*.175,tz+l*.167,h*.543,h*.925,h*.925,l*.093,l*.025,"light");
    }else if(country==="AT"){
      upperBody(f,k,w,l,h,tz);
    }else{
      f.hull([[tz-l*.15,width*.63,h*.73,h*.14],[tz-l*.065,width,h*.74,h*.19],[tz+l*.14,width*.97,h*.74,h*.18]],"light",8);
    }
    for(const s of [-1,1]){
      const x=s*width*(k==="howitzer"?.77:.85);
      f.box(x,h*.787,tz+l*.127,w*.136,.31,l*.076,"dark");
      f.box(x,h*.874,tz+l*.127,w*.145,.153,l*.085,"olive");
      if(k==="tank"){
        const a=[x,h*.807,tz+l*.164],b=[s*width*.405,h*.807,tz+l*.19];
        f.rod(a,b,.043,"metal");
        for(const zz of [.10,.14])f.rod([x,h*.79,tz+l*zz],[s*width*1.025,h*.85,tz+l*zz],.029,"metal");
      }
    }
    f.rod([0,h*.76,tz-l*.10],[0,h*.77,-l*.5],k==="ifv"?.065:.11,"olive");
    f.egg(width*.30,h*.93,tz,.51,.15,.55,"dark");
    f.egg(-width*.34,h*.89,tz+.21,.49,.11,.51,"olive");
    f.box(-width*.48,h*.90,tz-.14,.24,.19,.22,"frame");
    f.joint="hull";
    for(const s of [-1,1])for(let i=0;i<5;i++){
      const skirtZ=z+l*body*(-.32+i*.154);
      f.box(s*w*.505,r*1.79,skirtZ,.095,r*.6,l*body*.139,"light");
      if(k==="ifv"){
        f.box(s*w*.513,r*1.89,skirtZ,.113,r*.54,l*body*.130,i%2?"olive":0x68735e,0,0,s*.17);
        f.box(s*w*.531,r*2.14,skirtZ,.066,.059,l*body*.107,"metal");
      }
    }
    if(k==="howitzer")f.box(0,h*.77,-l*.472,.32,.26,l*.066,"dark");
  }else if(k==="crane"){
    greifCab(f,w,l,h,z);
  }else{
    if(k==="command"){
      if(country==="AT") commandCab(f,w,l,h,z);
      else panelBody(f,w*.79,z-l*.215,z+l*.39,h*.485,h*.912,h*.925,l*.078,l*.033,"light");
      for(const s of [-1,1]){
        f.box(s*w*.396,h*.718,z+l*.20,.044,h*.29,l*.23,"dark");
        f.box(s*w*.405,h*.718,z+l*.20,.035,h*.265,l*.218,"olive");
      }
    }else panelBody(f,w*.69,z-l*.27,z+l*.19,h*.485,h*.835,h*.835,l*.06,l*.03,"light");
    if(k==="derrick") m88VisionBlocks(f,w,l,h*.835,z-l*.21,l*.06/(h*.35));
    if(k==="command"){f.box(0,h*.9,z,w*.67,.15,l*.41,"olive");f.rod([w*.24,h*.77,l*.20],[w*.24,h*1.15,l*.20],.028,"metal");}
    else{
      if(k==="blade") excavatorArm(f,w,l,h);
      if(k==="derrick") for(const s of [-1,1]){
        f.rod([s*w*.29,h*.70,-l*.22],[s*w*.083,h*.99,l*.32],.107,"olive");
        f.rod([s*w*.26,h*.78,-l*.165],[s*w*.08,h*1.035,l*.32],.065,"dark");
        f.rod([s*w*.29-.115,h*.70,-l*.22],[s*w*.29+.115,h*.70,-l*.22],.148,"metal");
      }
      if(k==="blade" || k==="derrick")f.box(0,h*.25,-l*.48,w*.98,h*.35,.23,"metal",-.20);
    }
  }
  for(let i=0;i<7;i++)f.box(-w*.14,h*.615,z+l*body*(.20+i*.031),w*.38,.035,.045,"dark");
  trackedFinish(f,k,w,l,h,body,z,r);
}
