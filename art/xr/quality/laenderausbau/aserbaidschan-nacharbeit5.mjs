import {BufferGeometry, Color, Float32BufferAttribute, ShapeUtils, Vector2, Vector3} from "three";

const sides=[-1,1];
const dark=0x292b29, tyre=0x30312e, glass=0x425d61;
const matadorPaint={base:0xc5bd97,hub:0xb3ad87,patch:0x565842,edge:0x393b35};
const marauderPaint={base:0xc19d63,hub:0xae904d,patch:0x806948,edge:0x655748};

// Exterior display panels. The point order in the side profile can be concave at the wheel cut-outs.
function panel(f,points,color,normal){
  const outward=new Vector3(...normal), xyz=points.map(p=>new Vector3(...p));
  const drop=Math.abs(normal[0])>.5?0:Math.abs(normal[1])>.5?1:2;
  const flat=points.map(p=>new Vector2(...p.filter((_,i)=>i!==drop)));
  const triangles=ShapeUtils.triangulateShape(flat,[]), vertices=[];
  for(const [a,b,c] of triangles){
    const face=xyz[b].clone().sub(xyz[a]).cross(xyz[c].clone().sub(xyz[a]));
    for(const i of face.dot(outward)<0?[a,c,b]:[a,b,c])vertices.push(...points[i]);
  }
  const g=new BufferGeometry();g.setAttribute("position",new Float32BufferAttribute(vertices,3));
  f.part(g,color);
}

function wheel(f,s,z,y,r,x,hub,spare=false){
  const width=spare?.16:.38, center=s*x;
  const disc=(offset,length,radius,color)=>f.rod([center+s*offset,y,z],[center+s*(offset+length),y,z],radius,color);
  disc(-width/2,width,r,tyre);
  for(let i=0;i<24;i++){
    const a=i*Math.PI/12;
    f.box(center,y+Math.cos(a)*(r-.02),z+Math.sin(a)*(r-.02),width*.94,.065,.112,dark,a,0,0);
  }
  disc(width/2-.01,.026,r*.66,dark);
  disc(width/2+.015,.02,r*.51,hub);
  disc(width/2+.035,.018,r*.22,hub);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,dy=y+Math.cos(a)*r*.40,dz=z+Math.sin(a)*r*.40;
    f.rod([center+s*(width/2+.034),dy,dz],[center+s*(width/2+.06),dy,dz],.022,dark);
  }
}

function paintBand(f,s,x,z,y,w,h,ink){
  const p=[[0,0],[.45,.10],[.60,.35],[.96,.77],[.82,1],[.47,.93],[.39,.74],[.06,.40]];
  panel(f,p.map(([u,v])=>[s*x,y+v*h,z+u*w]),ink,[s,0,0]);
}

// Bake the public parade paint study into the coloured exterior mesh for the offline viewer.
function finishPaint(f,paint){
  const base=new Color(paint.base), shades=[base,new Color(paint.patch),new Color(paint.edge)];
  function pigment([x,y,z]){
    return Math.sin(z*3.7+.88*y+.47*x+.85*Math.sin(2.9*y+1.3*x+z*.92))
      +.30*Math.cos(z*7.2-y*2.4+x*.81);
  }
  function cut(poly,level,above){
    const kept=[];
    for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length],inside=p=>above?p[3]>=level:p[3]<=level;
      if(inside(a))kept.push(a);
      if(inside(a)!==inside(b)){
        const t=(level-a[3])/(b[3]-a[3]);
        kept.push(a.map((v,k)=>v+t*(b[k]-v)));
      }
    }
    return kept;
  }
  for(const geom of f.parts){
    const col=geom.getAttribute("color"), pos=geom.getAttribute("position");
    if(Math.abs(col.getX(0)-base.r)+Math.abs(col.getY(0)-base.g)+Math.abs(col.getZ(0)-base.b)>.001)continue;
    const vertices=[],colors=[];
    function triangle(a,b,c){
      const points=[a,b,c],edges=points.map((p,i)=>Math.hypot(...p.map((n,k)=>n-points[(i+1)%3][k])));
      const i=edges.indexOf(Math.max(...edges)),p=points[i],q=points[(i+1)%3],r=points[(i+2)%3];
      if(edges[i]>.62){
        const m=p.map((v,k)=>(v+q[k])*.5);
        triangle(p,m,r);triangle(m,q,r);return;
      }
      const mesh=points.map(v=>[...v,pigment(v)]);
      const sets=[cut(mesh,.16,false),cut(cut(mesh,.16,true),.74,false),cut(mesh,.74,true)];
      sets.forEach((polygon,shade)=>{
        for(let j=1;j<polygon.length-1;j++)for(const v of [polygon[0],polygon[j],polygon[j+1]]){
          vertices.push(v[0],v[1],v[2]);colors.push(shades[shade].r,shades[shade].g,shades[shade].b);
        }
      });
    }
    const read=i=>[pos.getX(i),pos.getY(i),pos.getZ(i)];
    for(let i=0;i<pos.count;i+=3)triangle(read(i),read(i+1),read(i+2));
    geom.setAttribute("position",new Float32BufferAttribute(vertices,3));
    geom.setAttribute("color",new Float32BufferAttribute(colors,3));
    geom.deleteAttribute("normal");geom.computeVertexNormals();
  }
}

function frontGlass(f,xBottom,xTop,yBottom,yTop,zBottom,zTop){
  for(const s of sides){
    const sheet=(low,high,margin,offset,color)=>{
      const mix=(a,b,t)=>a+(b-a)*t;
      const pt=(x,t)=>[s*x,mix(yBottom,yTop,t),mix(zBottom,zTop,t)-offset];
      panel(f,[pt(margin,low),pt(mix(xBottom,xTop,low)-margin,low),pt(mix(xBottom,xTop,high)-margin,high),pt(margin,high)],color,[0,0,-1]);
    };
    sheet(0,1,.012,.014,dark);sheet(.07,.93,.038,.022,glass);
    f.rod([s*.68,yBottom+.07,zBottom+.012],[s*.40,yBottom+.16,zBottom+.058],.014,dark);
  }
}

function enclosure(f,{nose,back,frontAxle,rearAxle,frontCab,roofStart,shoulder,roof,half,cabHalf,windows,paint,spare}){
  const lower=.78,wheelY=.65,wheelR=.64,sideX=half-.08;
  const arch=z=>[[z+.78,lower],[z+.73,1.11],[z+.48,1.40],[z-.47,1.40],[z-.72,1.12],[z-.78,lower]];
  const profile=[[nose+.46,lower],[nose+.11,1.03],[nose,1.15],[nose,shoulder-.22],[nose+.54,shoulder-.12],[frontCab,shoulder],[back-.13,shoulder],
    [back,shoulder-.13],[back,1.08],[back-.27,lower],...arch(rearAxle),...arch(frontAxle)];
  const widthAt=z=>sideX-Math.max(0,nose+.56-z)*.46-Math.max(0,z-back+.28)*.38;
  const a=profile.map(([z,y])=>[-widthAt(z),y,z]),b=profile.map(([z,y])=>[widthAt(z),y,z]);
  for(const s of sides){
    const forward=profile.slice(0,5).concat([[nose+.56,shoulder-.117],[nose+.56,lower]]);
    panel(f,forward.map(([z,y])=>[s*widthAt(z),y,z]),paint.base,[s,0,0]);
    const center=[[nose+.56,lower],[nose+.56,shoulder-.117],...profile.slice(5)];
    panel(f,center.map(([z,y])=>[s*widthAt(z),y,z]),paint.base,[s,0,0]);
  }
  for(let i=0;i<a.length;i++){
    const k=(i+1)%a.length,dz=profile[k][0]-profile[i][0],dy=profile[k][1]-profile[i][1];
    panel(f,[a[i],b[i],b[k],a[k]],i>=10?dark:paint.base,Math.abs(dz)>Math.abs(dy)?[0,Math.sign(dz),0]:[0,0,-Math.sign(dy)]);
  }
  f.box(0,1.16,(nose+back)/2,1.47,.70,back-nose-.52,paint.edge);
  for(const s of sides){
    for(const z of [frontAxle,rearAxle])wheel(f,s,z,wheelY,wheelR,half-.24,paint.hub);
    for(const [z,y,w,h] of [[nose+.61,1.43,.75,.44],[frontAxle+.84,1.01,.81,.84],[.52,1.04,.68,.83],[rearAxle-.53,1.47,.74,.37],[back-.91,1.48,.49,.32]]){
      paintBand(f,s,sideX+.012,z,y,w,h,paint.patch);
    }
    if(spare&&s===1)wheel(f,s,.52,1.66,.61,half-.09,paint.hub,true);
  }

  bonnet(f,nose,frontCab,shoulder,sideX,paint);
  const outline=[[frontCab-.02,shoulder-.03],[roofStart,roof],[back-.27,roof],[back-.07,shoulder]];
  for(const s of sides){
    const flank=outline.map(([z,y])=>[s*cabHalf,y,z]);
    panel(f,flank,paint.base,[s,0,0]);
    for(const [mid,len] of windows){
      const y0=shoulder+.115,y1=roof-.12,x=s*(cabHalf+.014);
      f.box(x,(y0+y1)/2,mid,.018,y1-y0,len,dark);
      f.box(x+s*.012,(y0+y1)/2,mid,.012,y1-y0-.057,len-.063,glass);
    }
    for(const [z,len] of windows.slice(1))
      paintBand(f,s,cabHalf+.006,z-len*.61-.12,shoulder+.02,.22,roof-shoulder-.035,paint.patch);
    const cabinDoor=s*(sideX+.027);
    f.rod([cabinDoor,1.09,frontCab+.46],[cabinDoor,1.72,frontCab+.15],.019,paint.edge);
    f.rod([cabinDoor,1.10,frontCab+.46],[cabinDoor,1.10,frontCab+1.12],.017,paint.edge);
    f.rod([cabinDoor,1.10,frontCab+1.12],[cabinDoor,shoulder-.04,frontCab+1.20],.017,paint.edge);
    f.box(cabinDoor,shoulder-.15,frontCab+1.06,.045,.034,.15,dark);
    const x=s*(cabHalf+.06);
    f.rod([x,shoulder+.22,frontCab+.17],[s*(half-.03),shoulder+.33,frontCab-.06],.027,dark);
    f.box(s*(half-.028),shoulder+.42,frontCab-.06,.087,.22,.15,dark);
    f.box(s*(sideX+.027),1.04,frontCab+.58,.11,.08,.84,paint.edge);
  }
  const across=(i,j,n,c)=>panel(f,[[-cabHalf,outline[i][1],outline[i][0]],[cabHalf,outline[i][1],outline[i][0]],[cabHalf,outline[j][1],outline[j][0]],[-cabHalf,outline[j][1],outline[j][0]]],c,n);
  across(0,1,[0,0,-1],paint.base);across(1,2,[0,1,0],paint.base);across(2,3,[0,0,1],paint.base);
  frontGlass(f,cabHalf-.09,cabHalf-.11,shoulder+.045,roof-.09,frontCab+.01,roofStart-.025);
  const rear=(z,x,y,w,h,color)=>f.box(x,y,z,w,h,.019,color);
  for(const s of sides){
    rear(back+.003,s*.45,1.37,.85,.46,paint.patch);
    rear(back+.021,s*.45,1.37,.81,.42,paint.base);
    f.box(s*(sideX-.15),1.27,back+.027,.16,.105,.045,0x8f4840);
  }
  const rearZ=y=>{
    const u=(y-shoulder)/(roof-shoulder);
    return back-.07-.20*u;
  };
  for(const s of sides){
    const window=(w,h,offset,color)=>{
      const midY=shoulder+(roof-shoulder)*.53,x=s*cabHalf*.47;
      panel(f,[[x-w,midY-h,rearZ(midY-h)+offset],[x+w,midY-h,rearZ(midY-h)+offset],
        [x+w,midY+h,rearZ(midY+h)+offset],[x-w,midY+h,rearZ(midY+h)+offset]],color,[0,0,1]);
    };
    window(.22,.15,.008,dark);window(.19,.12,.016,glass);
  }
  f.rod([0,shoulder,rearZ(shoulder)+.012],[0,roof,rearZ(roof)+.012],.016,paint.edge);
  const hatchZ=(roofStart+back)/2;
  f.box(0,roof+.022,hatchZ,.76,.045,.82,paint.patch);
  f.box(0,roof+.048,hatchZ,.68,.025,.73,paint.base);
}

function bonnet(f,nose,frontCab,shoulder,half,paint){
  const z0=nose+.12,z1=frontCab-.04;
  const y0=shoulder-.159,y1=shoulder+.048;
  const corners=[[-half*.49,y0,z0],[half*.49,y0,z0],[half*.70,y1,z1],[-half*.70,y1,z1]];
  panel(f,corners,paint.base,[0,1,0]);
  for(const s of sides){
    panel(f,[[s*half*.49,y0,z0],[s*half*.70,y1,z1],[s*half*.84,y1-.06,z1],[s*half*.62,y0-.065,z0]],paint.patch,[0,1,0]);
    const getY=z=>y0+(y1-y0)*(z-z0)/(z1-z0)+.006;
    const brush=[[.09,.19],[.36,.15],[.48,.34],[.32,.49],[.46,.75],[.32,.83],[.11,.62],[.21,.39]];
    panel(f,brush.map(([x,t])=>[s*half*x,getY(z0+t*(z1-z0)),z0+t*(z1-z0)]),paint.patch,[0,1,0]);
    f.box(s*.44,y1+.008,z1-.10,.17,.038,.14,paint.edge);
  }
}

function noseDetails(f,nose,paint,grilleWidth,grilleHeight,shoulder,half,vertical){
  const y=shoulder-.48;
  const outer=half-.18;
  f.slab([[-outer+.13,nose-.11],[outer-.13,nose-.11],[outer,nose+.06],[outer+.04,nose+.38],
    [-outer-.04,nose+.38],[-outer,nose+.06]],.835,.33,paint.base);
  f.box(0,y,nose-.013,grilleWidth,grilleHeight,.032,dark);
  const count=vertical?10:6;
  for(let i=1;i<count;i++){
    const t=i/count-.5;
    f.box(vertical?t*grilleWidth:0,vertical?y:y+t*grilleHeight,nose-.034,
      vertical?.047:grilleWidth*.96,vertical?grilleHeight*.98:.034,.028,paint.patch);
  }
  for(const s of sides){
    f.box(s*(half-.31),y-.02,nose-.026,.21,.175,.06,paint.edge);
    f.box(s*(half-.31),y-.02,nose-.064,.145,.105,.027,0xc8c6a6);
    f.box(s*(half-.30),.96,nose-.072,.44,.25,.12,paint.base);
    f.box(s*(half-.29),.96,nose-.14,.17,.07,.025,dark);
  }
  f.box(0,1.01,nose-.07,grilleWidth*.78,.22,.13,dark);
}

export function matador(f){
  const paint=matadorPaint,nose=-3.51,back=3.62;
  enclosure(f,{nose,back,frontAxle:-1.99,rearAxle:2.21,frontCab:-1.38,roofStart:-1.08,
    shoulder:2.06,roof:2.72,half:1.24,cabHalf:.96,windows:[[-.38,.99],[.88,.70],[1.79,.69],[2.69,.62]],paint,spare:true});
  noseDetails(f,nose,paint,1.20,.51,2.06,1.24,true);
  for(const s of sides){
    f.rod([s*.74,1.03,nose-.113],[s*.74,1.03,nose-.140],.105,dark);
    f.rod([s*.74,1.03,nose-.141],[s*.74,1.03,nose-.153],.065,0xb8bbb0);
    if(s===1)continue;
    f.box(s*1.174,1.40,.21,.058,.52,.76,paint.patch);
    for(const dz of [-.22,.05,.25])f.box(s*1.21,1.40,.21+dz,.018,.30,.095,dark);
  }
  finishPaint(f,paint);
}

export function marauder(f){
  const paint=marauderPaint,nose=-3.09,back=3.20;
  enclosure(f,{nose,back,frontAxle:-1.74,rearAxle:1.81,frontCab:-1.02,roofStart:-.72,
    shoulder:1.92,roof:2.68,half:1.33,cabHalf:.99,windows:[[-.14,.77],[1.14,.66],[2.14,.65]],paint,spare:true});
  noseDetails(f,nose,paint,1.06,.30,1.92,1.33,true);
  f.box(0,1.03,nose-.148,.61,.12,.042,paint.patch);
  for(const s of sides){
    f.box(s*1.27,1.84,-1.78,.12,.10,1.16,paint.patch);
    f.box(s*1.26,1.82,1.94,.15,.10,1.02,paint.patch);
    f.box(s*1.264,1.27,-1.04,.09,.51,.11,0xa78f5e);
    f.box(s*1.269,1.04,-.68,.09,.065,.75,0xa78f5e);
  }
  finishPaint(f,paint);
}
