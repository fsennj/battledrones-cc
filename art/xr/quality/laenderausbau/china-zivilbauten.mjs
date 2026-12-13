import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const white=0xd6d4c9, blue=0x2979af, glazing=0x537c88, iron=0x858d91, tile=0xaa6542;
const sides=[-1,1];

export function ameco(f,{size:[w,d,h]}){
  const front=-d*.5+4,end=d*.5,edge=w*.5,ceiling=27.7;
  // Leave a full A380 bay open, with back wall, roof structure and return walls.
  f.box(0,.18,0,w,.36,d,0x959599);
  f.box(0,h*.47,end-1.0,w,h*.94,2,0xb3bbbd);
  for(const s of sides)f.box(s*(edge-1.4),h*.47,0,2.8,h*.94,d,0xc5c8c5);
  f.box(0,h-1.3,0,w,2.6,d,0xb9c2c3);
  for(let i=0;i<=16;i++){
    const x=-edge+1.7+i*(w-3.4)/16;
    for(const z of [front+5,end-3]){
      f.rod([x,ceiling,z],[x,h-2.4,z],.42,iron);
      if(i<16)f.rod([x,ceiling,z],[x+(w-3.4)/16,h-2.4,z],.42,iron);
    }
    f.box(x,h-3,0,.65,1.1,d-7,iron);
  }
  f.box(0,(ceiling+h)/2,front-1,w,h-ceiling-.75,2.1,blue);
  f.box(0,h-.85,front-1,w,.9,2.6,white);
  f.box(0,ceiling+.15,front+.1,w,.94,1.65,0x586874);
  f.box(-w*.375,ceiling*.5,end-2.20,w*.248,ceiling,.22,0x374249);
  for(let i=0;i<24;i++){
    const each=(w*.747)/24,x=edge-(i+.5)*each,z=front+(i%3)*.44;
    f.box(x,ceiling*.50,z,each-.16,ceiling-.2,.73,i%3===0?0x99a2a9:0xacb3b7);
    for(let k=0;k<3;k++)f.box(x+(k-1)*each*.3,ceiling*.5,z-.40,.14,ceiling-.3,.12,iron);
    for(const y of [2.45])f.box(x,y,z-.44,each*.75,1.10,.14,glazing);
  }
  for(let i=0;i<=4;i++)f.box(-edge+1.25+i*(w-2.5)/4,ceiling*.53,end-2.6,1.95,ceiling*1.06,1.85,iron);
}

export function fireStation(f,{size:[w,d,h]}){
  const front=-d/2,flat=0xc9c8c0,red=0xad3234;
  f.box(0,2.43,d*.33,w,4.86,d*.34,flat);
  f.box(0,(h+4.82)/2,0,w,h-4.82,d,flat);
  f.box(0,h-.14,0,w+.15,.28,d+.15,0x9e9c93);
  f.box(0,.095,0,w,.19,d,0x939592);
  for(const s of sides)f.box(s*(w/2-.17),2.43,0,.34,4.86,d,flat);
  for(const x of [-.492,-.255,-.031,.261,.49])f.box(-x*w,2.34,front+.22,.45,4.68,.64,flat);
  for(const x of [.143,-.379]){
    f.box(x*w,2.04,front+.43,w*.201,3.96,.22,red);
    f.box(x*w,.76,front+.30,w*.201,1.25,.12,0x3471a1);
    for(let i=0;i<16;i++)f.box(x*w,.29+i*.237,front+.37,w*.20,.029,.14,i<5?0x39638b:0x933236);
  }
  f.box(-w*.112,2.17,front+1.25,w*.265,4.14,.18,glazing);
  for(let i=0;i<5;i++)f.box(-w*(.003+i*.054),2.13,front+1.12,.091,4.11,.13,white);
  f.box(0,4.98,front-.10,w,1.35,.23,red);f.box(0,4.41,front-.24,w,.24,.12,blue);
  f.box(-w*.195,5.0,front-.235,w*.263,.831,.11,0xe1e1d5);
  for(const s of sides)f.box(-w*.20+s*1.9,5,front-.30,.29,.42,.059,blue);
  for(const y of [6.95,10.14])for(let j=0;j<11;j++){
    const x=(j-5)*w*.089;
    f.box(x,y,front-.054,w*.066,1.83,.17,glazing);
    f.box(x,y,front-.15,.089,1.86,.12,flat);
  }
  for(const y of [5.76,8.76])f.box(0,y,front-.16,w+.12,.20,.51,white);
}

export function flightSchool(f,{size:[w,d,h]}){
  const off=0xe0e0d6, glass=0x4a8389;
  const surface=x=>-d*.43+d*.276*(1-(x/(w*.48))**2);
  const span=-w*.884, start=w*.49, top=h*.91, floors=5;
  for(let j=0;j<18;j++){
    const x=start+span*j/18, nx=start+span*(j+1)/18, z=surface(x),nz=surface(nx);
    const strip=(y,ny,ink,offset=0)=>panel(f,[[x,y,z+offset],[nx,y,nz+offset],[nx,ny,nz+offset],[x,ny,z+offset]],ink);
    strip(0,top,glass);
    for(let i=0;i<floors;i++){
      const y=i*top/floors,centre=j===8||j===9||j===10;
      if(!centre)strip(y,y+top*.061,off,-.08);
      seam(f,[[x,y,z-.10],[x,y+top/floors,z-.10]],.047,iron);
    }
    strip(top-.66,top,off,-.13);
    panel(f,[[x,top,z],[nx,top,nz],[nx,top,d*.45],[x,top,d*.45]],0xa7a8a2);
  }
  f.box(0,top/2,d*.46,w*.97,top,d*.06,off);
  for(const [x,width,height] of [[w*.472,w*.051,top],[-w*.438,w*.126,h]]){
    f.box(x,height/2,0,width,height,d*.95,off);
    for(let i=0;i<5;i++)f.box(x,height*(.135+i*.185),-d*.479,width*.74,height*.105,.16,glass);
  }
  const centre=w*.023;
  f.box(centre,top*.54,surface(centre)-.22,.57,top*.82,.33,0xb77f64);
  f.box(centre,3.85,surface(centre)-1.23,w*.22,.38,3.28,0xad554b);
  for(const s of sides)f.box(centre+s*w*.095,1.85,surface(centre)-2.1,.19,3.7,.19,iron);
}

function sweptRoof(f,x,z,w,d,y,h,ink){
  // A progressively lifted cornice meets a shorter ridge at both gable ends.
  for(const side of sides)for(let i=0;i<12;i++)for(let j=0;j<4;j++){
    const point=(along,t)=>[x+w*.5*along*(.69+.31*t),y+h*(1-t)**1.65+h*.40*t**2*Math.abs(along)**4,z+side*d*.5*t];
    const a=i/6-1,b=(i+1)/6-1,p=j/4,q=(j+1)/4;
    panel(f,[point(a,p),point(b,p),point(b,q),point(a,q)],ink);
    if(j===3)seam(f,[point(a,q),point(b,q)],.105,0x704d3f);
    if(i===0||i===11){const end=i===0?a:b;
      panel(f,[point(end,p),point(end,q),[x+end*w*.36,y,z]],ink);}
  }
  f.box(x,y+h+.06,z,w*.71,.17,.24,0x81563f);
}
export function schoolGate(f){
  const ox=0xa66846,timber=0x744d39;
  for(const s of sides){
    const x=s*2.63;
    f.box(x,2.34,-7.4,1.89,4.68,3.28,ox);
    f.box(x,.32,-7.4,2.1,.64,3.49,0x867b67);
    for(const z of [-9.15,-5.73])f.box(x,3.94,z,1.85,.28,.24,timber);
    f.box(s*7.67,2.08,1.18,.27,4.16,19.4,0xd0c9b5);
    const section=f.parts.length;
    sweptRoof(f,0,0,20,5.28,4.19,1.02,0x797e73);
    for(const part of f.parts.slice(section)){part.rotateY(Math.PI/2);part.translate(s*9.87,0,1.17);}
    sweptRoof(f,s*6.01,-7.31,5.35,4.31,4.18,1.04,0x797e73);
    f.box(s*6.00,2.04,-5.35,5.12,4.08,.26,0xc8bca3);
    f.rod([s*5.78,0,-8.82],[s*5.78,4.15,-8.82],.17,timber);
    f.box(s*6.01,3.91,-8.82,5.56,.35,.24,timber);
    for(let i=0;i<9;i++){const z=-8.12+i*2.25;f.rod([s*11.52,0,z],[s*11.52,4.22,z],.133,timber);}
    f.box(s*11.52,3.91,.94,.23,.42,19.0,timber);
  }
  f.box(0,4.88,-7.38,7.12,.61,3.40,timber);
  for(let i=-5;i<=5;i++)f.box(i*.61,5.24,-7.39,.25,.41,4.07,timber);
  sweptRoof(f,0,-7.4,9.61,5.48,5.41,1.48,tile);
  f.box(0,6.19,-7.38,5.48,1.34,2.57,ox);
  sweptRoof(f,0,-7.4,7.56,4.37,6.86,1.79,tile);
  f.box(0,4.96,-9.13,2.88,.51,.15,0x4c534e);
}
