import {LatheGeometry, TorusGeometry, Vector2} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],rubber=0x313737,steel=0x58605b,olive=0x686b57,ivory=0xd1cdb5;
function ribbon(f,a,b,col){
 for(let i=0;i<a.length;i++){const n=(i+1)%a.length;panel(f,[a[i],a[n],b[n],b[i]],Array.isArray(col)?col[i]:col);}
}
// Each station specifies longitudinal position, half beam, keel, chine, roof and roof beam fraction.
function shapedHull(f,stations,cols){
 const rings=stations.map(([z,b,k,c,r,roof])=>[[-b*.64,k,z],[b*.64,k,z],[b,c,z],[b*roof,r,z],[-b*roof,r,z],[-b,c,z]]);
 for(let j=1;j<rings.length;j++)ribbon(f,rings[j-1],rings[j],cols);
 panel(f,rings[0],cols[2]);panel(f,rings.at(-1),cols[1]);
 return (z,v,s)=>{const j=stations.findIndex(r=>r[0]>=z),a=stations[j-1],b=stations[j],t=(z-a[0])/(b[0]-a[0]),mix=i=>a[i]+t*(b[i]-a[i]);
   return [s*(mix(1)*(1+v*(mix(5)-1))+.014),mix(3)+v*(mix(4)-mix(3)),z];};
}
function markings(f,sidePoint,pattern,ink){
 for(const s of sides)for(const [z,wide,lean] of pattern){
   const contour=[[z,.035],[z+wide*.84,.035],[z+wide,.39],[z+wide+lean*.9,.98],[z+lean,.98],[z+lean*.53,.55]];
   panel(f,contour.map(([a,y])=>sidePoint(a,y,s)),ink);}
}
function wheel(f,x,y,z,r,width,hub){
 const s=Math.sign(x),face=x+s*width*.46;
 const profile=[[.49,-.45],[.69,-.51],[.88,-.46],[.959,-.35],[.978,-.22],
   [.978,.22],[.959,.35],[.88,.46],[.69,.51],[.49,.45],[.49,-.45]];
 f.part(new LatheGeometry(profile.map(([rad,ax])=>new Vector2(r*rad,width*ax)),40),rubber,x,y,z,0,0,Math.PI/2);
 // Small staggered shoulder lugs meet the rounded rubber carcass.
 for(let i=0;i<32;i++)for(const half of sides){
   const a=Math.PI*(i+(half>0?.33:0))/16;
   f.box(x+half*width*.19,y+r*.966*Math.cos(a),z+r*.966*Math.sin(a),width*.42,r*.061,r*.132,0x39403d,a,0,half*.12);}
 f.rod([face-s*.040,y,z],[face,y,z],r*.575,hub);
 f.rod([face,y,z],[face+s*.028,y,z],r*.409,steel);
 f.rod([face+s*.027,y,z],[face+s*.051,y,z],r*.264,hub);
}
function trackBand(f,width,front,rear,wheelRadius,hub){
 const spread=(rear-front-1.47)/5,axles=Array.from({length:6},(_,j)=>front+.73+j*spread);
 for(const s of sides){const x=s*width*.387,thick=width*.184,outer=x+s*thick*.5,inner=x-s*thick*.5;
   const loop=[[front+.04,.69],[front+.09,.903],[front+.335,1.107],[rear-.314,1.112],[rear-.07,.953],[rear-.023,.609],[rear-.30,.351],[rear-.50,.115],[rear-.672,.053],[front+.674,.053],[front+.486,.113],[front+.24,.33]];
   for(let j=0;j<loop.length;j++){const a=loop[j],b=loop[(j+1)%loop.length],vec=[b[0]-a[0],b[1]-a[1]],length=Math.hypot(...vec),nz=-vec[1]/length*.094,ny=vec[0]/length*.094;
     const v=(xx,p,d=0)=>[xx,p[1]+ny*d,p[0]+nz*d];panel(f,[v(inner,a),v(outer,a),v(outer,b),v(inner,b)],rubber);
     for(const xx of [inner,outer])panel(f,[v(xx,a),v(xx,b),v(xx,b,-1),v(xx,a,-1)],0x474c46);
     const count=Math.ceil(length/.165);
     for(let i=0;i<count;i++){const t=(i+.5)/count,z=a[0]+t*vec[0],y=a[1]+t*vec[1];
       f.box(x,y,z,thick+.012,.042,Math.min(.082,length/count*.54),0x535a54,-Math.atan2(vec[1],vec[0]));}}
   for(const z of axles){const y=wheelRadius+.087;
     f.rod([x-thick*.405,y,z],[x+thick*.405,y,z],wheelRadius,rubber);
     f.rod([outer-s*.085,y,z],[outer-s*.022,y,z],wheelRadius*.866,hub);
     f.rod([outer-s*.023,y,z],[outer+s*.002,y,z],wheelRadius*.444,0x59624f);
     f.rod([outer,y,z],[outer+s*.027,y,z],wheelRadius*.223,hub);}
   for(const z of [front+.303,rear-.291])f.rod([x-thick*.39,.782,z],[x+thick*.39,.782,z],.248,steel);
 }
}
function lid(f,x,y,z,r,col){f.rod([x,y,z],[x,y+.060,z],r,col);}
function crest(f,x,y,z,r,s){for(const [scale,c] of [[1,0xb94c41],[.71,0xd4ac58],[.415,0x536b89]]){
  f.rod([x,y,z],[x+s*.016,y,z],r*scale,c);x+=s*.017;}}
export function tr85m1(f,{size:[w]}){
 const hullCol=0x777767,clad=0x817f6e;
 trackBand(f,w,-3.56,3.62,.424,0x6d705e);
 shapedHull(f,[[-3.67,1.45,1.01,1.25,1.42,.944],[-3.16,1.57,.61,1.35,1.58,.941],[-2.44,1.62,.57,1.42,1.78,.94],[2.89,1.62,.57,1.42,1.72,.95],[3.65,1.53,.75,1.36,1.60,.946]],[steel,steel,hullCol,hullCol,hullCol,steel]);
 for(const s of sides){
   const x=s*w*.489;
   for(let j=0;j<10;j++){const z=-2.79+j*.627;
     f.box(x,1.135,z,.111,.75,.605,clad);
     f.box(x+s*.064,1.449,z,.029,.071,.487,0x717361);
     for(const dz of [-.191,.191])f.box(x+s*.079,1.174,z+dz,.033,.254,.029,0x70725f);}
   const a=[s*1.06,1.76,-2.896],b=[s*1.67,1.66,-2.89],c=[s*1.67,1.311,-3.57],d=[s*1.08,1.348,-3.62];panel(f,[a,b,c,d],clad);
   for(let j=0;j<3;j++)f.box(s*(1.19+j*.156),1.595,-3.153,.034,.047,.074,steel);
   f.rod([s*.631,1.57,-3.16],[s*.66,1.64,-2.89],.074,steel);
   f.box(s*1.15,1.783,2.718,.629,.091,1.07,hullCol);
 }
 // Low broad turret envelope with flared side cheeks and a rear stowage basket.
 const ring=(y,b,nose,back)=>[[-b*.45,y,nose],[b*.45,y,nose],[b,y,nose+.66],[b*.92,y,back-.14],[b*.69,y,back],[-b*.69,y,back],[-b*.92,y,back-.14],[-b,y,nose+.66]];
 const a=ring(1.756,1.17,-1.76,1.20),b=ring(2.053,1.375,-1.915,1.46),c=ring(2.385,1.192,-1.731,1.42),top=ring(2.50,.913,-1.13,.975);
 for(const p of [[a,b],[b,c],[c,top]])ribbon(f,p[0],p[1],p[1]===c?0x68695e:hullCol);panel(f,top,hullCol);
 // Broad hanging nose apron, transverse glacis bars and separate foredeck fittings.
 for(let i=-2;i<=2;i++)f.box(i*.38,.967,-3.58,.372,.606,.088,0x51554c,-.080);
 for(let j=0;j<4;j++){const z=-3.42+j*.182;f.box(0,1.489+j*.062,z,1.41,.068,.068,0x616759);}
 for(const s of sides){
   f.box(s*.795,1.759,-2.38,.47,.089,.351,steel);
   for(let k=0;k<4;k++)f.box(s*.795,1.813,-2.514+k*.081,.36,.022,.026,hullCol);}
 f.egg(0,2.102,-1.75,.853,.683,.655,hullCol);f.rod([0,2.118,-1.882],[0,2.561,-6.28],.104,0x62635b,.071);
 f.rod([0,2.267,-3.32],[0,2.324,-3.867],.137,0x66675f,.120);
 for(const s of sides){const x=s*1.279;
   for(let j=0;j<4;j++){const z=.26+j*.264;f.box(x,2.265,z,.123,.38,.242,0x72715e);f.box(x+s*.069,2.269,z,.039,.059,.206,0x565b51);}
   seam(f,[[x*.84,2.015,.411],[x*.98,2.032,1.243],[x*.814,2.054,1.591]],.042,steel);}
 lid(f,-.517,2.513,.026,.333,olive);
 f.rod([-.517,2.776,-.206],[-.517,2.800,-.141],.269,olive);
 f.rod([-.517,2.793,-.232],[-.517,2.800,-.210],.231,0x87907b);
 for(let j=0;j<4;j++)f.box(-.517+Math.cos(j*1.57)*.153,2.799+Math.sin(j*1.57)*.151,-.239,.037,.038,.027,0x65705d);
 lid(f,.412,2.512,-.114,.248,hullCol);f.box(.465,2.746,-.053,.32,.395,.34,steel);
}
export function mli84m(f,{size:[w,l]}){
 const base=0x627e6c,deep=0x4c6454,brown=0x7d655b;
 trackBand(f,w,-l*.465,l*.472,.391,0x778273);
 const flank=shapedHull(f,[[-l*.50,1.33,1.138,1.405,1.427,.99],[-l*.454,1.49,.769,1.375,1.456,.957],[-l*.291,1.584,.594,1.437,1.618,.945],[-l*.143,1.607,.567,1.445,1.714,.933],[l*.409,1.59,.566,1.415,1.733,.937],[l*.489,1.51,.697,1.373,1.629,.942]],[deep,deep,base,base,base,deep]);
 markings(f,flank,[[-2.60,.57,.19],[-.85,.46,.32],[1.243,.61,-.14]],brown);
 for(const s of sides){for(let i=0;i<4;i++){
   const z=-1.812+i*.972,x=s*1.589;f.box(x,1.273,z,.093,.272,.937,base);
   f.box(x+s*.047,1.352,z,.025,.042,.826,0x778978);}
   f.box(s*1.42,1.52,-2.77,.168,.129,.208,steel);f.egg(s*1.42,1.524,-2.892,.112,.103,.064,ivory);
   for(let j=0;j<3;j++)f.box(s*.463,1.739,1.044+j*.37,.642,.048,.277,deep);
   seam(f,[[s*1.12,1.521,-2.86],[s*1.20,1.602,-2.365],[s*1.20,1.65,-1.92]],.030,deep);}
 // The 2008 photograph shows the modernised Jder roof outline, open below its offset upper mass.
 lid(f,-.265,1.735,-.064,.453,deep);
 const x=-.254;f.box(x,1.922,-.012,.413,.298,.507,deep);
 for(const s of sides){f.box(x+s*.391,2.206,-.044,.157,.638,.548,base,-.329,0,s*.18);
   f.box(x+s*.450,2.405,.078,.238,.293,.741,0x526756,-.18,0,s*.165);}
 for(const s of sides){
   f.rod([x+s*.141,1.964,-.289],[x+s*.352,2.404,-.176],.061,steel);
   f.box(s*.59,1.642,-1.613,.542,.063,.368,base);
   for(let j=0;j<5;j++)f.box(s*.75,1.588,-2.693+j*.077,.424,.019,.027,deep);
   const pts=[[s*.893,1.511,-3.04],[s*1.343,1.507,-3.03],[s*1.293,1.549,-2.72],[s*.850,1.559,-2.74]];
   panel(f,pts,0x718976);}
 f.egg(x,2.322,-.311,.323,.294,.354,steel);f.rod([x,2.33,-.390],[x,2.896,-1.419],.046,0x454f4b,.036);
 crest(f,x-.485,2.283,.04,.109,-1);
 f.rod([.591,1.745,-1.052],[.591,1.777,-1.052],.289,deep);
 f.egg(.591,1.813,-1.057,.572,.291,.542,base);
}

// The Romanian TAB-77 retains a shallow continuous roof; its spare sits against the stern.
export function tab77(f,{size:[w,l]}){
 const paint=0x898774,shade=0x656b58,earth=0x78685e;
 const flank=shapedHull(f,[[-l*.491,1.002,1.23,1.296,1.339,.925],[-l*.385,1.290,.727,1.277,1.526,.868],[-l*.273,1.355,.615,1.29,1.753,.850],[-l*.161,1.375,.589,1.307,1.794,.858],[l*.171,1.376,.592,1.298,1.768,.854],[l*.362,1.349,.625,1.286,1.692,.839],[l*.449,1.185,.748,1.186,1.511,.893]],[shade,shade,paint,paint,paint,shade]);
 markings(f,flank,[[-2.723,.52,.085],[-1.40,.48,-.155],[.977,.42,.12],[2.13,.43,.18]],earth);
 for(const s of sides){
   for(const z of [-.291,-.104,.121,.302]){
     wheel(f,s*w*.410,.551,l*z,.55,.348,0x626656);
     const x=s*w*.474;seam(f,[[x,1.027,l*z-.515],[x,1.237,l*z-.388],[x,1.265,l*z+.327],[x,1.026,l*z+.532]],.047,paint);}
   for(const z of [-.268,.119,.287]){const outline=[[-.17,.23],[.17,.23],[.22,.36],[.18,.50],[-.16,.50],[-.197,.414]].map(([dz,t])=>flank(z*l+dz,t,s));seam(f,[...outline,outline[0]],.020,steel);}
   const x=s*w*.346;f.box(x,1.642,l*.308,.27,.159,.706,shade);
   seam(f,[[x,1.568,l*.254],[x*1.05,1.604,l*.346],[x*.92,1.501,l*.396]],.062,paint);
   const p=flank(-l*.331,.65,s);f.egg(p[0],p[1],p[2],.128,.130,.132,steel);
 }
 lid(f,0,1.785,-l*.145,.393,shade);f.rod([0,1.808,-l*.148],[0,2.171,-l*.146],.441,paint,.258);
 f.egg(0,2.155,-l*.141,.518,.14,.535,paint);
 f.rod([0,1.979,-l*.185],[0,2.112,-l*.431],.040,steel,.031);
 for(const s of sides)f.box(s*.382,1.754,-l*.216,.252,.057,.211,shade);
 for(const s of sides)f.box(s*.279,1.798,l*.134,.424,.055,.584,paint);
 for(const s of sides){
   const x=s*.53;
   panel(f,[[x-.203,1.630,-2.662],[x+.203,1.630,-2.662],[x+.180,1.725,-2.242],[x-.179,1.725,-2.242]],shade);
   f.rod([s*.85,1.619,-2.64],[s*.96,1.481,-3.137],.036,steel);
   for(const z of [-1.217,.748,1.886]){const pi=flank(z,.742,s);f.box(pi[0]+s*.014,pi[1],pi[2],.042,.070,.316,shade);}
 }
 const spareZ=l*.477;f.rod([0,1.075,spareZ-.107],[0,1.075,spareZ+.095],.508,rubber);
 f.part(new TorusGeometry(.394,.117,8,24),rubber,0,1.075,spareZ+.108);
 f.rod([0,1.075,spareZ+.102],[0,1.075,spareZ+.133],.238,paint);
}
export function romanianPiranha(f,{size:[w,l]}){
 const paint=0x70836a,flankGreen=0x788c70,shadow=0x4f5c52,chestnut=0x88695d;
 const body=[[-l*.494,1.151,.882,1.508,1.731,.967],[-l*.446,1.374,.833,1.595,1.841,.967],[-l*.331,1.437,.735,1.616,2.067,.965],[-l*.203,1.473,.704,1.617,2.239,.951],[-l*.127,1.482,.708,1.622,2.283,.951],[l*.438,1.482,.704,1.614,2.274,.954],[l*.486,1.389,.794,1.617,2.227,.953]];
 const flank=shapedHull(f,body,[shadow,shadow,flankGreen,paint,flankGreen,shadow]);
 const roofAt=z=>flank(z,1,1)[1];
 const covers=[[-.205,-.078],[-.076,.062],[.065,.187],[.190,.315],[.318,.435]];
 for(const s of sides){
   for(let n=0;n<covers.length;n++){const [a,b]=covers[n],point=(z,v)=>{const p=flank(z*l,v,s);p[0]+=s*.037;return p;};
     const face=[point(a,.01),point(b,.01),point(b,.989),point(a,.989)];panel(f,face,n%2?0x74866e:flankGreen);
     seam(f,[face[0],face[3]],.014,shadow);for(const v of [.055,.925])for(const z of [a+.012,b-.012]){
       const p=point(z,v);f.rod(p,[p[0]+s*.013,p[1],p[2]],.018,shadow);}
   }
   for(const z of [-.306,-.123,.099,.289])wheel(f,s*w*.405,.660,l*z,.663,.449,shadow);
   const edge=[[-.432,.48],[-.374,.735],[-.301,.683],[-.320,.413]].map(([z,v])=>flank(z*l,v,s));
   panel(f,edge,shadow);const lamp=flank(-l*.367,.55,s);for(const dz of [-.082,.082])f.egg(lamp[0]+s*.043,lamp[1],lamp[2]+dz,.033,.076,.088,ivory);
   for(const z of [-l*.399,-l*.293]){const x=s*w*.285;f.box(x,1.80,z,.179,.059,.112,steel);}
   f.box(s*1.363,2.259,l*.30,.139,.091,.629,shadow);
 }
 // Place the paint over the standing side plates, rather than behind their outer faces.
 const painted=(z,v,s)=>{const p=flank(z,v,s);p[0]+=s*.058;return p;};
 markings(f,painted,[[-3.22,.32,-.19],[-.59,.416,.23],[1.92,.36,-.294]],chestnut);
 markings(f,painted,[[-2.45,.301,.28],[.719,.294,-.23],[2.853,.289,.218]],shadow);
 for(const s of sides){
   const x=s*1.455;
   for(const z of [-1.707,-.043,1.621]){
     const top=1.632,bottom=1.088;
     panel(f,[[x,top,z-.357],[x,top,z+.362],[x,bottom+.097,z+.211],[x,bottom,z-.223]],flankGreen);
     for(const off of [-.169,.164])f.box(x+s*.021,1.495,z+off,.027,.034,.034,shadow);}
   const top=(x,z,lift)=>[s*x,roofAt(z)+lift,z];
   const shell=[top(.201,-3.38,.060),top(.974,-3.36,.060),top(1.053,-2.64,.060),top(.244,-2.58,.060)];
   panel(f,shell,s>0?flankGreen:shadow);
   for(let j=0;j<7;j++){const z=-3.26+j*.089;f.box(s*.622,roofAt(z)+.081,z,.57,.032,.031,shadow);}
   f.box(s*.978,1.611,-l*.494,.49,.245,.10,shadow);
   for(const offset of [-.080,.080])f.rod([s*.978+offset,1.629,-3.99],[s*.978+offset,1.629,-4.02],.057,ivory);
   const hoop=[top(.95,-3.15,.08),top(.95,-3.15,.38),top(.53,-3.15,.38),top(.53,-3.15,.08)];
   seam(f,hoop,.031,shadow);
   const mirror=[top(1.11,-1.91,.03),top(1.27,-1.91,.33),top(1.48,-1.97,.40)];
   seam(f,mirror,.027,shadow);f.box(s*1.48,roofAt(-1.97)+.43,-1.97,.10,.19,.19,shadow);
   f.rod([s*.94,1.226,-3.647],[s*.980,1.037,-3.541],.035,0x668f84);
   f.box(s*1.02,1.707,-3.572,.212,.127,.088,shadow);}
 const x=-.103,z=.628;
 f.rod([x,2.266,z],[x,2.448,z],.614,shadow,.531);
 const outline=[[ -.66,-.57],[-.50,-.78],[.36,-.78],[.739,-.415],[.756,.40],[.482,.698],[-.43,.710],[-.735,.482]];
 const ring=(level,factor)=>outline.map(([dx,dz])=>[x+dx*factor,level,z+dz*factor]);
 const low=ring(2.413,.929),mid=ring(2.701,1.17),top=ring(2.987,.992);
 ribbon(f,low,mid,shadow);ribbon(f,mid,top,paint);panel(f,top,paint);
 f.egg(x-.024,2.722,z-.798,.52,.402,.388,steel);
 f.rod([x-.025,2.711,z-.869],[x-.025,3.093,z-2.408],.073,steel,.045);
 f.box(x+.422,2.983,z-.228,.272,.188,.288,shadow);
 for(const s of sides){f.box(x+s*.842,2.733,z+.007,.194,.297,.623,shadow);
   f.box(x+s*.937,2.740,z+.126,.035,.236,.318,paint);}
 f.box(x-.284,3.01,z-.275,.238,.218,.329,shadow);
 crest(f,x-.843,2.678,z+.149,.140,-1);
 for(const s of sides){f.box(s*.447,2.223,-1.31,.451,.083,.393,shadow);
   f.rod([s*.414,2.244,-1.439],[s*.412,2.496,-1.412],.035,shadow);}
}
