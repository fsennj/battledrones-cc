import {gable,opening} from "../tschechien/standort.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
import {uniform} from "./portugal-personal6.mjs";
import {bomba,raft,winch,stretcher} from "./portugal-rettungsgeraete6.mjs";
import {belem,roca,navalSchool,aveiroDecor} from "./portugal-architektur6.mjs";
import {chaimite,pandur,leopard,fireRear} from "./portugal-fahrzeuge6.mjs";
import {transport,helicopterPT,trainer} from "./portugal-luftfahrt6.mjs";
import {tram,cp1400,vineyard,vamtac} from "./portugal-verkehr6.mjs";
import {bridgeFinish,sagres} from "./portugal-schiffe6.mjs";
import {granaryOnStilts} from "./west45-espana.mjs";
import {unimog} from "./west45-iberien-fahrzeuge.mjs";
import {lightTower,maintenanceStand} from "./west45-iberien-geraete.mjs";
import {boatyard,waitingPilot} from "./west45-iberien-werft-personal.mjs";
const sides=[-1,1],blue=0x4d6281,navy=0x344960,white=0xe0ddce,red=0xa25f49,grey=0x969894;
function costaNova(f,{size:[w,l,h]}){
  const e=h*.651;f.box(0,e/2,0,w,e,l,white);gable(f,0,0,w*1.065,l*1.018,e,h-e,0x615f61,white);
  for(const s of sides){
    const z=s*l*.505;for(let j=-8;j<=8;j++){
      const x=j*w*.058,top=e+(h-e)*(1-Math.abs(x)/(w*.503));
      f.box(x,top*.5,z,w*.029,top,.053,navy);}
    for(const k of [-.314,.313]){f.box(w*k,h*.375,z+s*.044,w*.188,h*.282,.058,white);
      f.box(w*k,h*.373,z+s*.083,w*.146,h*.239,.043,0x586b75);
      f.box(w*k,h*.373,z+s*.109,.039,h*.237,.025,white);
      f.box(w*k,h*.374,z+s*.11,w*.146,.041,.026,white);}
    f.box(0,h*.252,z+s*.056,w*.225,h*.502,.084,white);
    for(let j=0;j<21;j++)f.box(s*w*.507,e*.5,l*(-.481+j*.048),.042,e,l*.024,navy);}
}
function azulejoStation(f,{size:[w,l,h]}){
  for(const [z,portion,hh,wide] of [[-.345,.306,.680,.817],[.012,.408,.81,1],[.354,.272,.678,.794]]){
    const len=l*portion,x=0,ww=w*wide,top=h*hh,zz=z*l;
    f.box(x,top*.5,zz,ww,top,len,white);gable(f,x,zz,ww*1.035,len*1.025,top,h*.164,red,white);
    for(const s of sides){f.box(s*ww*.503,top*.207,zz,.049,top*.307,len*.928,0xb8c7ca);
      for(let i=0;i<15;i++)for(let j=0;j<4;j++){
        const yy=top*(.108+j*.064),pos=zz+len*(-.44+i*.0625);
        f.box(s*ww*.506,yy,pos,.052,top*.024,len*.023,(i+j)%3?blue:0x829bb0,0,0,s*.39);}
      for(const k of [-.258,.26])opening(f,s*ww*.506,top*.666,zz+len*k,len*.142,top*.253,-s*Math.PI/2,false);}
    if(hh>.7){const zi=zz-len*.108;for(const ss of sides){
      f.box(ss*ww*.517,top*.795,zi,.11,top*.115,len*.314,blue);f.rod([ss*ww*.515,top*.887,zi],[ss*ww*.526,top*.891,zi],ww*.068,white);}}
  }
}
function academy(f,{size:[w,l,h]}){
  for(const [x,width,depth,level] of [[-.336,.328,.658,.487],[0,.353,.946,.739],[.336,.328,.658,.487]]){
    const xx=w*x,ww=w*width,dd=l*depth,top=h*level,z=-dd*.505;
    f.box(xx,top*.5,0,ww,top,dd,0xbeBCae);f.box(xx,top,0,ww*1.038,.138,dd*1.038,0x9e9e92);
    for(let j=0;j<5;j++)for(const floor of [.32,.744])opening(f,xx+ww*(-.383+j*.192),floor*top,z,ww*.115,top*.178,0,false);
    if(!x){f.box(0,h*.851,0,w*.245,h*.221,l*.347,0xc3c0af);f.box(0,h*.864,-l*.178,w*.216,h*.114,.061,0x546c76);
      f.box(0,h*.966,0,w*.271,.162,l*.379,grey);f.rod([0,h*.970,0],[0,h,0],.066,grey);}}
}
function tejoBuoy(f,{size:[w,l,h]}){
  const green=0x468268;
  f.rod([0,.07*h,0],[0,.176*h,0],w*.439,green,w*.499);
  f.rod([0,.176*h,0],[0,.246*h,0],w*.499,green,w*.35);
  for(let j=0;j<3;j++){const a=j*2*Math.PI/3;
    f.rod([w*.228*Math.sin(a),h*.231,l*.228*Math.cos(a)],[w*.09*Math.sin(a),h*.648,l*.09*Math.cos(a)],w*.024,green);}
  f.rod([0,h*.585,0],[0,h*.694,0],w*.129,green);
  f.rod([0,h*.694,0],[0,h*.782,0],w*.085,0xc0c5a5);
  f.rod([0,h*.778,0],[0,h*.812,0],w*.112,green);
  f.rod([0,h*.81,0],[0,h*.875,0],w*.032,green);
  f.rod([0,h*.871,0],[0,h*.997,0],w*.151,green,w*.004);
}
function rescueBoathouse(f,{size:[w,l,h]}){
  const e=h*.718,front=-l*.48,wall=w*.054;
  for(const s of sides)f.box(s*(w-wall)*.5,e/2,0,wall,e,l,white);
  f.box(0,e*.50,l*.473,w,e,wall,white);gable(f,0,0,w*1.032,l*1.016,e,h-e,red,white);
  f.box(0,h*.030,0,w-wall*2,h*.06,l,0x87837b);
  for(const s of sides){f.box(s*w*.438,e*.455,front,w*.085,e*.91,.126,red);
    f.box(s*w*.307,e*.423,front+.21,w*.164,e*.85,.129,0xa45445);
    for(let j=0;j<8;j++)f.box(s*w*.307+w*(-.068+j*.019),e*.423,front+.136,.022,e*.82,.02,0x864c41);}
  f.box(0,e*.958,front,w*.90,e*.084,.165,white);
}
export function portugueseDrawing(f,row){
  const draw={"unimog-1300l":unimog,"douro-boathouse":boatyard,vorfeld:maintenanceStand,"mobiler-einsatzlichtmast":lightTower,pilot:waitingPilot,"costa-nova":costaNova,"azulejo-bahnhof":azulejoStation,espigueiro:granaryOnStilts,academy:navalSchool,"torre-de-belem":belem,"farol-do-cabo-da-roca":roca,
    "guarda-nacional-republicana":uniform,diver:uniform,"nadador-salvador":uniform,bergrettung:uniform,sailor:uniform,
    "bombeiros-pump":bomba,"rettungsinsel-mit-sonnendach":raft,"douro-winch":winch,seenotrettung:stretcher,
    "chaimite-v-200":chaimite,pandur,"leopard-2a6":leopard,kc390:transport,c295:transport,"p-3c-orion":transport,
    "eh101-merlin":helicopterPT,uh60:helicopterPT,"alpha-jet":trainer,"dhc-1-chipmunk":trainer,
    lisboa:tram,"cp-1400":cp1400,douro:vineyard,"uro-vamtac-st5":vamtac,"nrp-sagres":sagres,tejo:tejoBuoy,boathouse:rescueBoathouse}[row.id];
  if(!draw)return false;
  draw(f,row);
  if(row.id==="azulejo-bahnhof")aveiroDecor(f,row);
  return true;
}
export function portugueseFinish(f,{id,size:[w,l,h]}){
  bridgeFinish(f,{id,size:[w,l,h]});
  if(id==="bombeiros")fireRear(f,{size:[w,l,h]});
  const tint=p=>dutchTint(f,p);
  if(id==="nrp-d-carlos-i"){
    const z=l*.125;f.box(0,h*.362,z,w*.33,h*.506,l*.093,white);f.box(0,h*.572,z,w*.282,h*.215,l*.06,0xbba34c);
    f.box(0,h*.682,z,w*.296,h*.034,l*.065,0x454746);
    for(const [j,x] of [-.22,0,.22].entries())f.rod([w*x,h*.706,l*.142],[w*x,h*(.792-j*.014),l*.142],.126,0x414744);}
  if(id==="cp-1400"){tint({[0xb16b38]:0xb8563c});
    for(const s of sides){const z=s*l*.481;for(let j=-2;j<=2;j++)f.box(j*w*.114,h*.424,z,w*.056,h*.237,.035,white,0,0,-.64);
     f.box(s*w*.419,h*.274,0,.038,.055,l*.85,white);}}
  if(id==="lisboa"){tint({[0xd3aa49]:0xd6af4d});for(const s of sides){
    f.box(0,h*.538,s*l*.485,w*.735,h*.228,.06,0x755b42);for(const x of [-.208,0,.208])f.box(w*x,h*.541,s*l*.491,w*.181,h*.185,.051,0x697873);
    f.rod([0,h*.359,s*l*.494],[0,h*.359,s*l*.503],w*.054,white);}}
  if(id==="rettungsinsel-mit-sonnendach")tint({[0xc97b41]:0xc9a441,[0xe28d47]:0xf0c857,[0xbc6b3d]:0xc7a24d});

  if(id==="bombeiro"){tint({[0x354857]:0xaa473a,[0xd1b967]:0x9d453b});}
  if(id==="nadador-salvador"){tint({[0xc67842]:0xc8a639,[0x3d483e]:0xac503f});}
  if(id==="dhc-1-chipmunk"){tint({[0x586049]:0xd8d5c7});for(const s of sides){
    f.slab([[s*w*.386,-l*.087],[s*w*.473,-l*.062],[s*w*.469,l*.059],[s*w*.385,l*.084]],h*.384,.019,0xc7774b);}}
  if(id==="alpha-jet"){tint({[0xa04c43]:0xc9c9be});for(const s of sides){
    f.box(s*.072,h*.719,l*.357,.041,h*.19,l*.101,0xa4493f);f.box(s*.097,h*.746,l*.335,.025,h*.121,l*.052,0x4f7963);}}

}

