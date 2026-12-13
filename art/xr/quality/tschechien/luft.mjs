import {blades,wheel,plane,fin} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], grey=0x92a0a5, shadow=0x69777c, dark=0x404c50;
// Three sectors, with blue pointing forward on the starboard wing.
export function roundel(f,x,y,z,r){
  for(const [sector,ink] of [[0,0xac4743],[1,0xe3dfd4],[2,0x414f76]]){
    const outline=[[x,z]];
    for(let j=0;j<=7;j++){
      const a=Math.PI*(sector*2/3+j*2/21-1/6);
      outline.push([x+r*Math.cos(a),z+r*Math.sin(a)]);
    }
    f.slab(outline,y,.009,ink);
  }
}
function bubble(f,x,y,z,w,h,d,bars,ink){
  f.egg(x,y,z,w,h,d,"glass");
  canopyFrame(f,{y,z,width:w,height:h,depth:d},bars,ink);
}
export function jet(f,{id,size:[w,l,h],catalogueProfile=false},mark=roundel){
  const grip=id.startsWith("gripen"),classic=id==="albatros",dual=["gripend","alcat","albatros","skyfox"].includes(id);
  const bw=grip?.78:.65,y=grip?1.53:1.63,ink=classic?(catalogueProfile?0x81878a:0xa4aa9d):grey,wy=y-(grip?.08:.39);
  f.hull([[-l*.5,.045,y,.054],[-l*(classic?.445:.405),bw*.56,y,.42],[-l*.26,bw*.95,y,.65],[-l*.06,bw,y,.76],[l*.16,bw*.98,y+.025,.67],[l*.421,bw*.64,y+.14,.40]],ink,16);
  const canopyLength=l*(dual?.273:.179);
  if(!(catalogueProfile&&id==="alcat"))bubble(f,0,y+.61,-l*(dual?.214:.237),bw*1.48,dual?1.00:.88,canopyLength,dual?[-.08,.64]:[.67],ink);
  if(id==="alca")f.egg(0,y+.60,-l*.093,bw*1.35,.69,l*.144,shadow);
  for(const s of sides){
    const intakeFront=grip?-.163:classic?-.06:-.094;
    f.egg(s*bw*.89,y+.05,l*(intakeFront+.085),bw*.88,.79,l*.20,shadow);
    f.egg(s*bw*.885,y+.07,l*intakeFront,bw*.71,.54,.18,dark);
    const wing=grip?[[s*bw*.54,-l*.137],[s*w*.494,l*.183],[s*w*.49,l*.22],[s*bw*.52,l*.282]]
      :[[s*bw*.54,-l*.106],[s*w*.483,l*.008],[s*w*.49,l*.10],[s*bw*.54,l*.156]];
    f.slab(wing,wy,.11,ink);
    if(grip){
      f.slab([[s*bw*.58,-l*.228],[s*w*.236,-l*.141],[s*w*.205,-l*.091],[s*bw*.74,-l*.115]],y+.21,.084,ink);
      f.rod([s*w*.489,wy+.057,l*.135],[s*w*.489,wy+.057,l*.246],.049,shadow);
      seam(f,[[s*bw*1.14,wy+.126,l*.21],[s*w*.454,wy+.126,l*.182]],.017,shadow);
    }else{
      if(id!=="skyfox")f.egg(s*w*.481,wy+.084,l*.048,.43,.46,l*.19,classic?(catalogueProfile?0xe1a13b:0xb2afa1):shadow);
      f.slab([[0,l*.29],[s*w*.216,l*.347],[s*w*.212,l*.423],[0,l*.423]],y+.22,.071,ink);
      seam(f,[[s*w*.24,wy+.126,l*.086],[s*w*.45,wy+.126,l*.061]],.014,shadow);
    }
    const gx=s*w*(grip?.13:.158);
    f.rod([s*bw*.68,y-.40,l*.048],[gx,.26,l*.092],.065,"metal");
    wheel(f,gx,.25,l*.092,.25);
  }
  if(catalogueProfile){
    const near=l*.154,far=l*.446,topFront=l*.326,topRear=l*.370;
    const shoulder=.105,height=h-y-.20;
    f.slab([[0,near],[height,topFront],[height,topRear],[0,far]],0,shoulder,ink);
    f.parts.at(-1).rotateZ(Math.PI/2).translate(shoulder/2,y+.20,0);
  }else fin(f,0,y+.20,l*.153,l*.295,h-y-.20,ink,.60);
  f.rod([0,y+.13,l*.38],[0,y+.13,l*.46],bw*.65,"metal",bw*.54);
  f.rod([0,y+.13,l*.46],[0,y+.13,l*.463],bw*.46,"rubber");
  f.rod([0,y-.38,-l*.266],[0,.19,-l*.266],.055,"metal");wheel(f,0,.19,-l*.266,.19);
  mark(f,w*.30,wy+.127,l*(grip?.146:.047),w*.036);
}
export function commuter(f,{size:[w,l]},mark=roundel,propBlades=5,ink=0xa2a8a5){
  const y=1.92,wy=3.03;
  f.hull([[-l*.50,.09,1.57,.16],[-l*.43,.61,1.64,.56],[-l*.32,.98,y,.95],[l*.17,1.02,y,1.07],[l*.32,.69,2.08,.66],[l*.48,.17,2.37,.22]],ink,10);
  for(const s of sides){
    panel(f,[[s*.03,2.12,-l*.420],[s*.67,2.07,-l*.393],[s*.83,2.66,-l*.311],[s*.035,2.83,-l*.317]],"glass");
    for(let i=0;i<7;i++)f.box(s*.996,2.19,-l*.25+i*.88,.041,.44,.53,"glass");
    f.slab([[0,-1.45],[s*w*.42,-1.19],[s*w*.499,-.54],[s*w*.49,.57],[0,.98]],wy,.14,ink);
    const x=s*w*.176;
    f.egg(x,wy-.33,-.49,1.11,1.27,3.04,ink);
    blades(f,x,wy-.30,-1.98,1.15,propBlades,"prop","rubber");
    f.slab([[0,l*.322],[s*w*.174,l*.39],[s*w*.165,l*.463],[0,l*.451]],2.64,.10,ink);
    f.rod([s*.76,1.29,.43],[s*1.48,.33,.66],.10,"metal");wheel(f,s*1.48,.32,.66,.32);
  }
  fin(f,0,2.32,l*.253,l*.235,3.1,ink,.41);
  wheel(f,0,.25,-l*.31,.25);mark(f,w*.35,wy+.151,0,.36);
}
export function trainer(f,{size:[w,l]},mark=roundel,propBlades=2){
  const ink=0xe2e0d4,y=1.12;
  f.hull([[-l*.46,.225,y,.27],[-l*.34,.41,y,.39],[-l*.14,.56,y,.50],[l*.12,.50,y,.45],[l*.47,.088,y+.20,.12]],ink,12);
  bubble(f,0,y+.39,-.46,1.13,.87,1.72,[.05,.68],shadow);
  for(const s of sides){
    f.slab([[0,-.9],[s*w*.475,-.72],[s*w*.50,-.37],[s*w*.47,.38],[0,.66]],.95,.09,ink);
    f.slab([[s*w*.42,-.735],[s*w*.475,-.72],[s*w*.50,-.37],[s*w*.47,.38],[s*w*.42,.41]],1.047,.013,0xad4441);
    f.slab([[0,2.10],[s*1.52,2.45],[s*1.49,3.02],[0,3.11]],1.34,.07,ink);
    wheel(f,s*.96,.19,.31,.19);
  }
  fin(f,0,1.34,1.86,1.37,1.15,ink,.45);
  blades(f,0,y,-l*.46,1.03,propBlades,"prop","rubber");f.egg(0,y,-l*.47,.38,.38,.41,"red");
  wheel(f,0,.14,-1.72,.14);mark(f,w*.32,1.049,-.12,.20);
}
import {dutchTint} from "../laenderausbau/west45-nl-lucht.mjs";
export function aircraft(f,row){
  if(row.id==="c295")return plane(f,{...row,family:"fourprop"},roundel,6,0x939e9e,[.205]);
  if(row.id==="l410"){
    commuter(f,row);const l=row.size[1];
    for(const s of sides)panel(f,[[s*.998,1.86,-l*.251],[s*1.035,1.87,l*.163],[s*.891,2.15,l*.285],[s*.891,2.025,l*.285],[s*1.035,1.735,l*.158],[s*.998,1.745,-l*.251]],0xb9524d);
    return;
  }
  if(row.id==="zlin"){
    trainer(f,row);dutchTint(f,{[0xe2e0d4]:0x6698b3,[0xad4441]:0xe1bc52});return;
  }
  jet(f,row);
}
const rotorProfiles={
  venom:{w:1.22,nose:-4.49,aft:2.53,y:1.84,d:1.02,n:4,tail:4,ink:0x869392},
  viper:{w:.69,nose:-5.29,aft:2.31,y:1.56,d:.65,n:4,tail:4,ink:0x879593},
  mi171:{w:1.58,nose:-6.0,aft:3.95,y:2.49,d:1.47,n:5,tail:3,ink:0x7a836d},
  sokol:{w:1.16,nose:-3.96,aft:2.76,y:2.0,d:1.05,n:4,tail:3,ink:0xe3dfc7},
  hind:{w:1.10,nose:-5.68,aft:3.2,y:2.12,d:1.08,n:5,tail:3,ink:0x8a9072}
};
export function rotor(f,{id,size:[diam,len,h],catalogueProfile=false},mark=roundel){
  const shortHind=id==="mi35m",hipV=id==="mi17v5";
  const profile=shortHind?"hind":hipV?"mi171":id;
  const spec=rotorProfiles[profile],slim=id==="viper",hind=profile==="hind",mil=profile==="mi171";
  const {nose,aft,y,n,tail}=spec;
  const w=spec.w*(mil&&catalogueProfile?1.15:1),d=spec.d*(mil&&catalogueProfile?1.12:1);
  const ink=catalogueProfile&&mil?0x727a75:catalogueProfile&&id==="sokol"?0xe9e9df:spec.ink;
  const stepped=slim||hind,skids=slim||id==="venom",cy=y+d*.12;
  const sections=[[nose,w*.16,y-d*.14,d*.23],[nose*.83,w*(stepped?.49:.65),y-d*.02,d*.61],[nose*.49,w*(stepped?.62:1),y,d*(stepped?.76:1)],[nose*.22,w,y,d],[aft*.69,w*.96,y,d],[aft,w*.60,y+d*.30,d*.71],[aft+1,w*.34,y+d*.56,d*.39]];
  f.hull(sections,ink,14);
  if(stepped){
    const step=slim?.33:.37;
    f.hull([[nose*.97,.09,y-.03,.13],[nose*.79,w*.60,y+.13,.45],[nose*.58,w*.64,y+.18,.47],[nose*.49,w*.66,y+step,.52],[nose*.29,w*.70,y+step,.50]],ink,12);
    for(const [z,dy] of [[nose*.78,0],[nose*.49,step]])bubble(f,0,y+d*.41+dy,z,w*(slim?1.30:1.02),d*.90,Math.abs(nose)*.315,[-.52,.61],ink);
  }else{
    for(const s of sides){
      const p=(i,a)=>{const [z,b,yy,e]=sections[i];return [s*(b+.038)*Math.sin(a),yy+(e+.036)*Math.cos(a),z-.029];};
      for(const [a,b] of [[.07,.55],[.55,1.22]])panel(f,[p(1,a),p(1,b),p(2,b),p(2,a)],"glass");
      seam(f,[p(1,.07),p(1,1.22),p(2,1.22),p(2,.07),p(1,.07)],.037,ink);
    }
  }
  for(const s of sides){
    if(!slim){
      const num=mil?5:hind?3:4;
      for(let i=0;i<num;i++){
        const z=nose*.23+i*(aft*.67-nose*.23)/(num-1);
        if(mil)f.rod([s*w*.945,cy+.15,z],[s*w*1.004,cy+.15,z],.235,"glass");
        else f.box(s*w*.986,cy+.16,z,.051,d*.59,.58,"glass");
      }
      if(!mil){
        const z=-.35;seam(f,[[s*w*.991,y-d*.53,z-.76],[s*w*1.01,y+d*.50,z-.76],[s*w*1.01,y+d*.50,z+.78],[s*w*.991,y-d*.53,z+.78]],.018,shadow);
      }else f.egg(s*w*.93,y-d*.60,.41,.83,.76,5.43,ink);
    }
    if(stepped){
      f.slab([[s*w*.77,-.64],[s*w*(shortHind?2.03:hind?3.02:2.65),.26],[s*w*(shortHind?1.94:hind?2.87:2.55),.71],[s*w*.82,.49]],0,.10,ink);
      f.parts.at(-1).rotateZ(s*(hind?-.17:-.05)).translate(0,y+.04,0);
    }
    const broad=catalogueProfile&&(slim||id==="venom");
    f.egg(s*w*(broad?.67:.55),y+d*.98,broad?.31:.56,w*(broad?1.14:.88),d*(broad?1.13:.91),aft*(broad?1.46:1.19),catalogueProfile&&id==="sokol"?0xb83e38:ink);
    const ey=y+d*1.18;
    f.rod([s*w*.57,ey,aft*.31],[s*w*.62,ey,aft*.70],w*.226,"metal",w*.204);
    f.rod([s*w*.62,ey,aft*.70],[s*w*.62,ey,aft*.71],w*.167,"rubber");
    if(skids){
      const x=s*(w+.27);
      seam(f,[[x,.32,-2.66],[x,.105,-2.24],[x,.105,1.93],[x,.19,2.19]],.093,"metal");
      for(const z of [-1.26,1.24])f.rod([s*w*.65,y-d*.60,z],[x,.14,z+.19],.08,ink);
    }else{
      f.rod([s*w*.72,y-.44,1.51],[s*w*1.35,.32,1.73],.107,"metal");
      wheel(f,s*w*1.35,.32,1.73,.32);
    }
  }
  if(!skids)wheel(f,0,.25,nose*.54,.25);
  if(id==="sokol"){
    f.rod([.88,y+.68,-.59],[1.64,y+.68,-.59],.078,ink);
    f.egg(1.65,y+.66,-.60,.34,.37,.57,"metal");f.rod([1.65,y+.55,-.63],[1.65,y-.02,-.63],.023,dark);
    for(const s of sides)f.box(s*w*.99,y-.23,.08,.044,.24,2.6,"red");
  }
  const tip=len-diam/2-h*.21;
  f.hull([[aft*.87,w*.62,y+d*.34,d*.64],[aft+1.41,w*.36,y+d*.67,d*.36],[tip,w*.11,y+d*1.05,d*.14]],ink,12);
  const tailY=y+d*.95;
  fin(f,0,tailY-.28,tip-1.49,1.75,h*.29,ink,.64);
  f.slab([[-1.8,tip-2.13],[1.8,tip-2.13],[1.71,tip-1.57],[-1.71,tip-1.57]],tailY-.07,.08,ink);
  const tailX=shortHind||hipV?-.23:.23,tailHubY=tailY+h*.167,tailHubZ=tip-.27,firstBlade=f.parts.length;
  blades(f,tailX,tailHubY,tailHubZ,h*.197,shortHind?4:tail,"tail",dark);
  if(shortHind)for(const p of f.parts.slice(firstBlade))p.translate(0,-tailHubY,-tailHubZ).rotateX(Math.PI/4).translate(0,tailHubY,tailHubZ);
  f.rod([0,y+d*.90,0],[0,h*.958,0],.17,"metal");
  blades(f,0,h*.96,0,diam/2,n,"main","rubber");
  const start=f.parts.length;mark(f,0,0,0,w*.21);
  for(const p of f.parts.slice(start))p.rotateZ(-Math.PI/2).rotateY(.12).translate(w*.39,y+d*.63,aft+1.24);
}
