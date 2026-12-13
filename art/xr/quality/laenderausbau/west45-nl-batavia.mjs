import {hull,rails} from "../kroatien/jadran.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const wood=0x79573e,canvas=0xc1b391,sides=[-1,1];
export function museumBatavia(f,{size:[w,l,h]}){
  const free=.13*h,body=l*.823;const rs=hull(f,w,body,free);for(const s of sides)rails(f,rs.map(rr=>rr[s<0?0:1]),.65,.048);
  for(let j=1;j<rs.length;j++)for(let k=1;k<=5;k++){const a=rs[j-1],b=rs[j],p=k%6,q=(k+1)%6;
    const pts=[a[p],a[q],b[q],b[p]].map(([x,y,z])=>[x*1.003,y,z]);panel(f,pts,k===3?0x514c42:0x715341);}
  const quarters=[[.062,.46,.115,.16],[.176,.463,.117,.189],[.282,.46,.115,.220],[.407,.39,.119,.25]];
  for(const s of sides)for(let k=1;k<quarters.length;k++){
    const pt=([z,r,low,hi],top)=>[s*r*w,h*(top?hi:low),l*z],a=quarters[k-1],b=quarters[k];
    panel(f,[pt(a,false),pt(b,false),pt(b,true),pt(a,true)],0x6a7a64);seam(f,[pt(a,true),pt(b,true)],.089,0xc49e56);
    const cap=z=>[z[0],z[1],z[2]+.008,z[3]-.017];seam(f,[pt(cap(a),false),pt(cap(b),false)],.075,0xb55240);}
  for(let k=1;k<quarters.length;k++){
    const a=quarters[k-1],b=quarters[k];
    const point=(r,side)=>[side*r[1]*w,r[3]*h-.09,r[0]*l];
    panel(f,[point(a,-1),point(a,1),point(b,1),point(b,-1)],0x97714c);
  }
  const flank=[[-.37,.244,.103],[-.29,.386,.108],[-.19,.47,.111],[.0,.496,.113],[.18,.484,.119],[.29,.459,.128],[.397,.425,.147]];
  for(const side of sides)for(const [level,ink] of [[.011,0xd8aa55],[-.013,0xbc5d41]]){
    seam(f,flank.map(([z,x,y])=>[side*(x*w+.085),(y+level)*h,z*l]),.114,ink);
  }
  for(const side of sides){
    const bow=[[side*w*.295,h*.144,-l*.319],[side*w*.181,h*.165,-l*.379],[side*w*.068,h*.196,-l*.431],[0,h*.249,-l*.479]];
    seam(f,bow,.157,0xc7a14e);seam(f,bow.map(([x,y,z])=>[x,y-.66,z]),.105,0xa44935);
    for(const [x,y,z] of bow.slice(0,3))f.rod([x,y-.73,z],[x,y+.06,z],.089,0xb99b59);
  }
  f.box(0,h*.178,l*.407,w*.78,h*.137,.27,0x697863);
  for(const s of sides)for(let k=1;k<quarters.length;k++){
    const a=quarters[k-1],b=quarters[k],at=(t,level,extra=0)=>{
      const z=a[0]+(b[0]-a[0])*t,x=a[1]+(b[1]-a[1])*t,y=(a[3]+(b[3]-a[3])*t)*h;
      return [s*(x*w+extra),y-level,z*l];};
    for(const [level,col] of [[.19,0xbf8e4c],[.55,0xa83f32],[1.30,0xb78a4e]])seam(f,[at(0,level,.089),at(1,level,.089)],.103,col);
    for(let i=0;i<6;i++){
      const p=at((i+.5)/6,.88,.121);f.egg(...p,.11,.42,.232,i%2?0xc2914d:0xa74736);}
  }
  for(const s of sides){
    const x=s*w*.418;f.box(x,h*.196,l*.375,w*.094,.33,l*.076,0xc39551);
    for(let j=0;j<6;j++)f.rod([x,h*.195,l*(.341+j*.0116)],[x,h*.214,l*(.341+j*.0116)],.074,0xbc924e);
    f.rod([x,h*.214,l*.341],[x,h*.214,l*.405],.089,0xa94d38);}
  for(let i=-3;i<=3;i++){f.box(i*w*.098,h*.185,l*.409,w*.073,h*.045,.12,0x4d5851);
    f.box(i*w*.098,h*.153,l*.410,w*.087,.08,.13,0xb89c61);}
  for(const s of sides)for(let j=0;j<12;j++){const z=l*(-.271+j*.055),x=w*(.48-Math.abs(j-5.4)*.0076);
    f.box(s*x,h*.104,z,.079,.437,l*.023,0x9f523f);f.box(s*(x+.045),h*.104,z,.045,.275,l*.015,0x474841);}
  f.rod([0,free*.95,-body*.402],[0,h*.306,-l*.565],.19,wood,.07);
  for(const [z,max,b] of [[-.234,.732,1],[.012,.923,1.11],[.251,.657,.8]]){
    const cy=h*.14,peak=h*max,mz=l*z;f.rod([0,cy,mz],[0,peak,mz+.26],w*.025,wood,.099);
    for(const s of sides){
      for(let i=0;i<6;i++){const p=(t)=>[s*w*.413*(1-t),cy+(peak-cy)*.77*t,mz+l*(-.044+i*.018)*(1-t)];f.rod(p(0),p(1),.031,0x4a4b43);
        if(i<5)for(let j=2;j<14;j++){const [x,y,zz]=p(j/17);f.rod([x,y,zz],[x,y,zz+l*.018*(1-j/17)],.017,0x535044);}}}
    for(const sign of sides){const x=w*.06*sign;
      f.rod([x,peak*.91,mz],[0,cy+.32,mz+l*(z<0?-.192:.155)],.052,0x575044);
      f.rod([0,peak*.75,mz],[sign*w*.42,cy+.26,mz-l*.104],.047,0x5f5646);}
    f.rod([0,peak*.717,mz],[0,peak*.739,mz],w*.070,0x8b6b4a,w*.064);
    if(z<.2){for(const [y,span] of [[.38,.48],[.61,.354],[.79,.244]]){
      const Y=cy+(peak-cy)*y;f.rod([-w*span*b,Y,mz],[w*span*b,Y,mz],.121,wood);
      for(let j=0;j<5;j++)f.egg(w*span*b*(-.78+j*.39),Y-.11,mz,.40*w*span*b,.42,.325,canvas);}}
    else f.rod([0,cy+(peak-cy)*.47,mz-.47],[0,peak*.98,mz+l*.117],.089,wood);}
}

