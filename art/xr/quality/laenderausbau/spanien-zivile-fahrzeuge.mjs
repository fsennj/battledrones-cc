import {panel, parkedWiper, seam} from "../bundesheer/modelloberflaechen.mjs";

const sides = [-1, 1], tyre = 0x313337, metal = 0x616970, red = 0xbc383b, white = 0xdfded7;

export function umeEngine(f) {
  f.box(0,.91,.14,1.22,.34,7.22,tyre);
  f.box(0,1.61,-1.91,2.26,.82,3.54,red);
  f.box(0,2.53,-1.68,2.18,.99,3.12,red);
  f.box(0,3.04,-1.82,2.28,.14,3.44,red);
  const nose = y => -3.71+(y-2.03)*.21;
  panel(f,[[-1.12,2.03,nose(2.03)],[1.12,2.03,nose(2.03)],[1.10,3.02,nose(3.02)],[-1.10,3.02,nose(3.02)]],0x526973);
  f.box(0,1.27,-3.70,2.35,.36,.21,metal);
  f.box(0,1.63,-3.71,.97,.32,.075,tyre);
  f.box(0,2.10,1.84,2.22,1.49,3.61,red);
  f.box(0,2.88,1.84,2.25,.09,3.64,0xb85b58);
  for(const s of sides) {
    for(const z of [-2.60,-1.06]){
      f.box(s*1.10,2.53,z,.12,1.02,1.28,red);
      f.box(s*1.167,2.58,z,.04,.73,1.08,0x475b62);
      f.box(s*1.17,2.02,z+.44,.05,.055,.22,tyre);
    }
    f.box(s*1.15,1.85,-1.89,.067,.17,3.46,0xe3af47);
    f.box(s*1.08,1.17,-1.32,.24,.11,1.4,metal);
    for(const z of [-2.52,2.36]) {
      f.wheel(s*1.03,.66,z,.66,.36);
      f.box(s*1.02,1.37,z,.39,.11,1.42,tyre);
    }
    f.box(s*1.13,1.86,1.84,.061,.27,3.54,0xa52d37);
    for(const z of [.41,2.75])f.box(s*1.16,2.11,z,.035,.075,.21,white);
    f.box(s*.85,1.65,-3.71,.37,.19,.12,0xe2dbaf);
    f.egg(s*.89,3.18,-2.90,.24,.17,.25,0x43649a);
    parkedWiper(f,s*.55,.80,2.08,nose);
  }
  f.box(0,1.02,.43,1.96,.59,.69,metal);
}

export function renfe(f) {
  const ivory=0xd6d6cf, navy=0x354557, glass=0x435865, stripe=0xa94579;
  // The nose, wraparound mask and roof meet at shared cross-section vertices.
  // Entries give height, half-width and longitudinal distance from the centre.
  const levels=[[1.14,1.28,9.97],[2.16,1.39,9.99],[2.30,1.38,9.97],
    [2.59,1.34,9.93],[3.32,1.25,9.62],[3.64,1.10,9.42],[3.78,.98,9.24]];
  // A small slanted inscription on each side sits above the waist stripes.
  const strokes=[[[0,0],[.12,.62],[.20,.62],[.20,.45],[.35,.61],[.48,.61]],
    [[.61,.26],[1.10,.32],[1.07,.53],[.94,.61],[.76,.57],[.62,.39],[.57,.18],[.64,.04],[.82,0],[1,.06]],
    [[1.14,0],[1.28,.6],[1.37,.6],[1.33,.42],[1.50,.59],[1.67,.61],[1.74,.51],[1.65,0]],
    [[1.82,-.19],[2.04,.68],[2.17,.82],[2.37,.82]],[[1.92,.47],[2.26,.47]],
    [[2.28,.27],[2.77,.32],[2.74,.53],[2.61,.61],[2.43,.57],[2.29,.39],[2.24,.18],[2.31,.04],[2.49,0],[2.67,.06]]];
  for(const s of sides)for(const path of strokes){
    seam(f,path.map(([u,v])=>[s*1.488,2.13+v*.80,s*(1.39-u)*1.17]),.039,0x985e7c);
    seam(f,path.map(([u,v])=>[s*(u-1.39)*.213,1.63+v*.20,s*10.016]),.011,0x825c73);
  }
  for(const end of sides){
    const strip=(lower,upper,x1,x2,colour,offset=0)=>panel(f,[
      [x1*lower[1],lower[0],end*(lower[2]+offset)],[x2*lower[1],lower[0],end*(lower[2]+offset)],
      [x2*upper[1],upper[0],end*(upper[2]+offset)],[x1*upper[1],upper[0],end*(upper[2]+offset)]],colour);
    for(let k=1;k<levels.length;k++){
      const lo=levels[k-1],hi=levels[k],mask=k>=3?navy:ivory;
      strip(lo,hi,-1,1,mask);
      for(const side of sides){
        const edge=v=>[side*v[1],v[0],end*v[2]];
        const shoulder=v=>[side*(v[1]+.07),v[0],end*(v[2]-.43)];
        const body=v=>[side*(v[0]>3.4?1.32:1.47),v[0],end*8.01];
        const centre=v=>[body(v)[0],v[0],0];
        panel(f,[edge(lo),shoulder(lo),shoulder(hi),edge(hi)],mask);
        panel(f,[shoulder(lo),body(lo),body(hi),shoulder(hi)],k>=4?navy:ivory);
        panel(f,[body(lo),centre(lo),centre(hi),body(hi)],k>=5?navy:ivory);
      }
    }
    const nose=y=>end*(levels[3][2]+(levels[4][2]-levels[3][2])*(y-levels[3][0])/(levels[4][0]-levels[3][0]));
    for(const side of sides){
      strip(levels[3],levels[4],side*.033,side*.91,glass,.018);
      const pivot=[side*.87,2.52,nose(2.59)+end*.035];
      const elbow=[side*.65,2.65,nose(2.65)+end*.043];
      seam(f,[pivot,elbow,[side*.19,2.70,nose(2.70)+end*.05]],.020,tyre);
      // Inset grille modules on the sloping upper body, between the cab doors.
      for (let i=0;i<5;i++) {
        const z=end*(.78+i*1.46);
        const point=(y,v)=>[side*(1.482-.15*(y-3.32)/.32),y,z+v];
        panel(f,[point(3.35,-.65),point(3.35,.65),point(3.60,.65),point(3.60,-.65)],0x293943);
        for(const v of [-.40,-.14,.12,.38]) seam(f,[point(3.36,v),point(3.59,v+.11)],.014,metal);
      }
      f.box(side*1.48,2.97,end*8.18,.05,.53,.62,glass);
      f.box(side*1.48,2.12,end*7.82,.044,1.57,.046,metal);
      for(const [y,h] of [[1.38,.074],[1.53,.036]])f.box(side*1.477,y,end*4.52,.032,h,9.03,stripe);
      f.box(side*.86,1.75,end*10.01,.50,.23,.10,tyre);
      f.rod([side*.94,1.76,end*10.052],[side*.94,1.76,end*10.079],.085,0xe9d8a4);
      f.box(side*.99,1.01,end*10.115,.41,.30,.15,tyre);
      for(const z of [3.75,6.75])f.wheel(side*1.06,.625,end*z,.625,.29);
      f.box(side*1.12,.82,end*5.25,.38,.60,4.08,0x42484c);
      f.box(side*.94,.88,end*1.70,.57,.60,3.21,0x646b6d);
      for(const wheelZ of [4.23,6.27]) {
        for(let band=0;band<4;band++) f.rod(
          [side*1.22,.67+band*.080,end*wheelZ],[side*1.22,.70+band*.080,end*wheelZ],.145,metal);
      }
      for(const wheelZ of [3.75,6.75]){
        f.rod([side*1.197,.625,end*wheelZ],[side*1.335,.625,end*wheelZ],.187,0x727674);
        f.rod([side*1.263,.756,end*wheelZ],[side*1.26,1.13,end*(wheelZ+.21)],.091,0x6a7072);
      }
    }
    const top=levels.at(-1);
    panel(f,[[-top[1],top[0],end*top[2]],[top[1],top[0],end*top[2]],[1.32,top[0],end*8.01],
      [1.32,top[0],0],[-1.32,top[0],0],[-1.32,top[0],end*8.01]],navy);
    f.box(0,1.07,end*9.78,2.67,.43,.57,0x484f52);
    f.box(0,.84,end*10.008,.40,.34,.29,tyre);
    for(const x of [-.44,.44])seam(f,[[x,1.21,end*10.022],[x*.86,.80,end*10.034],[x*.61,.71,end*9.94]],.045,tyre);
    f.box(0,3.49,end*9.55,.46,.21,.10,tyre);
    for(const x of [-.103,.103])f.rod([x,3.49,end*9.59],[x,3.49,end*9.63],.077,0xecdaa6);
    const raised=end>0, upper=raised?4.31:3.98;
    for(const x of [-.36,.36]){
      f.rod([x,3.83,end*5.87],[x,(3.84+upper)/2,end*4.29],.042,metal);
      f.rod([x,(3.84+upper)/2,end*4.29],[x,upper,end*5.26],.032,metal);
    }
    f.box(0,upper,end*5.26,1.91,.052,.11,metal);
  }
  f.box(0,1.01,0,1.86,.55,14.43,0x494c4c);
}

export function passengerStairs(f) {
  const lowZ=3.65, highZ=-2.47, bottom=.47, top=3.94;
  f.box(0,.51,-.39,1.88,.27,6.45,0x687076);
  f.box(0,.85,-1.29,1.91,.51,4.62,white);
  for(const s of sides) {
    for(const z of [-2.46,1.58])f.wheel(s*.88,.33,z,.33,.24);
    const x=s*.96;
    panel(f,[[x,bottom,lowZ],[x,bottom+.90,lowZ],[x,top+.92,highZ],[x,top,highZ]],white);
    panel(f,[[x,top,highZ],[x,top+.92,highZ],[x,top+.92,-3.62],[x,top,-3.62]],white);
    for(const z of [-2.75,-.60])f.rod([x*.85,1.11,z],[x*.85,top-.23,-2.51],.078,metal);
    f.rod([x,bottom+.91,lowZ],[x,top+.94,highZ],.037,0xacafb0);
  }
  for(let k=0;k<21;k++){const t=k/20;f.box(0,bottom+t*(top-bottom),lowZ+t*(highZ-lowZ),1.90,.17,.32,0xb9bfbd);}
  f.box(0,top,-3.04,1.99,.17,1.24,white);
  f.box(.02,1.29,-2.75,1.65,.49,1.53,white);
  f.box(.02,1.73,-2.75,1.51,.47,1.36,0x536f74);
  f.box(.02,1.99,-2.75,1.72,.10,1.55,white);
}

export function harbourBuoy(f) {
  const paint=0x99382e, light=0xc24b38;
  f.rod([0,.04,0],[0,.40,0],.63,paint,.85);
  f.rod([0,.40,0],[0,.60,0],.85,paint,.73);
  f.rod([0,.60,0],[0,.77,0],.73,paint,.32);
  for(let i=0;i<9;i++){
    const a=i*2*Math.PI/9, x=Math.cos(a), z=Math.sin(a);
    f.rod([x*.26,.71,z*.26],[x*.22,2.44,z*.22],.046,light);
  }
  for(const y of [.76,1.07,1.40,1.72,2.04,2.38]) {
    const r=.28-.025*(y-.76);
    for(let j=0;j<9;j++){
      const a=j*2*Math.PI/9,b=(j+1)*2*Math.PI/9;
      f.rod([r*Math.cos(a),y,r*Math.sin(a)],[r*Math.cos(b),y,r*Math.sin(b)],.052,paint);
    }
  }
  f.rod([0,2.39,0],[0,2.71,0],.079,0x654947);
  f.rod([0,2.72,0],[0,3.15,0],.24,paint,.014);
}

export function lifeRaft(f) {
  const ring=[[-.90,-1.34],[.83,-1.34],[1.31,-.77],[1.36,.69],[.82,1.28],[-.80,1.29],[-1.31,.76],[-1.34,-.70]];
  const corners=ring.map(([x,z])=>[x,.43,z]);
  for(const y of [.23,.46]) {
    const path=ring.map(([x,z])=>[x,y,z]);seam(f,[...path,path[0]],.21,tyre);
    for(const [x,yy,z] of path)f.egg(x,yy,z,.42,.42,.42,tyre);
  }
  f.slab(ring,.22,.10,0x53514c);
  const spine=[[0,1.37,-.59],[0,1.42,.56]],orange=0xe86e33;
  for(let k=1;k<ring.length;k++){
    const a=corners[k],b=corners[(k+1)%ring.length],topA=spine[a[2]<0?0:1],topB=spine[b[2]<0?0:1];
    panel(f,topA===topB ? [a,b,topA]:[a,b,topB,topA],k%2?orange:0xd55c2c);
  }
  panel(f,[[-.90,.44,-1.34],[-.88,.99,-1.07],[0,1.37,-.59]],orange);
  panel(f,[[.83,.44,-1.34],[.79,.98,-1.07],[0,1.37,-.59]],orange);
  seam(f,[[-.90,.51,-1.34],[-.88,.97,-1.07],[0,1.37,-.59],[.79,.97,-1.07],[.83,.51,-1.34]],.025,0xe89f67);
  for(const s of sides)f.box(s*1.31,.455,.11,.075,.060,.30,orange);
}
