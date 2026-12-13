import { ExtrudeGeometry, Path, Shape, TorusGeometry, Vector2 } from "three";
import { panelBody } from "./land-aussendetails.mjs";
import { tyre } from "./pandur.mjs";
import { parkedWiper } from "./modelloberflaechen.mjs";

const paint=0x586454, edge=0x687463, seam=0x39433c, flare=0x485052;
const rubber=0x2d3332, glass=0x5c727b, lens=0xd2ceba;

function section(outline,depth) {
  const shape=new Shape(outline.map(([x,y])=>new Vector2(x,y)));
  return new ExtrudeGeometry(shape,{depth,bevelEnabled:false});
}

// Continuous folded mudguards. Their inner contour is open down to the tyre.
function mudguard(f,s,z) {
  const inside=[[-.67,.79],[-.62,.99],[-.43,1.13],[-.32,1.16],[.34,1.16],[.46,1.11],[.63,.92],[.66,.75]];
  const outside=inside.map(([dz,y])=>[dz*1.025,y+.075]);
  const lip=section([...inside,...outside.toReversed()].map(([dz,y])=>[-dz,y]),.305);
  f.part(lip.rotateY(Math.PI/2),flare,s*.86-.1525,0,z);
  // Painted wing grows out of the body and stops inside the dark rolled lip.
  const wing=section([[-.69,1.30],[.69,1.30],...outside.toReversed()].map(([dz,y])=>[-dz,y]),.205);
  f.part(wing.rotateY(Math.PI/2),paint,s*.788-.1025,0,z);
  f.box(s*.856,.667,z+.67,.255,.245,.035,rubber,-.06);
}

function nose(f) {
  const front=-2.545;
  // The centre of the real bonnet is raised above its two lamp shoulders.
  const profile=[[-.912,1.035],[.912,1.035],[.912,1.255],[.843,1.326],
    [.513,1.333],[.441,1.389],[-.441,1.389],[-.513,1.333],[-.843,1.326],[-.912,1.255]];
  f.part(section(profile,1.37),paint,0,0,front+.145,-.055);
  const grille=new Shape([[-.49,.994],[.49,.994],[.473,1.366],[.428,1.398],[-.428,1.398],[-.473,1.366]].map(([x,y])=>new Vector2(x,y)));
  for(const x of [-.325,-.111,.111,.325]){
    const outline=[[-.066,1.045],[.066,1.045],[.071,1.32],[.057,1.345],[-.065,1.345]];
    grille.holes.push(new Path(outline.map(([dx,y])=>new Vector2(x+dx,y))));
  }
  f.part(new ExtrudeGeometry(grille,{depth:.092,bevelEnabled:false}),edge,0,0,front-.034);
  f.box(0,1.20,front+.063,.94,.354,.016,rubber);
  for(const x of [-.325,-.111,.111,.325]) f.box(x,1.178,front+.045,.128,.021,.024,flare);
  for(const s of [-1,1]){
    const x=s*.705;
    f.box(x,1.135,front+.052,.398,.302,.127,paint);
    f.box(x,1.13,front-.005,.37,.31,.08,seam);
    f.rod([x,1.176,front-.031],[x,1.176,front-.066],.081,"metal");
    f.rod([x,1.176,front-.065],[x,1.176,front-.079],.063,lens);
    f.box(x+s*.084,1.021,front-.05,.059,.038,.022,"orange");
    // A sparse cage preserves the circular lamp at catalogue scale.
    const guardZ=front-.092;
    for(const dx of [-.167,-.075,.072,.167]) f.box(x+dx,1.135,guardZ,.013,.29,.018,flare);
    for(const y of [.998,1.11,1.277]) f.box(x,y,guardZ,.344,.013,.018,flare);
    f.box(s*.43,.855,front-.01,.125,.13,.34,seam);
    f.rod([s*.55,.945,front-.015],[s*.55,.945,front-.056],.039,lens);
    f.part(new TorusGeometry(.059,.020,6,14),edge,s*.91,.853,-2.727);
    const hx=s*.378;
    f.rod([hx,1.425,-2.03],[hx,1.48,-2.02],.014,seam);
    f.rod([hx,1.48,-2.02],[hx,1.49,-1.90],.014,seam);
    f.rod([hx,1.49,-1.90],[hx,1.434,-1.89],.014,seam);
  }
  f.rod([-.872,.847,-2.718],[.872,.847,-2.718],.032,edge);
  f.box(0,.921,front-.022,.52,.133,.161,flare);
  f.box(0,.924,front-.108,.205,.062,.016,seam);
}

function cabin(f) {
  const front=-1.17, rear=1.16, base=.73, top=1.974, inset=.30;
  panelBody(f,1.71,front,rear,base,top,top,inset,.032,paint);
  panelBody(f,1.686,front+inset-.025,rear,top-.014,top+.046,top+.045,.038,.052,edge);
  const slope=inset/(top-base), angle=Math.atan(slope);
  const screenZ=y=>front+(y-base)*slope;
  f.box(0,1.716,screenZ(1.716)-.021,1.46,.464,.052,seam,angle);
  f.box(0,1.717,screenZ(1.717)-.056,1.367,.386,.021,glass,angle);
  for(const s of [-1,1]){
    parkedWiper(f,s*.34,.61,1.717+.193*Math.cos(angle),yy=>screenZ(yy)-.056-.0105/Math.cos(angle),true);
    const x=s*.853;
    for(const [a,b] of [[-.87,.055],[.094,1.072]]){
      const outline=[[a+.024,.838],[b-.055,.838],[b,.909],[b-.024,1.903],[a+.118,1.903],[a,1.392]];
      const skin=section(outline.map(([z,y])=>[-z,y]),.019);
      f.part(skin.rotateY(Math.PI/2),seam,x-.009);
      const panel=outline.map(([z,y])=>[-((a+b)*.5+(z-(a+b)*.5)*.965),1.37+(y-1.37)*.965]);
      f.part(section(panel,.014).rotateY(Math.PI/2),paint,x+s*.015-.007);
      const window=[[a+.079,1.474],[b-.067,1.474],[b-.084,1.867],[a+.147,1.867]];
      const cz=(a+b)*.5;
      f.part(section(window.map(([z,y])=>[-z,y]),.019).rotateY(Math.PI/2),seam,x+s*.031-.009);
      f.part(section(window.map(([z,y])=>[-(cz+(z-cz)*.89),1.67+(y-1.67)*.84]),.012).rotateY(Math.PI/2),glass,x+s*.045-.006);
      f.box(x+s*.041,1.348,b-.166,.042,.042,.118,seam);
    }
    const mx=s*.942;
    f.rod([s*.834,1.47,-.89],[mx,1.55,-.97],.026,seam);
    f.box(mx,1.61,-.967,.112,.158,.079,seam);
    f.box(mx,1.61,-.921,.086,.125,.014,glass);
    f.rod([s*.79,.754,-.85],[s*.92,.638,-.71],.026,flare);
    f.rod([s*.92,.638,-.71],[s*.92,.638,.806],.030,flare);
    f.rod([s*.92,.638,.806],[s*.79,.754,.956],.026,flare);
    f.box(s*.898,.637,.056,.115,.024,1.36,seam);
  }
  const intake=[[.728,1.398,-1.20],[.803,1.462,-1.21],[.822,1.55,-1.136],[.796,1.942,-1.029],[.738,2.015,-.97],[.656,2.017,-.961]];
  for(let i=1;i<intake.length;i++) f.rod(intake[i-1],intake[i],.057,flare);
  f.rod([0,top+.038,.05],[0,top+.10,.05],.30,seam);
  panelBody(f,.55,-.185,.295,top+.085,top+.24,top+.24,.052,.044,paint);
}

export function husar(f) {
  // Short LMV: axle and wheel centre spacing in metres from the Bundesheer.
  f.box(0,.71,0,1.23,.31,4.04,seam);
  panelBody(f,.86,-2.55,-1.91,.585,.748,.878,.092,.028,flare);
  panelBody(f,1.37,1.99,2.63,.725,1.21,1.243,.04,.06,paint);
  for(const z of [-1.60,1.60]){
    f.rod([-.86,.485,z],[.86,.485,z],.072,flare);
    for(const s of [-1,1]){
      f.rod([s*.43,.654,z-.13],[s*.81,.487,z],.051,seam);
      tyre(f,s,s*.86,z,.488,.299);
      mudguard(f,s,z);
    }
  }
  nose(f);
  cabin(f);
  panelBody(f,1.69,1.19,2.58,1.239,1.94,1.86,.042,.105,paint);
  for(const s of [-1,1]){
    f.box(s*.846,1.544,1.88,.021,.41,.95,seam);
    f.box(s*.86,1.544,1.88,.014,.382,.922,paint);
    f.box(s*.867,1.488,2.258,.024,.066,.052,edge);
    f.box(s*.74,.975,2.539,.22,.165,.085,seam);
    f.box(s*.74,1.003,2.593,.139,.064,.034,"red");
  }
  f.box(0,.863,2.66,1.62,.112,.16,flare);
}
