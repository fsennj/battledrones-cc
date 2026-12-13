import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
const sides=[-1,1],cream=0xe0d9be,brick=0xab8166,dark=0x364149,glass=0x456474,steel=0x6e7776,white=0xdadfd8;

export function brugesHouse(f,{size:[w,l,h]}){
  const e=h*.62,z=-l*.5;f.box(0,e*.5,0,w,e,l,brick);gable(f,0,0,w*.956,l,e,h*.309,0x6a6660,brick);
  for(let i=0;i<6;i++){
    const width=w*(.99-i*.149),base=e+h*.054*i;
    f.box(0,base+.028*h,z,width,h*.057,.28,brick);
    for(const s of sides){const x=s*width*.461;
      f.box(x,base+h*.053,z-.13,.24,.24,.21,0xb79c7f);
      f.rod([x-.059,base+h*.055,z-.12],[x+.016,base+h*.089,z-.11],.086,0x9a7458,.028);}
  }
  f.box(0,h*.954,z-.05,w*.141,.21,.33,0xc6b092);
  for(const s of sides){
    const front=s<0;for(let j=0;j<5;j++)for(const y of [.17,.465])
      opening(f,s*w*.504,h*y,l*(-.377+j*.192),w*.162,h*.169,-s*Math.PI/2);
    if(front)for(const [x,y,a,b] of [[-.307,.18,.203,.24],[-.302,.467,.196,.196],[.073,.467,.187,.196],[.339,.467,.19,.196],[-.09,.747,.111,.142],[.079,.747,.111,.142]])
      opening(f,w*x,h*y,z-.171,w*a,h*b);
  }
  f.box(w*.165,h*.109,z-.129,w*.45,h*.212,.108,cream);
  for(const t of [-.20,-.04,.12,.285])f.box(w*(.17+t*.77),h*.103,z-.204,.044,h*.188,.052,0x9d9883);
  const arc=Array.from({length:17},(_,j)=>{const a=Math.PI*j/16;return [w*(.163+.245*Math.cos(a)),h*(.208+.053*Math.sin(a)),z-.204];});
  seam(f,arc,.091,0xcbbea2);
  const stone=0xc4b69a,light=0xd5c6ab,frame=0x807967;
  // Projecting ashlar bands flank the recesses and wrap each stepped shoulder.
  for(const y of [.068,.345,.587,.626])f.box(0,h*y,z-.159,w*.995,.085,.168,stone);
  for(let k=0;k<6;k++){const bw=w*(.99-k*.149),y=e+h*.054*(k+1);
    for(const s of sides){const x=s*(bw*.5-w*.038);f.box(x,y-.013,z-.158,w*.085,.091,.236,light);
      f.box(x,y+.058,z-.124,w*.056,.083,.16,stone);}}
  for(const [xx,yy,ww,hh] of [[-.307,.18,.203,.24],[-.302,.467,.196,.196],[.073,.467,.187,.196],[.339,.467,.19,.196],[-.09,.747,.111,.142],[.079,.747,.111,.142]]){
    const x=w*xx,y=h*yy,b=w*ww,d=h*hh;
    f.box(x,y,z-.345,b+.13,d+.17,.12,0x514d43);
    f.box(x,y,z-.421,b*.875,d*.906,.038,0x47565a);
    for(const s of sides){f.box(x+s*(b*.5+.015),y,z-.378,.107,d+.205,.295,stone);
      f.box(x,y+s*(d*.5+.035),z-.398,b+.24,.12,.32,light);}
    f.box(x,y,z-.449,.059,d*.91,.061,frame);f.box(x,y+d*.176,z-.454,b*.915,.067,.063,stone);
    for(const t of [-.25,.25])f.box(x+b*t,y+d*.32,z-.446,.024,d*.31,.042,light);}
  for(const s of sides)for(let j=0;j<10;j++)f.box(s*w*.479,h*(.037+j*.061),z-.217,w*(j%2?.047:.068),h*.05,.148,j%2?stone:light);
}
export function depot(f,{size:[w,l,h]}){
  const e=h*.66,z=-l*.5,front=0x8c8174;f.box(0,e/2,.16*l,w,e,.68*l,0x826e5c);
  for(const s of sides){f.box(s*w*.483,e*.5,0,w*.033,e,l,front);for(let j=0;j<8;j++)opening(f,s*w*.502,e*.53,l*(-.425+.121*j),w*.071,e*.308,-s*Math.PI/2);}
  gable(f,0,0,w,l,e,h*.220,0x657071,front);
  for(const s of sides){f.box(s*w*.461,h*.379,z,w*.078,h*.758,.51,front);
    for(let j=0;j<3;j++)f.box(s*w*(.364-j*.125),h*(.735+j*.034),z,w*.127,h*(.16+j*.016),.48,brick);}
  f.box(0,h*.906,z,w*.296,h*.174,.58,front);
  for(let j=-2;j<=2;j++)f.box(w*j*.049,h*.887,z-.325,w*.041,h*.064,.062,0x526b75);
  for(const s of sides){const x=s*w*.073;seam(f,[[0,h*.999,z-.24],[x,h*.981,z-.24],[2*x,h*.952,z-.24]],.10,0x696b66);}
  f.box(0,h*.834,z-.296,w*.814,.16,.114,0x716c62);
  const curve=t=>[w*.425*t,h*(.565+.161*(1-t*t)),z-.22];
  for(let j=0;j<36;j++){
    const a=curve(-1+j/18),b=curve(-1+(j+1)/18);
    panel(f,[a,b,[b[0],h*.819,b[2]],[a[0],h*.819,a[2]]],front);
    seam(f,[a,b],.087,0x584f46);}
  for(const s of sides)f.box(s*w*.149,h*.346,z+.68,.237,h*.68,.34,0x595e5b);
  for(const x of [-.26,0,.26])for(const s of sides)f.box(w*x+s*.513,.08,-l*.16,.077,.109,l*.69,steel);
}
export function waterTender(f,{size:[w,l,h]}){
  const red=0xc54b3e, yellow=0xe4d749, blue=0x3e648e, black=0x3b4344;
  f.box(0,h*.207,l*.015,w*.73,h*.164,l*.897,black);
  for(const s of sides)for(const z of [-.275,.306]){
    const y=h*.159;f.wheel(s*w*.416,y,l*z,y,w*.18);
    f.rod([s*w*.508,y,l*z],[s*w*.517,y,l*z],y*.49,0x979e9a);
    const arch=Array.from({length:13},(_,j)=>[s*w*.472,y+h*.193*Math.sin(j*Math.PI/12),l*z+h*.193*Math.cos(j*Math.PI/12)]);
    seam(f,arch,.091,white);
  }
  f.box(0,h*.534,l*.154,w*.955,h*.678,l*.654,red);
  f.box(0,h*.879,l*.154,w*.966,.096,l*.663,0xb2b5a8);
  const glass=0x354c57;
  const body=[[-.477,.413,.376,.830],[-.451,.456,.325,.91],[-.375,.46,.293,.941],[-.174,.448,.307,.937]];
  const rings=body.map(([z,r,y,t])=>[[-w*r,h*y,l*z],[-w*r,h*(t-.08),l*z],[-w*r*.88,h*t,l*z],[w*r*.88,h*t,l*z],[w*r,h*(t-.08),l*z],[w*r,h*y,l*z]]);
  for(let k=1;k<rings.length;k++)for(let j=0;j<6;j++){const n=(j+1)%6;panel(f,[rings[k-1][j],rings[k][j],rings[k][n],rings[k-1][n]],red);}
  panel(f,rings[0],red);panel(f,rings.at(-1),red);
  f.box(0,h*.701,-l*.479,w*.788,h*.233,.062,glass);
  f.box(0,h*.462,-l*.48,w*.675,h*.174,.072,black);
  f.box(0,h*.279,-l*.487,w*.954,h*.183,.11,white);
  for(let j=0;j<3;j++)f.box(0,h*(.23+j*.045),-l*.497,w*.58,.069,.051,black);
  for(const s of sides){
    const x=s*w*.48;
    f.box(s*w*.36,h*.285,-l*.498,w*.15,.186,.051,0xbec6be);
    f.box(s*w*.458,h*.718,-l*.332,.08,h*.245,l*.153,glass);
    f.box(s*w*.486,h*.677,-l*.421,.086,h*.21,.157,black);
    for(const z of [-.066,.389]){
      f.box(x,h*.512,l*z,.085,h*.587,l*.126,yellow);
      for(let j=0;j<15;j++)f.box(x+s*.044,h*(.245+j*.037),l*z,.018,.016,l*.124,0xc2b94c);}
    for(const centre of [-.291,.133,.222]){
      for(let j=0;j<(centre===.222?2:3);j++){
        const z=centre+j*.026,y=.486;
        for(const [dy,col] of [[0,yellow],[.067,blue]]){
          const v=(yy,zz)=>[s*w*(centre<0?.467:.49),h*yy,l*zz];
          panel(f,[v(y+dy,z),v(y+dy+.069,z-.013),v(y+dy+.069,z+.005),v(y+dy,z+.019)],col);}}}
    f.box(x,h*.21,l*.074,.077,.124,l*.469,steel);
    f.box(s*w*.41,h*.979,-l*.339,w*.104,.118,.181,0x4d7299);}
  f.box(0,h*.966,-l*.337,w*.757,.099,.141,0x576979);
}
export function forklift(f,{size:[w,l,h]}){
  const yellow=0xde9339,ink=0x3b4242;f.box(0,h*.225,l*.045,w*.835,h*.233,l*.591,yellow);
  f.hull([[l*.195,w*.356,h*.335,h*.158],[l*.284,w*.43,h*.32,h*.162],[l*.347,w*.354,h*.30,h*.157]],yellow,14);
  for(const s of sides)for(const [z,r]of [[-.199,.163],[.254,.126]])f.wheel(s*w*.41,h*r,l*z,h*r,w*.203);
  for(const s of sides){const x=s*w*.349;
    f.rod([x,h*.340,l*.138],[x,h*.754,l*.148],.049,ink);f.rod([x,h*.327,-l*.148],[x,h*.753,-l*.114],.053,ink);
    f.box(s*w*.163,h*.524,-l*.317,w*.065,h*.915,.115,ink,-.04);
    f.box(s*w*.164,h*.166,-l*.321,w*.085,h*.31,.077,steel);
    f.box(s*w*.164,.096,-l*.413,w*.121,.083,l*.188,steel);
    f.box(s*w*.329,h*.344,-l*.173,w*.19,.107,l*.207,yellow);}
  f.box(0,h*.763,.012*l,w*.764,.088,l*.282,ink);
  for(const z of [-.07,.01,.09])f.box(0,h*.785,l*z,w*.678,.061,.046,0x5d6460);
  f.box(0,h*.401,l*.055,w*.348,.129,l*.118,ink);f.box(0,h*.481,l*.104,w*.373,h*.151,.101,ink,-.105);
  f.rod([0,h*.329,-l*.082],[0,h*.501,-l*.09],.058,ink);
  f.egg(0,h*.501,-l*.091,w*.194,.061,w*.168,ink);
  for(const z of [-.304,.285])f.box(0,h*.319,l*z,w*.76,.102,.175,dark);
}
export function apronLight(f,{size:[w,l,h]}){
  const caseTop=h*.471,base=h*.117;
  f.box(0,(caseTop+base)/2,0,w*.84,caseTop-base,l*.77,white);
  f.box(0,base*.54,0,w*.908,base,l*.853,0x3a4140);
  f.box(0,caseTop,0,w*.911,.081,l*.811,steel);
  for(const s of sides){
    f.box(s*w*.431,caseTop*.673,.015,l*.021,caseTop*.428,l*.658,0x79827e);
    f.box(s*w*.444,caseTop*.676,-l*.154,l*.023,caseTop*.411,l*.279,white);
    for(let j=0;j<8;j++)f.box(s*w*.455,caseTop*(.53+j*.042),l*.138,.017,.022,l*.26,dark);
    for(const z of [-.346,.346]){f.rod([s*w*.34,base*.62,l*z],[s*w*.481,.078,l*z],.041,steel);f.box(s*w*.481,.043,l*z,.13,.064,.13,steel);}
  }
  for(let j=0;j<4;j++){
    const a=caseTop+(h*.416)*j/4,b=caseTop+(h*.416)*(j+1)/4,r=w*(.16-j*.021);
    f.box(0,(a+b)/2,0,r,b-a,r,0x89918f);f.box(0,b-.045,0,r+.046,.097,r+.046,steel);}
  f.rod([0,h*.866,0],[0,h*.944,0],.068,dark);
  for(const s of sides){
    f.box(s*w*.215,h*.931,0,w*.35,h*.086,l*.21,dark,0,s*.18);
    f.box(s*w*.215,h*.931,-l*.105,w*.302,h*.067,.025,0xa3a9a0);}
}
export function frontStairs(f){
  for(const s of sides){
    const x=s*.527,skin=[[x,.20,-1.14],[x,.78,-1.14],[x,2.23,.711],[x,2.23,1.28],[x,1.53,1.28],[x,1.48,.72]];
    panel(f,skin,white);seam(f,[skin[1],skin[2],skin[3]],.028,steel);
    f.box(x,1.662,1.04,.052,.187,.478,white);
  }
}
export function coastTram(f,{size:[w,l,h]}){
  const shell=0xe5e5dc,sideGlass=0x38484a,step=l/5,bodyBottom=h*.144,eave=h*.869;
  for(let j=-2;j<=2;j++){
    const centre=j*step,near=centre-step*.479,far=centre+step*.479;
    const lo=j===-2?near+step*.19:near,hi=j===2?far-step*.19:far;
    f.box(0,(bodyBottom+eave)*.5,(lo+hi)/2,w*.965,eave-bodyBottom,hi-lo,shell);
    f.box(0,eave,(lo+hi)/2,w*.944,.119,hi-lo,0x8f9998);
    for(const s of sides){
      for(let k=0;k<4;k++){const z=lo+(hi-lo)*(k+.5)/4;
        f.box(s*w*.486,h*.554,z,.047,h*.448,(hi-lo)*.242,sideGlass);
        if(k===1&&j%2===0){
          f.box(s*w*.493,h*.349,z,.032,h*.376,(hi-lo)*.236,sideGlass);
          f.box(s*w*.504,h*.345,z,.016,.024,(hi-lo)*.233,0xdcac42);
          f.box(s*w*.505,h*.431,z,.019,h*.516,.036,0x718080);}
      }
      for(const z of [lo+step*.19,hi-step*.19])f.wheel(s*w*.364,h*.124,z,h*.117,.14);
    }
    if(j<2){f.box(0,h*.502,far+step*.021,w*.902,h*.654,step*.061,0x4e5451);}
    if(Math.abs(j)===2){const s=Math.sign(j),start=s>0?hi:lo,tip=l*.5;
      const at=(width,y,z)=>[width*w,h*y,s*(Math.abs(start)+(tip-Math.abs(start))*z)];
      const layers=[[0,.485,.138,.883],[.47,.463,.143,.871],[.80,.423,.181,.841],[1,.336,.247,.779]];
      const ring=([z,b,bottom,top])=>[at(-b,bottom,z),at(-b,.71,z),at(-b*.80,top,z),at(b*.80,top,z),at(b,.71,z),at(b,bottom,z)];
      const rings=layers.map(ring);
      for(let k=1;k<rings.length;k++)for(let n=0;n<6;n++){const next=(n+1)%6;panel(f,[rings[k-1][n],rings[k][n],rings[k][next],rings[k-1][next]],shell);}
      panel(f,rings.at(-1),shell);
      for(const t of sides){
        const side=[at(t*.492,.39,0),at(t*.493,.744,0),at(t*.444,.794,.69),at(t*.397,.70,.90),at(t*.398,.40,.90),at(t*.455,.347,.55)];
        panel(f,side,sideGlass);
        f.egg(t*w*.26,h*.306,s*(tip+.017),.28,.148,.055,0xc4c6b8);}
      const windshield=[at(-.333,.403,1.011),at(-.309,.724,1.011),at(-.24,.769,1.012),at(.24,.769,1.012),at(.309,.724,1.011),at(.333,.403,1.011)];
      panel(f,windshield,0x31505c);seam(f,[...windshield,windshield[0]],.046,sideGlass);
    }
  }
  const y=eave+.13,z=-step*.12;for(const x of [-.27,.27])seam(f,[[x,y,z-.63],[x,y+.22,z+.33],[x,y+.47,z-.19]],.033,steel);
  f.rod([-.68,y+.47,z-.19],[.68,y+.47,z-.19],.038,dark);
}
export function groundPower(f,{size:[w,l,h]}){
  const green=0x68704f;f.box(0,h*.25,0,w*.882,h*.183,l*.784,0xc4c8c4);
  for(const side of sides)for(const z of [-.298,.290])f.wheel(side*w*.423,h*.181,l*z,h*.177,w*.133);
  const cross=(z,width,hi)=>[[-width*w,h*.343,z*l],[-width*w,hi*h,z*l],[width*w,hi*h,z*l],[width*w,h*.343,z*l]];
  const body=[cross(-.389,.411,.535),cross(-.237,.412,.921),cross(.222,.411,.920),cross(.368,.399,.703)];
  for(let i=1;i<body.length;i++)for(let j=0;j<4;j++){const k=(j+1)%4;panel(f,[body[i-1][j],body[i][j],body[i][k],body[i-1][k]],green);}
  panel(f,body[0],green);panel(f,body.at(-1),green);
  for(const s of sides){f.box(s*w*.42,h*.624,l*.114,.025,h*.422,l*.201,0x596047);
    for(let j=0;j<8;j++)f.box(s*w*.438,h*.626,l*(.033+j*.021),.019,h*.266,.019,steel);
    f.rod([s*w*.31,h*.207,-l*.352],[0,h*.155,-l*.483],.035,steel);}
}
