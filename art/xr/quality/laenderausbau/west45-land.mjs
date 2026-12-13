import {cab,chassis,fireTruck,lamps,wolf} from "../bundeswehr/land.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {tracked} from "../bundesheer/fahrzeuge.mjs";
import {vehicle as arctic} from "./norwegen-fahrzeuge.mjs";
const sides=[-1,1],steel=0x606a6d,wood=0xa17b50,ivory=0xe2dfd0;
const olive={BE:0x656b50,DK:0x596854,FI:0x50604a,IE:0x5a6551,NL:0x656951,SE:0x4b5d4c,ES:0x6c7255,PT:0x646c53,LU:0x53665a};
function rolling(f,row){
  const {country:c,recipe:k,size:[w,l,h]}=row,tram=k==="tram",bus=k==="bus",pass=tram||bus,short=c==="PT"&&tram,engine=c==="DK"||c==="PT"||c==="FI",modules=tram&&!short?(c==="LU"?7:5):1,low=h*.20;
  const ink=({BE:0xe4d8a6,DK:0x983f38,FI:0x994d3d,IE:0xd8bc4d,NL:0x586b80,SE:0xa86742,LU:0x458b94,ES:0xcfd1c9,PT:short?0xd3aa49:0xb16b38})[c];
  for(let i=0;i<modules;i++){
    const d=l/modules, z=(i-(modules-1)/2)*d, bodyH=h*(bus?.76:.58),width=w*(pass?.97:.86);
    const hood=k==="train"&&(c==="FI"||c==="PT");
    const taper=pass?.024:.065;
    f.box(0,low*.76,z,w*.61,h*.16,d*.96,0x394147);
    if(k==="train"&&["DK","NL"].includes(c)){
      const round=c==="DK",y=h*.46,deep=h*.245;
      f.hull([[-d*.495,w*(round?.22:.18),y-.07*h,deep*.54],[-d*.44,w*.385,y-.04*h,deep*.69],[-d*.36,w*.455,y,deep*.80],[-d*.27,w*.476,y+.04*h,deep*1.10],[d*.27,w*.476,y+.04*h,deep*1.10],[d*.36,w*.455,y,deep*.80],[d*.44,w*.385,y-.04*h,deep*.69],[d*.495,w*(round?.22:.18),y-.07*h,deep*.54]],ink,round?16:8);
      for(const s of sides){
        for(const x of [-.19,.19])f.box(x*w,h*.69,s*d*.337,w*.32,h*.141,.09,"glass",-s*.48);
        f.rod([0,h*.56,s*d*.459],[0,h*.56,s*d*.472],.139,ivory);
        for(let j=0;j<13;j++)f.box(s*w*.457,h*.635,d*(-.231+j*.038),.049,h*.095,d*.022,steel);
        if(round){for(const t of sides)f.rod([t*w*.38,h*.55,s*d*.424],[t*.12,h*.454,s*d*.48],.046,ivory);}
        else f.box(0,h*.426,s*d*.445,w*.58,h*.05,.11,0xccac58);
      }
      if(round){for(const zz of [-.13,.08,.19])f.rod([0,h*.751,zz*d],[0,h*.796,zz*d],w*.154,steel);}
    }else if(hood){cab(f,w*.94,z-.25*d,z+.03*d,low,h*.88,.15,ink);
      f.box(0,h*.46,z+d*.245,w*.63,h*.44,d*.48,ink);f.box(0,h*.41,z-d*.38,w*.62,h*.35,d*.24,ink);
      for(const s of sides)for(let j=0;j<8;j++)f.box(s*w*.323,h*.48,z+d*(.04+j*.055),.08,h*.25,.07,steel);}
    else{
      panelBody(f,width,z-d*.495,z+d*.495,low,low+bodyH,low+bodyH,Math.min(d*.08,.5),taper,ink);
      f.box(0,low+bodyH,z,width*.97,h*.035,d*.93,short?0xb5a482:steel);
      const n=pass?Math.max(3,Math.round(d/1.5)):6;
      for(const s of sides)for(let j=0;j<n;j++){
        const x=s*width*.50,zz=z+d*((j+.5)/n-.5)*.88;
        for(const y of bus?[h*.43,h*.78]:[low+bodyH*.66])f.box(x,y,zz,.045,h*(bus?.17:.19),d*.63/n,"glass");
        if(!pass&&j>0&&j<n-1)for(let a=0;a<3;a++)f.box(x+s*.02,h*(.40+a*.033),zz,.05,.035,d*.66/n,steel);
      }
      for(const s of sides){f.box(0,low+bodyH*.68,z+s*d*.476,width*.81,h*.19,.045,"glass",s*.11);
        f.box(0,h*.31,z+s*d*.49,width*.82,h*.046,.06,ivory);
        for(const x of [-.32,.32])f.box(x*w,low+bodyH*.42,z+s*d*.487,.14,.12,.065,ivory);}
    }
    for(const a of [-.31,.31]){const zz=z+a*d;if(!bus)f.box(0,low*.76,zz,w*.71,h*.12,Math.min(2.2,d*.34),steel);
      for(const x of sides)for(const off of pass?[0]:[-.06,.06])f.wheel(x*w*.393,h*(bus?.13:.102),zz+off*d,h*(bus?.13:.107),w*.11);}
    if(i<modules-1)for(let j=0;j<4;j++)f.box(0,h*.50,z+d*(.475+.012*j),w*.88,h*.55,.06,0x4e5654);
  }
  if((tram||(!engine&&k==="train"))&&!bus){
    const y=low+h*.62,z=l*(tram?.13:.26);for(const x of [-w*.13,w*.13]){
      f.rod([x,y,z-.48],[x,y+h*.16,z+.34],.032,steel);f.rod([x,y+h*.16,z+.34],[x,y+h*.27,z-.27],.032,steel);}
    f.box(0,y+h*.27,z-.27,w*.66,.055,.15,steel);
  }
}
function armour(f,row){
  const {country,recipe:k,size:[w,l,h]}=row,ink=olive[country],turret=["ifv","tank","lighttank"].includes(k),box=k==="ifvbox",wedge=k==="wedgetank",length=l*(k==="tank"?.74:k==="lighttank"?.90:wedge?.78:.96);
  if(k==="ifvbox"&&country==="ES")return arctic(f,{...row,id:"m113"});
  if(k==="tank"&&country==="PT")return arctic(f,{...row,id:"leo4"});
  running(f,w*.92,length*.96,0,w*(k==="lighttank"?.109:.12),k==="tank"?6:k==="lighttank"?5:wedge?4:6);
  const base=h*.29,top=h*(turret?.52:wedge?.84:box?.86:.70);
  panelBody(f,w*.94,-length*.49,length*.49,base,top,top,k==="wedgetank"?length*.49:length*.15,.14,ink);
  for(const s of sides)for(let j=0;j<5;j++)f.box(s*w*.473,h*.42,length*(-.34+j*.17),.10,h*.18,length*.15,ink);
  for(let j=0;j<8;j++)f.box(0,top+.03,length*(.24+j*.024),w*.66,.045,.038,steel);
  if(turret){const z=k==="lighttank"?length*.055:-length*.06,tTop=h*.91;panelBody(f,w*(k==="ifv"?.51:.71),z-length*.20,z+length*.20,top,tTop,tTop,h*.10,.15,ink);
    const oy=top+(tTop-top)*.56;f.rod([0,oy,z-length*.17],[0,oy+.032,-l*.52],w*(k==="ifv"?.018:.026),steel);
    f.rod([w*.11,tTop,z+.08],[w*.11,tTop+.06,z+.08],w*.084,ink);}
  if(wedge){
    f.rod([0,top*.78,-length*.30],[0,top*.86,-l*.56],w*.03,steel);
    const paints=[0x747952,0x575e45,0x85775b,0x49564a,0x67694e];
    const slope=z=>base+(top-base)*Math.max(0,Math.min(1,(z+length*.49)/(length*.49)));
    for(const s of sides){
      for(let i=0;i<9;i++){
        const z=length*(-.33+i*.086),x=s*w*.46,can=paints[(i+(s+1))%paints.length];
        f.box(x,h*.525,z,w*.112,h*.32,length*.081,can);
        f.box(x+s*w*.057,h*.52,z,.032,h*.267,length*.068,can);
        for(const edge of [-1,1])seam(f,[[x+s*w*.060,h*.40,z+edge*.17],[x+s*w*.061,h*.522,z],[x+s*w*.060,h*.638,z-edge*.17]],.015,0x59604a);
        f.rod([x-.096,h*.69,z-.063],[x+.096,h*.69,z-.063],.026,0x454c46);
        f.box(x,h*.688,z+.079,.14,.066,.075,0x454c46);}
      const lampZ=-length*.375,x=s*w*.345,y=slope(lampZ)+.11;
      f.box(x,y,lampZ,.31,.22,.27,0x414a41);f.box(x,y,lampZ-.14,.20,.14,.034,0xd4c8a7);
      f.box(x+s*.22,y,lampZ-.11,.10,.12,.055,0xd89955);
      for(let strip=0;strip<4;strip++){
        const x0=s*w*(.055+strip*.080),z0=-length*(.423-strip*.022),z1=z0+length*.22;
        const pts=[[x0,z0],[x0+s*.18,z0+.24],[x0+s*.13,z1],[x0-s*.09,z1-.24]];
        panel(f,pts.map(([xx,zz])=>[xx,slope(zz)+.030,zz]),paints[(strip+(s+1))%paints.length]);}
      const hx=s*w*.235,hz=length*(s>0?.12:.07);
      f.rod([hx,top+.016,hz],[hx,top+.107,hz],.38,0x454c46);
      f.rod([hx,top+.11,hz],[hx,top+.186,hz],.34,paints[s>0?1:0]);
      for(let j=-1;j<=1;j++)f.box(hx+j*.14,top+.23,hz-.146,.118,.096,.115,0x454c46);
      f.rod([hx-.10,top+.204,hz+.097],[hx+.11,top+.204,hz+.097],.025,steel);
      for(const z of [.27,.337,.406])f.box(s*w*.278,top+.07,length*z,.36,.083,.054,0x434e48);
      f.box(s*w*.38,top+.10,length*.287,.20,.15,length*.26,paints[1]);}
    for(let i=0;i<4;i++)f.box(w*(-.145+i*.09),top+.075,length*.04,.073,.044,.43,steel);
  }
  if(box)f.rod([0,top,-length*.11],[0,h*.96,-length*.11],w*.132,ink);
}
function utility(f,row){
  const {country:c,recipe:k,size:[w,l,h]}=row,ink=k==="pickup"||k==="rescue"?0xd9ded8:olive[c],r=w*(k==="heavy"?.218:.191);
  const apc=k==="apc4"||k==="apc6"||k==="scout"&&c==="IE",forward=["forward","cargo","heavy"].includes(k);
  const axle=k==="apc6"||k==="heavy"||k==="cargo"&&["DK","NL"].includes(c)?[-.31,.10,.34]:k==="cargo"&&c==="IE"?[-.35,-.14,.15,.36]:[-.32,.32];
  chassis(f,w,l,r,axle);
  if(apc){panelBody(f,w*.94,-l*.47,l*.48,r*1.15,h*.84,h*.84,.8,.16,ink);
    for(const s of sides){f.box(s*w*.195,h*.68,-l*.39,w*.28,h*.13,.06,"glass",-.39);
      for(let j=0;j<3;j++)f.box(s*w*.47,h*.68,l*(-.16+j*.19),.052,h*.085,.34,"frame");}
    if(c==="IE"){
      panelBody(f,w*.62,-l*.147,l*.178,h*.75,h*.977,h*.96,.33,.11,ink);
      f.rod([0,h*.853,-l*.116],[0,h*.865,-l*.56],.059,steel);
      f.rod([0,h*.867,-l*.48],[0,h*.865,-l*.55],.081,steel);
    }else f.rod([0,h*.84,l*.05],[0,h*.98,l*.05],w*.165,ink);return;}
  const front=forward?-.48:-.24,back=k==="rescue"?.435:k==="pickup"?.10:k==="scout"?.35:k==="forward"?.41:-.14;
  if(k==="open"){f.box(0,r*1.63,0,w*.86,.23,l*.91,ink);for(const s of sides){for(const z of [-.11,.19]){
    f.box(s*w*.21,h*.43,z*l,w*.28,.14,.47,ink);f.box(s*w*.21,h*.54,z*l+.18,w*.28,.36,.11,ink,-.15);}
    for(const z of [-.21,.32])f.rod([s*w*.40,h*.34,l*z],[s*w*.35,h*.95,l*z],.047,steel);
    f.rod([s*w*.35,h*.95,-l*.21],[s*w*.35,h*.95,l*.32],.047,steel);}
    for(const z of [-.21,.32])f.rod([-w*.35,h*.95,l*z],[w*.35,h*.95,l*z],.047,steel);}
  else cab(f,w*.90,l*front,l*back,r*1.40,h*(k==="heavy"?.83:.93),forward?.21:.38,ink);
  if(!forward){panelBody(f,w*.84,-l*.48,-l*.19,r*1.43,h*.56,h*.57,.095,.055,ink);
    f.box(0,h*.44,-l*.482,w*.49,h*.17,.08,"dark");for(let j=-3;j<=3;j++)f.box(j*w*.065,h*.44,-l*.49,.035,h*.15,.04,steel);}
  if(["cargo","pickup","heavy"].includes(k)){
    const a=l*(k==="pickup"?.12:-.105),b=l*.47,cz=(a+b)/2;f.box(0,r*2.21,cz,w*.92,.14,b-a,steel);
    for(const s of sides){if(k!=="heavy")f.box(s*w*.44,r*2.21+h*.12,cz,.085,h*.23,b-a,ink);
      for(let j=0;j<5;j++)f.box(s*w*.459,r*2.21+h*(k==="heavy"?.20:.12),a+(b-a)*j/4,.069,h*(k==="heavy"?.48:.25),.065,steel);}
    if(k==="heavy"){for(const x of [-.21,0,.21])f.rod([x*w,r*2.31+.22,a+.18],[x*w,r*2.31+.22,b-.18],w*.099,wood);
      f.rod([0,r*2.18,a],[0,h*.95,a+.15],.14,steel);f.rod([0,h*.95,a+.15],[0,h*.79,cz+.18],.13,steel);}
    else f.box(0,r*2.21+h*.12,b,w*.90,h*.23,.078,ink);
  }
  if(k==="rescue"){for(const s of sides){f.box(s*w*.46,h*.54,l*.13,.04,h*.075,l*.57,0xd89545);f.box(s*w*.30,h*.95,-l*.10,.18,.13,.24,0x41759a);}
    f.box(0,h*.68,l*.433,w*.72,h*.26,.07,"glass");}
  if(k==="scout"){f.rod([0,h*.94,.02],[0,h*.98,.02],w*.15,ink);
    for(const s of sides)for(const z of [-.31,.33])f.box(s*w*.418,r*2.09,l*z,w*.18,.12,r*2.10,ink);}
  lamps(f,w,r*1.78,-l*.481);
}
export function land(f,row){
  const {recipe:k,size:[w,l,h]}=row;
  if(["train","tram","bus"].includes(k))return rolling(f,row);
  if(["tank","ifv","lighttank","wedgetank","ifvbox"].includes(k))return armour(f,row);
  if(k==="tandem")return tracked(f,{...row,family:"tandem"});
  if(k==="snow")return arctic(f,{...row,id:"yeti"});
  if(k==="fire")return fireTruck(f,{...row,id:["ES","PT"].includes(row.country)?"lf1000":"lf"});
  if(k==="jeep"&&row.country==="IE")return wolf(f,row);
  if(k==="jeep"){
    const ink=olive.BE;chassis(f,w,l,.374,[-.312,.315]);f.box(0,.82,0,w*.86,.37,l*.85,ink);
    f.box(0,1.08,-l*.30,w*.54,.31,l*.30,ink);f.box(0,1.00,-l*.455,w*.44,.45,.073,0x414a44);
    for(let j=-3;j<=3;j++)f.box(j*.076,1.01,-l*.472,.025,.34,.043,ink);
    for(const s of sides){f.box(s*w*.34,1.04,-l*.31,w*.23,.10,l*.25,ink,-.20);
      f.rod([s*w*.32,.98,-l*.435],[s*w*.32,.98,-l*.458],.108,ivory);
      f.box(s*w*.411,1.08,l*.211,.08,.40,l*.48,ink);
      f.box(s*w*.23,.98,.11,.44,.14,.46,0x5c6453);f.box(s*w*.23,1.14,.33,.44,.36,.12,0x5c6453,-.13);
      f.box(s*w*.212,1.51,-l*.123,w*.39,.46,.061,"glass",-.12);}
    f.box(0,1.51,-l*.133,.041,.48,.041,ink,-.12);f.box(0,1.78,-l*.117,w*.86,.058,.07,ink);
    f.wheel(w*.42,.92,l*.36,.31,.12);return;}
  if(k==="tractor"){
    const ink=row.country==="IE"?0xa34437:row.country==="DK"?0x879292:0x56745b;
    for(const s of sides)for(const [z,r] of [[-.32,.195],[.26,.31]]){f.wheel(s*w*.41,h*r,l*z,h*r,w*.19);
      f.rod([s*w*.40,h*r,l*z],[s*w*.51,h*r,l*z],h*r*.62,ivory);}
    f.box(0,h*.31,0,w*.47,h*.18,l*.80,steel);f.box(0,h*.53,-l*.18,w*.54,h*.34,l*.50,ink);
    f.box(0,h*.53,l*.17,w*.39,.11,.48,"dark");f.box(0,h*.64,l*.25,w*.41,.27,.08,"dark");
    f.rod([w*.18,h*.62,-l*.18],[w*.18,h*.97,-l*.18],.039,steel);
    for(const s of sides)f.box(s*w*.38,h*.68,l*.26,w*.25,.07,l*.31,ink);return;}
  if(k==="lift"){const big=row.country==="NL";chassis(f,w,l,h*.112,[-.28,.25]);f.box(0,h*.28,l*.08,w*.81,h*.28,l*.61,0xc99c49);
    cab(f,w*.61,-l*.11,l*.14,h*.39,h*.72,.11,steel);f.box(0,h*.38,l*.34,w*.82,h*.24,l*.17,0xc8a250);
    if(big){for(const s of sides)f.rod([s*w*.18,h*.36,l*.24],[s*w*.12,h*.91,-l*.35],.19,steel);f.box(0,h*.90,-l*.36,w*.99,.17,.74,steel);}
    else for(const s of sides){f.box(s*w*.26,h*.54,-l*.30,.13,h*.91,.15,steel);f.box(s*w*.26,h*.085,-l*.40,.16,.08,l*.23,steel);}return;}
  return utility(f,row);
}
