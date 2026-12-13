import {ShapeUtils,TorusGeometry,Vector2} from "three";
import {panel,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";
import {chassis} from "../bundeswehr/land.mjs";

const sides=[-1,1],red=0xbc4038,deepRed=0x91372f,white=0xe8e4d7,steel=0xb5b8b1,black=0x333a3d,blue=0x304e79;

// The lower outline follows the tyre opening. Both flanks are triangulated so the
// wheel remains visible in profile as well as from the front three-quarter view.
function bodyShell(f,halfWidth,profile,colour){
  const triangles=ShapeUtils.triangulateShape(profile.map(([z,y])=>new Vector2(z,y)),[]);
  for(const s of sides)for(const triangle of triangles)
    panel(f,triangle.map(i=>[s*halfWidth,profile[i][1],profile[i][0]]),colour);
  for(let i=0;i<profile.length;i++){
    const [z,y]=profile[i],[nextZ,nextY]=profile[(i+1)%profile.length];
    panel(f,[[-halfWidth,y,z],[halfWidth,y,z],[halfWidth,nextY,nextZ],[-halfWidth,nextY,nextZ]],colour);
  }
}
function cutout(axle,r,bottom){
  const points=[];
  for(let j=0;j<=12;j++){const a=Math.PI-j*Math.PI/12;points.push([axle+r*Math.cos(a),bottom+r*Math.sin(a)]);}
  return points;
}
function archTrim(f,w,axle,r,y,ink){
  for(const s of sides){const arr=cutout(axle,r,y).map(([z,h])=>[s*w,h,z]);
    for(let i=1;i<arr.length;i++)f.rod(arr[i-1],arr[i],.043,ink);}
}
function shutters(f,x,top,bottom,start,end){
  for(const s of sides){
    const z=(start+end)/2,h=top-bottom;
    f.box(s*x,(top+bottom)/2,z,.049,h,end-start,black);
    f.box(s*(x+.025),(top+bottom)/2,z,.031,h-.045,end-start-.056,steel);
    for(let j=1;j<=12;j++)f.box(s*(x+.041),bottom+.041+j*(h-.087)/13,z,.014,.013,end-start-.073,0x969b9a);
    f.box(s*(x+.055),bottom+.085,z,.025,.039,Math.min(.33,(end-start)*.35),black);
  }
}
function cabFront(f,w,front,shift,y0,y1){
  const zAt=y=>front+(y-y0)*shift/(y1-y0);
  const pane=(half,lo,hi,offset,colour)=>panel(f,[[-half,lo,zAt(lo)-offset],[half,lo,zAt(lo)-offset],
    [half*.963,hi,zAt(hi)-offset],[-half*.963,hi,zAt(hi)-offset]],colour);
  pane(w*.402,y0,y1,.017,black);pane(w*.394,y0+.032,y1-.034,.023,"glass");
  for(const s of sides)parkedWiper(f,s*w*.188,w*.334,y0+.058,y=>zAt(y)-.048);
}
function crewSide(f,w,h,z0,z1,division,roof,colour,wideBelt=false){
  for(const s of sides){
    const x=s*w*.459,top=roof-.095,bottom=roof-h*.194;
    for(const [lo,hi] of [[z0,division-.055],[division+.055,z1-.087]]){
      const pts=[ [x,bottom,lo],[x,bottom,hi],[x,top,hi-.019],[x,top,lo+.043] ];panel(f,pts,"frame");
      panel(f,pts.map(([xx,y,z])=>[xx+s*.013,(bottom+top)*.5+(y-(bottom+top)*.5)*.913,(lo+hi)*.5+(z-(lo+hi)*.5)*.931]),"glass");
      f.box(x+s*.018,bottom-.068,hi-.077,.030,.038,.128,black);
    }
    f.box(x+s*.021,roof-h*.308,division,.016,h*.340,.026,deepRed);
    if(wideBelt){f.box(x+s*.028,roof-h*.287,(z1+z0)/2,.023,h*.122,z1-z0,colour);}
    f.rod([x,top,z0+.041],[s*w*.509,top+.038,z0-.053],.024,black);
    f.box(s*w*.514,top-.092,z0-.053,.079,.264,.099,black);
  }
}
function bumperFace(f,w,front,y,paint){
  f.box(0,y,front,w*.941,.227,.158,paint);
  for(const s of sides){f.box(s*w*.363,y+.010,front-.088,w*.166,.160,.037,black);
    f.box(s*w*.353,y+.015,front-.111,w*.108,.107,.022,white);
    f.box(s*w*.423,y+.015,front-.108,.040,.106,.024,0xc88c4c);}
}
function starBadge(f,y,z,r){
  f.part(new TorusGeometry(r,.009,6,20),steel,0,y,z);
  for(const a of [0,2*Math.PI/3,-2*Math.PI/3])f.rod([0,y,z-.007],[r*Math.sin(a),y+r*Math.cos(a),z-.007],.009,steel);
}
function rearClosures(f,w,l,h){
  const end=l*.476;
  f.box(0,h*.559,end,w*.786,h*.466,.065,black);f.box(0,h*.559,end+.034,w*.760,h*.447,.026,steel);
  for(let j=-5;j<=5;j++)f.box(0,h*(.56+j*.034),end+.056,w*.752,.021,.016,0x959b98);
  for(const s of sides){
    f.box(s*w*.415,h*.322,end+.03,.110,.14,.077,0xb44d42);
    f.box(s*w*.424,h*.917,l*.236,.058,.073,l*.457,steel);
  }
}
export function minskFire(f,{size:[w,l,h]}){
  const r=w*.207,front=-l*.453,frontAxle=-l*.251,rearAxle=l*.265,roof=h*.921,bodyRear=-l*.046;
  chassis(f,w,l,r,[frontAxle/l,rearAxle/l]);
  bodyShell(f,w*.455,[[front,r*.98],...cutout(frontAxle,r*1.103,r*.98),[bodyRear,r*.98],[bodyRear,roof],
    [front+.21,roof],[front+.055,roof-.31],[front,roof-h*.264]],red);
  archTrim(f,w*.459,frontAxle,r*1.105,r*.98,black);
  cabFront(f,w,front-.039,.166,roof-h*.285,roof-.085);
  crewSide(f,w,h,front+.18,bodyRear,-l*.226,roof,blue,true);
  f.box(0,h*.483,front-.043,w*.859,h*.189,.077,black);
  for(let i=0;i<7;i++)f.box(0,h*(.413+i*.024),front-.092,w*.844,.018,.019,0x697074);
  for(const s of sides)f.box(s*w*.064,h*.636,front-.012,w*.074,h*.098,.052,white);
  for(const s of sides){const x=s*w*.464;
    f.box(x,h*.465,-l*.213,.047,h*.145,l*.251,blue);
    f.box(x+s*.037,h*.582,-l*.208,.029,.069,l*.240,white);
  }
  bumperFace(f,w,front-.055,h*.317,blue);
  f.box(0,roof+.073,-l*.264,w*.478,.151,.234,blue);f.box(0,roof+.073,-l*.278,w*.159,.145,.203,white);
  const mid=(bodyRear+l*.472)/2,len=l*.472-bodyRear;
  bodyShell(f,w*.454,[[bodyRear+.07,h*.311],...cutout(rearAxle,r*1.099,h*.292),[l*.469,h*.311],[l*.469,h*.881],[bodyRear+.07,h*.881]],red);
  for(const s of sides){f.box(s*w*.461,h*.633,mid,.024,.087,len*.927,white);f.box(s*w*.468,h*.601,mid,.024,.071,len*.928,blue);}
  shutters(f,w*.461,h*.736,h*.315,bodyRear+.155,l*.102);shutters(f,w*.461,h*.782,h*.306,l*.350,l*.460);rearClosures(f,w,l,h);
}
export function scoreniFire(f,{size:[w,l,h]}){
  const r=w*.209,front=-l*.428,axle=-l*.221,back=-l*.022,roof=h*.889,hood=h*.627;
  chassis(f,w,l,r,[axle/l,.287]);
  bodyShell(f,w*.455,[[front,r],...cutout(axle,r*1.125,r),[back,r],[back,roof],[front+.335,roof],[front+.158,hood],[front,hood-.055]],red);
  archTrim(f,w*.462,axle,r*1.130,r,white);cabFront(f,w,front+.156,.159,hood,roof-.101);
  crewSide(f,w,h,front+.329,back,-l*.192,roof,white);
  f.box(0,h*.489,front-.052,w*.644,h*.175,.139,deepRed);
  for(let j=0;j<5;j++)f.box(0,h*(.423+j*.030),front-.122,w*.621,.019,.024,black);
  starBadge(f,h*.487,front-.145,.116);
  bumperFace(f,w,front-.125,h*.305,white);f.box(0,roof+.081,-l*.257,w*.435,.122,.171,blue);
  const rearAxle=l*.287,bodyEnd=l*.474;
  bodyShell(f,w*.451,[[back+.062,h*.354],...cutout(rearAxle,r*1.096,h*.273),[bodyEnd,h*.354],[bodyEnd,h*.888],[back+.062,h*.888]],red);
  shutters(f,w*.458,h*.854,h*.349,back+.117,l*.205);shutters(f,w*.458,h*.853,h*.501,l*.213,l*.458);
  for(const s of sides){f.box(s*w*.46,h*.399,l*.422,.049,h*.14,l*.091,steel);f.box(s*w*.462,h*.284,-l*.035,.092,.087,l*.245,steel);}
  rearClosures(f,w,l,h);
  for(const x of [-.30,.30])f.box(x,h*.932,l*.176,.049,.071,l*.607,steel);
  for(let j=0;j<12;j++)f.box(0,h*.928,l*(-.108+j*.051),.61,.037,.042,steel);
}
export function borjomiFire(f,{size:[w,l,h]}){
  const r=w*.232,axle=-l*.265,front=-l*.354,back=-l*.033,roof=h*.927;
  chassis(f,w,l,r,[axle/l,.293]);
  bodyShell(f,w*.452,[[front,r*.96],...cutout(axle,r*1.056,r*.96),[back,r*.96],[back,roof],[front+.241,roof],[front,roof-h*.278]],red);
  archTrim(f,w*.456,axle,r*1.075,r*.96,black);cabFront(f,w,front+.015,.198,roof-h*.310,roof-.086);
  crewSide(f,w,h,front+.201,back,-l*.178,roof,white);
  f.box(0,roof-.013,(front+back+.18)/2,w*.910,.114,back-front-.13,white);
  const nose=-l*.461;
  bodyShell(f,w*.409,[[nose,h*.410],[nose,h*.583],[front+.05,h*.638],[front+.09,h*.414]],red);
  f.box(0,h*.478,nose-.040,w*.786,h*.174,.074,black);
  for(let j=0;j<4;j++)f.box(0,h*(.430+j*.028),nose-.091,w*.778,.023,.023,steel);
  starBadge(f,h*.478,nose-.114,.131);
  bumperFace(f,w,nose-.113,h*.321,black);f.box(0,h*.353,nose-.136,w*.348,.147,.157,black);
  for(const s of sides)f.rod([s*w*.431,h*.317,nose-.138],[s*w*.431,h*.616,nose-.143],.033,black);
  f.rod([-w*.434,h*.616,nose-.143],[w*.434,h*.616,nose-.143],.035,black);
  const top=h*.741,a=back+.065,b=l*.473;
  bodyShell(f,w*.442,[[a,h*.351],...cutout(l*.293,r*1.06,h*.274),[b,h*.349],[b,top],[a,top]],red);
  for(const s of sides){f.box(s*w*.449,top+.066,l*.236,.061,.135,l*.404,steel);f.box(s*w*.434,h*.442,l*.09,.045,.175,.271,white);}
  f.box(0,top+.106,l*.32,w*.74,.197,l*.169,red);
  f.box(0,h*.333,b+.028,w*.754,.127,.130,black);
  for(const s of sides)f.box(s*w*.389,h*.385,b+.022,.106,.078,.061,0xa43d38);
  for(const s of sides)f.rod([s*w*.399,top,l*.059],[s*w*.399,h*.858,l*.061],.033,black);
}
export function yerevanFire(f,{size:[w,l,h]}){
  const r=w*.214,front=-l*.462,axle=-l*.272,body=-l*.061,roof=h*.886;
  chassis(f,w,l,r,[axle/l,.285]);
  bodyShell(f,w*.454,[[front,r*.92],...cutout(axle,r*1.101,r*.92),[body,r*.92],[body,roof],[front+.24,roof],[front,roof-h*.35]],red);
  archTrim(f,w*.459,axle,r*1.103,r*.92,deepRed);cabFront(f,w,front+.031,.192,roof-h*.311,roof-.085);
  crewSide(f,w,h,front+.229,body,-l*.239,roof,white);bumperFace(f,w,front-.081,h*.295,red);
  for(let j=0;j<2;j++)f.box(0,h*(.420+j*.052),front-.059,w*.643,.067,.086,black);
  f.box(0,roof+.056,-l*.263,w*.563,.106,.176,blue);
  const a=body+.108,b=l*.471,rz=l*.285;
  bodyShell(f,w*.451,[[a,h*.292],...cutout(rz,r*1.110,h*.245),[b,h*.301],[b,h*.881],[a,h*.881]],red);
  shutters(f,w*.457,h*.832,h*.360,a+.125,l*.181);
  for(const s of sides)f.box(s*w*.456,h*.695,l*.378,.042,h*.301,l*.15,deepRed);
  rearClosures(f,w,l,h);
}
