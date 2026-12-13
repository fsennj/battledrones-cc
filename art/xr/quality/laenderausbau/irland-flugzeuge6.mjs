import {modelSpace,sides} from "./irland-aussenformen6.mjs";
const glass=0x526a76,steel=0x8b9394;
const aircraft={
  "pilatus-pc-12":{body:0x8b9397,belly:0x828b8e,r:.056,axis:.41,depth:.199,windows:5,wing:.33,sweep:.09,chord:.186,tail:.951,tailWidth:.171,pc:true},
  "learjet-45":{body:0xe7e7df,belly:0xcfd1c8,r:.067,axis:.443,depth:.192,windows:8,wing:.33,sweep:.225,chord:.22,tail:.973,tailWidth:.167,jet:true},
  "britten-norman-defender-4000":{body:0xe0e1d9,belly:0x929795,r:.054,axis:.408,depth:.204,windows:5,wing:.626,sweep:.004,chord:.181,tail:.495,tailWidth:.163,boxy:true},
  "casa-cn235":{body:0x558599,belly:0x3d697f,r:.058,axis:.401,depth:.204,windows:4,wing:.633,sweep:.074,chord:.202,tail:.495,tailWidth:.213,transport:true},
  c295:{body:0x8a959b,belly:0x79848b,r:.059,axis:.391,depth:.199,windows:6,wing:.621,sweep:.093,chord:.185,tail:.495,tailWidth:.207,transport:true,long:true}
};
function fuselage(m,c){
  const rings=[[-.496,.065,.15,-.02],[-.467,.47,.61,-.031],[-.412,.81,.82,-.013],[-.332,.978,1,0],[-.218,1,1,0],[.139,1,1,0],[.211,.96,.94,.009],[.306,.75,.73,.053],[.424,.37,.37,.112],[.498,.055,.070,.151]];
  const count=16,pos=([z,rx,ry,dy],j)=>{
    const ang=2*Math.PI*j/count,x=Math.cos(ang),y=Math.sin(ang),p=c.boxy?.52:.94;
    return [Math.sign(x)*Math.abs(x)**p*rx*c.r,c.axis+dy+Math.sign(y)*Math.abs(y)**p*ry*c.depth,z];};
  for(let j=1;j<rings.length;j++)for(let k=0;k<count;k++)m.face([pos(rings[j-1],k),pos(rings[j],k),pos(rings[j],k+1),pos(rings[j-1],k+1)],k>=8?c.belly:c.body);
  for(const side of sides){
    m.face([[side*c.r*.22,c.axis+c.depth*.685,-.417],[side*c.r*.69,c.axis+c.depth*.65,-.40],[side*c.r*.736,c.axis+c.depth*.726,-.344],[side*c.r*.225,c.axis+c.depth*.988,-.343]],glass);
    m.face([[side*c.r*.77,c.axis+c.depth*.652,-.398],[side*c.r*.950,c.axis+c.depth*.31,-.368],[side*c.r*.969,c.axis+c.depth*.33,-.314],[side*c.r*.765,c.axis+c.depth*.725,-.333]],glass);
    for(let k=0;k<c.windows;k++){const z=-.258+k*(c.windowSpacing??(c.jet?.046:.075));
      if(c.boxy)m.box(side*c.r*1.002,c.axis+.059,z,.004,.14,.052,glass);
      else m.oval(side*c.r*.986,c.axis+.042,z,.005,c.jet?.087:.108,c.windowLength??(c.jet?.022:.038),glass);}
    if(c.jet)for(const [dy,ink] of [[-.047,0x608675],[-.068,0xb19b54]]){
      m.line([[side*c.r*.85,c.axis+dy,-.377],[side*c.r*.98,c.axis+dy,-.297],[side*c.r,c.axis+dy,.126],[side*c.r*.90,c.axis+dy+.032,.233],[side*c.r*.66,c.axis+dy+.076,.32]],.019,ink);}
  }
}
function wings(m,c){
  const mid=c.jet?.075:c.boxy?-.049:-.024;
  for(const s of sides){
    const corners=[[s*.023,c.wing,mid-c.chord*.53],[s*.327,c.wing+.024,mid-c.chord*.53+c.sweep*.60],[s*.499,c.wing+.058,mid-c.chord*.53+c.sweep],[s*.499,c.wing+.058,mid+c.sweep+c.chord*.003],[s*.329,c.wing+.025,mid+c.chord*.49+c.sweep*.34],[s*.024,c.wing,mid+c.chord*.55]];
    m.face(corners,c.body);const lower=corners.map(([x,y,z])=>[x,y-.024,z]);m.face(lower,c.belly);
    for(let k=0;k<corners.length;k++)m.face([lower[k],lower[(k+1)%6],corners[(k+1)%6],corners[k]],c.body);
    if(c.pc||c.jet||(c.long&&!c.straightTips)){const p=corners[2],q=corners[3];m.face([p,q,[s*.499,p[1]+(c.jet?.106:.068),q[2]+.014],[s*.497,p[1]+(c.jet?.106:.068),p[2]+.043]],c.body);}
    m.face([[s*.008,c.tail,.343],[s*c.tailWidth,c.tail+.009,.414],[s*c.tailWidth*.98,c.tail+.013,.455],[s*.008,c.tail,.459]],c.body);}
  const ridge=[[0,c.axis+.135,.25],[0,.987,.389],[0,.987,.462],[0,c.axis+.136,.474]];
  for(const s of sides){m.face(ridge.map(([x,y,z],i)=>[s*(i===1||i===2?.003:.010),y,z]),c.body);
    if(!c.spanish&&(c.pc||c.jet||c.transport||c.boxy)){
      const z=.408,y=.863,ww=.009;
      for(const [k,paint] of [[-1,0x547f66],[0,0xdedfd7],[1,0xce9862]])
        m.face([[s*.006,y,z+k*ww],[s*.006,y+.032,z+k*ww+.004],[s*.006,y+.032,z+(k+1)*ww+.004],[s*.006,y,z+(k+1)*ww]],paint);}
    }
}
function gear(f,m,c,w,l,h){
  if(c.transport){m.oval(0,c.wing-.022,-.024,.129,.132,.268,c.body);
    for(const s of sides){m.oval(s*.052,c.spanish?.164:.255,.061,.051,c.spanish?.151:.135,c.long?.265:.227,c.belly);
      m.oval(s*.057,c.spanish?.170:.261,.111,.050,.135,.185,c.belly);
      m.oval(s*.063,c.spanish?.145:.248,.047,.033,.078,.052,0x626b6e);}}
  if(c.boxy)m.box(0,.598,-.052,.103,.051,.177,c.body);
  const side=c.boxy?.146:c.jet?.101:c.transport?.059:.087,rad=c.transport?.403:c.jet?.246:.263,z=c.boxy?.048:.06;
  for(const s of sides){
    m.line([[s*side,c.boxy?.536:c.spanish?.164:c.wing,z],[s*side,rad/h,z]],c.boxy?.055:.042,steel);
    f.wheel(w*s*side,rad,z*l,rad,.13);
    if(c.transport)f.wheel(w*s*side,rad,(z+.044)*l,rad,.13);}
  m.line([[0,c.axis-.08,-.34],[0,rad*.83/h,-.346]],.042,steel);f.wheel(0,rad*.83,-.346*l,rad*.83,.125);
}
function power(m,c,w,h){
  if(c.jet){for(const s of sides){m.face([[s*.043,.511,.185],[s*.113,.541,.206],[s*.116,.553,.27],[s*.043,.529,.261]],c.body);
    m.oval(s*.123,.573,.237,.078,.216,.184,c.body);m.oval(s*.123,.576,.165,.052,.157,.042,0x465052);}return;}
  const pos=c.pc?[0]:[-.174,.174],radius=c.pc?.075:c.boxy?.084:.085;
  for(const x of pos){
    const z=c.pc?-.479:c.boxy?-.19:-.167,y=c.pc?c.axis:c.wing-.025;
    if(!c.pc)m.oval(x,y,z+.104,c.boxy?.05:.061,.163,.254,c.body);
    m.oval(x,y,z,.023,.066,.046,steel);
    const count=c.pc?5:c.boxy?3:c.long?6:4;
    for(let i=0;i<count;i++){const a=i*2*Math.PI/count+.27,dx=Math.sin(a),dy=Math.cos(a),range=radius*w/h;
      // The two transverse coordinates use the same dimensional blade length.
      m.face([[x+dx*.006,y+dy*.018,z],[x+dx*radius-.003*dy,y+dy*range+.010*dx,z+.001],[x+dx*radius+.003*dy,y+dy*range-.010*dx,z+.002],[x+dx*.011+.006*dy,y+dy*.028-.016*dx,z]],0x383d3c);}
  }
}
function airframe(f,row){const {size:[w,l,h]}=row,m=modelSpace(f,row.size),c=aircraft[row.id];fuselage(m,c);wings(m,c);gear(f,m,c,w,l,h);power(m,c,w,h);}
export const irishAir6=Object.fromEntries(Object.keys(aircraft).map(id=>[id,airframe]));

// Spanish troop-transport cabin uses a close-spaced row of windows and plain wingtips.
export function spanishC295(f,row){
  const [w,l,h]=row.size,m=modelSpace(f,row.size);
  const c={...aircraft.c295,spanish:true,axis:.339,wing:.551,tail:.45,straightTips:true,windows:19,windowSpacing:.0216,windowLength:.013,
    body:0xa9b4bd,belly:0x89969f};
  fuselage(m,c);wings(m,c);gear(f,m,c,w,l,h);power(m,c,w,h);
  for(const s of sides){
    for(const z of [-.287,.181]){
      const x=s*(c.r-.001);
      m.line([[x,.293,z-.019],[x,.466,z-.019],[x,.489,z-.014],[x,.489,z+.015],
        [x,.468,z+.020],[x,.292,z+.020],[x,.28,z+.014],[x,.28,z-.012],[x,.293,z-.019]],.018,steel);
    }
    const xx=s*w*.045;
    for(const [offset,r,ink] of [[0,.234,0xb0403b],[.012,.151,0xe9bd46],[.021,.067,0xb0403b]])
      f.rod([xx+s*offset,h*.389,l*.264],[xx+s*(offset+.018),h*.389,l*.264],r,ink);
    for(const dir of [-1,1])m.line([[s*.0065,.96,.414+dir*.009],[s*.0065,.933,.414-dir*.009]],.022,0x353c3e);
  }
}
