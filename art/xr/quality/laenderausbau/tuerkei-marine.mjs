import {hull,bridge,mast,rails} from "../kroatien/jadran.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";

const sides=[-1,1], grey=0x8c9798, dark=0x515e62, hullBlack=0x364146, timber=0xaa906d;
function pennant(f,x,y,z,size){
  f.rod([x,y,z],[x,y+size*1.5,z],size*.026,dark);
  panel(f,[[x,y+size*1.47,z],[x+.22*size,y+size*1.39,z+size],[x+.2*size,y+size*.79,z+size],[x,y+size*.87,z]],"red");
}
function landing(f,w,l,y,z){
  for(const s of sides){
    f.box(s*w*.40,y+.045,z,.15,.06,l*.16,"white");
    f.box(s*w*.10,y+.06,z,.15,.07,l*.052,"white");
  }
  f.box(0,y+.06,z,w*.2,.07,.17,"white");
  for(const s of sides)f.box(0,y+.045,z+s*l*.08,w*.80,.06,.15,"white");
}
function deckhouse(f,w,front,rear,base,h){
  panelBody(f,w,front,rear,base,base+h,base+h,1.1,1.1,grey);
}
function boat(f,x,y,z,length){
  f.hull([[-.5,.01],[-.36,.14],[.32,.15],[.48,.09]].map(([a,b])=>[a*length,b*length,0,.115*length]),"orange",10);
  f.parts.at(-1).translate(x,y,z); f.egg(x,y+.09*length,z,.21*length,.16*length,.65*length,0xcaa17a);
}
export function sea(f,{id,size:[w,l]}){
  if(id==="pirireis"){
    f.hull([[-.50,.012,.03,.013],[-.479,.28,.02,.27],[-.428,.46,0,.46],[-.30,.50,0,.50],[.15,.49,-.004,.49],[.32,.38,0,.38],[.44,.16,0,.17],[.49,.03,0,.03]].map(([z,b,y,h])=>[z*l,b*w,y*w,h*w]),hullBlack,24);
    f.hull([[-.258,.05,.64,.22],[-.237,.105,.78,.36],[-.186,.12,.80,.36],[-.137,.1,.77,.34],[-.116,.01,.64,.22]].map(([z,b,y,h])=>[z*l,b*w,y*w,h*w]),hullBlack,16);
    for(const [z,h] of [[-.22,1.53],[-.20,1.33],[-.18,1.45]])f.rod([0,w*1.11,z*l],[0,w*h,z*l],.063,dark);
    for(const s of sides)f.slab([[0,-l*.208],[s*w*.51,-l*.202],[s*w*.52,-l*.185],[0,-l*.177]],w*.90,.095,hullBlack);
    for(const a of [45,135,225,315]){
      f.slab([[0,l*.354],[w*.6,l*.416],[w*.66,l*.452],[0,l*.431]],0,.12,hullBlack);
      f.parts.at(-1).rotateZ(a*Math.PI/180);
    }
    f.rod([0,0,l*.466],[0,0,l*.496],.18,0x796e4b,.10);return;
  }
  const steam=id==="nusrat", bay=id==="bayraktar", rescue=id==="alemdar";
  const y=steam?2.2:bay?8.15:rescue?6.09:5.0;
  const rings=hull(f,w,l,y);
  for(const s of sides){
    const edge=rings.map(r=>r[s<0?0:1]);
    const stations=[];for(let j=1;j<edge.length;j++){
      const a=edge[j-1],b=edge[j],count=Math.ceil((b[2]-a[2])/(steam?2.4:4.6));
      for(let k=0;k<count;k++)stations.push(a.map((v,i)=>v+(b[i]-v)*k/count));
    }
    rails(f,[...stations,edge.at(-1)],steam?.62:.91,steam?.032:.057);
  }
  if(steam){
    f.slab([[-.035,-.478],[-.313,-.38],[-.437,-.21],[-.46,.29],[-.37,.439],[.37,.439],[.46,.29],[.437,-.21],[.313,-.38],[.035,-.478]].map(([x,z])=>[x*w,z*l]),y+.03,.15,timber);
    f.box(0,y+.63,-l*.035,w*.58,1.20,l*.46,grey);
    bridge(f,0,y+1.18,-l*.17,w*.74,3.77,1.12);
    f.rod([0,y+1.20,-.60],[0,y+5.71,.08],.61,0x81785f,.50);
    f.rod([0,y+5.29,.02],[0,y+5.81,.10],.53,hullBlack,.52);
    for(const z of [-.29,.26]){f.rod([0,y,z*l],[0,y+(z<0?10.5:8.8),z*l],.13,timber,.062);
      f.rod([-1.61,y+6.46,z*l],[1.61,y+6.46,z*l],.072,timber);}
    for(const s of sides){boat(f,s*1.88,y+1.50,l*.092,4.7);
      for(const z of [-.06,.14]){f.rod([s*.90,y+1.37,l*z],[s*.90,y+2.28,l*z],.19,"cream");
        f.egg(s*.90,y+2.28,l*z-.12,.48,.48,.68,"cream");}}
    pennant(f,0,y,l*.45,.78);return;
  }
  if(id==="heybeliada"){
    deckhouse(f,w*.87,-l*.22,l*.277,y,4.05);bridge(f,0,y+3.81,-l*.15,w*.81,8.9,2.76);
    f.hull([[-7.2,2.7,12,2.1],[-6.0,2.6,14,4.3],[-1.5,2.6,14,4.3],[.2,2.3,12,2.2]],grey,4);
    mast(f,0,y+11.3,-l*.045,8.1);f.egg(0,y+18.8,-l*.04,2.39,2.54,2.39,"white");
    for(const s of sides){f.box(s*w*.17,y+5.16,l*.045,1.65,3.1,4.7,dark,-.15);boat(f,s*w*.36,y+2.26,l*.078,5.9);}
    deckhouse(f,w*.72,l*.093,l*.271,y+3.66,2.62);f.box(0,y+2.60,l*.281,w*.56,4.07,.15,dark);
    landing(f,w,l,y*.927,l*.375);
    f.rod([0,y*1.12,-l*.32],[0,y*1.12+1.35,-l*.32],1.48,grey,1.05);
    f.rod([0,y*1.12+1.01,-l*.33],[0,y*1.12+1.51,-l*.382],.18,dark);
  }else if(bay){
    f.box(0,y+1.80,-l*.09,w*.91,3.68,l*.60,grey);
    for(const s of sides){
      for(const z of [-.27,-.112]){boat(f,s*w*.343,y+4.34,l*z,12.6);
        for(const dz of [-.026,.026])f.rod([s*w*.44,y+3.0,l*(z+dz)],[s*w*.36,y+7.0,l*(z+dz)],.18,grey);}
      f.box(s*w*.19,y+9.16,l*.146,2.39,5.41,4.1,dark);
    }
    deckhouse(f,w*.78,l*.031,l*.224,y+2.64,4.08);bridge(f,0,y+6.60,l*.089,w*.90,l*.089,3.03);
    mast(f,0,y+9.5,l*.08,12.3);
    f.box(0,y+.31,l*.349,w*.91,1.16,l*.265,grey);landing(f,w,l,y+.91,l*.354);
    f.rod([0,y*.29,-l*.471],[0,y*1.30,-l*.496],.10,dark);
  }else{
    deckhouse(f,w*.86,-l*.29,.034*l,y,4.37);deckhouse(f,w*.77,-l*.25,.01*l,y+4.01,2.64);
    bridge(f,0,y+6.55,-l*.183,w*.93,l*.13,2.83);mast(f,0,y+9.3,-l*.11,10.03);
    for(const s of sides){boat(f,s*w*.35,y+4.95,-.015*l,7.7);
      f.rod([s*w*.36,y*.95,l*.351],[s*w*.36,y+7.85,l*.406],.43,0xd0b34f);
      f.rod([s*w*.36,y*.96,l*.288],[s*w*.36,y+7.85,l*.406],.30,0xd0b34f);}
    f.rod([-w*.368,y+7.85,l*.406],[w*.368,y+7.85,l*.406],.52,0xd0b34f);
    f.box(-w*.22,y+2.10,l*.129,w*.24,4.13,l*.106,grey);
    f.rod([-w*.22,y+3.73,l*.13],[-w*.22,y+8.16,l*.082],.53,"orange");
    f.rod([-w*.22,y+8.16,l*.082],[-w*.22,y+6.24,l*.203],.41,"orange");
  }
  pennant(f,0,y*.96,l*.465,1.2);
}
