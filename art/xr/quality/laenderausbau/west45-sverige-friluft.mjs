import {TorusGeometry} from "three";
import {panel, seam} from "../bundesheer/modelloberflaechen.mjs";

const sides = [-1, 1];

// RAJD 210 cm. Dimensions here describe a single 75 mm ski; the catalogue includes both poles.
export function woodenSkis(f) {
  const birch = 0xc49b64, grain = 0xdfbd87, sole = 0x826744, leather = 0x795540;
  const profile = [
    [-1.05,.012,.145],[-1.00,.016,.123],[-.94,.028,.070],[-.83,.0375,.029],
    [-.60,.0375,.019],[-.23,.037,.028],[.02,.037,.036],[.37,.036,.026],
    [.78,.036,.016],[1.022,.035,.015],[1.05,.032,.021]
  ];
  for (const side of sides) {
    const cx = side*.082;
    for (let i=1;i<profile.length;i++) {
      const [z0,w0,y0]=profile[i-1], [z1,w1,y1]=profile[i];
      for (const s of sides) {
        const x=cx+s*w0, xx=cx+s*w1;
        panel(f,[[cx,y0,z0],[x,y0,z0],[xx,y1,z1],[cx,y1,z1]],s<0?birch:grain);
        panel(f,[[x,y0,z0],[x,y0-.013,z0],[xx,y1-.013,z1],[xx,y1,z1]],sole);
      }
      panel(f,[[cx-w0,y0-.013,z0],[cx+w0,y0-.013,z0],[cx+w1,y1-.013,z1],[cx-w1,y1-.013,z1]],sole);
    }
    // Raised toe bail and the paired heel leathers of a traditional touring binding.
    f.box(cx,.044,.048,.061,.016,.19,leather);
    seam(f,[[cx-.031,.047,-.066],[cx-.033,.082,-.047],[cx+.033,.082,-.047],[cx+.031,.047,-.066]],.006,0x7d8582);
    for(const s of sides) seam(f,[[cx+s*.029,.059,-.025],[cx+s*.039,.062,.113],[cx+s*.029,.073,.191],[cx,.078,.21]],.005,leather);
    f.box(cx,.035,-.48,.032,.003,.057,0xa94738);
    const px=side*.19;
    f.rod([px,.055,-.75],[px,.012,.78],.009,birch);
    f.rod([px,.017,.63],[px,.012,.78],.013,leather);
    f.part(new TorusGeometry(.046,.004,6,16),leather,px,.052,-.64);
    for (const a of [0,Math.PI/3,2*Math.PI/3]) {
      const dx=.041*Math.cos(a),dy=.041*Math.sin(a);
      f.rod([px-dx,.052-dy,-.64],[px+dx,.052+dy,-.64],.002,leather);
    }
  }
}

// Heritage light buoy, as displayed on land in Leif Elsby's photograph.
export function heritageBuoy(f) {
  const paint=0xcf5a2b, rim=0xb54422, hardware=0x989a83;
  for(const [y0,y1,r0,r1,c] of [[0,.065,.806,.824,rim],[.065,.52,.767,.737,paint],
    [.52,.62,.737,.66,paint],[.62,.72,.66,.30,paint],[.72,.738,.30,.26,rim]]) {
    f.rod([0,y0,0],[0,y1,0],r0,c,r1);
  }
  for(const s of sides)for(const t of sides){
    f.box(s*.278,.686,t*.27,.132,.068,.16,rim);
    f.rod([s*.283,.69,t*.269],[s*.102,3.44,t*.103],.033,paint,.023);
  }
  for(let i=0;i<5;i++){
    const y=1.04+i*.51, width=.283-(y-.69)*.066;
    f.rod([-width,y,width],[width,y,width],.016,rim);
  }
  f.rod([0,3.40,0],[0,3.52,0],.17,rim,.157);
  f.rod([0,3.52,0],[0,3.79,0],.137,0x9cae9d,.147);
  for(let j=0;j<6;j++){
    const a=j*Math.PI/3,x=.144*Math.cos(a),z=.144*Math.sin(a);
    f.rod([x,3.52,z],[x,3.79,z],.008,hardware);
  }
  f.rod([0,3.79,0],[0,3.85,0],.17,paint,.154);
  f.rod([0,3.85,0],[0,4.01,0],.111,rim,.10);
  f.egg(0,4.008,0,.217,.132,.217,paint);
}

export function ridgeTent(f,{size:[w,l,h]}) {
  const fly=0x7b7857, shade=0x716d50, liner=0xbdb79a, cord=0xb2aa8f;
  const front=-l*.33, back=l*.38, frontPeak=front+.23, backPeak=back-.18;
  for(const sign of sides){
    const foot=sign*w*.352,shoulder=foot*.93;
    panel(f,[[foot,.064,front-.14],[foot,.054,back+.17],[shoulder,.22,back],[shoulder,.23,front]],shade);
    // Midpoints pull the pitches into the pegged fabric rather than two rigid rectangles.
    for(const [za,zb,ra,rb,ya,yb] of [[front,0,frontPeak,0,h,h*.958],[0,back,0,backPeak,h*.958,h*.985]]){
      panel(f,[[shoulder,.23,za],[foot*.46,ya*.5,(za+ra)/2],[foot*.46,yb*.5,(zb+rb)/2],[shoulder,.23,zb]],fly);
      panel(f,[[foot*.46,ya*.5,(za+ra)/2],[0,ya,ra],[0,yb,rb],[foot*.46,yb*.5,(zb+rb)/2]],shade);
    }
    for(const end of [front,back]) {
      const peg=[sign*w*.49,.016,end+(end===front?-.20:.20)];
      seam(f,[[shoulder,.23,end],peg],.009,cord);
      f.rod(peg,[peg[0]-.026*sign,.085,peg[2]+.022],.013,0x707067);
    }
  }
  panel(f,[[-w*.352,.06,back+.16],[0,h*.985,backPeak],[w*.352,.06,back+.16]],fly);
  // The left inner door stays down; the right fly is tied back at the side.
  panel(f,[[-w*.314,.09,front+.07],[0,h*.94,frontPeak+.06],[-w*.101,.083,front+.085]],liner);
  panel(f,[[-w*.353,.06,front-.14],[0,h,frontPeak],[-w*.216,.31,front-.087]],shade);
  panel(f,[[0,h,frontPeak],[w*.255,h*.41,front-.02],[w*.352,.064,front-.14]],fly);
  seam(f,[[0,h,frontPeak],[w*.23,h*.46,front-.015],[w*.255,h*.41,front-.02]],.030,shade);
  f.slab([[-w*.32,front],[w*.32,front],[w*.31,back],[-w*.31,back]],.044,.032,0x585748);
  f.rod([0,.062,frontPeak],[0,h,frontPeak],.016,0x897c64);
  seam(f,[[0,h,frontPeak],[0,.02,-l*.51]],.010,cord);
  seam(f,[[0,h*.985,backPeak],[0,.02,l*.51]],.010,cord);
}

export function coastalRaft(f,{size:[w,l,h]}) {
  const ring=0x333738, canopy=0xbccc59, rim=0x282b2c, strap=0xa6a99d;
  const points=[[-.34,-.45],[.34,-.45],[.453,-.31],[.453,.30],[.34,.45],[-.34,.45],[-.453,.30],[-.453,-.31]];
  const point=([x,z],y,m=1)=>[w*x*m,y,l*z*m];
  f.slab(points.map(([x,z])=>[w*x,l*z]),h*.285,h*.04,rim);
  for(let i=0;i<8;i++) {
    const a=points[i],b=points[(i+1)%8];
    for(const y of [.34,.462]){
      f.rod(point(a,h*y),point(b,h*y),h*.071,ring);
      f.egg(...point(a,h*y),h*.144,h*.142,h*.145,ring);
    }
    seam(f,[point(a,h*.412,1.05),[(a[0]+b[0])*w*.535,h*.368,(a[1]+b[1])*l*.535],point(b,h*.412,1.05)],.013,strap);
    if(i!==0)panel(f,[point(a,h*.516),point(b,h*.516),point(b,h*.957,.29),point(a,h*.957,.29)],canopy);
    if(i%2===1){
      const [x,,z]=point(a,h*.29,.76);
      f.hull([[z-.183,.091,h*.24,h*.071],[z-.10,.146,h*.167,h*.15],[z+.094,.143,h*.165,h*.15],[z+.168,.09,h*.22,h*.094]],0xabb952);
      f.parts.at(-1).translate(x,0,0);
    }
  }
  f.slab(points.map(([x,z])=>[w*x*.29,l*z*.29]),h*.947,h*.025,canopy);
  const mouth=[[-.235,.55,-.438],[-.223,.663,-.372],[-.140,.833,-.224],[-.091,.865,-.194],
    [.091,.865,-.194],[.145,.831,-.224],[.225,.659,-.372],[.235,.55,-.438]];
  const edge=mouth.map(([x,y,z])=>[x*w,y*h,z*l]);
  for(const sign of sides) {
    const e=sign<0?edge.slice(0,4):edge.slice(4).reverse();
    const corner=[sign*.34*w,h*.516,-.45*l];
    for(let j=1;j<e.length;j++)panel(f,[corner,e[j-1],e[j]],canopy);
    panel(f,[corner,e[3],[sign*.34*.29*w,h*.957,-.45*.29*l]],canopy);
  }
  panel(f,[edge[3],edge[4],[.34*.29*w,h*.957,-.45*.29*l],[-.34*.29*w,h*.957,-.45*.29*l]],canopy);
  panel(f,[point(points[0],h*.516),point(points[1],h*.516),edge.at(-1),edge[0]],canopy);
  seam(f,edge,.019,rim);
  for(const s of sides){
    seam(f,[[s*w*.19,h*.423,-l*.468],[s*w*.12,h*.125,-l*.478],[s*w*.059,h*.097,-l*.478]],.025,0xb97138);
    f.box(s*w*.266,h*.544,-l*.443,w*.078,.028,.066,strap);
  }
  f.rod([-.063*w,.097*h,-l*.478],[.063*w,.097*h,-l*.478],.026,0xcb8043);
  f.egg(0,h*.98,0,.10,.087,.10,0xc7c9b7);
}
