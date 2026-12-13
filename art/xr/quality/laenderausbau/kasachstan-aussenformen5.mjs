import {Color,TorusGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {blades,wheel} from "../bundesheer/luftfahrt.mjs";
const side=[-1,1],green=0x59624c,black=0x343b39,steel=0x767c70,ivory=0xd7d6bc;

function number(f,digits,scale,colour,project){
 const glyph={0:["04 24 20 00 04"],2:["04 24 22 02 00 20"],3:["04 24 20 00","02 22"],4:["04 02 22","24 20"]};
 for(const [i,d] of [...digits].entries())for(const stroke of glyph[d]){
   const pts=stroke.split(" ").map(p=>project((i*3+Number(p[0])-digits.length*1.5)*scale*.235,Number(p[1])*scale*.25));
   seam(f,pts,scale*.074,colour);
 }
}
function tyre(f,x,y,z,r,width,hub,spare=false){
 const s=Math.sign(x);
 f.rod([x-width*.33,y,z],[x+width*.33,y,z],r*.91,0x343839);
 f.part(new TorusGeometry(r*.736,r*.245,8,24),0x373d3e,x,y,z,0,Math.PI/2);
 for(let i=0;i<24;i++){const a=i*Math.PI/12;
   f.box(x,y+r*.946*Math.cos(a),z+r*.946*Math.sin(a),width*.91,r*.105,r*.179,0x404444,a,0,i%2?.165:-.165);}
 const out=x+s*width*.451;
 f.rod([out-s*.054,y,z],[out,y,z],r*.55,spare?0x454942:hub);
 f.rod([out,y,z],[out+s*.017,y,z],r*.36,spare?black:hub);
}
export function arlan(f,{size:[w,l,h]}){
 const yWheel=.568;
 f.box(0,.761,0,w*.637,.451,l*.83,black);
 const hull=[[ -.475,.32,.971,1.55],[-.432,.403,1.081,1.674],[-.284,.435,1.149,1.768],[-.181,.449,1.17,1.811],[-.122,.440,1.15,2.316],[-.076,.435,1.139,2.346],[.428,.427,1.101,2.326],[.478,.407,1.151,2.239]];
 const rings=hull.map(([z,b,lo,hi])=>[[-w*b*.71,lo,z*l],[w*b*.71,lo,z*l],[w*b,lo+.263,z*l],[w*b,hi-.11,z*l],[w*b*.92,hi,z*l],[-w*b*.92,hi,z*l],[-w*b,hi-.11,z*l],[-w*b,lo+.263,z*l]]);
 for(let j=1;j<rings.length;j++)for(let k=0;k<8;k++){const a=rings[j-1],b=rings[j],n=(k+1)%8;panel(f,[a[k],a[n],b[n],b[k]],green);}panel(f,rings.at(-1),green);panel(f,rings[0],green);
 for(const s of side){
   const front=[[s*.049,1.852,-l*.183],[s*.970,1.850,-l*.184],[s*.907,2.285,-l*.124],[s*.044,2.30,-l*.123]];
   panel(f,front,0x536973);seam(f,[...front,front[0]],.035,0x7a8173);
   seam(f,[[s*.77,1.868,-l*.184],[s*.44,1.913,-l*.176]],.017,black);
   for(const [z,ww] of [[-.047,.60],[.123,.71],[.332,.70]]){
     const x=(z<0?.444:.432)*w*s;f.box(x,2.06,z*l,.045,.347,ww,black);
     f.box(x+s*.029,2.061,z*l,.019,.260,ww-.115,0x46595d);
   }
   const x=s*w*.442;seam(f,[[x,1.319,-l*.135],[x,2.274,-l*.127],[x,2.279,l*.041],[x,1.319,l*.039],[x,1.319,-l*.135]],.020,0x42493a);
   f.box(x+s*.014,1.698,-l*.046,.036,.192,.213,0xb0bec0);
   f.rod([x+s*.038,1.698,-l*.046],[x+s*.052,1.698,-l*.046],.070,0x497b9a);
   for(const z of [-l*.31,l*.334]){
     tyre(f,s*w*.400,yWheel,z,yWheel,.39,green);
     f.box(s*w*.389,1.231,z,w*.229,.117,l*.204,green);
     for(const d of side)f.box(s*w*.389,1.126,z+d*l*.113,w*.23,.092,.246,green,d*.641);
   }
   f.box(s*w*.405,1.635,l*.330,w*.173,.355,l*.228,green);
   for(let j=0;j<4;j++)f.box(s*w*.489,1.527+j*.055,l*.332,.024,.026,.71,0x505741);
   f.box(s*w*.405,.826,-l*.045,.323,.075,.678,black);
   for(const z of [-.35,.24])f.rod([x,1.012,z],[s*w*.479,.830,z],.031,steel);
   f.box(s*w*.415,1.450,-l*.405,.15,.13,.118,0xc1c1a4);
   number(f,"403",.152,ivory,(u,v)=>[s*w*.440,2.00+v,l*.232-s*u]);
 }
 // The visible right side of vehicle 403 carries its spare between the front door and rear locker.
 tyre(f,w*.476,1.31,l*.144,.549,.318,black,true);
 f.box(0,1.26,-l*.477,w*.812,.274,.207,green);
 f.box(0,1.473,-l*.475,w*.611,.213,.041,black);
 for(let j=-4;j<=4;j++)f.box(w*j*.065,1.526,-l*.479,.038,.169,.051,steel,-.48);
 f.box(0,1.735,-l*.291,w*.285,.092,.355,green);
 f.box(0,2.403,-.108,.48,.145,.56,green);
 f.box(0,2.585,-.118,.833,.457,.493,0x37403a,-.105);
 f.rod([0,2.411,-.112],[0,2.508,-.112],.301,black);
 for(const s of side){
   f.box(s*w*.304,1.670,-l*.314,.049,.033,.61,steel);
   for(let i=0;i<4;i++)f.box(s*w*.264,1.672+i*.009,-l*(.39-i*.016),.210,.029,.035,0x515946);
   f.box(s*w*.381,1.011,-l*.335,.10,.18,.30,black);
 }
}
export function btr80(f,{size:[w,l,h]}){
 const dark=0x535c50,sage=0xacb397,cream=0xcecdb0;
 // Lower hull narrows beneath an overhanging, creased upper flank. Wheel cut-outs sit below that edge.
 const stations=[[-.50,.262,1.33,1.45,1.47],[-.429,.397,.89,1.30,1.52],[-.323,.453,.68,1.37,1.77],[-.218,.461,.65,1.40,1.91],[.146,.463,.64,1.38,1.85],[.343,.456,.70,1.36,1.81],[.467,.403,.77,1.34,1.62],[.490,.348,.86,1.27,1.47]];
 const rings=stations.map(([z,b,base,mid,top])=>[[-w*b*.57,base,z*l],[w*b*.57,base,z*l],[w*b*.86,mid-.23,z*l],[w*b,mid,z*l],[w*b*.925,top,z*l],[-w*b*.925,top,z*l],[-w*b,mid,z*l],[-w*b*.86,mid-.23,z*l]]);
 for(let j=1;j<rings.length;j++)for(let i=0;i<8;i++){const a=rings[j-1],b=rings[j],k=(i+1)%8;panel(f,[a[i],a[k],b[k],b[i]],i<2||i===7?dark:sage);}panel(f,rings.at(-1),sage);panel(f,rings[0],sage);
 const atSide=(z,frac,s)=>{const j=stations.findIndex(r=>r[0]>=z),a=stations[j-1],b=stations[j],t=(z-a[0])/(b[0]-a[0]),v=i=>a[i]+(b[i]-a[i])*t;return [s*(w*v(1)*(1-.075*frac)+.018),v(3)+(v(4)-v(3))*frac,z*l];};
 for(const s of side){
   for(const [z,span,colour] of [[-.407,.046,cream],[-.356,.058,dark],[-.238,.144,cream],[-.040,.076,dark],[.117,.106,cream],[.291,.071,dark],[.371,.069,cream]]){
     panel(f,[[z,.02],[z+span*.56,.05],[z+span,.36],[z+span*.72,.968],[z+span*.151,.99],[z+span*.047,.59]].map(([a,b])=>atSide(a,b,s)),colour);}
   for(const z of [-.323,-.153,.098,.29]){
     const y=.549;tyre(f,s*w*.418,y,l*z,y,.411,0x79816a);
     const p=[[s*w*.497,1.04,l*z-.434],[s*w*.493,1.205,l*z-.291],[s*w*.493,1.250,l*z+.236],[s*w*.491,1.072,l*z+.431]];
     seam(f,p,.047,sage);for(let j=1;j<p.length;j++)panel(f,[p[j-1],p[j],p[j].map((v,k)=>k===0?v*.856:v),p[j-1].map((v,k)=>k===0?v*.856:v)],sage);}
   number(f,"422",.139,ivory,(u,v)=>atSide(-.147-s*u/l,.305+v/.50,s));
   const hatch=[[-.056,.09],[.068,.09],[.067,.88],[.046,.985],[-.042,.97]].map(([z,level])=>atSide(z,level,s));
   panel(f,hatch,0x848d74);seam(f,[...hatch,hatch[0]],.018,dark);
   f.rod([s*.66,1.771,-l*.275],[s*.69,2.059,-l*.304],.046,sage);
   f.egg(s*.69,2.022,-l*.303,.305,.253,.065,sage);
   f.egg(s*.93,1.791,l*.304,.235,.16,.78,sage);}
 for(const s of side){
   const x=s*.53;
   panel(f,[[x-.285,1.543,-l*.428],[x+.285,1.543,-l*.428],[x+.294,1.811,-l*.314],[x-.294,1.811,-l*.314]],0x838f7c);
   f.box(x,1.817,-l*.303,.543,.065,.225,0xb6b99e);
   // Open round show hatches are visible over the upper nose in the public parade photograph.
   f.rod([x,1.797,-l*.258],[x,1.846,-l*.258],.228,green);
   f.rod([x,1.979,-l*.255],[x,2.020,-l*.263],.199,cream);
   f.rod([x,1.88,-l*.261],[x,2.013,-l*.252],.056,steel);
   f.box(s*.786,1.869,l*.17,.324,.082,.72,sage);
   f.rod([s*1.326,1.488,-l*.318],[s*1.31,1.642,-l*.324],.030,dark);
 }
 f.rod([0,1.805,-l*.122],[0,2.153,-l*.123],.418,sage,.294);
 f.egg(0,2.107,-l*.124,.640,.225,.635,sage);
 f.rod([0,2.184,-l*.118],[0,2.371,-l*.119],.069,black);
 f.box(0,2.358,-l*.119,.501,.062,.109,0x68716a);
 f.box(.128,2.386,-l*.119,.212,.060,.105,0xb4584a);f.box(-.128,2.386,-l*.119,.212,.060,.105,0x53759b);
}

// Kazakhstan's aircraft 20: short round nose, broad cabin and rising rear clamshell line.
export function mi17(f,{size:[diam,l,h]}){
 const khaki=0x806b43,sand=0xa5844e,olive=0x555b3e,belly=0xa6ad8e,glass=0x394d55;
 const sections=[[-6.40,.35,1.77,.27],[-6.14,.88,1.78,.52],[-5.71,1.27,1.94,.77],[-5.23,1.52,2.17,1.02],[-4.46,1.66,2.39,1.22],[-3.66,1.71,2.43,1.29],[-2.09,1.75,2.44,1.32],[1.18,1.74,2.44,1.31],[2.40,1.68,2.49,1.26],[3.38,1.43,2.70,1.07],[4.45,1.03,2.98,.79],[5.26,.729,3.20,.573],[6.14,.567,3.32,.466],[10.9,.31,3.47,.29],[12.17,.24,3.52,.224]];
 const detailed=[sections[0]];for(let j=1;j<sections.length;j++){
   const a=sections[j-1],b=sections[j],n=Math.ceil((b[0]-a[0])/.36);
   for(let i=1;i<=n;i++)detailed.push(a.map((v,k)=>v+(b[k]-v)*i/n));}
 f.hull(detailed,khaki,24);
 const tinted=f.parts.at(-1),pos=tinted.attributes.position,col=tinted.attributes.color,colour=new Color();
 for(let i=0;i<pos.count;i+=3){
   const x=(pos.getX(i)+pos.getX(i+1)+pos.getX(i+2))/3,y=(pos.getY(i)+pos.getY(i+1)+pos.getY(i+2))/3,z=(pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2))/3;
   const pale=z<2.49?1.45+.092*Math.sin(z):Math.min(3.35,1.44+.31*(z-2.46)),field=Math.sin(z*1.53+1.6*Math.sin(y*2.13)+.64*x)+.5*Math.cos(y*2.69+.73*z);
   colour.setHex(y<pale?belly:field>.52?sand:field<-.31?olive:khaki);for(let j=0;j<3;j++)col.setXYZ(i+j,colour.r,colour.g,colour.b);}
 function skin(z,y,s){const j=sections.findIndex(r=>r[0]>=z),a=sections[j-1],b=sections[j],t=(z-a[0])/(b[0]-a[0]),mix=k=>a[k]+(b[k]-a[k])*t;
   return [s*(.044+mix(1)*Math.sqrt(Math.max(0,1-((y-mix(2))/mix(3))**2))),y,z];}
 function cockpit(z,angle,s){const j=sections.findIndex(r=>r[0]>=z),a=sections[j-1],b=sections[j],t=(z-a[0])/(b[0]-a[0]),mix=k=>a[k]+(b[k]-a[k])*t,rad=angle*Math.PI/180;
   return [s*(mix(1)+.091)*Math.sin(rad),mix(2)+(mix(3)+.084)*Math.cos(rad),z-.030];}
 for(const s of side){
   const front=[[s*.045,1.99,-6.22],[s*.90,2.049,-5.97],[s*1.137,2.88,-5.20],[s*.703,3.383,-4.70],[s*.050,3.452,-4.70]];
   panel(f,front,glass);seam(f,[...front,front[0]],.048,khaki);
   for(const shape of [[[-5.91,2.073],[-5.34,2.068],[-4.88,3.095],[-5.22,2.987]],[[-5.22,2.085],[-4.45,2.14],[-4.43,3.326],[-4.79,3.201]]]){
      const face=shape.map(([z,y])=>skin(z,y,s));panel(f,face,glass);seam(f,[...face,face[0]],.050,khaki);}
   for(const [z0,z1,lo,hi] of [[-6.20,-5.33,11,44],[-6.00,-4.99,47,65],[-5.79,-4.66,68,86]]){
      const edge=[];for(let j=0;j<5;j++){
        const a=z0+(z1-z0)*j/5,b=z0+(z1-z0)*(j+1)/5,ang=angle=>angle-4*j/5;
        panel(f,[cockpit(a,ang(lo),s),cockpit(a,ang(hi),s),cockpit(b,ang(hi)-.8,s),cockpit(b,ang(lo)-.8,s)],glass);
        edge.push(cockpit(a,ang(lo),s));}
      seam(f,[...edge,cockpit(z1,lo-4,s)],.031,khaki);}
   for(const z of [-3.57,-2.32,-1.11,.13,1.37]){const p=skin(z,2.612,s);f.rod(p,[p[0]+s*.045,p[1],z],.249,steel);f.rod([p[0]+s*.045,p[1],z],[p[0]+s*.065,p[1],z],.208,glass);}
   const door=[[-4.08,1.67],[-3.06,1.65],[-3.075,3.182],[-3.91,3.173]].map(([z,y])=>skin(z,y,s));seam(f,[...door,door[0]],.028,olive);
   number(f,"20",.29,0xdbb466,(u,v)=>skin(-.85-s*u,2.996+v,s));
   const xx=s*1.58;
   f.hull([[-3.41,.14,1.71,.19],[-3.15,.32,1.71,.31],[.97,.347,1.70,.345],[1.73,.19,1.72,.227],[1.93,.05,1.75,.088]],olive,16);f.parts.at(-1).translate(xx,0,0);
   for(const z of [-2.51,-1.24,.13,.91])f.rod([xx,1.71,z],[xx,1.71,z+.055],.35,0x756e50);
   f.hull([[-3.71,.249,3.55,.374],[-3.31,.483,3.65,.502],[-2.29,.58,3.76,.572],[.43,.62,3.81,.558],[1.60,.445,3.76,.49],[2.17,.17,3.66,.341]],khaki,18);f.parts.at(-1).translate(s*.59,0,0);
   f.egg(s*.66,3.61,-3.57,.568,.518,.388,0x4f5041);
   f.rod([s*.919,3.927,-.34],[s*1.232,3.93,-.28],.238,olive);f.rod([s*1.235,3.93,-.28],[s*1.254,3.931,-.277],.19,black);
   const axle=[s*1.92,.365,1.889];f.rod([s*1.36,2.06,1.419],axle,.098,steel);
   f.rod([s*1.32,1.57,2.64],axle,.068,steel);wheel(f,axle[0],axle[1],axle[2],.36);
   f.slab([[0,9.16],[s*1.76,9.45],[s*1.92,9.85],[s*.09,9.92]],3.50,.080,olive);
 }
 const fin=[[11.18,3.38],[11.68,3.85],[12.53,4.97],[12.93,4.89],[12.77,4.28],[12.27,3.49],[12.03,3.28]];
 for(const s of side)panel(f,fin.map(([z,y])=>[s*.141,y,z]),khaki);
 for(let i=0;i<fin.length;i++){const a=fin[i],b=fin[(i+1)%fin.length];panel(f,[[-.141,a[1],a[0]],[.141,a[1],a[0]],[.141,b[1],b[0]],[-.141,b[1],b[0]]],khaki);}
 f.rod([-.22,4.851,12.70],[-.55,4.851,12.70],.155,steel);blades(f,-.569,4.851,12.70,1.9,3,"tail",0x716d53);
 f.rod([0,4.19,-.49],[0,5.012,-.49],.199,steel);f.egg(0,5.01,-.49,.775,.222,.743,steel);
 blades(f,0,5.038,-.49,diam/2,5,"main",0x41483e);
 f.rod([0,1.515,-4.58],[0,.293,-4.37],.081,steel);for(const s of side)wheel(f,s*.147,.263,-4.36,.261);
}
