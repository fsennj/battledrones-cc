import {panel} from "../bundesheer/modelloberflaechen.mjs";

const white=0xe6e8e4, silver=0x9ca5a7, glass=0x475b62, blue=0x238da9;
const rubber=0x2d3536, olive=0x384337, brown=0x746044, sides=[-1,1];

// Cross sections and paint share the same coordinates, including curved cockpit panes.
function shell(f,sections,shade) {
  function sample(z) {
    const i=sections.findIndex(r=>r[0]>=z), a=sections[Math.max(0,i-1)], b=sections[i];
    const t=a===b?0:(z-a[0])/(b[0]-a[0]);
    return a.map((v,k)=>v+(b[k]-v)*t);
  }
  function at(z,a,offset=0) {
    const [,w,y,h]=sample(z);
    return [(w+offset)*Math.sin(a),y+(h+offset)*Math.cos(a),z];
  }
  const n=24;
  for(let k=1;k<sections.length;k++) {
    const a=sections[k-1][0],b=sections[k][0];
    for(let i=0;i<n;i++) {
      const t=i*2*Math.PI/n,u=(i+1)*2*Math.PI/n;
      panel(f,[at(a,t),at(b,t),at(b,u),at(a,u)],shade((a+b)/2,Math.cos((t+u)/2)));
    }
  }
  for(const z of [sections[0][0],sections.at(-1)[0]])panel(f,Array.from({length:n},(_,i)=>at(z,i*2*Math.PI/n)),shade(z,0));
  return {at,side(s,z,y,offset=.014){
    const [,w,cy,h]=sample(z),dy=(y-cy)/h;
    return [s*(w*Math.sqrt(Math.max(.003,1-dy*dy))+offset),y,z];
  }};
}

// Airfoils retain a rounded leading edge and a much thinner trailing edge.
function wing(f,stations,colour) {
  for(const s of sides) {
    const ring=([x,y,front,rear,t])=>[[s*x,y,front],[s*x,y+t*.65,front+(rear-front)*.20],[s*x,y+t*.44,front+(rear-front)*.53],[s*x,y,rear],[s*x,y-t*.36,front+(rear-front)*.30]];
    const rings=stations.map(ring);
    for(let k=1;k<rings.length;k++)for(let j=0;j<5;j++){
      const n=(j+1)%5;
      panel(f,[rings[k-1][j],rings[k][j],rings[k][n],rings[k-1][n]],typeof colour==="function"?colour(k):colour);
    }
    panel(f,rings.at(-1),typeof colour==="function"?colour(rings.length-1):colour);
  }
}
function fin(f,stations){
  for(const s of sides)for(let k=1;k<stations.length;k++){
    const [y,a,b,w]=stations[k-1], [top,c,d,v,colour]=stations[k];
    panel(f,[[s*w,y,a],[s*w,y,b],[s*v,top,d],[s*v,top,c]],colour);
    panel(f,[[0,y,a],[s*w,y,a],[s*v,top,c],[0,top,c]],colour);
    panel(f,[[0,y,b],[s*w,y,b],[s*v,top,d],[0,top,d]],colour);
  }
}
function wheel(f,x,y,z,r,thick){
  f.rod([x-thick/2,y,z],[x+thick/2,y,z],r,rubber);
  for(const s of sides)f.rod([x,y,z],[x+s*(thick/2+.009),y,z],r*.49,silver);
}

const glyphs={L:["03 00 20"],U:["03 00 20 23"],X:["03 20","00 23"],A:["00 13 20","01 21"],I:["10 13"],R:["00 03 23 22 02","12 20"],F:["00 03 23","02 22"],C:["23 03 00 20"],G:["23 03 00 20 21 11"],N:["00 03 20 23"],"-":["01 21"]};
function marking(f,body,text,s,z,y,h,colour){
  const pitch=h*.78;
  for(const [i,ch] of [...text].entries())for(const line of glyphs[ch]??[]){
    const pts=line.split(" ").map(p=>[(i-text.length/2)*pitch+Number(p[0])*h*.28,Number(p[1])*h/3]);
    for(let j=1;j<pts.length;j++){
      const [a,b]=pts[j-1],[c,d]=pts[j],len=Math.hypot(c-a,d-b),u=(b-d)*h*.047/len,v=(c-a)*h*.047/len;
      panel(f,[[a+u,b+v],[c+u,d+v],[c-u,d-v],[a-u,b-v]].map(([x,t])=>body.side(s,z-s*x,y+t,.023)),colour);
    }
  }
}
function disc(f,body,s,z,y,r,colour,offset){
  panel(f,Array.from({length:24},(_,i)=>body.side(s,z+r*Math.cos(i*Math.PI/12),y+r*Math.sin(i*Math.PI/12),offset)),colour);
}
function grob(f){
  const body=shell(f,[[-4.1,.035,.68,.045],[-3.92,.17,.68,.18],[-3.55,.29,.68,.29],[-3.24,.34,.70,.41],[-2.92,.355,.72,.48],[-2.46,.355,.73,.49],[-2.34,.355,.73,.49],[-2.25,.354,.73,.49],[-1.88,.354,.75,.49],[-1.47,.35,.76,.44],[-1.16,.33,.79,.38],[-.65,.32,.80,.36],[.10,.28,.81,.31],[1.10,.16,.77,.17],[2.5,.096,.73,.099],[3.92,.071,.73,.084],[4.09,.025,.75,.05]],
    (z,t)=>z< -3.60?0x2b5485:z> -3.55&&z< -1.32&&!(z> -2.35&&z< -2.25)&&t>.15?glass:white);
  wing(f,[[.20,.77,-.97,.41,.13],[4.7,.88,-.80,.25,.085],[7.2,1.00,-.56,.18,.061],[8.65,1.07,-.29,.19,.035],[9,1.085,-.19,.095,.023]],k=>k===4?0x355d87:white);
  fin(f,[[.71,2.77,4.07,.062],[.83,2.80,4.08,.06,white],[1.52,3.18,4.05,.034,white]]);
  wing(f,[[.01,1.525,3.12,3.89,.062],[1.53,1.53,3.32,3.80,.025]],white);
  wheel(f,0,.24,-.80,.24,.14);wheel(f,0,.25,-2.62,.105,.09);
  for(const s of sides)marking(f,body,"LX-UCL",s,1.32,.725,.12,0x26373e);
}
function piper(f){
  const body=shell(f,[[-3.23,.27,.87,.27],[-3.01,.36,.91,.34],[-2.23,.39,1.00,.38],[-1.73,.41,1.03,.43],[-1.25,.405,1.08,.49],[-.17,.36,1.10,.44],[.77,.29,1.00,.32],[1.68,.207,.83,.225],[2.65,.11,.63,.14],[3.35,.043,.51,.073]],(z,t)=>Math.sin(z*3+t*2)>.28?brown:olive);
  // Long straight roof over an angular tandem cabin, with cross braces visible through the glazing.
  for(const s of sides){
    const cabin=[[-1.82,1.36,.383],[-1.36,1.92,.355],[-.23,1.81,.332],[.60,1.48,.287],[.48,1.26,.306],[-1.25,1.26,.407]];
    const p=([z,y,x])=>[s*x,y,z];
    panel(f,cabin.map(p),glass);
    for(let i=0;i<cabin.length;i++)f.rod(p(cabin[i]),p(cabin[(i+1)%cabin.length]),.023,olive);
    f.rod(p([-1.07,1.27,.41]),p([-.97,1.90,.355]),.020,olive);
    f.rod(p([-.18,1.30,.35]),p([-.25,1.82,.335]),.022,olive);
    f.rod([s*.31,.91,-1.34],[s*3.23,1.89,-1.40],.025,olive);
    f.rod([s*.31,.91,-1.34],[s*3.23,1.87,-.25],.025,olive);
    f.rod([s*.26,.84,-1.74],[s*.76,.235,-1.85],.042,olive);
    f.rod([s*.33,.78,-.79],[s*.76,.235,-1.85],.028,olive);
    wheel(f,s*.76,.235,-1.85,.235,.14);
    disc(f,body,s,.35,1.0,.185,0x4d83a0,.020);disc(f,body,s,.35,1.0,.142,white,.025);
    panel(f,[[.32,1.095],[.37,1.04],[.435,1.055],[.41,.99],[.44,.95],[.34,.97],[.29,.925],[.29,.99],[.245,1.03],[.32,1.02]].map(([z,y])=>body.side(s,z,y,.033)),0xac4937);
    marking(f,body,"LX-FAA",s,1.44,.80,.245,0xd8c56d);
  }
  panel(f,[[-.38,1.37,-1.83],[.38,1.37,-1.83],[.355,1.92,-1.36],[-.355,1.92,-1.36]],glass);
  wing(f,[[0,1.91,-1.64,.01,.15],[3.67,1.87,-1.61,.045,.147],[4.82,1.86,-1.56,.025,.125],[5.16,1.855,-1.44,-.09,.09],[5.365,1.85,-1.12,-.40,.061]],k=>k===2?brown:olive);
  wing(f,[[.018,.62,2.14,3.37,.072],[1.20,.67,2.36,3.34,.048],[1.59,.66,2.75,3.13,.027]],olive);
  fin(f,[[.51,2.47,3.43,.052],[.96,2.59,3.42,.045,olive],[1.19,2.76,3.34,.028,brown],[1.30,2.91,3.24,.019,olive],[1.325,2.97,3.14,.013,olive]]);
  for(const s of sides)for(const [i,c] of [0xa33e35,white,0x54859a].entries()){
    const x=s*.05,z=2.86+i*.051;panel(f,[[x,.85,z],[x,.98,z+.13],[x,.98,z+.19],[x,.85,z+.06]],c);
  }
  wheel(f,0,.09,3.05,.09,.07);f.rod([0,.52,2.77],[0,.09,3.05],.022,olive);
  f.egg(0,.92,-3.285,.23,.23,.22,0x4c554d);
  for(const s of sides)panel(f,[[0,.92,-3.39],[s*.47,.92+s*.64,-3.40],[s*.43,.92+s*.69,-3.43],[s*.025,.92+s*.24,-3.40]],rubber);
}

function airliner(f,{id,size:[w,l,h]}){
  const jet=id==="luxair-boeing-737-800",r=jet?1.88:1.35,axis=jet?3.48:2.39;
  const rings=[[-.50,.022,-.12,.032],[-.487,.34,-.15,.36],[-.457,.67,-.12,.61],[-.433,.83,-.06,.77],[-.395,.98,0,.98],[-.34,1,0,1],[.20,1,0,1],[.26,.97,.05,.95],[.34,.83,.21,.76],[.41,.56,.45,.51],[.47,.26,.60,.25],[.5,.035,.68,.052]];
  const body=shell(f,rings.map(([z,b,dy,rh])=>[z*l,b*r,axis+dy*r,rh*r]),(z,t)=>!jet&&z/l>.25&&t>1.18-(z/l-.25)*6?blue:t<-.66?0xd4d8d6:white);
  for(const s of sides){
    const patch=(pts,col)=>panel(f,pts.map(([z,angle])=>body.at(z*l,s*angle,.026)),col);
    patch([[-.463,.13],[-.455,.71],[-.425,.84],[-.436,.16]],glass);
    patch([[-.454,.74],[-.448,1.08],[-.416,1.12],[-.422,.88]],glass);
    patch([[-.444,1.10],[-.429,1.29],[-.406,1.20],[-.413,1.10]],glass);
    const count=jet?38:22,cy=axis+r*.17,windowH=jet?.355:.365,windowW=jet?.244:.31;
    for(let i=0;i<count;i++){
      const z=l*(-.331+i*.577/(count-1));
      if(jet&&i===18||!jet&&i===19)continue;
      panel(f,Array.from({length:10},(_,k)=>body.side(s,z+windowW*.5*Math.cos(k*Math.PI/5),cy+windowH*.5*Math.sin(k*Math.PI/5))),glass);
    }
    for(const zc of [-.365,.277]){
      const z=zc*l,top=axis+r*.55,bottom=axis-r*.60,breadth=jet?.78:.72;
      const corners=[[-.5,bottom+.10],[-.5,top-.12],[-.37,top],[.35,top],[.50,top-.12],[.50,bottom+.10],[.38,bottom],[-.37,bottom],[-.5,bottom+.10]];
      for(let j=1;j<corners.length;j++){
        const point=([a,b])=>body.side(s,z+a*breadth,b,.017);
        f.rod(point(corners[j-1]),point(corners[j]),.016,0x939d9e);
      }
    }
    marking(f,body,"LUXAIR",s,-l*.250,axis+(jet?.69:-.56),jet?.62:.52,jet?0x3e7789:0x398b9e);
    if(!jet)marking(f,body,"LX-LGN",s,l*.301,axis+.16,.178,0x52636c);
  }
  if(jet){
    wing(f,[[.8,2.50,-3.84,4.59,.77],[4.3,2.62,-2.62,4.53,.61],[8.2,2.92,-.42,4.65,.43],[17.25,3.98,5.51,6.91,.145],[17.62,4.13,5.76,6.93,.105]],0xc5cacc);
    for(const s of sides){
      panel(f,[[s*17.53,4.02,5.77],[s*17.62,4.11,6.91],[s*w*.498,6.17,7.44],[s*w*.50,6.22,7.02]],0xa6b8bf);
      const x=s*5.45,y=1.86,z=-2.63;
      f.egg(x,y,z,2.06,1.92,4.12,0xd3d9d9);
      f.rod([x,y,z-1.42],[x,y,z-1.63],.88,0xb6bdbd);
      f.rod([x,y,z-1.63],[x,y,z-1.67],.747,0x404c50);
      f.egg(x,y,z-1.71,.30,.30,.12,silver);
      f.box(x,2.72,z+.55,.39,1.0,2.37,0x9ca6a8);
    }
    wing(f,[[.04,4.15,13.07,17.92,.34],[7.09,4.74,16.98,18.75,.12]],0xcdd1d0);
    fin(f,[[4.21,9.20,18.73,.26],[5.60,11.27,18.74,.22,0x466c90],[8.80,13.92,18.26,.15,0x476d91],[10.61,15.10,18.01,.105,white],[12.52,16.36,17.75,.073,0xa84850]]);
  }else{
    wing(f,[[.25,3.66,-2.21,1.73,.50],[4.99,3.74,-2.02,1.49,.38],[9.92,3.87,-1.59,1.29,.21],[14.21,4.10,-.62,.94,.085]],white);
    for(const s of sides){
      const x=s*5.02,y=3.12,z=-2.73;
      f.egg(x,y,-.47,1.33,1.61,6.54,white);
      f.egg(x,y,-2.95,.87,.87,1.4,0xd1d7d4);
      f.rod([x,y,z-.88],[x,y,z-.55],.32,0x454e52);
      const radius=2.045;
      for(let j=0;j<6;j++){
        const a=j*Math.PI/3+.14,dx=Math.sin(a),dy=Math.cos(a);
        const p=(length,offset,depth)=>[x+dx*length+dy*offset,y+dy*length-dx*offset,z-.85+depth];
        panel(f,[p(.21,-.055,0),p(.93,-.105,0),p(radius,-.04,.04),p(radius,.079,.04),p(1.09,.152,0),p(.25,.07,0)],rubber);
        panel(f,[p(radius-.088,-.049,.030),p(radius,-.04,.034),p(radius,.079,.034),p(radius-.088,.085,.030)],0xc9c9b9);
      }
    }
    fin(f,[[3.10,7.94,15.75,.17],[4.32,9.95,15.78,.14,blue],[5.93,11.11,15.49,.11,blue],[7.12,12.01,15.29,.085,white],[8.33,12.93,15.02,.06,0xa43d47]]);
    wing(f,[[0,8.22,12.82,15.25,.25],[4.54,8.24,13.70,15.19,.077]],0xe3e6e3);
  }
  const mainX=jet?2.89:5.02,mainY=jet?.58:.57,mainZ=l*(jet?.053:.015);
  for(const s of sides){
    f.rod([s*mainX,jet?2.3:2.93,mainZ+.11],[s*mainX,mainY,mainZ],jet?.102:.095,silver);
    for(const d of sides)wheel(f,s*mainX+d*.185,mainY,mainZ,mainY,.23);
  }
  const noseZ=l*(jet?-.353:-.399);
  f.rod([0,axis-.49*r,noseZ-.09],[0,.34,noseZ],.09,silver);
  for(const s of sides)wheel(f,s*.14,.34,noseZ,.34,.16);
}
export const luxAircraftDrawings={
  useldingen:grob,
  piper,
  "luxair-dhc-8-q400":airliner,
  "luxair-boeing-737-800":airliner
};
