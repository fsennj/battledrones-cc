import {gable,opening,gate,crossSection} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {Color,CylinderGeometry} from "three";
import {rundetaarn,finnishBelfry,gallarus} from "./west45-denkmaeler.mjs";

const sides=[-1,1],cream=0xdcd2b5,granite=0x999688,stone=0xafa58d,wood=0x86664b,slate=0x58646b,glass=0x66828a;
const walls={BE:0xa16b50,DK:0xc8a871,FI:0x9e7461,IE:0xc1baa9,LU:0xc8ba9e,NL:0x8e624f,SE:0x934e41,ES:0xdbcba8,PT:0xe1dbc2};
function block(f,x,z,w,d,e,r,wall,roof){f.box(x,e/2,z,w,e,d,wall);gable(f,x,z,w,d,e,r,roof,wall);}
function cylinder(f,x,z,base,top,rb,rt,ink){
  f.part(new CylinderGeometry(rt,rb,top-base,32),ink,x,(top+base)/2,z);
}
function lantern(f,x,z,y,r,h,col=slate){
  cylinder(f,x,z,y,y+h*.08,r*1.20,r*1.20,col);
  for(let j=0;j<12;j++){const a=j*Math.PI/6,b=(j+1)*Math.PI/6;f.rod([x+r*Math.sin(a),y,z+r*Math.cos(a)],[x+r*Math.sin(a),y+h*.27,z+r*Math.cos(a)],r*.035,col);
    f.rod([x+r*Math.sin(a),y+h*.265,z+r*Math.cos(a)],[x+r*Math.sin(b),y+h*.265,z+r*Math.cos(b)],r*.025,col);}
  cylinder(f,x,z,y+h*.075,y+h*.64,r*.73,r*.73,glass);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;f.rod([x+r*.73*Math.sin(a),y,z+r*.73*Math.cos(a)],[x+r*.73*Math.sin(a),y+h*.65,z+r*.73*Math.cos(a)],r*.037,col);}
  cylinder(f,x,z,y+h*.65,y+h*.92,r*.88,r*.115,col);cylinder(f,x,z,y+h*.90,y+h,r*.044,r*.02,col);
}
function tower(f,row){
  const {country:c,recipe:k,size:[w,d,h]}=row,wing=k==="lightwing",x=wing?w*.27:0,z=wing?d*.13:0,r=wing?Math.min(d*.27,w*.176):w*.39;
  if(k==="mushroom"){cylinder(f,0,0,0,h*.64,w*.13,w*.12,cream);cylinder(f,0,0,h*.64,h*.83,w*.12,w*.45,cream);
    cylinder(f,0,0,h*.83,h*.96,w*.45,w*.5,cream);cylinder(f,0,0,h*.96,h,w*.5,w*.42,cream);
    for(let i=0;i<38;i++){const a=i*Math.PI/19;f.box(w*.48*Math.sin(a),h*.945,w*.48*Math.cos(a),w*.039,h*.025,.11,glass,0,a);}return;}
  if(k==="round"){
    if(c==="DK")return rundetaarn(f,row);
    const top=h*.79;
    cylinder(f,0,0,0,top,w*.48,w*.38,granite);cylinder(f,0,0,top,h,w*.395,.03,slate);
    for(let j=0;j<5;j++){const a=j*1.61,y=h*(.16+.60*j/5),radius=w*(.47-.080*j/5);
      f.box(radius*Math.sin(a),y,radius*Math.cos(a),w*.095,h*.067,.12,"frame",0,a);}
    return;
  }
  if(k==="squarelight"&&c==="ES"){
    const shaft=34.38,half=5.875,ink=0xb1a086;
    f.box(0,shaft/2,0,half*2,shaft,half*2,ink);
    const point=(face,x,y,lift)=>{const a=face*Math.PI/2;return [x*Math.cos(a)+(half+lift)*Math.sin(a),y,-x*Math.sin(a)+(half+lift)*Math.cos(a)];};
    for(let face=0;face<4;face++){
      const a=face*Math.PI/2;
      for(let row=0;row<3;row++){
        for(const side of [-1,1]){
          const x=side*half*.36,y=shaft*(.19+row*.265)+face*.16;
          f.box(...point(face,x,y,.048),1.46,2.36,.10,0x918674,0,a);
          f.box(...point(face,x,y+.025,.109),1.08,1.96,.045,(face+row+(side+1)/2)%3===0?0x595952:0xa99c88,0,a);}
        const y=shaft*(row/3)+face*shaft/12;
        const p0=point(face,-half,y,.08),p1=point(face,half,y+shaft/12,.08);
        panel(f,[p0,p1,[p1[0],p1[1]+.41,p1[2]],[p0[0],p0[1]+.41,p0[2]]],0x918168);
      }
    }
    for(const [y,t,rad] of [[.15,.30,1.005],[shaft-.38,.42,1.025],[shaft+.035,.26,1.036]])f.box(0,y,0,half*2*rad,t,half*2*rad,stone);
    const oct=(base,top,rr,colour)=>f.part(new CylinderGeometry(rr,rr,top-base,8,1,false,Math.PI/8),colour,0,(top+base)*.5,0);
    oct(shaft+.12,43.6,4.94,ink);oct(43.48,43.95,5.04,stone);oct(43.94,48.7,3.88,ink);oct(48.60,49.10,4.03,stone);
    for(const [bottom,top,rad] of [[36,41.6,4.58],[44.62,47.64,3.60]])for(let j=0;j<8;j++){
      const a=j*Math.PI/4;f.box(Math.sin(a)*rad,(bottom+top)/2,Math.cos(a)*rad,.86,top-bottom,.11,0x68665c,0,a);}
    lantern(f,0,0,49.06,2.59,h-49.06,0x485454);return;
  }
  if(k==="belfry"||k==="squarelight"){
    const trims=k==="belfry"?[.31,.58,.71,.84]:[.31,.56,.77];
    f.box(0,h*.39,0,w*.75,h*.78,d*.74,stone);for(const s of sides)for(const t of sides)f.box(s*w*.371,h*.41,t*d*.368,w*.105,h*.82,d*.089,cream);
    for(const v of trims){f.box(0,h*v,0,w*.87,.015*h,d*.88,cream);for(const s of [-.19,.19])opening(f,s*w,h*(v-.08),-d*.378,w*.097,h*.085,0,k==="belfry");}
    if(k==="belfry"){f.rod([0,h*.66,-d*.374],[0,h*.66,-d*.407],w*.145,ivory());f.box(0,h*.668,-d*.409,.15,.058*h,.07,slate);
      cylinder(f,0,0,h*.78,h*.99,w*.32,.07,slate);}
    else{
      const perimeter=[[-w*.382,-d*.382],[w*.382,-d*.382],[w*.382,d*.382],[-w*.382,d*.382]];
      for(let i=0;i<12;i++){
        const a=perimeter[i%4],b=perimeter[(i+1)%4],y=h*(.06+i*.057);
        f.rod([a[0],y,a[1]],[b[0],y+h*.057,b[1]],w*.012,cream);}
      for(const [start,end,radius] of [[.77,.87,.35],[.87,.925,.29]]){
        const pts=Array.from({length:8},(_,i)=>[radius*w*Math.sin((i+.5)*Math.PI/4),radius*d*Math.cos((i+.5)*Math.PI/4)]);
        f.slab(pts,h*start,h*(end-start),stone);}
      lantern(f,0,0,h*.925,w*.185,h*.075,slate);
    }return;}
  if(wing){
    block(f,-w*.15,0,w*.60,d*.75,h*.22,h*.07,c==="FI"?granite:cream,c==="FI"?slate:0x944e3b);
    for(let j=0;j<5;j++)opening(f,w*(-.38+j*.11),h*.129,-d*.381,w*.063,h*.072);
  }
  const square=c==="DK"||wing&&c==="PT",top=h*.78,body=c==="FI"?granite:0xe0ddcd;
  if(square){for(let j=0;j<4;j++)f.box(x,h*(.10+j*.19),z,r*2.0*(1-j*.065),h*.197,r*2.0*(1-j*.065),body);}
  else{cylinder(f,x,z,0,top,r,r*.73,body);if(c==="IE"||c==="SE")for(const v of c==="IE"?[.27,.59]:[.38]){
    const rr=r*(1-.27*v/.78);cylinder(f,x,z,h*v,h*(v+.102),rr*1.012,rr*.98,0x444e51);}}
  for(let i=0;i<3;i++)f.box(x,h*(.19+i*.19),z-r*(square?.91:.94-i*.065),r*.28,h*.055,.15,"glass");
  lantern(f,x,z,top,r*.89,h*.211,c==="PT"?0xad493e:slate);
}
const ivory=()=>cream;
function nederwaard(f){
  const brick=0x92775d,cap=0x4d433b,stock=0x555653,lattice=0x797568,shaftY=14.58;
  cylinder(f,0,0,0,2.25,5.12,4.91,brick);cylinder(f,0,0,2.25,11.20,4.91,3.59,brick);
  cylinder(f,0,0,11.20,13.48,3.59,3.47,brick);
  for(const y of [2.25,5.54,8.76,12.91]){
    const rad=y>11.2?3.50:4.91-(y-2.25)*.146;
    for(let i=0;i<20;i++){const a=i*Math.PI/10;f.box(Math.sin(a)*rad,y,Math.cos(a)*rad,.44,.10,.08,0x82694e,0,a);}}
  for(const [a,y,r,w,h] of [[0,1.14,5.02,1.05,2.15],[Math.PI*.5,4.15,4.64,.84,1.11],[-Math.PI*.25,7.25,4.19,.89,1.16],[Math.PI,9.30,3.90,.64,.9]]){
    const x=Math.sin(a)*r,z=Math.cos(a)*r;f.box(x,y,z,w+.15,h+.15,.16,0xb1a38c,0,a);
    f.box(x+.086*Math.sin(a),y,z+.086*Math.cos(a),w,h,.15,y<2?0x45584d:glass,0,a);}
  cylinder(f,0,0,13.38,13.75,3.67,3.70,0x55483b);
  f.hull([[-4.01,.43,14.28,.50],[-3.32,2.60,14.39,1.19],[-1.32,3.70,14.42,1.68],[1.08,3.80,14.48,1.85],[2.86,3.06,14.42,1.45],[3.77,1.40,14.29,1.04]],cap,20);
  const crown=[[-1.35,13.84],[1.35,13.84],[1.19,15.14],[0,15.92],[-1.19,15.14]].map(([x,y])=>[x,y,3.61]);
  panel(f,crown,0x393a37);
  for(const s of sides){
    f.rod([s*6.16,14,1.15],[s*.23,1.52,6.91],.105,stock);
    f.rod([s*3.42,13.69,3.49],[s*.23,1.52,6.91],.089,stock);}
  f.rod([-6.25,14.02,1.15],[6.25,14.02,1.15],.109,stock);f.rod([0,1.54,6.91],[0,14.51,3.42],.135,stock);
  f.rod([0,shaftY,-3.21],[0,shaftY,-4.16],.31,stock);
  const span=14.05,slant=9*Math.PI/180;
  for(let i=0;i<4;i++){
    const a=slant+i*Math.PI/2,D=[Math.sin(a),Math.cos(a)],N=[D[1],-D[0]];
    const at=(radius,off)=>[radius*D[0]+off*N[0],shaftY+radius*D[1]+off*N[1],-4.14+radius*D[1]*.070];
    f.rod(at(.04,0),at(span,0),.124,stock,.078);
    for(const n of [.43,.87,1.31,1.73,2.08])f.rod(at(3.16,n*.69),at(span-.12,n),.048,lattice);
    for(let j=0;j<24;j++){const r=3.16+j*(span-3.28)/23,o=1.47+.62*j/23;f.rod(at(r,-.28),at(r,o),.044,lattice);}
  }
}
function mill(f,r){
  if(r.id==="kinderdijk")return nederwaard(f);
  const {country:c,size:[w,d,h]}=r,stoneMill=c==="ES",base=stoneMill?0xe1ddca:c==="NL"?0x946d55:0x977557,rr=w*(stoneMill?.21:.245),hub=[0,h*.73,-rr*1.045];
  cylinder(f,0,0,0,h*.65,rr,rr*(stoneMill?.95:.62),base);cylinder(f,0,0,h*.65,h*.84,rr*.93,.07,stoneMill?0x585d60:slate);
  const span=w*.485;
  if(c==="NL"){
    opening(f,0,h*.375,-rr*.828,w*.057,h*.074);
    f.box(0,h*.098,rr*.947,w*.064,h*.185,.12,0x4d675a);
    for(const s of sides)f.rod([s*rr*.44,h*.68,rr*.42],[0,h*.12,rr*1.63],.095,wood);
  }
  if(c==="DK"){cylinder(f,0,0,h*.32,h*.35,rr*1.13,rr*1.13,wood);for(let i=0;i<16;i++){const a=i*Math.PI/8,b=(i+1)*Math.PI/8;
    const point=(t,y)=>[rr*1.12*Math.sin(t),y,rr*1.12*Math.cos(t)];f.rod(point(a,h*.34),point(a,h*.398),.068,wood);f.rod(point(a,h*.399),point(b,h*.399),.063,cream);}}
  for(let j=0;j<4;j++){const a=Math.PI/4+j*Math.PI/2,D=[Math.sin(a),Math.cos(a)],N=[D[1],-D[0]];
    const p=(t,o)=>[hub[0]+span*t*D[0]+span*o*N[0],hub[1]+span*t*D[1]+span*o*N[1],hub[2]-.07];
    f.rod(p(0,0),p(1,0),.113,wood);
    for(const n of [-.13,-.067])f.rod(p(.22,n),p(.98,n),.051,wood);
    for(let i=0;i<9;i++)f.rod(p(.24+.09*i,-.15),p(.24+.09*i,.052),.045,wood);}
  f.rod([0,hub[1],hub[2]],[0,hub[1],hub[2]-.27],.30,steel);
}
const steel=0x65706d;
function monument(f,row){
  const {recipe:k,country:c,size:[w,d,h]}=row;
  if(k==="atom"){
    const edgeLength=47,half=edgeLength/2,cy=93-half*Math.sqrt(3);
    const corners=[];for(const x of sides)for(const y of sides)for(const z of sides)corners.push([x,y,z]);
    const point=([x,y,z])=>[half*(x-z)/Math.sqrt(2),cy+half*(x+y+z)/Math.sqrt(3),half*(x-2*y+z)/Math.sqrt(6)];
    const centre=point([0,0,0]),nodes=corners.map(point);
    cylinder(f,0,0,0,1.8,13,13,0x889597);cylinder(f,0,0,1.8,2.44,13,12.21,0xb5c1c3);
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16;f.box(12.96*Math.sin(a),.91,12.96*Math.cos(a),.11,1.78,.13,0x59646b,0,a);}
    for(const n of [...nodes,centre]){
      const [x,y,z]=n;
      const sphere=(a,b,r=9)=>[x+r*Math.cos(b)*Math.sin(a),y+r*Math.sin(b),z+r*Math.cos(b)*Math.cos(a)];
      for(let j=0;j<24;j++)for(let k=0;k<12;k++){
        const a=j*Math.PI/12,b=(k-6)*Math.PI/12;
        const jointTint=[.99,1,.98,1.012][(j*13+k*7)%4];
        panel(f,[sphere(a,b),sphere(a+Math.PI/12,b),sphere(a+Math.PI/12,b+Math.PI/12),sphere(a,b+Math.PI/12)],0xc2ced2);
        // A broad baked sky, horizon and ground reflection reads with the offline lights.
        const attr=f.parts.at(-1).attributes,c=new Color();
        for(let i=0;i<attr.position.count;i++){
          const nx=(attr.position.getX(i)-x)/9,ny=(attr.position.getY(i)-y)/9,nz=(attr.position.getZ(i)-z)/9;
          const horizon=Math.exp(-(((ny+.15+.08*nx)/.22)**2)),sky=Math.max(0,ny),ground=Math.max(0,-ny);
          const highlight=Math.max(0,nx*.40+ny*.58-nz*.70)**12;
          const level=(.47+.17*sky+.10*ground-.29*horizon+.42*highlight)*jointTint;
          c.setRGB(level*.90,level*.97,level*(1.01+.12*sky));attr.color.setXYZ(i,c.r,c.g,c.b);
        }
        if(k===6&&j%5!==0){
          panel(f,[sphere(a+.025,-.055,9.07),sphere(a+Math.PI/12-.02,-.055,9.07),sphere(a+Math.PI/12-.02,.079,9.07),sphere(a+.025,.079,9.07)],0x607783);}
      }
    }
    for(const [i,co] of corners.entries()){
      const pos=nodes[i];f.rod(pos,centre,1.65,0x9eaeb5);
      for(let j=i+1;j<8;j++)if(co.reduce((n,v,k)=>n+(v!==corners[j][k]),0)===1)f.rod(pos,nodes[j],1.65,0x9baeb5);
      if(co.reduce((a,b)=>a+b,0)===-1){
        const [x,y,z]=pos,n=Math.hypot(x,z),tx=z/n,tz=-x/n;
        for(const s of sides){
          const start=[x*1.16+s*tx*3.26,.35,z*1.16+s*tz*3.26],end=[x*1.02+s*tx*1.49,y-7.22,z*1.02+s*tz*1.49];
          f.rod(start,end,.78,0x8a989d,1.23);f.box(start[0],.20,start[2],2.65,.40,2.65,0x888c89);}
      }
    }
    return;
  }
  if(k==="stonehut")return gallarus(f,row);
  if(k==="battlement"&&c==="LU"){
    const wall=0xbcb29d,weathered=0x938c79,earth=0x767a52,voidInk=0x555247;
    const plan=[[-.42,-.40],[.42,-.40],[.39,-.29],[.21,-.23],[.21,.19],[.37,.29],[.39,.35],[.23,.39],[0,.50],[-.23,.39],[-.39,.35],[-.37,.29],[-.21,.19],[-.21,-.23],[-.39,-.29]];
    const slab=(p,y,t,ink)=>f.slab(p.map(([x,z])=>[x*w,z*d]),y,t,ink);
    slab(plan,0,h*.53,wall);slab(plan,h*.53,.24,weathered);
    slab(plan.map(([x,z])=>[x*.992,z*.992]),h*.53+.24,.37,earth);
    slab([[-.08,-.29],[.08,-.29],[.08,.26],[.24,.30],[.25,.34],[0,.44],[-.25,.34],[-.24,.30],[-.08,.26]],h*.53+.61,.65,0x868681);
    const front=-d*.40;
    for(const side of sides){
      const x=side*w*.139;
      panel(f,[[x-w*.063,h*.195,front-.022],[x+w*.063,h*.195,front-.022],...Array.from({length:13},(_,i)=>[x+w*.063*Math.cos(i*Math.PI/12),h*.365+w*.063*Math.sin(i*Math.PI/12),front-.022])],voidInk);
      f.box(x,h*.194,front-.12,w*.144,.19,.23,weathered);
      for(let i=0;i<3;i++){
        const xx=side*(w*.048+w*.104*i);
        for(const yy of [.14,.36])f.box(xx,h*yy,front-.054,.35,h*.052,.12,voidInk);}
      for(let i=0;i<10;i++){
        const zz=d*(-.215+i*.043);
        f.box(side*w*.211,h*.243,zz,.13,.75,.46,voidInk);
        if(i%2===0)f.rod([side*w*.207,h*.426,zz],[side*w*.213,h*.426,zz],.22,voidInk);}
    }
    f.box(-w*.139,h*.163,front-1.86,w*.127,.23,4.04,0x9e8f74);
    for(const s of sides)f.rod([-w*.139+s*w*.057,h*.224,front-.04],[-w*.139+s*w*.057,h*.224,front-3.78],.048,steel);
    for(const [x,z,r,y] of [[-w*.331,-d*.394,w*.144,h*.91],[w*.331,-d*.394,w*.144,h*.91],[0,-d*.314,w*.080,h*.885]]){
      const tier=y*.636;
      cylinder(f,x,z,0,tier,r*.98,r*.91,wall);cylinder(f,x,z,tier-.25,tier+.28,r*1.035,r*1.032,weathered);
      cylinder(f,x,z,tier+.28,y,r*.995,r*.987,wall);
      for(let j=0;j<16;j++){
        const a=j*Math.PI/8,radial=(rr,yy)=>[x+rr*Math.sin(a),yy,z+rr*Math.cos(a)];
        f.box(...radial(r*.988,y*.785),r*.11,y*.139,.075,voidInk,0,a);
        f.box(...radial(r*.994,y*.827),r*.14,.16,.13,weathered,0,a);
        f.box(...radial(r*.987,y*.898),r*.106,y*.10,.106,wall,0,a);
        if(j%2===0)f.box(...radial(r*.957,y*.33),r*.11,y*.095,.095,voidInk,0,a);}
      cylinder(f,x,z,y-.12,y+.09,r*1.074,r*1.07,weathered);
      cylinder(f,x,z,y+.09,y+.58,r*1.05,.19,0xa4a095);
      f.egg(x,y+.96,z,.65,.99,.65,0xb49a5c);f.rod([x,y+1.15,z],[x,y+1.42,z],.12,0xa18353,.058);
    }return;
  }
  if(k==="battlement"){
    const portugal=c==="PT";
    if(portugal){const bow=[[-.46,.48],[.46,.48],[.46,-.19],[.19,-.47],[0,-.53],[-.19,-.47],[-.46,-.19]].map(([a,b])=>[a*w,b*d]);
      f.slab(bow,0,h*.37,stone);f.slab(bow.map(([x,z])=>[x*1.016,z*1.016]),h*.365,.47,cream);
      for(const s of sides)for(let j=0;j<5;j++)f.box(s*w*.461,h*.245,d*(-.14+j*.126),.10,h*.067,d*.045,0x55564f);
    }else f.box(0,h*.19,0,w*.91,h*.38,d*.90,stone);
    const upper=portugal?h*.88:h*.52,ww=portugal?w*.43:w*.73,dd=portugal?d*.52:d*.62,z=portugal?d*.13:d*.04;
    f.box(0,upper*.50,z,ww,upper,dd,stone);
    for(let j=0;j<(portugal?3:1);j++){const yy=h*(.45+j*.17);f.box(0,yy,z,ww*1.04,.32,dd*1.035,cream);
      for(let i=-1;i<=1;i++)opening(f,i*ww*.24,yy-.06*h,z-dd*.506,ww*.13,h*.095,0,true);}
    const positions=portugal?[[-.42,-.38],[.42,-.38],[-.42,.38],[.42,.38]]:[[-.36,-.23],[0,.32],[.36,-.23]];
    for(const [a,b] of positions){const x=a*w,zz=b*d,ht=portugal?h*.44:h*.77,rr=w*(portugal?.065:.102);
      cylinder(f,x,zz,0,ht,rr,rr,stone);cylinder(f,x,zz,ht,ht+h*.125,rr*1.1,.13,portugal?cream:slate);
      if(!portugal)f.egg(x,ht+h*.134,zz,.61,.87,.61,0xb79854);}
    if(portugal){
      const zz=z-dd*.56,y=h*.55;
      f.box(0,y,zz,ww*.83,.52,dd*.19,cream);
      f.box(0,y+h*.159,zz,ww*.83,.49,dd*.19,cream);
      for(const a of [-.36,-.18,0,.18,.36]){
        cylinder(f,a*ww,zz-dd*.082,y,y+h*.144,.19,.17,cream);
        f.box(a*ww,y+h*.135,zz-dd*.082,.64,.36,.54,cream);}
      for(const a of [-.27,-.09,.09,.27])f.box(a*ww,y+h*.045,zz-dd*.087,.14,h*.088,.14,cream);
    }
    if(portugal)for(const s of sides)for(const t of sides){
      const x=s*ww*.494,zz=z+t*dd*.49;
      cylinder(f,x,zz,h*.69,h*.765,w*.037,w*.052,cream);cylinder(f,x,zz,h*.765,h*.903,w*.052,w*.052,stone);
      f.egg(x,h*.918,zz,w*.105,h*.082,w*.105,cream);
      cylinder(f,x,zz,h*.941,h*.976,w*.013,.025,cream);}
    for(const s of sides)for(let j=0;j<8;j++)f.box(w*(-.42+j*.12),h*.41,s*d*.432,w*.065,h*.085,.34,cream);return;}
  if(k==="granary"){const y=h*.29;
    for(const s of sides)for(const z of [-.35,0,.35]){cylinder(f,s*w*.32,d*z,0,y,w*.08,w*.07,granite);cylinder(f,s*w*.32,d*z,y,y+h*.057,w*.135,w*.15,granite);}
    f.box(0,h*.53,0,w*.90,h*.36,d*.94,c==="PT"?granite:wood);
    for(const s of sides)for(let j=0;j<16;j++)f.box(s*w*.454,h*.54,d*(-.43+j*.057),.05,h*.28,.073,0x514c44);
    gable(f,0,0,w,d,h*.72,h*.23,c==="ES"?slate:granite,stone);return;}
  if(c==="FI"){
    const span=17,width=7,eave=5.48,rise=4.55,wood=0x69503f,shingle=0x746d64;
    const addArm=angle=>{
      const first=f.parts.length;
      block(f,0,0,width,span,eave,rise,wood,shingle);
      for(const s of sides){
        for(let j=1;j<21;j++){
          const y=j*eave/21;f.box(0,y,s*span*.50,width+.07,.065,.080,0x564438);
          for(const dir of sides)f.box(s*width*.50,y,dir*(width+span)*.25,.065,.065,(span-width)*.49,0x564438);}
        for(const dir of sides){const x=s*(width*.5+.075),z=dir*(width+span)*.25;
          opening(f,x,3.13,z,1.01,2.04,-s*Math.PI/2);
          for(let v=-1;v<=1;v++)f.box(x+s*.17,3.13+v*.53,z,.03,.054,1.01,0x9a8e73);}
        for(let j=0;j<13;j++){
          const t=(j+.5)/13,xx=s*(width*.5*t+.08),y=eave+rise*(1-t)+.13;
          for(const dir of sides)f.box(xx,y,dir*(width+span)*.25,.062,.056,(span-width)*.50,0x655f57);}
      }
      for(const g of f.parts.slice(first))g.rotateY(angle);
    };
    addArm(0);addArm(Math.PI/2);
    for(const s of sides)for(const p of [-1,1])opening(f,s*(span*.50+.039),3.12,p*1.48,1.16,2.24,-s*Math.PI/2);
    block(f,0,-10.18,3.25,4.05,3.09,1.47,wood,shingle);
    block(f,0,9.65,2.66,2.8,2.94,1.32,wood,shingle);
    block(f,0,12.44,4.53,3.36,3.78,2.25,wood,shingle);
    const start=f.parts.length;finnishBelfry(f,20,20,18.2);
    for(const g of f.parts.slice(start))g.translate(0,0,.68);
    // Three small gables at the choir window retain the characteristic triple-arched head.
    for(let i=-1;i<=1;i++)opening(f,i*.70,3.98,span*.50+.042,.53,1.43,Math.PI,true);
    f.rod([0,eave+rise,0],[0,eave+rise+.55,0],.065,0x4c4c42);
    return;
  }
  const body=c==="SE"?0x904e3e:0x715944,roof=c==="SE"?0x964f3f:slate;
  block(f,0,0,w*.49,d*.96,h*.35,h*.32,body,roof);
  const start=f.parts.length;block(f,0,0,d*.47,w*.94,h*.35,h*.32,body,roof);
  for(const g of f.parts.slice(start))g.rotateY(Math.PI/2);
  cylinder(f,0,0,h*.58,h*.78,w*.094,w*.083,body);cylinder(f,0,0,h*.78,h*.97,w*.125,.03,roof);
  for(const s of sides){for(const x of [-.15,0,.15])opening(f,w*x,h*.20,s*d*.487,w*.076,h*.12,s<0?0:Math.PI);}
}
function house(f,r){
  const {country:c,recipe:k,size:[w,d,h]}=r,wooden=["barn","log","striped","boathouse"].includes(k),industrial=["shed","depot","hall"].includes(k);
  const wall=k==="striped"?0xb9684e:k==="thatch"?cream:wooden?({SE:0x954f42,FI:0x8c6953,NL:0x4c7364,DK:cream}[c]??walls[c]):walls[c],
    roof=c==="ES"||c==="PT"?0x9e5a41:k==="thatch"?0xb39868:slate;
  if(k==="saw"){f.box(0,h*.30,0,w,h*.60,d,wall);for(let i=0;i<4;i++){
    const a=w*(i/4-.5),b=a+w*.25;crossSection(f,[[a,h*.60],[a,h*.94],[b,h*.60]],0,0,d,wall);
    panel(f,[[a,h*.94,-d*.51],[a,h*.94,d*.51],[b,h*.60,d*.51],[b,h*.60,-d*.51]],slate);
    for(let j=0;j<7;j++)f.box(a-.05,h*.79,d*((j+.5)/7-.5),.11,h*.21,d*.122,glass);}
    for(const x of [-.31,0,.31])gate(f,w*x,-d*.505,w*.24,h*.44,true);return;}
  const high=k==="steps"||k==="terrace"||k==="striped",eave=h*(high?.68:industrial?.74:.59),width=k==="lock"?w*.67:w,depth=k==="lock"?d*.76:d;
  block(f,0,0,width,depth,eave,h-eave,wall,roof);f.box(0,.21,0,width*1.012,.42,depth*1.013,granite);
  if(k==="steps")for(let j=0;j<7;j++){const wid=width*(1-j/7.5);f.box(0,eave+(h-eave)*(j+.5)/7,-depth*.51,wid,(h-eave)/7,.32,wall);
    f.box(0,eave+(h-eave)*(j+1)/7,-depth*.515,wid+.2,.13,.45,cream);}
  if(k==="striped")for(let j=0;j<10;j++){const x=w*((j+.5)/10-.5),ht=eave+(h-eave)*(1-2*Math.abs(x)/w);
    f.box(x,ht*.50,-depth*.507,w*.046,ht,.064,cream);}
  if(wooden){for(const s of sides)for(let j=0;j<16;j++)f.box(s*width*.503,eave*.5,depth*(j/16-.467),.066,eave,.068,k==="log"?wall:wood);
    if(c==="DK")for(const s of sides)for(let j=0;j<4;j++){const z=depth*(j/4-.36);f.box(s*width*.51,eave*.50,z,.13,eave*1.18,.16,wood,s*.49);}}
  if(industrial||k==="boathouse"||k==="barn"){
    const count=k==="depot"||k==="hall"?3:k==="shed"?2:1;for(let i=0;i<count;i++)gate(f,width*((i+.5)/count-.5)*.90,-depth*.506,width*.80/count,eave*.81,industrial);
    if(k==="boathouse")for(let j=0;j<8;j++)f.box(0,.12,-depth*(.49+j*.018),width*.65,.20,depth*.017,wood);
  }else{for(const x of [-.32,.28])opening(f,width*x,eave*.49,-depth*.509,width*.145,eave*.29);
    gate(f,0,-depth*.510,width*.16,eave*.51);if(high)opening(f,0,eave*.83,-depth*.509,width*.14,eave*.20);}
  for(const s of sides)for(let j=0;j<(industrial?6:3);j++)opening(f,s*width*.505,eave*(industrial?.68:.55),depth*((j+.5)/(industrial?6:3)-.5),Math.min(2.2,d*.11),eave*.25,-s*Math.PI/2);
  if(k==="thatch")seam(f,[[0,h,-d*.505],[0,h,d*.505]],w*.045,0x9c825a);
  if(k==="lock"){for(let j=0;j<14;j++)f.box(w*.42,.19,d*(j/14-.48),w*.23,.26,d*.069,wood);
    for(let i=0;i<6;i++)f.rod([w*.51,.28,d*(i/5-.48)],[w*.51,1.37,d*(i/5-.48)],.062,cream);
    f.rod([w*.51,1.37,-d*.48],[w*.51,1.37,d*.52],.061,cream);}
}
export function architecture(f,r){
  if(["light","lightwing","round","belfry","mushroom","squarelight"].includes(r.recipe))return tower(f,r);
  if(r.recipe==="windcap")return mill(f,r);
  if(["atom","granary","crosschurch","battlement","stonehut"].includes(r.recipe))return monument(f,r);
  return house(f,r);
}
