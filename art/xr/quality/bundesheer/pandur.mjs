import * as T from "three";

// Decorative exterior of the three Austrian six-wheel miniatures. Front is −Z.
const charcoal = 0x303330, tread = 0x393a36, rim = 0x5e6253, hardware = 0x747765;
const tarpaulin = 0x656551, binding = 0x414534, agedWood = 0x8e7858;

function body(f, sections, colour) {
  const rings = sections.map(([z, half, bottom, shoulder, roof]) => {
    const low = half * .74, crown = half * .77;
    return [[-low,bottom,z],[low,bottom,z],[half,shoulder-.17,z],[half,shoulder,z],
      [crown,roof,z],[-crown,roof,z],[-half,shoulder,z],[-half,shoulder-.17,z]];
  });
  const faces = [];
  function triangle(a,b,c) { faces.push(...a,...b,...c); }
  for (let row=1; row<rings.length; row++) {
    const a = rings[row-1], b = rings[row];
    for (let i=0; i<a.length; i++) {
      const j = (i+1)%a.length;
      triangle(a[i],a[j],b[j]); triangle(a[i],b[j],b[i]);
    }
  }
  const front=rings[0], rear=rings.at(-1);
  for(let i=1;i<front.length-1;i++) {
    triangle(front[0],front[i+1],front[i]); triangle(rear[0],rear[i],rear[i+1]);
  }
  const mesh=new T.BufferGeometry();
  mesh.setAttribute("position",new T.Float32BufferAttribute(faces,3));
  f.part(mesh,colour);
}

export function tyre(f, side, x, z, radius, width) {
  const profile=[[.48,-.50],[.79,-.51],[.95,-.40],[.986,-.25],[.986,.25],
    [.95,.40],[.79,.51],[.66,.52],[.59,.47],[.48,.46]];
  const casing=new T.LatheGeometry(profile.map(([r,t])=>new T.Vector2(radius*r,width*t)),24);
  f.part(casing,charcoal,x,radius,z,0,0,-side*Math.PI/2);
  for(let i=0;i<18;i++) {
    const angle=i*Math.PI/9;
    for(const edge of [-1,1]) {
      const phase=angle+edge*.035;
      const block=new T.BoxGeometry(width*.54,radius*.055,radius*.19);
      block.rotateY(edge*.38);
      block.rotateX(phase);
      f.part(block,tread,x+edge*width*.22,radius+Math.cos(phase)*radius*.976,z+Math.sin(phase)*radius*.976);
    }
  }
  const face=x+side*width*.48;
  const disk=(outer,r,ink)=>f.rod([x,radius,z],[face+side*outer,radius,z],r,ink);
  disk(.01,radius*.56,rim); disk(.022,radius*.40,"dark"); disk(.055,radius*.22,rim);
  for(let i=0;i<8;i++) {
    const angle=i*Math.PI/4, y=radius+radius*.32*Math.cos(angle), p=z+radius*.32*Math.sin(angle);
    f.box(face+side*.032,y,p,.022,.033,.033,hardware);
  }
}

function roofGrip(f,x,y,z,span=.28) {
  for(const dz of [-span/2,span/2]) f.box(x,y+.045,z+dz,.028,.09,.035,"dark");
  f.box(x,y+.09,z,.035,.033,span+.035,hardware);
}

function hatch(f,x,y,z,width,depth) {
  f.box(x,y+.022,z,width,.044,depth,"dark");
  f.box(x,y+.061,z,width-.04,.052,depth-.04,"light");
  for(const dx of [-width*.30,width*.30]) f.box(x+dx,y+.09,z+depth*.46,.11,.055,.075,hardware);
  roofGrip(f,x+width*.27,y+.082,z-.045,.14);
}

function canvasRoll(f,x,y,z,length,radius) {
  f.rod([x-length/2,y,z],[x+length/2,y,z],radius,tarpaulin);
  for(const dx of [-length*.32,length*.32]) {
    f.rod([x+dx-.026,y,z],[x+dx+.026,y,z],radius+.012,binding);
    f.box(x+dx,y+.015,z-radius,.064,.045,.026,hardware);
  }
}

function stowedAerial(f,x,y,z,length) {
  // The whip bows over the deck to its tie-down, within the vehicle's catalogue height.
  f.rod([x,y-.018,z],[x,y+.075,z],.082,"dark",.062);
  f.rod([x,y+.073,z],[x,y+.16,z],.045,charcoal,.033);
  const pts=[[x,y+.15,z],[x,y+.32,z+.19],[x-.035,y+.36,z+length*.49],
    [x-.075,y+.23,z+length*.76],[x-.09,y+.092,z+length]];
  const curve=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
  f.part(new T.TubeGeometry(curve,14,.014,6,false),charcoal);
  f.box(x-.09,y+.045,z+length,.058,.09,.065,"dark");
}

export function shovel(f,x,y,z) {
  f.box(x,y+.027,z,.10,.05,.82,"dark");
  f.rod([x,y+.075,z-.51],[x,y+.075,z+.36],.027,agedWood);
  const blade=[[x-.041,z+.29],[x+.041,z+.29],[x+.115,z+.37],[x+.09,z+.52],
    [x,z+.575],[x-.09,z+.52],[x-.115,z+.37]];
  f.slab(blade,y+.052,.043,hardware);
  for (const dz of [-.23,.15]) f.box(x,y+.103,z+dz,.089,.028,.042,binding);
}

function headlamp(f,x,y,z) {
  f.box(x,y-.04,z+.014,.25,.15,.17,"dark");
  f.rod([x,y,z+.10],[x,y,z-.05],.106,charcoal);
  f.rod([x,y,z-.048],[x,y,z-.067],.084,"cream");
  for(const dx of [-.121,.121]) f.box(x+dx,y+.06,z-.06,.023,.21,.024,hardware);
  f.box(x,y+.161,z-.06,.264,.022,.024,hardware);
}

export function pandur(f, family, [w,l,h], roofHeight) {
  const medical=family==="ambulance", evo=family==="evo";
  const deck=roofHeight ?? (medical?h*.64:evo?h*.70:h*.79);
  const radius=w*.203;
  const shell=medical?0x737464:evo?0x566052:0x62664c;
  f.box(0,radius*.90,0,w*.56,.24,l*.83,charcoal);
  for(const side of [-1,1]) for(const axle of [-.30,.032,.315])
    tyre(f,side,side*w*.414,l*axle,radius,w*.151);
  body(f,[[-l*.50,w*.38,.77,deck*.77,deck*.80],[-l*.38,w*.484,.52,deck*.78,deck*.90],
    [-l*.235,w*.484,.51,deck*.79,deck],[l*.405,w*.484,.52,deck*.79,deck],
    [l*.49,w*.451,.65,deck*.78,deck*.91]],shell);

  // Recessed front service panel, lamp cages and towing eyes.
  const slope=-Math.atan((deck-deck*.80)/(l*.265));
  f.box(0,deck*.908,-l*.367,w*.46,.035,l*.177,"dark",slope);
  f.box(0,deck*.918,-l*.367,w*.445,.035,l*.168,shell,slope);
  for(const side of [-1,1]) {
    headlamp(f,side*w*.32,deck*.824,-l*.46);
    f.box(side*w*.378,deck*.817,-l*.445,.09,.056,.055,"orange");
    const eye = new T.TorusGeometry(.061,.019,6,12);
    f.part(eye,"dark",side*w*.27,deck*.69,-l*.50,-.34,0,0);
    f.box(side*w*.442,deck*.707,l*.465,.135,.10,.058,"red");
  }

  // Driver hatch and its three dark panes sit on the flat foredeck.
  hatch(f,-w*.176,deck,-l*.166,.61,.46);
  for(const dx of [-.18,0,.18]) {
    f.box(-w*.176+dx,deck+.127,-l*.207,.145,.115,.09,"dark");
    f.box(-w*.176+dx,deck+.14,-l*.207-.047,.105,.056,.012,"glass");
  }
  f.box(w*.18,deck+.016,-l*.185,w*.25,.04,l*.091,"dark");
  for(let i=0;i<7;i++) f.box(w*.18,deck+.046,l*(-.224+i*.0126),w*.234,.041,.026,hardware,-.3);
  for(const side of [-1,1]) {
    const x=side*w*.486;
    for(let i=0;i<3;i++) {
      const z=l*(-.12+i*.159), y=deck*(evo?.725:.745);
      f.box(x,y,z,.038,evo?.324:.195,l*.144,evo?"olive":"dark");
      for(const dz of [-l*.056,l*.056]) f.box(x+side*.023,y+.047,z+dz,.021,.035,.038,hardware);
    }
    for(const z of [-l*.137,l*.198]) {
      f.box(x,deck*.735,z,.058,.054,.10,hardware);
      f.box(x+side*.032,deck*.68,z,.05,.17,.044,"dark");
    }
  }
  if(medical) {
    const roof=h*.886;
    body(f,[[-l*.063,w*.372,deck-.04,roof-.17,roof-.095],[l*.012,w*.412,deck-.04,roof-.15,roof],
      [l*.39,w*.411,deck-.04,roof-.15,roof],[l*.443,w*.39,deck-.04,roof-.17,roof-.04]],0x767766);
    for(const side of [-1,1]) {
      const x=side*w*.418,y=(deck+roof)*.50,z=l*.16;
      f.rod([x-side*.025,y,z],[x+side*.018,y,z],.244,"white");
      f.box(x+side*.025,y,z,.024,.35,.105,"red");
      f.box(x+side*.025,y,z,.024,.111,.35,"red");
      for(const dz of [.044,.307]){
        f.box(x,y,l*dz,.12,.39,l*.135,"dark");
        f.box(x+side*.067,y+.03,l*dz,.057,.31,l*.128,0x7b816b);
        f.box(x+side*.102,y+.11,l*dz,.022,.033,.12,"metal");
      }
      for(const dz of [.028,.30]) roofGrip(f,side*w*.263,roof,l*dz,.27);
    }
    f.box(0,roof+.022,l*.115,.54,.043,.56,"cream");
    f.box(0,roof+.05,l*.115,.124,.016,.40,"red");
    f.box(0,roof+.05,l*.115,.40,.016,.125,"red");
    canvasRoll(f,-.07,roof+.17,l*.325,.98,.145);
    stowedAerial(f,-w*.262,roof,l*.014,l*.18);
    shovel(f,w*.277,deck,-l*.113);
  } else {
    const hatchY=evo?deck+.15:deck;
    if(evo) {
      f.box(0,deck+.07,l*.20,w*.68,.14,l*.39,shell);
      f.box(-w*.215,deck+.233,l*.098,.37,.20,.51,"olive");
      f.box(-w*.215,deck+.347,l*.098,.41,.036,.56,"light");
      for(const side of [-1,1]) {
        f.box(side*w*.33,deck+.18,l*.25,.15,.22,l*.18,"dark");
        f.box(side*w*.33,deck+.304,l*.25,.19,.045,l*.19,"light");
      }
    }
    hatch(f,-w*.17,hatchY,l*.165,w*.27,l*.17);
    hatch(f,w*.147,hatchY,l*.165,w*.25,l*.17);
    stowedAerial(f,-w*.31,hatchY,l*.016,l*.235);
    canvasRoll(f,0,hatchY+.145,l*.344,w*.53,.132);
    shovel(f,w*.289,deck,l*.02);
    f.joint="turret";
    const x=w*.12,z=-l*.014;
    f.rod([x,deck-.035,z],[x,deck+.102,z],.351,"dark");
    if(evo) {
      const base=deck+.085;
      const panels=[
        [z-.36,.245,base+.025,h-.235,h-.154],
        [z-.23,.393,base,h-.154,h-.08],
        [z+.225,.371,base,h-.154,h-.08],
        [z+.318,.295,base+.025,h-.205,h-.12]
      ];
      body(f,panels,shell);
      f.parts.at(-1).translate(x,0,0);
      f.box(x,h-.316,z-.357,.397,.191,.036,"dark");
      f.box(x,h-.298,z-.379,.303,.111,.015,"glass");
      f.box(x+.33,h-.275,z,.13,.20,.29,"light");
      f.rod([x,h-.081,z+.055],[x,h-.066,z+.055],.215,"dark");
    } else {
      f.rod([x,deck+.08,z],[x,h-.104,z],.315,shell,.257);
      f.rod([x,h-.108,z],[x,h-.082,z],.268,"dark");
      f.rod([x,h-.082,z],[x,h-.056,z],.246,"light");
      for(const angle of [-.75,0,.75]) {
        f.box(x+Math.sin(angle)*.276,h-.18,z-Math.cos(angle)*.276,.133,.073,.035,"dark",0,-angle);
      }
    }
    f.box(x,h-.04,z+.07,.218,.07,.038,"dark");
    f.joint="hull";
  }

  // Rear-door split, external hinges, latches and step across the tail.
  const rearZ=l*.493;
  for(const side of [-1,1]) {
    f.box(side*w*.14,deck*.635,rearZ,w*.267,.55,.048,"dark");
    f.box(side*w*.14,deck*.636,rearZ+.027,w*.251,.512,.026,shell);
    for(const y of [deck*.55,deck*.715]) f.box(side*w*.265,y,rearZ+.047,.09,.066,.038,hardware);
    f.box(side*w*.055,deck*.665,rearZ+.055,.035,.123,.035,charcoal);
    f.box(side*w*.305,deck*.491,rearZ-.06,.201,.082,.174,charcoal);
  }
}
