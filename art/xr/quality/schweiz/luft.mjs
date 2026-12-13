import {Shape,Path,ExtrudeGeometry,TorusGeometry} from "three";
import {plane,fin,blades,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],red=0xb74042,grey=0x929da2,midGrey=0x747f83,white=0xe6e2d4;
function roundel(f,x,y,z,r){
  f.rod([x,y,z],[x,y+.018,z],r,red);
  f.box(x,y+.026,z,r*1.28,.019,r*.42,white);f.box(x,y+.027,z,r*.42,.020,r*1.28,white);
}
function sideMark(f,x,y,z,r){
  const start=f.parts.length;roundel(f,0,0,0,r);
  for(const p of f.parts.slice(start))p.rotateZ(-Math.sign(x)*Math.PI/2).translate(x,y,z);
}
export function glazing(f,sections,s,a,b,t0,t1,ink){
  const point=(t,angle)=>{
    const [p,q]=sections;
    const mix=i=>p[i]+(q[i]-p[i])*t;
    return [s*(mix(1)+.029)*Math.sin(angle),mix(2)+(mix(3)+.029)*Math.cos(angle),mix(0)-.012];
  };
  const corners=[point(t0,a),point(t0,b),point(t1,b),point(t1,a)];
  panel(f,corners,"glass");seam(f,[...corners,corners[0]],.028,ink);
}
function gear(f,x,z,r,anchor){
  f.rod(anchor,[x,r,z],r*.30,"metal");wheel(f,x,r,z,r);
}
function canopy(f,y,z,width,height,depth,bars,ink){
  f.egg(0,y,z,width,height,depth,"glass");
  canopyFrame(f,{y,z,width,height,depth},bars,ink);
}
function jet(f,{id,size:[w,l,h]}){
  const hornet=id.startsWith("hornet"),delta=id==="mirage",tiger=id==="tiger",dual=id==="hornetd";
  const y=h*.402,b=hornet?.94:delta?.83:.61,ink=tiger?white:grey;
  f.hull([[-l*.5,.032,y-.07,.052],[-l*.40,b*.47,y,.33],[-l*.255,b*.79,y,.52],[-l*.10,b,y,.65],[l*.11,b*.97,y,.66],[l*.356,b*.77,y+.06,.50],[l*.45,b*.54,y+.07,.37]],ink,16);
  const cz=-(dual?.202:.238)*l,cy=y+.485,cl=l*(dual?.255:hornet?.177:.163);
  canopy(f,cy,cz,b*1.39,dual?.91:.83,cl,dual?[-.14,.62]:[.62],ink);
  if(dual){
    // Two darker patches in the glazing follow the tandem headrests.
    for(const offset of [-.21,.21]){
      f.egg(0,cy+.405,cz+cl*offset,.34,.091,.30,0x47575b);
    }
    canopyFrame(f,{y:cy,z:cz,width:b*1.39,height:.91,depth:cl},[.03],ink);
  }
  const wy=y-.09;
  for(const s of sides){
    if(delta){
      f.slab([[s*b*.49,-l*.234],[s*w*.491,l*.275],[s*w*.498,l*.345],[s*b*.55,l*.36]],wy,.10,ink);
      f.slab([[s*b*.70,-l*.19],[s*w*.177,-l*.118],[s*w*.169,-l*.076],[s*b*.67,-l*.103]],y+.06,.069,ink);
    }else{
      const tip=tiger?.086:.144;
      f.slab([[s*b*.48,-l*.128],[s*w*.483,l*tip],[s*w*.482,l*(tip+.079)],[s*b*.61,l*.23]],wy,.118,ink);
      f.slab([[s*b*.49,-l*(hornet?.307:.19)],[s*b*1.52,-l*.135],[s*w*.218,-l*.013],[s*b*.68,l*.089]],wy+.025,.12,ink);
      f.slab([[s*b*.47,l*.239],[s*w*.249,l*.382],[s*w*.228,l*.471],[s*b*.41,l*.403]],y+.037,.093,ink);
      f.rod([s*w*.483,wy+.06,l*(tip-.041)],[s*w*.483,wy+.06,l*(tip+.109)],hornet?.065:.051,midGrey);
    }
    const ductX=s*b*(hornet?1.10:.86),z=-l*(delta?.196:.17);
    f.egg(ductX,y-.16,z+l*.104,b*.99,.73,l*.34,ink);
    f.egg(ductX,y-.12,z-l*.041,b*.785,.55,.24,"frame");
    if(delta)f.rod([ductX,y-.12,z-.44],[ductX,y-.12,z+l*.035],.025,ink,.238);
    if(hornet){fin(f,0,0,0,l*.216,h*.49,ink,.49);f.parts.at(-1).rotateZ(-s*.30).translate(s*b*.99,y+.30,l*.196);}
    if(tiger){
      f.slab([[s*b*.43,-l*.12],[s*w*.481,l*.087],[s*w*.481,l*.164],[s*b*.58,l*.22]],wy-.021,.031,red);
      f.slab([[s*w*.204,l*.058],[s*w*.252,l*.078],[s*w*.249,l*.179],[s*w*.205,l*.181]],wy-.034,.014,white);
      f.slab([[s*w*.153,l*.115],[s*w*.318,l*.115],[s*w*.318,l*.145],[s*w*.153,l*.145]],wy-.036,.015,white);
      f.slab([[s*b*.67,l*.098],[s*w*.462,l*.104],[s*w*.467,l*.15],[s*b*.61,l*.173]],wy+.122,.019,red);
      f.hull([[-l*.29,.055,y-.25,.075],[-l*.08,.147,y-.25,.111],[l*.26,.095,y-.19,.103]],red,8);
      f.parts.at(-1).translate(s*b*.81,0,0);
    }
    if(!delta){const ex=s*b*(hornet?.77:.49);f.rod([ex,y+.055,l*.32],[ex,y+.06,l*.459],b*.44,midGrey,b*.37);
      f.rod([ex,y+.06,l*.458],[ex,y+.06,l*.464],b*.30,"rubber");}
    gear(f,s*w*.129,l*.061,.223,[s*b*.64,y-.41,l*.052]);
  }
  if(!hornet)fin(f,.03,y+.19,l*.158,l*.29,h*.505,tiger?red:ink,.54);
  if(delta){f.rod([0,y+.07,l*.34],[0,y+.07,l*.459],.55,midGrey,.44);f.rod([0,y+.07,l*.458],[0,y+.07,l*.464],.36,"rubber");}
  gear(f,0,-l*.293,.181,[0,y-.32,-l*.281]);
  roundel(f,-w*.310,wy+.156,l*(delta?.256:tiger?.129:.146),w*.028);
}
function trainer(f,{id,size:[w,l,h]}){
  const fast=id==="pc21",b=fast?.49:.46,y=h*.42,wy=y-.26;
  f.hull([[-l*.467,.157,y,.183],[-l*.392,.275,y,.278],[-l*.278,b*.87,y,.458],[-l*.136,b,y,.541],[l*.080,b*.97,y+.041,.553],[l*.294,b*.55,y+.113,.32],[l*.472,.105,y+.19,.143]],red,16);
  canopy(f,y+.445,-l*.064,b*1.77,fast?.86:.77,l*(fast?.305:.33),[-.055,.62],fast?0x454951:white);
  for(const s of sides){
    f.slab([[0,-l*.11],[s*w*.43,-l*.052],[s*w*.498,l*.018],[s*w*.476,l*.085],[s*.42,l*.126]],wy,.10,fast?red:white);
    if(!fast)f.slab([[s*w*.38,-l*.055],[s*w*.43,-l*.052],[s*w*.496,l*.019],[s*w*.476,l*.085],[s*w*.381,l*.093]],wy+.106,.016,red);
    f.slab([[0,l*.271],[s*w*.173,l*.366],[s*w*.17,l*.443],[0,l*.407]],y+.207,.079,red);
    const stripe=[[s*b*.78,y+.07,-l*.29],[s*b*.991,y+.09,-l*.11],[s*b*.96,y+.14,l*.08],[s*b*.55,y+.21,l*.282]];
    for(let j=0;j<3;j++){const a=stripe[j],c=stripe[j+1];panel(f,[a,c,[c[0],c[1]-.069,c[2]],[a[0],a[1]-.069,a[2]]],white);}
    gear(f,s*w*.115,l*.038,.197,[s*.54,wy-.015,l*.034]);
  }
  fin(f,.045,y+.162,l*.225,l*.279,h*.46,red,.45);
  blades(f,0,y,-l*.474,w*(fast?.128:.105),fast?5:3,"prop","rubber");f.egg(0,y,-l*.479,.36,.36,.50,fast?midGrey:red);
  gear(f,0,-l*.266,.152,[0,y-.29,-l*.245]);roundel(f,-w*.301,wy+.124,l*.034,.216);
}
function otter(f,{size:[w,l]}){
  const ink=0xe3e1d1,y=2.27,top=3.66;
  const sec=[[-l*.494,.16,1.98,.18],[-l*.391,.75,2.15,.72],[-l*.278,1.08,y,1.15],[l*.153,1.08,y,1.14],[l*.319,.69,2.53,.78],[l*.478,.17,2.99,.25]];
  f.hull(sec,ink,12);
  for(const s of sides){
    // The swisstopo survey aircraft carries a red belly up to the cabin sill.
    const skin=([z,b,cy,ry],a)=>[s*(b+.014)*Math.sin(a),cy+(ry+.014)*Math.cos(a),z];
    for(let j=1;j<sec.length;j++)for(let k=0;k<6;k++){
      const a=Math.PI*(.49+k*.085),b=Math.PI*(.49+(k+1)*.085);
      panel(f,[skin(sec[j-1],a),skin(sec[j],a),skin(sec[j],b),skin(sec[j-1],b)],red);
    }
    glazing(f,sec.slice(1,3),s,.07,.80,.07,.99,ink);glazing(f,sec.slice(1,3),s,.83,1.35,.15,.99,ink);
    for(let i=0;i<7;i++){const z=-3.65+i*.91;f.box(s*1.067,2.55,z,.042,.49,.59,"frame");f.box(s*1.094,2.55,z,.020,.411,.502,"glass");}
    f.slab([[0,-1.83],[s*w*.445,-1.75],[s*w*.494,-1.12],[s*w*.494,.21],[s*w*.341,.55],[0,.61]],top,.173,ink);
    f.rod([s*.81,1.33,-.13],[s*w*.322,top,-.56],.069,midGrey);
    const x=s*w*.185;
    f.egg(x,top-.02,-1.18,1.05,1.06,3.31,ink);blades(f,x,top-.01,-2.75,1.11,3,"prop","rubber");
    f.slab([[0,4.95],[s*2.57,5.83],[s*2.43,6.64],[0,6.38]],3.07,.092,ink);
    gear(f,s*1.66,.46,.33,[s*.76,1.45,.30]);
    sideMark(f,s*1.066,2.16,1.79,.23);
  }
  fin(f,.04,3.10,4.24,2.93,2.86,red,.37);gear(f,0,-4.26,.249,[0,1.58,-4.01]);roundel(f,-6.47,top+.184,-.44,.34);
}
export function aircraft(f,row){
  if(["pc7","pc21"].includes(row.id))return trainer(f,row);
  if(row.id==="porter")return plane(f,{...row,family:"highprop"},roundel);
  if(row.id==="otter")return otter(f,row);
  jet(f,row);
}
function alouette(f,diam){
  const ink=0x68736a,engine=0x717674;
  f.hull([[-3.02,.12,1.23,.22],[-2.63,.75,1.33,.60],[-1.71,.98,1.47,.80],[.11,1.01,1.44,.76],[1.15,.67,1.47,.50]],ink,14);
  const bubble={y:1.64,z:-1.65,width:1.94,height:1.78,depth:2.96};
  f.egg(0,bubble.y,bubble.z,bubble.width,bubble.height,bubble.depth,"glass");
  canopyFrame(f,bubble,[-.65,-.05,.60],ink);
  for(const s of sides){
    seam(f,[[s*.07,1.44,-3.10],[s*.61,1.46,-2.81],[s*.94,1.46,-1.99],[s*.98,1.46,-1.45],[s*.84,1.47,-.97]],.031,ink);
    f.box(s*.929,1.58,-.09,.067,1.06,.83,ink);f.box(s*.968,1.72,-.09,.037,.61,.70,"glass");
    seam(f,[[s*.79,.96,.55],[s*.75,1.82,.83],[s*.38,1.91,2.91]],.051,ink);
    gear(f,s*1.02,.46,.206,[s*.62,1.09,.29]);
    f.slab([[0,4.12],[s*1.55,4.29],[s*1.42,4.77],[0,4.62]],1.92,.068,ink);
  }
  gear(f,0,-2.03,.173,[0,.98,-1.87]);
  f.hull([[.76,.66,1.39,.37],[2.12,.39,1.47,.27],[4.01,.23,1.67,.21],[6.28,.088,1.92,.11]],ink,12);
  f.rod([0,2.02,.16],[0,2.11,1.57],.355,engine,.274);
  for(const z of [.37,.64,1.13])f.rod([0,2.04,z],[0,2.06,z+.079],.362,"metal");
  f.rod([0,2.10,1.42],[0,2.16,1.91],.269,"metal",.322);f.rod([0,2.16,1.904],[0,2.16,1.924],.269,"frame");
  f.rod([0,1.85,.01],[0,2.77,.01],.212,ink,.105);blades(f,0,2.82,.01,diam*.50,3,"main","rubber");
  fin(f,0,1.82,5.39,1.10,.66,ink,.46);blades(f,.20,2.11,6.03,.81,3,"tail","dark");
  sideMark(f,-.955,1.25,-.09,.151);
}
export function fenestron(f,y,z,ink){
  // A real opening through the fin lets the rotor show against the grid.
  const form=new Shape(),profile=[[-1.24,-.45],[-.44,-.88],[.56,-.77],[.87,-.31],[.86,.41],[.61,1.14],[.33,1.49],[-.13,1.50],[-.33,.83],[-.83,.49]];
  profile.forEach(([dz,dy],i)=>i?form.lineTo(-dz,dy):form.moveTo(-dz,dy));form.closePath();
  const radius=.555,hole=new Path();hole.absarc(0,0,radius,0,Math.PI*2,true);form.holes.push(hole);
  f.part(new ExtrudeGeometry(form,{depth:.23,bevelEnabled:false,curveSegments:32}).rotateY(Math.PI/2),ink,-.115,y,z);
  for(const s of sides)f.part(new TorusGeometry(radius+.022,.046,8,32),ink,s*.114,y,z,0,Math.PI/2);
  for(let j=0;j<10;j++){
    const a=j*Math.PI/5;
    panel(f,[[0,y+.096*Math.cos(a),z+.096*Math.sin(a)],[0,y+radius*.96*Math.cos(a+.225),z+radius*.96*Math.sin(a+.225)],[0,y+radius*.96*Math.cos(a+.36),z+radius*.96*Math.sin(a+.36)],[0,y+.113*Math.cos(a+.49),z+.113*Math.sin(a+.49)]],"metal");
  }
  f.rod([-.14,y,z],[.145,y,z],.115,edgeColour);
}
export function helicopter(f,row,markSide=sideMark){
  const {id,size:[diam,l,h]}=row;
  if(id==="alouette")return alouette(f,diam);
  const ec=id==="ec635",cougar=id==="cougar",w=ec?.84:1.28,y=ec?1.37:2.02,d=ec?.73:1.14,nose=ec?-2.57:-4.60;
  const tail=l-diam*.5-(ec?.49:1.16),ink=ec?0x7a8176:0x626f60;
  const sec=[[nose,w*.081,y-.13,d*.15],[nose+.51,w*.69,y-.05,d*.73],[nose+(ec?1.33:1.85),w,y,d],[ec?.91:2.09,w,y+.028,d],[ec?1.61:3.67,w*.62,y+.28,d*.58],[tail*.78,w*.158,y+.58,d*.19],[tail,w*.088,y+.78,d*.114]];
  if(ec)sec[6][0]=tail-.90;
  f.hull(sec,ink,16);
  for(const s of sides){
    for(const [a,b] of [[.095,.68],[.70,1.11],[1.13,1.55]])glazing(f,sec.slice(1,3),s,a,b,.05,1,ink);
    const n=ec?2:5;
    for(let j=0;j<n;j++){
      const zz=ec?-.86+j*.96:-2.50+j*.974,pw=ec?.79:.80,x=s*w;
      f.box(x,y+.12,zz,.066,ec?.69:.82,pw+.09,"frame");
      f.box(x+s*.045,y+.134,zz,.035,ec?.595:.715,pw,"glass");
      if(j===1||j===3)f.box(x+s*.035,y-.39,zz+.29,.043,.056,.139,"metal");
    }
    f.egg(s*w*.52,y+d*.98,.47,w*.83,ec?.59:.90,ec?1.57:2.73,ink);
    const ez=ec?.99:1.71;f.rod([s*w*.57,y+d*1.03,ez-.49],[s*w*.59,y+d*1.04,ez],ec?.159:.245,"metal");
    f.rod([s*w*.59,y+d*1.04,ez-.005],[s*w*.59,y+d*1.04,ez+.028],ec?.122:.194,"frame");
    f.slab([[0,tail*.58],[s*w*1.81,tail*.65],[s*w*1.75,tail*.76],[0,tail*.73]],y+.62,.068,ink);
    if(ec){
      seam(f,[[s*1.00,.31,-1.79],[s*1.05,.11,-1.44],[s*1.05,.11,1.27],[s*.99,.17,1.44]],.064,midGrey);
      for(const zz of [-.83,.77])f.rod([s*.59,y-.46,zz],[s*1.05,.139,zz],.057,ink);
    }else{
      f.egg(s*w*.965,y-.67,1.57,1.04,.86,2.30,ink);gear(f,s*w*1.19,1.55,.27,[s*w*.87,y-.58,1.41]);
      if(cougar){
        f.box(s*w*1.035,y-.367,-.56,.149,.220,.71,midGrey);
        f.egg(s*w*.965,y+.68,-2.38,.27,.26,.37,edgeColour);
      }
    }
    markSide(f,s*w*.999,y-.235,ec?.59:1.55,ec?.13:.197);
  }
  if(ec){
    fenestron(f,y+.94,tail-.11,ink);
  }else{
    fin(f,0,y+.71,tail-1.23,1.82,h*.29,ink,.52);
    blades(f,.25,y+1.44,tail-.27,1.13,5,"tail","dark");gear(f,0,nose*.612,.22,[0,y-.59,nose*.589]);
  }
  f.egg(0,y+d*.99,.08,w*1.08,ec?.47:.77,ec?1.45:2.04,ink);
  const ry=y+d+(ec?.54:.83);
  f.rod([0,y+d*.97,0],[0,ry-.13,0],ec?.20:.277,ink,.174);
  f.rod([0,ry-.20,0],[0,ry+.016,0],.121,"metal");blades(f,0,ry,0,diam*.5,4,"main","rubber");
}
const edgeColour=0x444d47;
