import {panel,seam} from "./modelloberflaechen.mjs";

// Glazing is built on the same cross-sections as the skin. A narrow reveal
// between the glass and its rim remains visible at catalogue scale.
function paneOnRings(f,fore,aft,angles,ink){
  const point=([z,r,cy,ry],angle)=>[r*1.006*Math.sin(angle),cy+ry*1.006*Math.cos(angle),z];
  const [a,b]=angles;
  const edges=[point(fore,a),point(fore,b),point(aft,b),point(aft,a)];
  // Subdivide a curved pane so the chord does not sink below the fuselage.
  const steps=Math.ceil(Math.abs(b-a)/.13);
  for(let i=0;i<steps;i++){
    const start=a+(b-a)*i/steps,end=a+(b-a)*(i+1)/steps;
    panel(f,[point(fore,start),point(fore,end),point(aft,end),point(aft,start)],ink);
  }
  seam(f,[...edges,edges[0]],Math.min(fore[1],aft[1])*.014,0x485450);
}
export function herculesBody(f,l,bw,mid,deep,body){
  const ring=(z,rx,y,ry)=>[z*l,rx*bw,mid+y*deep,ry*deep];
  const nose=ring(-.50,.18,-.13,.20),chin=ring(-.487,.48,-.11,.45),
    lower=ring(-.453,.73,-.06,.67),upper=ring(-.402,.90,.00,.96),
    cheek=ring(-.343,.96,.01,1.02);
  f.hull([nose,chin,lower,upper,cheek,ring(-.16,1,0,1.02),ring(-.02,1,0,1),
    ring(.22,.88,.12,.88),ring(.465,.20,.8,.18)],body,24);
  for(const side of [-1,1]){
    for(const [a,b] of [[.015,.38],[.40,.74],[.76,1.06]]){
      paneOnRings(f,lower,upper,[side*a,side*b],0x6c8793);
    }
    paneOnRings(f,upper,cheek,[side*.80,side*1.20],0x6c8793);
    paneOnRings(f,lower,upper,[side*1.36,side*1.59],0x475b62);
  }
}
export function rescueCabin(f,kind,width,nose,cabin,mid,deep,colour){
  const bell=kind==="bell";
  const ring=(z,rx,y,ry)=>[z,rx*width,mid+y*deep,ry*deep];
  const chin=ring(nose,bell?.37:.20,-.18,bell?.30:.32),
    fore=ring(nose*.956,bell?.70:.61,-.035,bell?.59:.62),
    middle=ring(nose*.828,bell?.90:.88,.03,bell?.94:.98),
    crown=ring(nose*.64,bell?1.00:1.02,.06,bell?1.03:1.08),
    pillar=ring(nose*.39,1.01,0,1.03);
  const aft=bell?[ring(cabin*.47,1.02,.03,.99),ring(cabin*.85,.87,.22,.79),ring(cabin*1.16,.38,.47,.39)]:
    [ring(cabin*.12,1.02,0,1.02),ring(cabin*.40,.79,-.16,.77),ring(cabin*.70,.42,-.30,.39)];
  f.hull([chin,fore,middle,crown,pillar,...aft],colour,24);
  const windshield=bell?0x607e80:0x475b62;
  for(const side of [-1,1]){
    for(const [a,b] of [[.025,.76],[.79,1.46]]){
      paneOnRings(f,fore,middle,[side*a,side*b],windshield);
      paneOnRings(f,middle,crown,[side*a,side*b],windshield);
    }
    paneOnRings(f,crown,pillar,[side*.82,side*1.42],windshield);
    if(!bell)paneOnRings(f,pillar,aft[0],[side*.77,side*1.45],windshield);
    else paneOnRings(f,chin,fore,[side*1.54,side*2.24],0x475b62);
  }
}

