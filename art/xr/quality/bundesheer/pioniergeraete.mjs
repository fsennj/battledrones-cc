import { ExtrudeGeometry, Shape, TorusGeometry, Vector2 } from "three";

// Side outlines in longitudinal and vertical coordinates. The nose is at -Z.
function sidePlate(f, x, width, outline, ink) {
  const profile = new Shape(outline.map(([z, y]) => new Vector2(-z, y)));
  const solid = new ExtrudeGeometry(profile, { depth: width, bevelEnabled: false });
  f.part(solid.rotateY(Math.PI / 2), ink, x - width / 2);
}

function pin(f, x, y, z, width, radius) {
  f.rod([x-width/2,y,z], [x+width/2,y,z], radius, "dark");
  for (const s of [-1,1]) {
    const face = x+s*width/2;
    f.rod([face,y,z], [face+s*.018,y,z], radius*.62, 0x969783);
  }
}

// A hollow bucket. Separate cheek plates leave the mouth visible from below.
function bucket(f, x, width, z, y) {
  const shell = [[.12,.16],[.30,.06],[.36,-.16],[.25,-.35],[-.10,-.49],[-.36,-.54]];
  const points = shell.map(([dz,dy]) => [z+dz*1.2,y+dy*1.35]);
  sidePlate(f,x,width,[...points,...points.toReversed().map(([z,y]) => [z-.043,y+.039])],0x665d4d);
  for (const s of [-1,1]) sidePlate(f,x+s*width*.48,.045,points,0x82765e);
  f.box(x,y-.70,z-.41,width+.03,.050,.13,0xa09277,-.16);
}

export function excavatorArm(f, w, l, h) {
  const x=w*.30, z=-l*.17, y=h*.76;
  // Raised pose with daylight between the boom, stick and sloping front deck.
  const plate=(width,section,ink)=>sidePlate(f,x,width,section.map(([dz,dy])=>[z+dz,y+dy]),ink);
  f.box(x,y-.20,z,.57,.64,.58,"dark");
  plate(.36,[[.17,-.12],[-.01,.41],[-.67,.88],[-2.39,1.49],[-2.57,1.41],[-2.49,1.24],[-.79,.52],[-.20,-.10]],"olive");
  plate(.365,[[-.67,.88],[-1.07,1.02],[-1.19,.69],[-.79,.52]],0x424840);
  plate(.365,[[-1.44,1.15],[-1.61,1.21],[-1.71,.91],[-1.53,.84]],0x65574b);
  plate(.27,[[-2.35,1.42],[-2.43,1.70],[-2.68,1.71],[-2.88,1.43],[-3.58,-.05],[-3.46,-.13],[-2.66,1.02]],"dark");
  const point=(dz,dy,dx=0)=>[x+dx,y+dy,z+dz];
  f.rod(point(-.06,-.12),point(-.58,.41),.094,"metal");
  f.rod(point(-.58,.41),point(-.83,.63),.052,0xbec1ad);
  f.rod(point(-1.06,.88),point(-2.03,1.40),.075,"dark");
  f.rod(point(-2.03,1.40),point(-2.47,1.63),.040,0xbec1ad);
  f.rod(point(-2.80,1.43),point(-3.44,.47),.078,"olive");
  f.rod(point(-3.44,.47),point(-3.67,.13),.045,0xbec1ad);
  for(const s of [-1,1]) f.rod(point(-3.67,.13,s*.13),point(-3.54,-.10,s*.13),.047,"dark");
  for(const [dz,dy,width,r] of [[0,.03,.45,.12],[-2.51,1.40,.43,.108],[-3.54,-.08,.36,.080]]) {
    pin(f,x,y+dy,z+dz,width,r);
  }
  bucket(f,x,.84,z-3.54,y-.12);
}

export function mv4Tools(f,w,l,h) {
  // The catalogue photo shows the gripper attachment and slim horizontal jaws.
  const face=-l*.31;
  f.box(0,h*.32,face,w*.95,h*.47,.14,"olive");
  f.box(0,h*.559,face,w*.95,.033,.17,"light");
  for(const s of [-1,1]) {
    sidePlate(f,s*w*.422,.085,[[.17*l,.42*h],[.18*l,.32*h],[face,.12*h],[face,.22*h]],"olive");
    sidePlate(f,s*w*.050,.042,[[face-.05,.33*h],[face-.18,.31*h],[-l*.49,.232*h],[-l*.49,.205*h],[face-.05,.245*h]],"metal");
  }
  f.rod([0,h*.285,face-.04],[0,h*.285,face-.14],.18,"dark");
  f.rod([0,h*.285,face-.14],[0,h*.285,face-.16],.145,"metal");
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4;
    f.box(.157*Math.cos(a),h*.285+.157*Math.sin(a),face-.144,.025,.025,.014,0xb4b8a5);
  }
  // Slender folded boom above the engine cover and a two-shell grab at its tip.
  const z0=l*.33, mid=-l*.012, tip=-l*.30;
  const lift=h*.17;
  const p=(z,y)=>[z*l,y*h+lift];
  sidePlate(f,0,.24,[[.38*l,.48*h],p(.37,.97),p(.30,1.02),[.29*l,.55*h]],"olive");
  sidePlate(f,0,.21,[p(.34,.90),p(.31,1.02),p(.02,1.12),p(-.025,1.08),p(-.03,.965),p(.16,.95)],"dark");
  sidePlate(f,0,.18,[p(.012,1.10),p(-.018,1.17),p(-.077,1.00),p(-.29,.90),p(-.31,.80),p(-.29,.76),p(-.048,.89)],"light");
  f.rod([0,h*.65,z0],[0,h*.966+lift,l*.14],.055,"dark");
  f.rod([0,h*1.12+lift,mid],[0,h*.956+lift,-l*.18],.053,"metal");
  f.rod([0,h*.956+lift,-l*.18],[0,h*.872+lift,tip],.028,0xa4aba0);
  for(const [z,y] of [[z0,.95],[mid,1.02],[tip,.833]]) pin(f,0,h*y+lift,z,.28,.077);
  const hose=[[.32,.99],[.23,1.07],[.05,1.09],[-.014,1.15],[-.072,1.02],[-.25,.936],[-.288,.877]];
  for(let i=1;i<hose.length;i++) {
    const point=([z,y])=>[.106,y*h+lift,z*l];
    f.rod(point(hose[i-1]),point(hose[i]),.019,"rubber");
  }
  const grabY=h*.91+lift;
  for(const s of [-1,1]) {
    const x=s*.075;
    const outline=[[.07,-.13],[.16,.05],[.17,.16],[.09,.25],[-.08,.28],[-.18,.24],[-.23,.17],[-.10,.205],[.015,.16],[.052,.07],[-.02,-.075]];
    sidePlate(f,x,.14,outline.map(([z,y])=>[tip+s*z*1.47,grabY+y*1.40]),s>0?"light":"olive");
    pin(f,x,grabY-.03,tip+s*.045,.13,.045);
  }
}

const sand=0xc6b492, sandEdge=0xd9c8a7, sandShade=0xa39171;

export function mv10Tools(f,w,l,h) {
  const plate=(x,width,outline,color)=>sidePlate(f,x,width,outline.map(([z,y])=>[z*l,y*h]),color);
  const axle=-l*.417, y=h*.31;
  for(const s of [-1,1]) {
    plate(s*w*.414,w*.14,[[-.48,.28],[-.45,.44],[-.34,.64],[-.23,.73],[-.14,.68],[-.14,.18],[-.28,.12],[-.45,.15]],sand);
    plate(s*w*.485,.027,[[-.438,.27],[-.412,.42],[-.323,.58],[-.219,.65],[-.20,.57],[-.226,.28],[-.34,.205]],sandEdge);
    for(const z of [-.39,-.357,-.324,-.291]){
      const face=s*w*.485;
      f.rod([face,h*.19,l*z],[face+s*.017,h*.19,l*z],.038,sandShade);
    }
    f.rod([s*w*.42,h*.45,-l*.12],[s*w*.42,h*.43,-l*.225],.099,"metal");
    pin(f,s*w*.445,y,axle,w*.105,.123);
  }
  // The raised curved lip casts a shadow over the exposed transverse drum.
  plate(0,w*.80,[[-.475,.762],[-.415,.77],[-.336,.75],[-.29,.67],[-.265,.52],[-.284,.51],[-.309,.655],[-.344,.718],[-.419,.736],[-.475,.742]],sandEdge);
  plate(0,w*.78,[[-.268,.53],[-.247,.52],[-.255,.245],[-.274,.25]],sandShade);
  f.rod([-w*.38,y,axle],[w*.38,y,axle],h*.099,0x645c4e);
  for(let i=0;i<14;i++) {
    const x=w*(-.346+i*.053), stagger=(i%3)*.034;
    const z=axle-h*.103-stagger*.50;
    f.box(x,y+.11,axle-.128,.075,.125,.18,0x877862,-.44);
    const count=5+i%3;
    for(let j=0;j<count;j++){
      const link=new TorusGeometry(.037,.013,4,8);
      link.scale(.79,1.36,1);
      f.part(link,j%2?0x676a60:0x8d897a,x,y+.052-j*.072,z,0,j%2?.94:.05);
    }
    f.rod([x,y+.079-count*.072,z],[x,y+.016-count*.072,z],.029,0x958c78,.061);
  }
}

export function mv10Body(f,w,l,h) {
  const outline=[[-.18,.40],[-.17,.54],[.072,.94],[.435,.94],[.46,.86],[.46,.37]];
  sidePlate(f,0,w*.76,outline.map(([z,y])=>[z*l,y*h]),sand);
  for(const s of [-1,1]) {
    const x=s*w*.384;
    f.box(s*w*.416,h*.234,l*.14,.092,h*.177,l*.515,sandShade);
    f.box(x,h*.653,l*.247,.035,h*.43,l*.140,sandShade);
    for(let i=0;i<7;i++) f.box(x+s*.019,h*(.50+i*.047),l*.247,.022,.026,l*.127,"dark");
    f.box(x,h*.655,l*.377,.045,h*.43,l*.087,sandEdge);
    f.box(s*w*.32,h*.84,l*.021,.16,.13,.14,sandShade);
  }
}
