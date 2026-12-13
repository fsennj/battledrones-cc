import {Box3,Vector3} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {sides,wheels,dark,metal} from "./europa-klein45-form.mjs";

const white=0xe6e6dd,glazing=0x475b62,chrome=0xaeb5b2;

// Each station describes the actual sill, belt and roof. The rising nose and
// long constant-width cabin share the same continuous body skin.
export function evalia(f){
  const sections=[
    [-2.28,.61,.42,.68,.73],[-2.16,.78,.39,.79,.86],[-1.80,.86,.37,.86,1.00],
    [-1.47,.87,.35,.96,1.12],[-.76,.878,.35,1.02,1.72],[-.53,.878,.35,1.04,1.825],
    [.18,.878,.35,1.04,1.845],[1.89,.87,.36,1.05,1.83],[2.20,.84,.39,1.04,1.78],[2.28,.75,.44,1.04,1.64]];
  const loop=([z,w,b,belt,top])=>[[-w*.86,b,z],[-w,b+.13,z],[-w,belt,z],[-w*.92,top-.10,z],[-w*.79,top,z],[w*.79,top,z],[w*.92,top-.10,z],[w,belt,z],[w,b+.13,z],[w*.86,b,z]];
  const rings=sections.map(loop);
  for(let i=1;i<rings.length;i++)for(let j=0;j<10;j++)panel(f,[rings[i-1][j],rings[i][j],rings[i][(j+1)%10],rings[i-1][(j+1)%10]],white);
  for(const end of [rings[0],rings.at(-1)])panel(f,end,white);
  const at=z=>{const i=sections.findIndex(a=>a[0]>=z),r=sections[i],p=sections[i-1]||r,t=(z-p[0])/(r[0]-p[0]||1);return p.map((v,n)=>v+t*(r[n]-v));};
  const side=(s,y,z,pad=.006)=>{const [,w,,belt,top]=at(z),t=Math.max(0,Math.min(1,(y-belt)/(top-.10-belt)));return [s*(w*(1-.08*t)+pad),y,z];};
  const roof=(s,z,width)=>{const [,w,,,h]=at(z);return [s*w*width,h+.007,z];};
  const hood=(x,z,offset=.012)=>{
    const [,w,,,h]=at(z);
    const chamfer=Math.max(0,Math.min(1,(Math.abs(x)/w-.79)/.13));
    return [x,h-.10*chamfer+offset,z];
  };
  for(const s of sides){
    for(const [a,b] of [[-1.43,-.78],[-.78,-.685]])panel(f,[roof(0,a,0),roof(s,a,.756),roof(s,b,.756),roof(0,b,0)],glazing);
    for(const pane of [[[-1.25,1.065],[-.63,1.67],[-.11,1.70],[-.11,1.075]],[[.013,1.077],[.013,1.708],[.93,1.71],[.93,1.087]],[[1.005,1.087],[1.005,1.71],[1.91,1.68],[2.02,1.56],[2.02,1.12]]])
      panel(f,pane.map(([z,y])=>side(s,y,z,.014)),glazing);
    for(const z of [-.055,1.012])seam(f,[side(s,.47,z),side(s,1.05,z),side(s,1.72,z)],.009,0x8e9392);
    f.box(s*.881,.96,-.21,.022,.042,.16,chrome);
    f.box(s*.883,.96,.13,.025,.101,.041,chrome);
    f.box(s*.879,.91,1.70,.021,.034,.73,dark);
    f.rod([s*.82,1.10,-.96],[s*.93,1.17,-.98],.031,dark);
    f.egg(s*.94,1.22,-.98,.132,.147,.204,white);
    for(const z of [-1.405,1.32]){
      const arc=Array.from({length:12},(_,i)=>{const a=i*Math.PI/11;return [s*.873,.34+.342*Math.sin(a),z+.342*Math.cos(a)];});
      panel(f,arc,0x323637);
      seam(f,arc.map(([x,y,z])=>[x+s*.007,y+.009,z]),.016,white);
    }
    const lens=[[.39,-2.20],[.58,-2.17],[.745,-1.82],[.73,-1.67],[.48,-1.99]].map(([x,z])=>hood(s*x,z));
    panel(f,lens,0x9bbac1);seam(f,[...lens,lens[0]],.014,0x525d62);
    seam(f,[hood(s*.48,-2.14,.03),hood(s*.61,-2.03,.03),hood(s*.699,-1.82,.03)],.016,0xe6eceb);
    f.rod(roof(s,-1.405,.15),roof(s,-1.37,.69),.009,dark);
    f.box(s*.78,1.20,2.22,.13,.70,.07,0xa83e39,-.08);
  }
  for(const z of [-1.405,1.32]){
    wheels(f,.80,.321,z,.317,.176,chrome);
    for(const s of sides)for(let i=0;i<5;i++){
      const a=i*Math.PI*2/5;f.rod([s*.901,.321+.042*Math.cos(a),z+.042*Math.sin(a)],[s*.901,.321+.154*Math.cos(a+.18),z+.154*Math.sin(a+.18)],.018,chrome);
    }
  }
  panel(f,[[-.66,1.08,2.285],[.66,1.08,2.285],[.68,1.60,2.285],[-.68,1.60,2.285]],glazing);
  f.box(0,.53,-2.264,.98,.092,.042,dark);
  const hatch=[[-.26,-2.15],[-.204,-2.238],[.204,-2.238],[.26,-2.15],[.253,-1.989],[-.253,-1.989]].map(([x,z])=>hood(x,z));
  panel(f,hatch,0xd6d9d5);seam(f,[...hatch,hatch[0]],.010,0x929b9b);
  f.egg(...hood(0,-2.082,.03),.089,.027,.05,0x7a99aa);
  f.box(0,1.012,2.286,.22,.023,.025,dark);
}

export function rescueSled(f){
  const red=0xce3e42,blue=0x27519b,black=0x36393d,window=0x839b9c;
  const stations=[[-1.085,.276,.704],[-.98,.35,.90],[-.68,.381,1.13],[-.51,.396,1.22],[.85,.395,1.43],[1.095,.365,1.45]];
  const loop=([z,w,h])=>[[-w,.34,z],[-w,.58,z],[-w*.95,h-.06,z],[-w*.76,h,z],[w*.76,h,z],[w*.95,h-.06,z],[w,.58,z],[w,.34,z]];
  const r=stations.map(loop);
  for(let i=1;i<r.length;i++)for(let j=0;j<8;j++)panel(f,[r[i-1][j],r[i][j],r[i][(j+1)%8],r[i-1][(j+1)%8]],j===0||j===6?blue:i===3?blue:red);
  for(const end of [r[0],r.at(-1)])panel(f,end,red);
  const windscreen=[[-.23,.922,-.968],[.23,.922,-.968],[.278,1.114,-.716],[-.278,1.114,-.716]];
  panel(f,windscreen,window);seam(f,[...windscreen,windscreen[0]],.009,black);
  for(const s of sides){
    const pts=[[s*.395,.79,-.48],[s*.382,1.162,-.48],[s*.375,1.342,.74],[s*.384,1.30,.82],[s*.397,.98,.62],[s*.397,.80,.46]];
    panel(f,pts,window);seam(f,[...pts,pts[0]],.008,black);
    f.box(s*.397,.323,0,.036,.039,2.14,chrome);
    f.box(s*.422,.222,.19,.055,.20,.086,red);
    f.rod([s*.423,.079,.27],[s*.423,.29,.27],.019,metal);
    for(let i=0;i<7;i++)f.rod([s*.423,.115+i*.018,.27],[s*.423,.121+i*.018,.27],.026,chrome);
    const keel=[[1.05,.095],[.85,.049],[.64,.038],[-.59,.038],[-.79,.063],[-.94,.163],[-1.084,.347]];
    for(let i=1;i<keel.length;i++){const [a,b]=[keel[i-1],keel[i]];
      f.box(s*.442,(a[1]+b[1])/2,(a[0]+b[0])/2,.196,.05,Math.hypot(b[0]-a[0],b[1]-a[1])+.008,red,-Math.atan((b[1]-a[1])/(b[0]-a[0])));
      seam(f,[[s*.53,a[1]-.02,a[0]],[s*.53,b[1]-.02,b[0]]],.012,black);
    }
    f.rod([s*.275,.37,-.96],[s*.042,.463,-1.69],.019,chrome);
  }
  f.box(0,.47,-1.704,.107,.033,.094,metal);
}

export function mavic(f){
  const body=0x777c82,arm=0x686d74,black=0x30353b,tip=0xb76844;
  f.hull([[-.12,.031,.066,.017],[-.099,.044,.066,.03],[-.051,.048,.054,.034],[.06,.043,.053,.029],[.107,.028,.053,.02]],body,12);
  const hubs=[];
  for(const s of sides){
    f.rod([s*.032,.067,-.077],[s*.129,.058,-.145],.009,arm,.0075);
    f.rod([s*.034,.041,.058],[s*.112,.042,.147],.009,arm,.007);
    f.rod([s*.129,.057,-.145],[s*.117,.006,-.134],.0068,arm,.004);
    f.rod([s*.112,.042,.147],[s*.112,.027,.15],.005,arm);
    for(const [x,y,z] of [[s*.129,.058,-.145],[s*.112,.042,.147]]){
      f.rod([x,y-.003,z],[x,y+.016,z],.012,black,.011);
      hubs.push([x,y+.017,z,s*(z<0?.78:2.14)]);
    }
    f.egg(s*.032,.070,-.113,.024,.024,.024,body);
    f.rod([s*.032,.071,-.116],[s*.032,.073,-.129],.0082,black);
  }
  f.box(0,.040,-.114,.038,.032,.028,black);
  f.box(0,.034,-.131,.030,.018,.004,0x33434b);
  f.egg(.004,.045,-.133,.012,.01,.004,0x637b82);
  const bounds=new Box3();for(const g of f.parts){g.computeBoundingBox();bounds.union(g.boundingBox);}
  const size=bounds.getSize(new Vector3()),scale=[.283/size.x,.1077/size.y,.3475/size.z];
  for(const g of f.parts)g.scale(...scale);
  for(const [x,y,z,a] of hubs)for(const s of sides){
    const point=(r,t,h)=>[x*scale[0]+s*(r*Math.cos(a)-t*Math.sin(a)),y*scale[1]+h,z*scale[2]+s*(r*Math.sin(a)+t*Math.cos(a))];
    const blade=[[.003,-.003,.004,.002],[.032,-.006,.009,.004],[.101,-.001,.005,.002],[.1195,.001,.003,.001]];
    const section=([r,leading,trailing,camber])=>[point(r,leading,.001),point(r,(leading+trailing)/2,.002+camber),point(r,trailing,.001-camber/2)];
    for(let i=1;i<blade.length;i++){
      const p=section(blade[i-1]),q=section(blade[i]),c=i===3?tip:0x51555b;
      for(let j=0;j<3;j++)panel(f,[p[j],q[j],q[(j+1)%3],p[(j+1)%3]],c);
    }
  }
}

