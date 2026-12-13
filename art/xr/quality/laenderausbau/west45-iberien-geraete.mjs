import {seam,panel} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],dark=0x303535,iron=0x555b59,alloy=0xa8aeaa;
export function wildfirePump(f,{size:[w,l,h]}){
  const black=0x303133,red=0xbb3832;
  // Low sledge runners with swept handholds at each end.
  for(const s of sides){const x=s*w*.427;
    seam(f,[[x,h*.045,-l*.353],[x,h*.045,l*.345],[x,h*.121,l*.477],[x,h*.247,l*.475],[x,h*.257,l*.405]],.014,black);
    seam(f,[[x,h*.045,-l*.353],[x,h*.10,-l*.457],[x,h*.275,-l*.478],[x,h*.341,-l*.408],[x,h*.349,-l*.348]],.014,black);}
  for(const z of [-.407,.402])f.rod([-w*.423,h*(z<0?.347:.257),z*l],[w*.423,h*(z<0?.347:.257),z*l],.014,black);
  for(const z of [-.233,.211])f.box(0,h*.082,z*l,w*.86,.038,.052,iron);
  f.box(0,h*.32,-l*.062,w*.57,h*.42,l*.326,black);
  for(const s of sides){
    const x=s*w*.249,z=-l*.097;
    f.box(x,h*.560,z,w*.262,h*.38,l*.267,iron,0,0,-s*.36);
    for(let i=0;i<7;i++)f.box(x+s*.005,h*(.431+i*.041),z,w*.285,.009,l*.274,0x646565,0,0,-s*.36);
    f.box(x,h*.729,z,w*.268,.065,l*.275,black,0,0,-s*.36);}
  // The moulded upper cover has rounded shoulders and a recessed longitudinal edge.
  const cover=[[-.34,.16,.805,.075],[-.317,.24,.851,.102],[-.288,.283,.861,.116],[-.085,.282,.861,.116],[-.044,.249,.842,.10],[-.034,.201,.814,.069]];
  f.hull(cover.map(([z,b,y,r])=>[z*l,b*w,y*h,r*h]),black,16);
  f.box(0,h*.872,-l*.329,w*.254,h*.065,.025,alloy);
  f.rod([0,h*.454,-l*.20],[0,h*.454,-l*.33],h*.238,black);
  for(let i=0;i<10;i++){const a=2*Math.PI*i/10;f.egg(h*.165*Math.cos(a),h*(.454+.165*Math.sin(a)),-l*.332,.040,.032,.010,iron);}
  f.box(-w*.267,h*.26,-l*.265,w*.207,h*.284,l*.262,black);
  seam(f,[[-w*.327,h*.386,-l*.259],[-w*.35,h*.64,-l*.219],[-w*.263,h*.715,-l*.144]],.015,red);
  const driveX=w*.378,pulleyRadius=h*.102;
  for(const z of [-l*.135,l*.095]){
    f.rod([driveX-.023,h*.224,z],[driveX+.015,h*.224,z],pulleyRadius,black);
    f.rod([driveX+.017,h*.224,z],[driveX+.023,h*.224,z],pulleyRadius*.351,alloy);
    for(const a of [0,2.094,4.189])f.rod([driveX+.017,h*.224,z],[driveX+.017,h*.224+Math.cos(a)*pulleyRadius*.79,z+Math.sin(a)*pulleyRadius*.79],.007,iron);}
  for(const s of sides)f.rod([driveX,h*.224+s*pulleyRadius,-l*.135],[driveX,h*.224+s*pulleyRadius,l*.095],.011,black);
  f.box(w*.218,h*.729,0,w*.275,h*.252,l*.434,black);
  const xFace=w*.36;
  for(let i=0;i<4;i++){const z=l*(-.156+i*.091);
    panel(f,[[xFace,h*.715,z],[xFace,h*.770,z+l*.071],[xFace,h*.715,z+l*.069]],alloy);}
  f.rod([w*.239,h*.724,l*.157],[w*.394,h*.724,l*.157],h*.085,alloy);
  f.rod([w*.24,h*.775,l*.048],[w*.39,h*.757,l*.101],h*.068,iron);
  seam(f,[[w*.298,h*.654,l*.152],[w*.306,h*.489,l*.18],[w*.240,h*.350,l*.152],[w*.117,h*.263,l*.086]],.009,black);
  f.rod([-w*.31,h*.216,-l*.344],[-w*.31,h*.216,-l*.361],h*.077,alloy);
  f.rod([-w*.31,h*.216,-l*.361],[-w*.31,h*.216,-l*.367],h*.061,0xdedbc8);
  for(let j=0;j<6;j++)f.box(w*.215,h*.859,l*(-.152+j*.047),w*.135,.008,.017,black);
  f.egg(0,h*.475,l*.200,w*.576,h*.539,l*.269,black);
  for(const s of sides){f.rod([s*w*.113,h*.489,l*.192],[s*w*.371,h*.55,l*.239],h*.10,iron);
    f.rod([s*w*.367,h*.55,l*.239],[s*w*.388,h*.556,l*.242],h*.103,alloy);}
  f.rod([0,h*.48,l*.267],[0,h*.48,l*.409],h*.126,black);
  f.box(-w*.366,h*.241,-l*.268,.021,h*.225,l*.252,iron);
  f.rod([-w*.379,h*.253,-l*.275],[-w*.389,h*.253,-l*.275],h*.087,alloy);
  f.rod([-w*.389,h*.253,-l*.275],[-w*.392,h*.253,-l*.275],h*.069,0xd5d1c1);
  f.rod([-w*.393,h*.255,-l*.275],[-w*.393,h*.279,-l*.263],.004,black);
  f.rod([0,h*.48,l*.402],[0,h*.48,l*.422],h*.125,alloy);
}
export function lightTower(f,{country,size:[w,l,h]}){
  const packed=country==="PT",paint=packed?0x415550:0xbc4633;
  const bw=w*(packed?.90:.57),bl=l*(packed?.82:.58),base=h*(packed?.134:.034),top=h*(packed?.62:.23),mastZ=bl*.14;
  f.box(0,base*.66,0,bw*.998,base*.95,bl,dark);
  f.box(0,(base+top)/2,0,bw,top-base,bl,paint);
  f.box(0,top+.012,0,bw*1.015,.041,bl*1.011,iron);
  for(const s of sides){
    f.box(s*bw*.502,(base+top)*.51,0,.024,(top-base)*.813,bl*.75,paint);
    for(let j=0;j<6;j++)f.box(s*bw*.516,base+(top-base)*(.30+j*.075),bl*.154,.026,(top-base)*.023,bl*.323,dark);
    for(const k of sides){const x=s*w*(packed?.443:.479),z=k*l*(packed?.395:.461),pivot=base*.72;
      f.rod([s*bw*.343,pivot,k*bl*.392],[x,pivot,z],packed?.021:.034,iron);
      f.rod([x,.039,z],[x,pivot+.061,z],.020,alloy);
      f.box(x,.023,z,.105,.043,.114,iron);}
    if(packed){f.box(s*bw*.508,top*.704,-bl*.186,.026,(top-base)*.235,bl*.264,0xe0e1d4);
      f.box(s*bw*.525,top*.705,-bl*.21,.014,(top-base)*.068,bl*.141,0x75a24b);}}
  const head=h*(packed?.856:.968);
  for(let j=0;j<4;j++){const y0=top-.026+(head-top)*j/4,y1=top+(head-top)*(j+1)/4,d=bw*(packed?.23:.15)*(1-.17*j);
    f.box(0,(y0+y1)/2,mastZ,d,y1-y0,d*.92,j===0||packed?dark:alloy);}
  const lampW=bw*(packed?.485:.521),lampH=lampW*(packed?.82:.83);
  for(const sx of sides)for(const sz of sides){
    const x=sx*bw*(packed?.293:.351),z=mastZ+sz*bl*.221,tilt=sz*(packed?.23:.29);
    f.rod([0,head,mastZ],[x,head,z],.028,iron);
    f.box(x,head-lampH*.43,z,lampW,lampH,.102,dark,-tilt,sx*sz*.26);
    f.box(x+sx*.016,head-lampH*.43+sz*.060*Math.sin(tilt),z+sz*.063,lampW*.876,lampH*.819,.020,0xebe9d9,-tilt,sx*sz*.26);
    seam(f,[[x*.83,head,mastZ],[x*.85,head-lampH*.82,z],[x*.9,head-lampH*.89,z],[x,head-lampH*.57,z]],.012,dark);}
}
export function shelter(f,{size:[w,l,h]}){
  const roof=0x838571,cloth=0x686e59,darkCloth=0x414838,edge=h*.73;
  for(const s of sides){const x=s*w*.434;
    for(let bay=0;bay<3;bay++){
      const front=l*(-.455+bay*.303),rear=front+l*.303,middle=(front+rear)/2;
      const hem=[[x,.035,front],[x*1.024,.022,middle],[x,.035,rear]];
      const eaves=[[x,edge,front],[x*.992,edge-.036,middle],[x,edge,rear]];
      for(let j=0;j<2;j++)panel(f,[hem[j],hem[j+1],eaves[j+1],eaves[j]],cloth);
      const roofEdge=[[x*1.065,edge-.026,front],[x*1.051,edge-.094,middle],[x*1.065,edge-.026,rear]];
      const ridge=[[0,h,front],[0,h-.069,middle],[0,h,rear]];
      for(let j=0;j<2;j++)panel(f,[roofEdge[j],roofEdge[j+1],ridge[j+1],ridge[j]],roof);
    }
    for(const t of [-.42,-.143,.143,.42]){const z=t*l;
      seam(f,[[0,h+.005,z],[x*1.057,edge,z],[x,edge-.068,z],[x*1.018,.075,z]],.014,0x727762);
      f.rod([x,edge*.958,z],[s*w*.50,.034,z+.07],.009,0x8a8774);}
    const z=s*l*.455;
    f.box(x*1.007,edge*.654,0,.022,edge*.215,l*.176,0x595f4d);
    f.box(x*1.012,edge*.754,0,.029,.030,l*.182,0x4d5448);
    panel(f,[[-w*.434,edge,z],[w*.434,edge,z],[0,h-.018,z]],cloth);
    if(s>0){f.box(0,edge/2,z,w*.864,edge,.022,cloth);continue;}
    for(const k of sides){const a=k*w*.434,b=k*w*.207;
      panel(f,[[a,.022,z],[b,.022,z-.021],[b,edge*.92,z],[a,edge,z]],cloth);
      panel(f,[[b*.98,edge*.928,z-.016],[b*.94,.031,z-.09],[b*.65,.06,z+.057],[b*.73,edge*.906,z+.01]],darkCloth);}
    f.box(0,edge*.961,z,w*.42,edge*.087,.031,cloth);}
  // Fabric end wall is visible in shadow through the open entrance.
  f.box(0,.026,0,w*.855,.035,l*.901,0x514e44);
}
export function maintenanceStand(f,{size:[w,l,h]}){
  const steel=0x939d9b,deck=0x626b6b,platform=h*.68,z0=-l*.418,z1=l*.016,z2=l*.447;
  f.box(0,platform,(z0+z1)/2,w*.962,.10,z1-z0,deck);
  const stepX=-w*.235,stepZ=z0+l*.104;
  f.box(stepX,platform+h*.147,stepZ,w*.40,h*.022,l*.124,deck);
  for(const sx of sides)for(const sz of sides)f.box(stepX+sx*w*.179,platform+h*.077,stepZ+sz*l*.05,.026,h*.136,.026,steel);
  for(const s of sides){const x=s*w*.45;
    for(const z of [z0+.043,z1-.043,z2]){f.wheel(x,h*.054,z,h*.041,.047);f.rod([x,h*.075,z],[x,h*.123,z],.032,steel);}
    f.rod([x,platform,z0],[x,.12,z0],.029,steel);
    f.rod([x,platform,z1],[x,.12,z1],.028,steel);
    f.rod([x,.14,z0],[x,.14,z2],.028,steel);
    f.rod([x,.16,z0],[x,platform-.055,z1],.022,steel);
    f.rod([x,platform,z1],[x,.139,z2],.052,deck);
    f.rod([x,platform+h*.277,z1],[x,h*.391,z2],.024,steel);
    for(const z of [z0,z1])f.rod([x,platform,z],[x,h*.971,z],.023,steel);
    for(const y of [h*.846,h*.970])f.rod([x,y,z0],[x,y,z1],.025,steel);
    f.rod([x,.14,z2],[x,h*.391,z2],.021,steel);}
  for(let i=0;i<7;i++){const r=(i+.5)/7,z=z1+(z2-z1)*r,y=platform*(1-r)+.14*r;
    f.box(0,y,z,w*.911,.045,(z2-z1)*.147,deck);f.box(0,y+.017,z+.058,w*.896,.016,.018,steel);}
}
