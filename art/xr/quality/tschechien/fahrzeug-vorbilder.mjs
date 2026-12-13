import {chassis,cab,lamps} from "../bundeswehr/land.mjs";
import {panelBody,canvasBody} from "../bundesheer/land-aussendetails.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {tracked,wheeled,green} from "./land.mjs";
import {dutchTint} from "../laenderausbau/west45-nl-lucht.mjs";
const sides=[-1,1],rim=0x495145,steel=0x787e70;
function tatra(f,{size:[w,l,h]}){
  const axles=[-3.45,-1.30,1.71,3.16].map(z=>z/l);
  chassis(f,w,l,.575,axles);const z0=-l*.484,z1=-l*.146;
  cab(f,w*.949,z0,z1,.92,2.88,.36,green);
  for(const s of sides){
    const x=s*w*.486;
    f.box(x,2.41,-3.02,.069,.85,.16,green);
    seam(f,[[x,1.3,-3.03],[x,2.86,-3.03]],.022,rim);
    for(const z of [-3.26,-1.79])f.box(x,1.94,z,.083,.063,.19,rim);
    f.box(s*w*.45,1.22,-2.92,.22,.095,1.9,steel);}
  f.box(0,1.52,z0-.03,w*.68,.42,.14,rim);lamps(f,w,1.56,z0-.103);
  f.box(0,1.46,1.64,w*.97,.16,l*.62,rim);
  for(const s of sides){f.box(s*w*.455,1.72,1.67,.10,.49,l*.60,green);}
  canvasBody(f,w,l,h,1.46);
  f.box(0,1.59,l*.474,w*.93,.76,.12,green);
  for(const s of sides)f.box(s*w*.42,1.58,l*.483,.12,.63,.07,steel);
}
function praga(f,w,l){
  const z=-l*.33;
  for(const s of sides){
    const points=Array.from({length:10},(_,i)=>{const a=Math.PI*(.06+.88*i/9);return [.49+.59*Math.sin(a),z-.64*Math.cos(a)];});
    for(let j=1;j<points.length;j++){
      const [a,b]=points.slice(j-1,j+1);
      panel(f,[[s*w*.30,...a],[s*w*.49,...a],[s*w*.49,...b],[s*w*.30,...b]],green);}
    const x=s*w*.339,zz=-l*.472;f.rod([x,1.13,zz+.12],[x,1.13,zz],.145,rim);
    f.rod([x,1.13,zz],[x,1.13,zz-.032],.109,"cream");
  }
  f.box(0,1.30,-l*.483,w*.49,.42,.06,0x3f473b);
  for(let i=-5;i<=5;i++)f.box(i*.095,1.3,-l*.49,.026,.38,.033,steel);
}
export function landModel(f,row){
  const {id,size:[w,l,h]}=row;
  if(id==="t815")return tatra(f,row);
  const bodySize=id==="iveco"?[w,l,2.20]:row.size;
  (row.category==="Kettenfahrzeuge"?tracked:wheeled)(f,{...row,size:bodySize,catalogueProfile:true});
  if(id==="praga")return praga(f,w,l);
  if(id==="t72")for(const s of sides)for(let i=0;i<3;i++){
    const a=.28+i*.34;
    f.box(s*1.33*Math.sin(a),2.04,-1.31*Math.cos(a),.43,.44,.63,green,-.22,-s*a);
    f.box(s*1.39*Math.sin(a),2.19,-1.41*Math.cos(a),.37,.16,.51,steel,-.23,-s*a);}
  if(id==="leo")for(const s of sides){
    for(let i=0;i<3;i++)f.box(s*1.44,2.22,.49+i*.54,.28,.51,.49,green);
    seam(f,[[s*1.48,2.43,.31],[s*1.59,2.44,1.75],[s*1.35,2.42,2.10]],.043,rim);}
  if(id==="bvp")for(const s of sides)
    seam(f,[[s*w*.43,1.16,-3.01],[s*w*.43,1.50,-1.38],[s*w*.43,1.62,.18]],.056,steel);
  if(id==="pandur"){
    const v=[[-1.19,1.33,-3.36],[1.19,1.33,-3.36],[1.10,2.54,-3.79],[-1.10,2.54,-3.79]];
    panel(f,v,rim);seam(f,[...v,v[0]],.054,green);
    for(const s of sides)f.rod([s*.96,1.85,-2.69],[s*.89,2.31,-3.64],.052,steel);
  }
  if(id==="kovs")for(const s of sides){
    for(const z of [.65,1.63,2.45])f.box(s*1.185,2.32,z,.215,.50,.66,green,-.04);
    f.box(s*.72,2.84,1.50,.33,.24,.63,rim);}
  if(id==="kovs"){
    const x=-.59,z=.72;
    f.rod([x,2.69,z],[x,2.84,z],.355,steel,.28);
    for(const [y,r] of [[2.85,.25],[2.97,.27],[3.08,.30],[3.20,.33],[3.31,.29],[3.42,.255]]){
      const ring=Array.from({length:13},(_,k)=>[x+r*Math.cos(k*Math.PI/6),y,z+r*Math.sin(k*Math.PI/6)]);
      seam(f,ring,.022,rim);}
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      f.rod([x+.25*Math.cos(a),2.85,z+.25*Math.sin(a)],[x+.28*Math.cos(a),3.42,z+.28*Math.sin(a)],.023,green);}
    f.box(x,3.61,z,.13,.44,.15,rim);f.box(x,3.50,z,.35,.085,.13,green);
    f.box(.55,2.94,1.94,.67,.51,1.00,green);
  }
  if(id==="dana")for(const s of sides){
    f.box(s*.77,2.36,-3.83,.97,.25,.101,green,.24);
    f.box(s*.77,2.32,-3.911,.51,.079,.035,rim,.24);
    f.box(s*.77,1.64,-4.0,.87,.34,.10,green,.24);}
  if(id==="hilux"){
    const a=l*.134,b=l*.468;
    panelBody(f,w*.84,a,b,1.12,1.79,1.74,.11,.13,green);
    f.box(0,1.78,(a+b)/2,w*.80,.068,b-a-.16,rim);
    for(const s of sides){f.box(s*w*.423,1.45,(a+b)/2,.038,.33,b-a-.38,0x727b66);
      seam(f,[[s*w*.405,.81,-l*.473],[s*w*.335,1.16,-l*.484],[0,1.11,-l*.493]],.035,rim);}
    f.box(0,1.46,b-.039,w*.68,.32,.04,"glass",-.12);
    const nose=-l*.482;
    panel(f,[[-.57,1.14,nose],[.57,1.14,nose],[.47,.831,nose-.052],[-.47,.831,nose-.052]],0x343b39);
    for(const y of [.889,1.038])f.box(0,y,nose-.055,.92,.033,.046,0x788078);
    for(const s of sides){
      panel(f,[[s*.45,1.10,nose-.025],[s*.80,1.19,nose+.074],[s*.85,1.13,nose+.21],[s*.74,1.02,nose+.085],[s*.49,1.02,nose-.033]],0xd6d7c5);
      const z=-l*.318;
      for(let j=0;j<7;j++){const a=.17+j*Math.PI*.126,b=a+Math.PI*.126;
        const arch=(ang,dx)=>[s*(w*.457+dx),.37+.477*Math.sin(ang),z-.52*Math.cos(ang)];
        panel(f,[arch(a,-.123),arch(a,.028),arch(b,.028),arch(b,-.123)],green);}
    }
  }
  if(id==="iveco")for(const s of sides){
    const x=s*w*.434,z=-l*.48;
    seam(f,[[x*.66,.60,z],[x,.69,z],[x,1.19,z],[x*.83,1.24,z],[x*.70,1.15,z],[x*.70,.65,z]],.04,steel);
    for(const y of [.80,1.04])f.rod([0,y,z],[x,y,z],.026,steel);
    f.box(s*w*.36,1.14,-l*.31,.21,.17,.70,green,-.08);}
  if(id==="iveco"){
    const x=w*.418;
    seam(f,[[x,1.15,-l*.292],[x,1.34,-l*.268],[x,1.40,-l*.228],[x,2.08,-l*.218],[x,2.14,-l*.19]],.079,0x515452);
    for(const s of sides){
      for(let i=0;i<4;i++)f.rod([s*(.63+i*.06),.73,-l*.482],[s*(.63+i*.06),1.14,-l*.482],.008,steel);
      f.box(s*.61,1.70,-l*.028,.041,.53,.095,green);}
    dutchTint(f,{[green]:0xc0b097,[rim]:0x89816e,[steel]:0x69685e});
    // The display silhouette uses solid external volumes in the photographed pose.
    const z=-.13;
    f.rod([0,2.12,z],[0,2.21,z],.33,0x61605a);
    f.rod([0,2.20,z],[0,2.32,z],.255,0xb5a486,.203);
    for(const s of sides){
      panelBody(f,.12,z-.15,z+.27,2.27,2.77,2.69,.07,.11,0xc3af8a);
      f.parts.at(-1).translate(s*.212,0,0);}
    f.box(0,2.70,z+.017,.38,.21,.57,0x544f44);
    f.egg(-.20,2.70,z-.18,.31,.24,.28,0xb9a277);
    f.rod([0,2.735,z-.20],[0,2.735,z-.93],.031,0x4a4943);
  }
}

