import {panel, seam, navLight} from "./modelloberflaechen.mjs";

function cleat(form,x,y,z) {
  form.box(x,y+.014,z,.095,.028,.22,"dark");
  for(const dz of [-.052,.052])form.rod([x,y+.016,z+dz],[x,y+.078,z+dz],.023,"metal");
  form.rod([x,y+.077,z-.118],[x,y+.077,z+.118],.025,"metal");
}

function coiledLine(form,x,y,z,r) {
  const path=[];
  for(let i=0;i<=32;i++){
    const turn=i*Math.PI/6, rad=r*(.38+.62*i/32);
    path.push([x+Math.cos(turn)*rad,y,z+Math.sin(turn)*rad*1.22]);
  }
  seam(form,path,.015,"ochre");
}

function boatHull(form,w,l,h,work) {
  const rim=h*.365;
  // The workboat has a blunt ribbed bow. The shallow-water boat has a pointed foredeck.
  const shape=work ?
    [[-.5,.395,1.06],[-.35,.48,1.02],[-.16,.50,1],[.33,.50,1],[.5,.458,.95]] :
    [[-.50,.022,1.34],[-.421,.278,1.18],[-.29,.455,1.025],[-.08,.496,1],[.31,.50,1],[.5,.455,.94]];
  const deckY=rim*.54;
  const rings=shape.map(([z,half,height])=>{
    const fore=z<-.40;
    return {z:z*l,x:half*w,y:height*rim,chineX:half*w*.77,chineY:rim*(fore?.45:.20),bottomX:half*w*.58,
      bottomY:rim*(fore?.27:.035)};
  });
  for(const side of [-1,1]) {
    for(let i=1;i<rings.length;i++){
      const a=rings[i-1],b=rings[i];
      const rail=p=>[side*p.x,p.y,p.z],chine=p=>[side*p.chineX,p.chineY,p.z];
      const base=p=>[side*p.bottomX,p.bottomY,p.z], inside=p=>[side*p.x*.88,p.y-.006,p.z];
      const foot=p=>[side*p.x*.80,deckY,p.z];
      panel(form,[rail(a),rail(b),chine(b),chine(a)],work?0x5e684b:0x566258);
      panel(form,[chine(a),chine(b),base(b),base(a)],"dark");
      panel(form,[rail(a),rail(b),inside(b),inside(a)],"light");
      panel(form,[inside(a),inside(b),foot(b),foot(a)],"dark");
      seam(form,[[side*a.x,a.y-.045,a.z],[side*b.x,b.y-.045,b.z]],.057,"rubber");
      seam(form,[[side*a.x*.97,a.y-.13,a.z],[side*b.x*.97,b.y-.13,b.z]],.018,"metal");
      panel(form,[base(a),base(b),[0,b.bottomY-.012,b.z],[0,a.bottomY-.012,a.z]],"dark");
    }
  }
  for(const cap of [rings[0],rings.at(-1)]) {
    const dx=cap.x,dy=cap.y,z=cap.z,low=cap.bottomY,bd=cap.bottomX;
    panel(form,[[-dx,dy,z],[dx,dy,z],[cap.chineX,cap.chineY,z],[bd,low,z],[-bd,low,z],[-cap.chineX,cap.chineY,z]],"olive");
    form.rod([-dx,dy,z],[dx,dy,z],.052,"rubber");
  }
  const outline=[...rings.map(p=>[-p.x*.82,p.z]),...rings.map(p=>[p.x*.82,p.z]).reverse()];
  form.slab(outline,deckY-.035,.035,0x787f6b);
  if (work) {
    const bow=rings[0];
    for(const fraction of [-.70,-.35,0,.35,.70]){
      form.rod([fraction*bow.x*.76,bow.chineY+.015,bow.z-.030],
        [fraction*bow.x,bow.y-.09,bow.z-.030],.047,0x83906c);
    }
    form.rod([-bow.x*.78,bow.chineY,bow.z-.035],[bow.x*.78,bow.chineY,bow.z-.035],.050,"metal");
  } else {
    for(let i=1;i<=2;i++){
      const a=rings[i-1],b=rings[i];
      panel(form,[[-a.x*.88,a.y-.015,a.z],[a.x*.88,a.y-.015,a.z],
        [b.x*.88,b.y-.015,b.z],[-b.x*.88,b.y-.015,b.z]],"olive");
    }
  }
  return {deckY,rim};
}

function helm(form,w,h,deckY,rim,z,work) {
  const span=w*(work?.30:.32), aft=z+.52, front=z-.38;
  const lower=rim+.15, upper=h*.78, roofY=h*.865;
  form.box(0,(lower+deckY)/2,z-.21,span*1.77,lower-deckY,.40,"olive");
  // A slender open-sided canopy leaves the occupied and cargo deck visible.
  for(const side of [-1,1]){
    const x=side*span;
    seam(form,[[x,lower,front-.10],[x,upper,front+.12],[x,roofY,front+.19],
      [x,roofY,aft-.08],[x,rim+.09,aft+.06]],.041,"metal");
    form.rod([x,rim+.15,front-.12],[x,rim+.15,aft+.03],.035,"dark");
    navLight(form,x,roofY+.035,z+.15,.053);
  }
  panel(form,[[-span+.035,lower+.055,front-.07],[span-.035,lower+.055,front-.07],
    [span-.035,upper,front+.125],[-span+.035,upper,front+.125]],0x78969b);
  for(const fraction of [-1,0,1])form.rod([span*fraction,lower+.02,front-.096],
    [span*fraction,upper+.025,front+.132],fraction===0?.020:.031,"frame");
  form.rod([-span,upper+.01,front+.13],[span,upper+.01,front+.13],.034,"metal");
  form.box(0,roofY+.014,z+.12,span*2.13,.065,.87,work?"olive":"dark");
  form.box(0,roofY+.056,z+.12,span*2.04,.025,.81,0x82907d);
  if(work){
    for(const s of [-1,1]){
      const x=s*span;
      panel(form,[[x,lower,front+.07],[x,upper,front+.175],[x,upper,aft-.12],[x,lower,aft-.12]],0x647e81);
      seam(form,[[x,lower,aft-.12],[x,upper,aft-.12],[x,upper,front+.175]],.036,"frame");
    }
  }
  const seatX=work?-.15:0;
  form.rod([seatX,deckY,z+.27],[seatX,deckY+.28,z+.27],.07,"metal");
  form.box(seatX,deckY+.30,z+.29,.43,.10,.37,"rubber");
  form.box(seatX,deckY+.51,z+.45,.44,.36,.075,"rubber",-.12);
  form.box(0,lower+.055,z-.19,.43,.105,.22,"frame",-.17);
  for(const x of [-.10,.035])form.box(x,lower+.11,z-.16,.085,.02,.070,"glass");
  const wheelY=lower+.18, wheelZ=z-.075, radius=.128;
  const path=[];
  for(let i=0;i<=12;i++)path.push([seatX+radius*Math.cos(i*Math.PI/6),wheelY+radius*Math.sin(i*Math.PI/6),wheelZ]);
  seam(form,path,.015,"rubber");
  for(const i of [1,5,9])form.rod([seatX,wheelY,wheelZ],path[i],.012,"metal");
  const mastX=span*.56;
  form.rod([mastX,roofY+.06,z+.28],[mastX,h*.973,z+.28],.021,"metal",.012);
  form.egg(mastX,h*.972,z+.28,.067,.080,.067,"cream");
}

export function boat(form,{family,size:[w,l,h]}) {
  const work=family==="workboat";
  const {deckY,rim}=boatHull(form,w,l,h,work);
  const helmZ=l*(work?.285:.235);
  helm(form,w,h,deckY,rim,helmZ,work);
  for(const side of [-1,1]){
    const x=side*w*.401;
    for(const z of [-.30,.04,.388])cleat(form,x,rim+.008,z*l);
    const low=deckY+.15, high=rim+.12;
    for(const [z1,z2] of [[-.25,-.08],[.03,.13]]) {
      seam(form,[[x,rim-.02,z1*l],[x,high,z1*l+.045],[x,high,z2*l-.045],[x,rim-.02,z2*l]],.022,"metal");
    }
    if(!work) {
      // Removable longitudinal benches of the open transport well.
      for(const z of [-.19,.009]){
        const len=l*.181;
        form.box(side*w*.345,low,z*l,.27,.065,len,"olive");
        form.box(side*w*.346,low+.04,z*l,.245,.036,len*.96,0x7d8169);
        for(const zz of [-.35,.35])form.box(side*w*.345,deckY+.066,z*l+len*zz,.15,.13,.065,"dark");
      }
    }
    for(const z of [-.265,-.03,.12]){
      form.rod([side*w*.415,deckY,z*l],[side*w*.456,rim-.09,z*l],.025,0x879078);
    }
  }
  // Deck access hatch is set flat with a dark gasket and two separate hinges.
  const hz=work?-.18*l:-.25*l;
  form.box(0,deckY+.012,hz,w*.41,.023,l*.12,"dark");
  form.box(0,deckY+.030,hz,w*.385,.023,l*.112,0x6b7667);
  for(const s of [-1,1]){
    form.box(s*w*.108,deckY+.048,hz+l*.05,.11,.030,.06,"metal");
    form.box(s*w*.120,deckY+.050,hz-l*.033,.068,.031,.044,"dark");
  }
  if(work)for(const z of [-.40,-.33,-.07,.04,.15])
    form.box(0,deckY+.012,z*l,w*(z<-.31?.62:.73),.018,.036,0x899282);
  coiledLine(form,-w*.255,deckY+.055,-l*.31,w*.085);
  // Small rescue float, in a cradle at the rear of the steering stand.
  const cx=w*.335,cy=rim+.31,cz=helmZ+.42,r=.165;
  const ring=[];
  for(let i=0;i<=16;i++)ring.push([cx,cy+r*Math.sin(i*Math.PI/8),cz+r*Math.cos(i*Math.PI/8)]);
  for(let i=1;i<ring.length;i++)form.rod(ring[i-1],ring[i],.040,i%4===0?"cream":"orange");
  for(const s of [-1,1])form.box(cx-.026,cy+s*r*.88,cz,.088,.035,.075,"metal");
}
