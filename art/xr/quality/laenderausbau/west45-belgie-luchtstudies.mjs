import {TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {blades,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";

const sides=[-1,1],silver=0x9ca3a5,red=0xb9493b,black=0x313638,grey=0x818a8b;
function roundel(f,x,y,z,r){for(const [factor,col] of [[1,0xc05444],[.67,0xd7ae44],[.34,black]]){
  f.rod([x,y,z],[x,y+.009,z],r*factor,col);y+=.010;}}
function verticalFin(f,shape,w,col){for(const s of sides)panel(f,shape.map(([z,y])=>[s*w,y,z]),col);
 for(let i=0;i<shape.length;i++){const a=shape[i],b=shape[(i+1)%shape.length];
   panel(f,[[-w,a[1],a[0]],[w,a[1],a[0]],[w,b[1],b[0]],[-w,b[1],b[0]]],col);}}
export function meteor(f,{size:[w,l,h]}){
  const y=h*.405;
  f.hull([[-.487,.018,.402,.025],[-.468,.038,.405,.072],[-.424,.049,.408,.105],[-.318,.061,.42,.143],[-.19,.066,.432,.145],[.098,.067,.442,.145],[.289,.047,.452,.11],[.464,.022,.471,.062],[.486,.009,.47,.022]].map(([z,b,cy,ry])=>[l*z,w*b,h*cy,h*ry]),silver,20);
  const canopy={y:h*.54,z:-l*.227,width:w*.116,height:h*.172,depth:l*.215};
  f.egg(0,canopy.y,canopy.z,canopy.width,canopy.height,canopy.depth,"glass");canopyFrame(f,canopy,[-.61,.43],silver);
  for(const s of sides){
    f.slab([[s*w*.044,-l*.137],[s*w*.281,-l*.108],[s*w*.473,-l*.041],[s*w*.499,-l*.024],[s*w*.489,l*.042],[s*w*.257,l*.078],[s*w*.042,l*.118]],h*.389,.080,silver);
    const x=s*w*.196,cy=h*.418,r=w*.049;
    f.hull([[-.232,.855],[-.217,1],[-.149,1.08],[-.012,1.15],[.095,.955],[.175,.69],[.187,.50]].map(([z,b])=>[l*z,r*b,cy,r*.925*b]),silver,24);
    f.parts.at(-1).translate(x,0,0);
    f.rod([x,cy,-l*.232],[x,cy,-l*.235],r*.837,black);
    f.part(new TorusGeometry(r*.874,.049,8,32),red,x,cy,-l*.235);
    f.slab([[s*w*.012,l*.29],[s*w*.17,l*.352],[s*w*.19,l*.393],[s*w*.033,l*.42]],h*.542,.064,silver);
    roundel(f,s*w*.35,h*.389+.088,-l*.006,w*.043);
    seam(f,[[s*w*.046,h*.418,-l*.448],[s*w*.063,h*.432,-l*.29],[s*w*.066,h*.446,-l*.147]],.054,red);
    f.rod([s*w*.192,h*.371,.21],[s*w*.19,.223,.51],.059,grey);wheel(f,s*w*.19,.218,.51,.218);}
  verticalFin(f,[[l*.258,h*.485],[l*.323,h*.755],[l*.371,h*.934],[l*.417,h*.96],[l*.442,h*.935],[l*.482,h*.494]],.050,silver);
  f.egg(0,h*.402,-l*.478,w*.049,h*.094,l*.034,red);
  for(const s of sides){const x=s*.062;for(const [j,c] of [[0,black],[1,0xdab546],[2,red]])
    f.box(x,h*.801,l*(.367+j*.006),.028,h*.083,l*.006,c); }
  f.rod([0,y-.27,-l*.324],[0,.189,-l*.35],.045,grey);wheel(f,0,.175,-l*.349,.17);
}
export function trainer(f,{size:[w,l,h]}){
  const yellow=0xe3ae42,y=h*.478;
  f.hull([[-.441,.039,.465,.119],[-.413,.062,.473,.162],[-.292,.070,.472,.18],[-.155,.074,.478,.171],[-.002,.071,.483,.165],[.312,.030,.507,.085],[.458,.016,.526,.051]].map(([z,b,cy,ry])=>[l*z,w*b,h*cy,h*ry]),yellow,16);
  const top={y:h*.617,z:-l*.093,width:w*.143,height:h*.222,depth:l*.30};
  f.egg(0,top.y,top.z,top.width,top.height,top.depth,"glass");canopyFrame(f,top,[-.49,.56],yellow);
  f.egg(0,y,-l*.432,w*.113,h*.305,l*.098,red);
  f.egg(0,y,-l*.481,w*.043,h*.152,l*.072,red);
  f.rod([0,y,-l*.483],[0,y,-l*.489],.089,0xe5d3a4);
  blades(f,0,y,-l*.463,w*.108,2,"prop",black);
  for(const s of sides){
    const wing=[[s*w*.041,-l*.126],[s*w*.429,-l*.074],[s*w*.491,-l*.017],[s*w*.489,l*.042],[s*w*.044,l*.123]];
    f.slab(wing,h*.378,.072,yellow);
    f.egg(s*w*.479,h*.407,-l*.005,w*.063,h*.168,l*.245,red);
    for(const [z0,z1,c] of [[-.363,-.316,0x41454b],[-.304,-.271,red],[.114,.154,red],[.169,.198,0x56585a]]){
      const width=w*(z0<0?.062:.052);
      panel(f,[[s*width,h*.613,z0*l],[s*(width+.011),h*.598,z1*l],[s*(width+.04),h*.435,(z1+.056)*l],[s*width,h*.433,(z0+.052)*l]],c);}
    f.slab([[s*.07,l*.262],[s*w*.18,l*.367],[s*w*.174,l*.413],[s*.09,l*.395]],h*.536,.050,yellow);
    f.rod([s*.79,h*.364,l*.035],[s*.88,.17,l*.051],.039,grey);wheel(f,s*.88,.173,l*.051,.168);}
  const tail=[[l*.233,h*.509],[l*.377,h*.967],[l*.436,h*.982],[l*.454,h*.934],[l*.408,h*.54]];
  verticalFin(f,tail,.035,yellow);
  for(const s of sides)panel(f,[[s*.039,h*.966,l*.395],[s*.039,h*.965,l*.434],[s*.039,h*.548,l*.402],[s*.039,h*.553,l*.365]],red);
  wheel(f,0,.141,-l*.287,.14);f.rod([0,y-.18,-l*.277],[0,.154,-l*.287],.035,grey);
}
// Hull sections follow the boat keel and cabin shoulders visible on rescue aircraft RS05.
export function seaKingRescue(f,{size:[diam,l,h]}){
 const body=0x30373b,frame=0x414849,signal=0xc84438,gold=0xe9ac42,glazing=0x475b62,tail=l-diam*.5-1.44;
 const sections=[[-5.29,.24,1.42,1.91],[-4.93,.96,1.09,2.28],[-4.22,1.28,.89,2.96],[-3.43,1.45,.77,3.39],[-2.48,1.48,.71,3.43],[1.64,1.47,.72,3.41],[2.94,1.29,.83,3.19],[3.99,.82,1.53,2.97],[4.69,.53,2.01,2.95],[tail,.158,2.60,2.99]];
 const shape=([z,b,lo,hi])=>[[0,lo,z],[b*.78,lo+(hi-lo)*.098,z],[b,lo+(hi-lo)*.32,z],[b,lo+(hi-lo)*.75,z],[b*.77,hi,z],[-b*.77,hi,z],[-b,lo+(hi-lo)*.75,z],[-b,lo+(hi-lo)*.32,z],[-b*.78,lo+(hi-lo)*.098,z]];
 const rings=sections.map(shape);for(let j=0;j+1<rings.length;j++)for(let i=0;i<9;i++){
   const a=rings[j],b=rings[j+1],k=(i+1)%9;panel(f,[a[i],b[i],b[k],a[k]],j<2&&(i<3||i>5)?signal:body);}
 panel(f,rings[0],signal);panel(f,rings.at(-1),signal);
 for(const s of sides){
   const front=[[s*.045,2.12,-5.04],[s*.89,2.10,-4.96],[s*1.16,2.87,-4.22],[s*.76,3.36,-3.46],[s*.045,3.37,-3.48]];
   panel(f,front,glazing);seam(f,[...front,front[0]],.049,frame);
   const side=[[s*1.34,1.96,-4.1],[s*1.474,1.93,-2.53],[s*1.47,2.87,-2.54],[s*1.22,3.095,-3.57]];
   panel(f,side,glazing);seam(f,[...side,side[0]],.052,frame);
   const sideStripe=[[-3.31,1.463,1.75],[-2.41,1.49,1.73],[1.64,1.483,1.79],[2.94,1.303,1.98],[3.99,.833,2.33],[4.69,.54,2.51],[tail,.166,2.74]];
   for(let j=0;j+1<sideStripe.length;j++){
     const a=sideStripe[j],b=sideStripe[j+1],point=(r,dy)=>[s*r[1],r[2]+dy,r[0]];
     for(const [lo,hi,col] of [[0,.142,signal],[.142,.237,gold]])panel(f,[point(a,lo),point(b,lo),point(b,hi),point(a,hi)],col);}
   for(const z of [-1.87,-.86,.17,1.18]){f.box(s*1.487,2.43,z,.058,.662,.680,frame);f.box(s*1.525,2.43,z,.035,.525,.556,glazing);}
   const doorZ=s>0?-.64:-1.91;
   seam(f,[[s*1.494,1.35,doorZ-.51],[s*1.505,2.82,doorZ-.51],[s*1.505,2.82,doorZ+.52],[s*1.494,1.35,doorZ+.52]],.022,0x606465);
   f.hull([[-1.98,.085,1.16,.132],[-1.66,.30,1.14,.377],[-.49,.40,1.12,.414],[.54,.27,1.19,.327],[.95,.08,1.32,.116]],body,16);f.parts.at(-1).translate(s*2.135,0,0);
   for(const z of [-1.32,.13])f.rod([s*1.31,1.90,z],[s*2.11,1.26,z+.11],.065,0xaaaa9c);
   f.rod([s*2.14,1.04,-1.08],[s*2.14,.265,-.965],.081,grey);
   wheel(f,s*2.15,.267,-.965,.264);
   f.egg(s*.527,3.42,-1.01,1.08,1.15,4.69,body);
   f.egg(s*.53,3.43,-3.09,.83,.612,.39,frame);
 }
 f.egg(0,3.30,1.91,.98,1.51,1.01,body);
 f.rod([1.14,3.11,-2.0],[1.78,3.1,-2.0],.065,frame);f.egg(1.81,3.07,-2.0,.32,.31,.57,grey);
 f.rod([0,3.68,-.53],[0,h*.957,-.53],.178,grey);blades(f,0,h*.952,-.53,diam/2,5,"main",body);
 verticalFin(f,[[tail-1.89,2.69],[tail-.62,3.09],[tail+.03,4.14],[tail+.51,4.06],[tail+.38,2.93],[tail-.15,2.62]],.119,signal);
 f.slab([[-.11,tail-1.07],[-1.58,tail-.75],[-1.64,tail-.34],[-.09,tail-.49]],2.91,.075,body);
 blades(f,.177,3.95,tail+.17,1.36,6,"tail",frame);
 f.rod([0,1.66,3.91],[0,.382,4.22],.062,grey);wheel(f,0,.21,4.24,.205);
}

export function aircraftLivery(f,{id,size:[w,l,h]}){
 if(id==="falcon"){
    const y=h*.38,front=-l*.241;
    f.egg(0,y-.55,front,w*.165,.768,.316,grey);f.egg(0,y-.577,front-.107,w*.143,.565,.145,0x343d42);
    verticalFin(f,[[l*.145,y+.154],[l*.308,h*.924],[l*.411,h*.924],[l*.421,h*.895],[l*.372,h*.583],[l*.439,y+.176]],.100,grey);
    for(const s of sides){for(const [j,c] of [[0,black],[1,0xc99a49],[2,red]])f.box(s*.105,h*.849,l*(.345+j*.008),.020,.150,l*.008,c);}
  }else if(id==="nh90"){
    const wCab=1.23,mid=h*.41,deep=h*.231,front=-4.7;
    for(const s of sides){
      const face=[[s*.066,mid+.095,front+.152],[s*.761,mid+.072,front+.524],[s*1.043,mid+deep*.808,front+1.60],[s*.089,mid+deep*.936,front+1.446]];
      const out=face.map(([x,y,z])=>[x*1.023,y+.013,z-.092]);panel(f,out,0x324955);seam(f,[...out,out[0]],.043,0x78838a);
      const corner=[[s*.830,mid+.095,front+.616],[s*1.231,mid+.122,front+1.93],[s*1.217,mid+deep*.68,front+2.062],[s*1.052,mid+deep*.796,front+1.65]];
      panel(f,corner,0x354b58);seam(f,[...corner,corner[0]],.042,0xb4b8b6);
      for(let i=0;i<3;i++){const z=-.65+i*.77;f.box(s*wCab*1.06,mid+.26,z,.043,.75,.635,0xa7aaa7);f.box(s*wCab*1.085,mid+.26,z,.031,.54,.451,0x465c65);}}
  }
}
