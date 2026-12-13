import {atlas} from "../bundeswehr/luft.mjs";
import {fin,blades,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {rotorcraft} from "../italien/luft.mjs";

const sides=[-1,1],blue=0x254c7e,grey=0x8a959a,green=0x626953;
function cockade(f,x,y,z,r){
  ["red","white",blue].forEach((ink,i)=>f.rod([x,y+i*.012,z],[x,y+(i+1)*.012,z],r*(1-i/3),ink));
}
function flankMark(f,x,y,z,r){
  const s=Math.sign(x);
  ["red","white",blue].forEach((c,i)=>f.rod([x+s*.009*i,y,z],[x+s*.009*(i+1),y,z],r*(1-i/3),c));
}
function canopy(f,x,y,z,w,h,d,body,frames){
  f.egg(x,y,z,w,h,d,"glass");
  canopyFrame(f,{y,z,width:w,height:h,depth:d},frames,body);
}
export function fastJet(f,{id,size:[w,l,h]},mark=cockade){
  const display=id==="alpha",rafale=id==="rafale",ink=display?blue:rafale?grey:0x8798aa;
  const bw=display?.67:rafale?.92:.83,y=display?1.43:1.72;
  f.hull([[-l*.50,.045,y-.13,.06],[-l*.418,bw*.43,y-.05,.36],[-l*.294,bw*.78,y,.57],
    [-l*.095,bw,y,.71],[l*.142,bw,y,.69],[l*.395,bw*.68,y+.04,.51],[l*.46,bw*.51,y+.07,.35]],ink,16);
  const cy=y+.50;
  canopy(f,0,cy,-l*.215,bw*1.39,.75,l*(display?.242:.165),ink,display?[-.47,.05,.59]:[-.50,.62]);
  if(display)canopy(f,0,cy+.16,-l*.112,bw*1.33,.73,l*.129,ink,[.49]);
  const wingY=y+(display?.40:-.17);
  for(const s of sides){
    const tip=l*(display?.06:.242);
    const outline=display
      ? [[s*bw*.42,-l*.081],[s*w*.495,l*.057],[s*w*.491,l*.116],[s*bw*.46,l*.157]]
      : [[s*bw*.48,-l*.224],[s*w*.491,tip],[s*w*.499,tip+l*.059],[s*bw*.52,l*.327]];
    f.slab(outline,wingY,.099,ink);
    if(!display){
      f.slab([[s*w*.204,l*.292],[s*w*.43,tip+.030*l],[s*w*.425,tip+.047*l],[s*w*.181,l*.313]],wingY+.102,.015,0x727f86);
      const z=rafale?-l*.202:-l*.149,xx=s*bw*.91,cyIn=y-.07,hw=rafale?.412:.37;
      const lip=[[xx-s*.087,cyIn+.29,z+.055],[xx+s*hw*.71,cyIn+.22,z],[xx+s*hw,cyIn-.02,z-.073],
        [xx+s*hw*.65,cyIn-.30,z-.07],[xx-s*.065,cyIn-.32,z+.007]];
      panel(f,lip,"frame");seam(f,[...lip,lip[0]],.045,ink);
      for(let i=0;i<lip.length;i++){
        const a=lip[i],b=lip[(i+1)%lip.length],aft=p=>[p[0]*.98,p[1]+.02,p[2]+l*.116];
        panel(f,[a,aft(a),aft(b),b],ink);
      }
    }
    if(rafale){
      f.slab([[s*bw*.72,-l*.269],[s*w*.213,-l*.19],[s*w*.198,-l*.151],[s*bw*.70,-l*.167]],y+.22,.066,ink);
      f.egg(s*bw*.87,y-.18,-l*.091,bw*.95,.79,l*.42,ink);
      f.egg(s*bw*.93,y-.16,-l*.254,bw*.57,.48,.27,"frame");
      f.rod([s*bw*.47,y,l*.36],[s*bw*.47,y,l*.457],.35,"metal",.329);
      f.rod([s*bw*.47,y,l*.456],[s*bw*.47,y,l*.46],.282,"rubber");
    }else{
      f.egg(s*bw*.91,y-.04,-l*.011,bw*.85,.71,l*.366,ink);
      f.egg(s*bw*.96,y-.034,-l*.165,bw*.53,.48,.25,"frame");
      if(display){
        f.slab([[0,l*.255],[s*w*.212,l*.352],[s*w*.197,l*.431],[0,l*.393]],y+.11,.065,blue);
        for(const [j,c] of ["white","red"].entries()){
          const edge=(x,t)=>[s*(bw*.5+(w*.49-bw*.5)*x), l*((-.078+.134*x)+( .229-.17*x)*t)];
          const start=.16+j*.39;
          f.slab([edge(0,start),edge(1,start),edge(1,start+.37),edge(0,start+.37)],wingY+.104,.016,c);
          const z0=-l*.375,z1=l*.251,dy=j*.095;
          panel(f,[[s*bw*.62,y+.13+dy,z0],[s*bw*1.01,y+.045+dy,-l*.074],[s*bw*.86,y+.09+dy,z1],
            [s*bw*.85,y+.18+dy,z1],[s*bw*1.01,y+.15+dy,-l*.074],[s*bw*.62,y+.18+dy,z0]],c);
        }
        f.rod([s*bw*.82,y-.08,l*.15],[s*bw*.83,y-.06,l*.253],.239,"metal",.208);
      }
    }
    mark(f,s*w*.329,wingY+.127,tip*.69+.27,w*.022);
    wheel(f,s*w*.119,.24,l*.068,.24);
    f.rod([s*bw*.61,y-.39,l*.029],[s*w*.119,.27,l*.068],.066,"metal");
  }
  if(id==="mirage"){
    f.rod([0,y+.07,l*.372],[0,y+.07,l*.469],.486,"metal",.445);
    f.rod([0,y+.07,l*.468],[0,y+.07,l*.473],.399,"rubber");
  }
  fin(f,0,y+.24,l*.139,l*.315,h-y-.23,ink,.52);
  if(display){
    for(const [i,col] of ["white","red"].entries()){
      for(const side of sides){
        const x=side<0?-.14:.05,zy=(t,p)=>[x,y+.24+(h-y-.23)*t,l*(.139+.315*(.52*t+(1-.96*t)*p))];
        const start=.30+i*.34;
        panel(f,[zy(0,start),zy(.97,start),zy(.97,start+.33),zy(0,start+.33)],col);
      }
    }
  }
  if(rafale)seam(f,[[.42,y+.33,-l*.307],[.62,y+.82,-l*.365],[.62,y+.81,-l*.393]],.068,ink);
  wheel(f,0,.18,-l*.279,.18);f.rod([0,y-.38,-l*.24],[0,.22,-l*.279],.070,"metal");
}
export function tanker(f,{size:[w,l,h]},mark=cockade,hasBoom=true){
  const bw=2.79,y=5.53,ink=0x9aa3a5;
  f.hull([[-l*.50,.09,y-.71,.15],[-l*.477,1.05,y-.45,1.08],[-l*.423,2.04,y-.14,2.05],
    [-l*.331,bw,y,2.74],[l*.245,bw,y,2.74],[l*.366,2.12,y+.30,2.18],[l*.45,1.04,y+.71,1.13],[l*.489,.21,y+1.03,.24]],ink,24);
  for(const s of sides){
    const cockpit=[[s*.07,y+.77,-l*.455],[s*1.64,y+.68,-l*.428],[s*1.96,y+1.52,-l*.407],[s*.08,y+1.64,-l*.435]];
    panel(f,cockpit,"glass");seam(f,[...cockpit,cockpit[0]],.059,ink);
    f.slab([[s*1.68,-l*.142],[s*w*.31,l*.018],[s*w*.491,l*.19],[s*w*.497,l*.218],[s*w*.278,l*.142],[s*1.80,l*.137]],y-1.20,.49,ink);
    f.slab([[0,0],[s*.50,.42],[s*.51,1.45],[0,1.1]],0,.11,ink);f.parts.at(-1).rotateZ(s*.91).translate(s*w*.49,y-.82,l*.189);
    const ex=s*w*.165,ez=-l*.063;
    f.box(ex,y-1.33,ez+.98,.53,1.53,2.32,"grey");
    f.egg(ex,y-2.34,ez,3.17,3.18,6.34,ink);
    f.rod([ex,y-2.34,ez-1.43],[ex,y-2.34,ez-2.84],1.40,ink,1.21);
    f.rod([ex,y-2.34,ez-2.82],[ex,y-2.34,ez-2.91],1.04,"frame");
    f.egg(ex,y-2.34,ez-2.91,.43,.44,.41,"metal");
    for(let i=0;i<39;i++)f.egg(s*bw*.985,y+.49,l*(-.316+i*.0143),.115,.34,.255,"glass");
    for(const z of [-.292,-.086,.15,.237])f.box(s*bw*.985,y+.02,l*z,.075,1.65,.72,"grey");
    f.slab([[0,l*.288],[s*w*.171,l*.436],[s*w*.162,l*.481],[0,l*.404]],y+.66,.21,ink);
    const gx=s*5.27,gz=l*.052;
    f.rod([s*4.56,y-1.03,gz],[gx,.65,gz],.218,"metal");
    for(const dx of [-.27,.27])for(const dz of [-.55,.55])f.wheel(gx+dx,.55,gz+dz,.55,.31);
    mark(f,s*w*.335,y-.687,l*.112,.69);
  }
  fin(f,0,y+1.7,l*.212,l*.267,h-y-1.7,ink,.59);
  if(hasBoom)f.rod([0,y-1.27,l*.31],[0,y-2.00,l*.49],.202,"metal",.116);
  for(const s of sides)f.wheel(s*.26,.48,-l*.327,.48,.32);
  f.rod([0,y-1.74,-l*.316],[0,.51,-l*.327],.154,"metal");
}
export function aircraft(f,row){
  if(row.id==="atlas")return atlas(f,row,cockade);
  if(row.id==="phenix")return tanker(f,row);
  fastJet(f,row);
}
export function helicopter(f,row){
  const {id,size:[diam,l,h]}=row;
  if(id==="nh90"){
    rotorcraft(f,{...row,id:"nh90"});
    for(const s of sides)flankMark(f,s*1.215,1.81,1.0,.18);
    return;
  }
  const small=id==="fennec",tiger=id==="tigre",w=small?.86:tiger?.67:1.38;
  const y=small?1.21:tiger?1.56:2.08,deep=small?.76:tiger?.73:1.18,nose=small?-2.83:tiger?-4.30:-4.99;
  const end=small?2.10:tiger?2.49:3.49,tail=l-diam*.5-.88,ink=small?0x546646:green;
  f.hull([[nose,.115,y-.20,.15],[nose+.54,w*.78,y-.10,deep*.73],[nose+1.69,w,y,deep],
    [end*.37,w,y,deep],[end,w*.53,y+.28,deep*.62],[tail*.69,w*.22,y+.59,.26],[tail,w*.11,y+.98,.13]],ink,14);
  if(tiger){
    for(const [z,dy] of [[-2.69,.0],[-1.30,.37]])canopy(f,0,y+.48+dy,z,1.19,.91,1.88,ink,[-.58,.51]);
  }else{
    canopy(f,0,y+.17,nose*.70,w*1.73,deep*1.52,small?1.61:2.46,ink,[-.33,.65]);
    for(const s of sides)seam(f,[[s*.05,y+.53,nose+.19],[s*.05,y+deep*.94,nose+1.46],[s*w*.73,y+deep*.82,nose+1.67]],.040,ink);
  }
  for(const s of sides){
    if(!tiger){
      for(let i=0;i<(small?2:4);i++){
        const z=(small?-1.04:-2.55)+i*(small?.95:1.11);
        f.box(s*w*.972,y+.065,z,.083,small?1.05:1.62,small?.87:1.01,ink);
        f.box(s*w*1.019,y+.28,z,.038,small?.57:.75,small?.74:.83,"frame");
        f.box(s*w*1.041,y+.29,z,.024,small?.48:.64,small?.65:.74,"glass");
        f.box(s*w*1.029,y-.16,z+.31,.045,.056,.118,"metal");
      }
    }else f.slab([[s*.41,-.86],[s*2.28,-.24],[s*2.23,.44],[s*.45,.23]],y,.12,ink);
    const ez=small?.46:tiger?.73:.34;
    f.egg(s*w*.50,y+deep*.95,ez,w*.93,small?.65:.99,small?1.85:3.07,ink);
    f.rod([s*w*.54,y+deep*.98,ez+.62],[s*w*.57,y+deep,ez+(small?1.13:1.61)],small?.17:.267,"metal");
    if(small){
      seam(f,[[s*1.03,.35,-2.00],[s*1.06,.115,-1.68],[s*1.06,.115,1.41],[s*1.03,.16,1.64]],.069,"metal");
      for(const z of [-.91,.86])f.rod([s*.55,y-.49,z],[s*1.06,.14,z],.058,ink);
    }else{
      const wz=tiger?-1.36:1.43;
      if(!tiger)f.egg(s*w*.92,y-.65,wz,.95,.87,2.38,ink);
      f.rod([s*w*.71,y-.43,wz],[s*w*1.19,.27,wz],.10,"metal");wheel(f,s*w*1.19,.26,wz,.26);
    }
    f.slab([[0,tail*.57],[s*w*1.82,tail*.62],[s*w*1.77,tail*.73],[0,tail*.69]],y+.62,.077,ink);
    flankMark(f,s*w*.946,y-.08,tiger?.41:small?.63:1.39,small?.125:.187);
  }
  if(!small){const z=tiger?tail*.72:nose*.52;f.rod([0,tiger?y+.46:y-.40,z],[0,.22,z+.095],.076,"metal");wheel(f,0,.19,z+.095,.19);}
  if(small){
    f.rod([.29,y-.28,nose+.57],[.29,y-.62,nose+.61],.115,ink);
    f.egg(.29,y-.67,nose+.60,.44,.41,.44,"dark");
    f.egg(.29,y-.68,nose+.405,.19,.16,.074,"glass");
  }
  if(id==="caracal"){
    f.rod([w*.71,y-.33,nose*.48],[w*.84,y-.14,nose-1.68],.077,ink,.068);
    f.box(w*1.09,y+deep*.83,-.89,.43,.29,.70,"metal");
  }
  fin(f,0,y+.87,tail-1.24,1.57,h*.33,ink,.70);
  blades(f,.23,y+.94+h*.211,tail-.33,small?.65:tiger?.98:1.55,id==="caracal"?4:small?2:3,"tail","dark");
  f.rod([0,y+deep*.84,0],[0,h*.926,0],.24,ink,.155);
  f.rod([0,h*.88,0],[0,h*.974,0],.125,"metal");
  blades(f,0,h*.967,0,diam*.5,small?3:tiger?4:5,"main","dark");
}
