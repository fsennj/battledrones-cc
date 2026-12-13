import {atlas} from "../bundeswehr/luft.mjs";
import {aircraft as sharedJet,rotorcraft} from "../italien/luft.mjs";
import {tanker} from "../frankreich/luft.mjs";
import {plane,fin,wheel,blades} from "../bundesheer/luftfahrt.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
const sides=[-1,1],red=0xb7373d,blue=0x3b5470,grey=0x868f91;
function roundel(f,x,y,z,r){
  for(const [i,ink] of [blue,red].entries())f.rod([x,y+.014*i,z],[x,y+.014*(i+1),z],r*(i?.49:1),ink);
}
function badge(f,x,y,z,r,muted=false){
  const s=Math.sign(x);
  for(const [i,ink] of (muted?[0x656c6c,0x858681]:[blue,red]).entries())f.rod([x+s*.014*i,y,z],[x+s*.014*(i+1),y,z],r*(i?.49:1),ink);
}
function canopy(f,y,z,w,h,d,ink){
  f.egg(0,y,z,w,h,d,"glass");canopyFrame(f,{y,z,width:w,height:h,depth:d},[-.67,.55],ink);
}
function hawk(f,{size:[w,l]}){
  const y=1.41;
  f.hull([[-5.91,.035,y-.11,.039],[-5.15,.39,y-.09,.35],[-3.23,.63,y,.58],[-1.33,.73,y+.07,.74],[1.55,.72,y,.68],[4.34,.47,y+.14,.40],[5.47,.33,y+.21,.29]],red,16);
  canopy(f,2.00,-2.70,.94,.75,2.05,red);canopy(f,2.19,-1.44,1.02,.77,1.69,red);
  for(const s of sides){
    f.slab([[s*.44,-1.39],[s*w*.495,.69],[s*w*.492,1.39],[s*.45,1.63]],1.17,.11,red);
    f.slab([[s*.22,2.95],[s*2.12,4.22],[s*2.08,4.80],[s*.22,4.28]],1.69,.078,red);
    f.egg(s*.68,1.47,-.71,.67,.75,2.62,red);
    f.egg(s*.68,1.51,-1.87,.45,.53,.32,"frame");
    const line=[[s*.34,1.29,-5.38],[s*.67,1.30,-3.20],[s*.92,1.34,-1.65],[s*1.055,1.34,-.84],[s*.95,1.33,.16],[s*.77,1.32,.68],[s*.72,1.39,2.09],[s*.51,1.57,4.26]];
    for(let j=0;j<line.length-1;j++){
      const a=line[j],b=line[j+1],up=p=>[p[0],p[1]+.19,p[2]];
      panel(f,[a,b,up(b),up(a)],"white");
    }
    wheel(f,s*1.18,.224,.42,.224);f.rod([s*.96,1.13,.42],[s*1.18,.255,.42],.067,"metal");
    roundel(f,s*3.23,1.294,.89,.22);
  }
  // Coloured panels follow the swept leading edge on both sides of the Red Arrows fin.
  const profile=[[0,1.69,1.99],[0,3.97,4.00],[0,3.92,4.67],[0,1.69,5.27]];
  for(const s of sides){
    const x=s*.066,at=(p)=>[x,p[1],p[2]];panel(f,profile.map(at),blue);
    panel(f,[[x,1.70,2.05],[x,1.70,2.72],[x,3.94,4.63],[x,3.95,4.27]].map(([a,b,c])=>[a+s*.006,b,c]),"white");
    panel(f,[[x,1.70,2.32],[x,1.70,2.56],[x,3.94,4.55],[x,3.95,4.42]].map(([a,b,c])=>[a+s*.013,b,c]),red);
  }
  seam(f,profile.map(p=>[0,p[1],p[2]]),.064,red);
  f.rod([0,1.62,4.91],[0,1.63,5.50],.321,"metal",.298);
  f.rod([0,1.63,5.49],[0,1.63,5.54],.251,"rubber");
  wheel(f,0,.18,-3.27,.18);f.rod([0,1.04,-3.14],[0,.22,-3.27],.06,"metal");
}
export function globemaster(f,wingMark=roundel,sideMark=badge){
  const col=0x7b8488;
  f.hull([[-26.5,.17,4.78,.25],[-25.4,1.18,5.00,1.20],[-22.91,2.43,5.35,2.23],[-19.10,3.32,5.51,3.11],[-13.30,3.54,5.48,3.48],[9.44,3.51,5.49,3.44],[16.48,2.78,6.10,2.61],[23.18,1.02,7.45,1.17],[25.63,.31,7.84,.35]],col,20);
  for(const s of sides){
    const pane=[[s*.058,6.71,-24.05],[s*1.88,6.55,-23.02],[s*2.13,7.47,-21.32],[s*.059,7.67,-21.60]];
    panel(f,pane,"glass");seam(f,[...pane,pane[0]],.065,col);
    f.slab([[s*1.94,-8.59],[s*12.3,-4.53],[s*25.82,4.29],[s*25.57,6.33],[s*12.72,3.55],[s*2.22,4.76]],7.99,.45,col);
    f.slab([[0,0],[s*.99,.68],[s*1.18,2.04],[0,1.78]],0,.17,col);
    f.parts.at(-1).rotateZ(s*1.11).translate(s*25.49,8.37,4.37);
    for(const [xx,zz] of [[8.27,-5.63],[16.75,-1.15]]){
      const x=s*xx,y=5.72;
      f.box(x,7.26,zz+.98,.59,1.81,2.96,col);
      f.egg(x,y,zz,3.01,3.02,5.86,col);
      f.rod([x,y,zz-1.02],[x,y,zz-2.51],1.44,0x8d9697,1.26);
      f.rod([x,y,zz-2.50],[x,y,zz-2.56],1.07,"frame");
      f.egg(x,y,zz-2.59,.43,.43,.25,"metal");
    }
    f.egg(s*3.18,2.88,2.26,2.48,2.14,12.35,col);
    for(const z of [-.48,1.04,2.56]){
      f.rod([s*3.12,2.26,z],[s*3.36,.63,z],.17,"metal");
      for(const dx of [-.28,.28])f.wheel(s*(3.36+dx),.64,z,.64,.38);
    }
    f.slab([[0,18.08],[s*9.65,22.80],[s*9.43,25.17],[0,23.55]],15.97,.26,col);
    wingMark(f,s*17.30,8.46,1.76,.64);
    sideMark(f,s*3.47,5.49,-12.5,.49);
  }
  f.slab([[0,10.11],[8.66,19.49],[8.75,22.66],[0,24.10]],0,.23,col);
  f.parts.at(-1).rotateZ(Math.PI/2).translate(.115,7.71,0);
  f.rod([0,3.54,-17.01],[0,.54,-17.06],.158,"metal");
  for(const s of sides)f.wheel(s*.27,.55,-17.06,.55,.35);
}
export function aircraft(f,row){
  const {id,size:[w,l,h]}=row;
  if(id==="hawk")return hawk(f,row);
  if(id==="globemaster")return globemaster(f);
  if(id==="atlas")return atlas(f,row,roundel);
  if(id==="voyager"){
    tanker(f,row,roundel,false);
    for(const s of sides){
      f.box(s*w*.324,4.12,l*.095,.33,.64,1.35,grey);
      f.egg(s*w*.324,3.69,l*.094,.80,.83,3.35,grey);
      f.rod([s*w*.324,3.68,l*.11],[s*w*.324,3.68,l*.125],.22,"metal",.16);
    }return;
  }
  if(id==="typhoon"){plane(f,{...row,family:"delta"},roundel);return;}
  // The B-model has a deeper spine between the canopy and the engine.
  const quiet=(f,x,y,z,r)=>{for(const [i,c] of [0x6b7274,0x838787].entries())f.rod([x,y+i*.012,z],[x,y+(i+1)*.012,z],r*(i?.49:1),c);};
  sharedJet(f,{...row,id:"f35"},quiet);
  const y=h*.38;
  f.hull([[-l*.132,.45,y+.49,.175],[-l*.084,.75,y+.53,.30],[l*.027,.76,y+.53,.27],[l*.129,.65,y+.47,.14]],0x707779,12);
  const cover=[[-.54,y+.772,-l*.081],[.54,y+.772,-l*.081],[.57,y+.799,-l*.016],[.46,y+.793,l*.011],[-.46,y+.793,l*.011],[-.57,y+.799,-l*.016]];
  panel(f,cover,0x767e80);seam(f,[...cover,cover[0]],.016,0x5d6568);
}
export function helicopter(f,row,sideMark=badge){
  const {id,size:[diam,l,h]}=row;
  if(id==="chinook"){
    rotorcraft(f,{...row,id:"chinook"});
    for(const s of sides)badge(f,s*1.303,h*.388,1.47,.20);return;
  }
  const merlin=id==="merlin",apache=id==="apache",naval=id==="wildcat",w=merlin?1.40:apache?.66:1.08;
  const col=merlin?0x858e91:naval?0x939b9c:apache?0x545b49:0x697569;
  const nose=merlin?-5.96:apache?-4.63:-4.25,end=merlin?4.77:apache?2.83:2.18,mid=h*(merlin?.405:apache?.346:.427),deep=merlin?1.42:apache?.85:.95;
  const tail=l-diam*.5-(merlin?1.42:.91);
  f.hull([[nose,.13,mid-.29,.18],[nose+.67,w*.72,mid-.13,deep*.73],[nose+1.89,w,mid,deep],[end*.51,w,mid,deep],[end,w*.65,mid+.21,deep*.73],[end+1.03,w*.37,mid+.44,deep*.39],[tail*.82,w*.157,mid+.94,.23],[tail,.13,mid+1.08,.14]],col,apache?10:14);
  if(apache){
    for(const [z,dy] of [[-2.90,0],[-1.49,.41]]){
      const yy=mid+.32+dy;
      const left=[[-.40,yy,z-.80],[-.53,yy,z+.60],[-.44,yy+.65,z+.45],[-.34,yy+.62,z-.28]];
      for(const s of sides){const side=left.map(([x,y,zz])=>[s*x,y,zz]);panel(f,side,"glass");seam(f,[...side,side[0]],.041,col);}
      panel(f,[left[0],[-left[0][0],yy,z-.80],[.34,yy+.62,z-.28],left[3]],"glass");
      f.box(0,yy+.631,z+.076,.78,.066,.74,col);
    }
    f.egg(0,mid-.26,nose+.05,.56,.52,.53,"frame");f.egg(.13,mid-.28,nose-.13,.17,.17,.09,"glass");
  }else{
    // Glaze consecutive facets of the nose itself. A single flat quad would intersect the convex shell.
    for(const s of sides){
      const angles=[0,Math.PI/14,3*Math.PI/14,5*Math.PI/14];
      function windscreen(t,a){
        const hw=w*(.72+t*.28), hy=deep*(.73+t*.27);
        return [s*(Math.sin(a)*hw+.018),mid-.13*(1-t)+Math.cos(Math.max(Math.PI/14,a))*hy+.020,nose+.67+1.22*t];
      }
      for(let j=1;j<angles.length;j++){
        const a=angles[j-1],b=angles[j];
        panel(f,[windscreen(.04,a),windscreen(.04,b),windscreen(.98,b),windscreen(.98,a)],"glass");
      }
      seam(f,angles.map(a=>windscreen(.04,a)),.032,col);seam(f,angles.map(a=>windscreen(.98,a)),.032,col);
      for(const a of [angles[0],angles.at(-1)])f.rod(windscreen(.04,a),windscreen(.98,a),.032,col);
    }
    const low=mid-deep*.68,high=mid+deep*.67;
    f.box(0,(low+high)/2,(nose+1.86+end*.71)/2,1.92*w,high-low,end*.71-(nose+1.86),col);
  }
  for(const s of sides){
    if(apache){
      f.egg(s*.93,mid+.48,.99,.84,.86,3.23,col);
      f.egg(s*.99,mid+.52,-.41,.58,.56,.32,"frame");
      f.slab([[s*.52,-.12],[s*2.46,.13],[s*2.44,.95],[s*.51,.77]],mid-.04,.14,col);
    }else{
      const sections = merlin ? [[-3.85,.89],[-2.25,.68],[-.17,.77],[2.25,.81]] :
        [[-2.27,.83],[-.92,1.21],[.64,1.13]];
      for(const [z,len] of sections){
        const door=id==="wildcatarmy"&&z===-.92,cy=mid+deep*.18;
        f.box(s*w*.966,mid+.02,z,.077,deep*1.27,len*.94,col);
        const wy=door?mid-.05:cy,wh=deep*(door?1.38:merlin?.37:.64);
        f.box(s*w*1.001,wy,z,.048,wh+.095,len*.85,"frame");
        f.box(s*w*1.028,wy,z,.031,wh,len*.75,door?0x343b38:"glass");
        if(door){
          f.rod([s*w*1.05,wy-wh*.43,z-len*.21],[s*w*1.05,wy+wh*.28,z-len*.17],.038,0x767560);
          f.box(s*w*1.05,wy-wh*.19,z,.045,.099,.46,0x73705e);
        }else f.box(s*w*1.019,mid-.16,z+len*.28,.042,.051,.147,"dark");
      }
      f.egg(s*w*.62,mid+deep*.96,.50,w*.78,.79,merlin?3.36:2.39,col);
      f.rod([s*w*.61,mid+deep,1.11],[s*w*.63,mid+deep,merlin?2.39:1.78],.224,"metal",.191);
      f.egg(s*w*.93,mid-.61,end*.49,merlin?1.39:.61,merlin?1.01:.56,merlin?3.12:1.70,col);
    }
    const z=apache?-1.61:end*.48;
    f.rod([s*w*.65,mid-.37,z],[s*w*(apache?1.96:1.33),.28,z+.06],.102,"metal");
    wheel(f,s*w*(apache?1.96:1.33),.27,z+.06,.27);
    f.slab([[0,tail*.67],[s*w*(apache?2.36:1.95),tail*.72],[s*w*(apache?2.27:1.91),tail*.82],[0,tail*.78]],mid+.73,.082,col);
    if(!merlin&&!apache){
      fin(f,s*w*1.88,mid+.46,tail*.68,1.19,.86,col,.30);
    }
    sideMark(f,s*w*.991,mid-.08,apache?.09:merlin?1.81:.51,merlin?.24:.164);
  }
  if(merlin){f.egg(0,mid+deep*1.17,.25,.99,.76,3.18,col);f.egg(0,mid-deep*.86,-2.28,2.12,.90,2.47,0x727d7d);}
  if(naval)f.egg(0,mid-deep*.63,nose+.75,1.53,.61,1.33,0x606a6c);
  if(id==="wildcatarmy")f.egg(0,mid-.34,nose+.29,.53,.56,.57,"frame");
  const nz=apache?tail*.61:nose*.55, anchor=apache?mid+.62:mid-deep*.69;
  const contact=nz+(apache?.71:.08);
  f.rod([0,anchor,nz],[0,.22,contact],.081,"metal");wheel(f,0,.21,contact,.21);
  if(apache)f.rod([0,anchor-.03,nz+.70],[0,.54,contact-.10],.052,col);
  fin(f,0,mid+.89,tail-1.58,1.79,h*.28,col,.63);
  blades(f,.245,mid+1.04+h*.159,tail-.37,merlin?1.37:apache?1.21:1.01,4,"tail","dark");
  f.egg(0,mid+deep*.91,0,w*1.34,.79,2.02,col);
  const rotorY=mid+deep+(merlin?1.08:apache?.76:.73);
  f.rod([0,mid+deep*.91,0],[0,rotorY-.18,0],.273,col,.20);
  f.rod([0,rotorY-.25,0],[0,rotorY+.034,0],.147,"metal");
  blades(f,0,rotorY,0,diam*.5,merlin?5:4,"main","dark");
  if(apache){f.rod([0,rotorY,0],[0,rotorY+.26,0],.093,edgeGrey);f.egg(0,rotorY+.32,0,1.21,.38,.97,edgeGrey);}
}
const edgeGrey=0x535b53;
