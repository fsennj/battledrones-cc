import {plane,fin,blades,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const green=0x376548, sides=[-1,1];
function roundel(f,x,y,z,r){
  for(const [i,c] of ["red","white",green].entries())
    f.rod([x,y+.013*i,z],[x,y+.014*(i+1),z],r*(1-i/3),c);
}
export function aircraft(f,row,mark=roundel){
  const {id,size:[w,l,h]}=row;
  if(["f2000","t346","c27","c130"].includes(id)){
    const family=id==="f2000"?"delta":id==="t346"?"twinjet":"fourprop";
    plane(f,{...row,family},mark,6,0x898f8e,id==="c27"?[.217]:undefined);
    if(family==="fourprop") for(const s of sides)f.egg(s*w*.085,h*.30,-l*.004,w*.061,h*.19,l*.34,0x808788);
    return;
  }
  const stealth=id==="f35", body=stealth?0x70777c:0x263e62, bw=stealth?1.04:.69, y=h*.38;
  f.hull([[-l*.50,.04,y,.055],[-l*.393,bw*.53,y,.37],[-l*.245,bw*.88,y,.58],
    [-l*.08,bw,y,.75],[l*.20,bw*.94,y,.65],[l*.43,bw*.58,y+.04,.38]],body,stealth?10:16);
  const canopy={y:y+.51,z:-l*.203,width:bw*1.39,height:stealth?.69:.83,depth:l*(stealth?.17:.29)};
  f.egg(0,canopy.y,canopy.z,canopy.width,canopy.height,canopy.depth,stealth?0x887f6a:"glass");
  canopyFrame(f,canopy,stealth?[.69]:[-.44,.02,.60],body);
  const wingY=y-.15;
  for(const s of sides){
    f.slab([[s*bw*.52,-l*.16],[s*w*.496,l*(stealth?.14:.036)],[s*w*.487,l*(stealth?.232:.133)],[s*bw*.70,l*.254]],wingY,.10,body);
    f.slab([[s*bw*.26,l*.245],[s*w*.217,l*.409],[s*w*.202,l*.47],[s*bw*.32,l*.409]],y+.09,.084,body);
    f.egg(s*bw*.79,y-.02,-l*.105,bw*.71,.67,l*.255,body);
    f.egg(s*bw*.80,y,-l*.208,bw*.48,.40,.26,"frame");
    if(stealth){
      fin(f,0,0,0,l*.20,h*.49,body,.58);
      f.parts.at(-1).rotateZ(-s*.37).translate(s*bw*.91,y+.30,l*.157);
    }else{
      for(const [i,c] of [green,"white","red"].entries()){
        const z=.08*i;
        f.slab([[s*bw,-l*.09+z],[s*w*.445,l*.07+z],[s*w*.446,l*.07+z+.075],[s*bw,-l*.09+z+.075]],wingY+.105,.013,c);
      }
      f.egg(s*w*.488,wingY+.06,l*.084,.35,.38,l*.204,body);
    }
    wheel(f,s*w*.109,.23,l*.039,.23);
    f.rod([s*bw*.71,y-.42,l*.055],[s*w*.109,.26,l*.039],.065,"metal");
  }
  if(!stealth)fin(f,0,y+.20,l*.205,l*.274,h*.52,body,.47);
  f.rod([0,y,l*.36],[0,y,l*.452],bw*.54,"metal",bw*.48);
  f.rod([0,y,l*.451],[0,y,l*.457],bw*.398,"rubber");
  wheel(f,0,.175,-l*.286,.175);mark(f,w*.31,wingY+.125,l*.108,.23);
}
export function rotorcraft(f,{id,size:[diam,l,h]}){
  const tandem=id==="chinook", sar=id==="hh139", radius=diam*.5;
  const w=tandem?1.31:sar?1.07:1.23, mid=h*(tandem?.38:.41),deep=h*(tandem?.22:.231);
  const nose=tandem?-7.45:sar?-4.15:-4.7, end=tandem?7.25:sar?2.83:3.63;
  const body=sar?0x586b67:0x626851;
  f.hull([[nose,w*.14,mid-.17,deep*.24],[nose+.59,w*.74,mid-.11,deep*.75],[nose+1.82,w,mid,deep],
    [end*.48,w,mid,deep],[end*.82,w*.92,mid+.22,deep*.84],[end,w*(tandem?.69:.43),mid+.45,deep*.52]],body,tandem||sar?14:8);
  for(const s of sides){
    const pane=[[s*.045,mid+.06,nose+.07],[s*w*.69,mid+.006,nose+.39],[s*w*.88,mid+deep*.76,nose+1.59],[s*.045,mid+deep*.89,nose+1.44]];
    panel(f,pane,"glass");seam(f,[...pane,pane[0]],.039,body);
    const doorZ=sar?-.01:-.14;
    if(!tandem){
      f.box(s*w*.966,mid,doorZ,.08,deep*1.65,sar?1.55:2.22,"dark");
      f.box(s*w*1.003,mid,doorZ,.045,deep*1.57,sar?1.47:2.14,body);
      f.box(s*w*1.024,mid-.15,doorZ-.49,.04,.053,.22,"metal");
    }
    const panes=tandem?7:sar?4:5;
    for(let i=0;i<panes;i++){
      const z=nose+1.99+(end-nose-3.1)*i/panes;
      if(tandem && i>0){
        f.rod([s*w*.95,mid+.18,z],[s*w*1.008,mid+.18,z],.27,"frame");
        f.rod([s*w*1.007,mid+.18,z],[s*w*1.023,mid+.18,z],.221,"glass");
      }else{
        f.box(s*w*1.025,mid+.31,z,.046,.74,(end-nose-3.1)/panes*.83,"frame");
        f.box(s*w*1.046,mid+.31,z,.026,.65,(end-nose-3.1)/panes*.75,"glass");
      }
    }
    const engineZ=tandem?end*.60:.89;
    f.egg(s*w*.72,mid+deep*.91,engineZ,w*.96,.93,tandem?3.04:2.42,body);
    f.rod([s*w*.73,mid+deep*.98,engineZ+.58],[s*w*.74,mid+deep*.98,engineZ+1.24],.26,"metal",.23);
    f.rod([s*w*.74,mid+deep*.98,engineZ+1.23],[s*w*.74,mid+deep*.98,engineZ+1.26],.196,"rubber");
    for(const z of tandem?[nose*.53,end*.57]:[end*.40]){
      f.rod([s*w*.78,mid-deep*.48,z],[s*w*1.25,.29,z],.10,"metal");wheel(f,s*w*1.25,.27,z,.27);
    }
  }
  if(sar){
    f.rod([w*.64,mid+deep*.92,-.7],[w*1.55,mid+deep*.92,-.7],.074,"metal");
    f.egg(w*1.55,mid+deep*.86,-.7,.32,.27,.56,"grey");
    f.rod([w*1.55,mid+deep*.85,-.7],[w*1.55,mid+deep*.47,-.7],.031,"dark");
  }
  if(tandem){
    for(const [z,top,az] of [[-5.66,h*.86,.13],[5.98,h,1.12]]){
      f.hull([[z-1.48,.59,mid+deep*.75,.40],[z-.29,.73,(top+mid+deep*.41)/2,(top-mid-deep*.89)/2],[z+.83,.48,mid+deep*.96,.62]],body,10);
      f.rod([0,mid+deep,z],[0,top,z],.19,"metal");
      const i=f.parts.length;blades(f,0,0,0,radius,3,"main","dark");
      for(const part of f.parts.slice(i))part.rotateY(az).translate(0,top,z);
    }
  }else{
    const tail=l-radius-.39,yy=mid+deep*.78;
    f.hull([[end*.69,w*.73,yy-.12,.58],[end+1.21,w*.39,yy,.39],[tail,w*.12,yy+.43,.14]],body,10);
    fin(f,0,yy+.09,tail-1.08,1.40,h*.30,body,.72);
    f.slab([[-1.76,tail-1.46],[1.76,tail-1.46],[1.68,tail-.87],[-1.68,tail-.87]],yy+.16,.085,body);
    blades(f,.22,yy+h*.225,tail-.22,h*.205,4,"tail","dark");
    f.egg(0,mid+deep*.96,.41,w*1.48,.84,2.58,body);
    f.rod([0,mid+deep,0],[0,h*.95,0],.17,"metal");
    f.rod([0,mid+deep+.16,0],[0,h*.84,0],.35,body,.26);
    for(const s of sides)f.rod([s*.28,h*.80,0],[s*.62,h*.938,.18],.046,"metal");
    f.rod([0,mid-deep*.66,nose*.42],[0,.25,nose*.50],.078,"metal");
    blades(f,0,h*.956,0,radius,sar?5:4,"main","dark");
    wheel(f,0,.225,nose*.50,.225);
  }
}
