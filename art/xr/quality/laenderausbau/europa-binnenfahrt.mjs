import {hull,house,rail,funnel} from "./europa-schiffbau.mjs";
import {harmonia} from "../slowakei/harmonia.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],wood=0x976f4b,light=0xe7dfc8,black=0x374041;
function roundedTunnel(f,w,y,start,end,ink){
  for(let k=0;k<8;k++){
    const edge=i=>{const a=i*Math.PI/8;return [Math.cos(a)*w,y+Math.sin(a)*w*.53];};
    const [ax,ay]=edge(k),[bx,by]=edge(k+1);panel(f,[[ax,ay,start],[bx,by,start],[bx,by,end],[ax,ay,end]],ink);
  }
}
function paddle(f,id){
  const swiss=id==="luzern",y=hull(f,{beam:.79,colour:swiss?0xe0dfd6:0x744f36,deckColour:wood});
  house(f,0,y,0,1.22,.43,5.56,light);f.box(0,y+.47,.32,1.64,.09,6.72,light);
  if(swiss)house(f,0,y+.52,-.86,1.22,.32,2.53,light);
  else for(const s of sides)for(const z of [1.72,2.45,3.12])f.rod([s*.58,y+.46,z],[s*.58,y+.86,z],.019,light);
  if(!swiss)f.box(0,y+.88,2.39,1.25,.06,1.76,light);
  funnel(f,0,y+.49,swiss?.34:-.30,swiss?1.32:1.53,.17,swiss?0xd7b76d:0x464744);
  for(const s of sides){
    const x=s*.86;
    f.rod([x*.90,y-.11,.1],[x*1.24,y-.11,.1],.55,light);
    if(swiss){
      f.rod([x*1.18,y-.11,.1],[x*1.25,y-.11,.1],.54,light);
      for(let i=-4;i<=4;i++){
        const z=i*.087,h=.22+.15*Math.cos(i*.24);f.box(x*1.261,y+.073,z+.1,.018,h,.038,0x6d797a);
      }
      seam(f,[[s*.042,.47,-4.9],[s*.34,.42,-4.45],[s*.61,.36,-3.39],[s*.73,.35,-1.8],[s*.73,.35,1.7],[s*.68,.36,3.70],[s*.56,.39,4.73]],.025,0x9c4039);
    }else for(let i=0;i<11;i++){
      const a=i*Math.PI/10;f.rod([x*1.25,y-.11,.1],[x*1.25,y-.11+.48*Math.sin(a),.1+.48*Math.cos(a)],.018,0x5e594e);
    }
    rail(f,s*.72,y+.53,-2.74,2.93);
  }
  f.rod([0,y,-3.0],[0,y+1.18,-2.98],.025,wood);
}
function ferry(f,id){
  const cat=id==="buergenstock",low=id==="limmat";
  if(cat){for(const x of [-.64,.64])hull(f,{x,beam:.32,depth:.65,colour:light});f.box(0,.66,0,1.92,.16,7.7,light);}
  else hull(f,{colour:low?0x244b63:0x374a61,deckColour:light});
  const y=cat?.75:.89;
  house(f,0,y,0,1.75,low?.32:.63,low?7.63:6.86,light);
  if(low){
    roundedTunnel(f,.841,y+.33,-3.7,3.7,"glass");
    for(let k=0;k<=15;k++)roundedTunnel(f,.852,y+.341,-3.7+k*.49,-3.66+k*.49,light);
  }else if(cat){
    house(f,0,y+.65,-.62,1.50,.38,4.93,light);
    f.box(0,y+1.06,-.57,1.58,.045,5.11,0x566c75);
    for(const s of sides)f.box(s*.89,y+.09,.13,.025,.115,6.07,0x387b87);
  }else{
    for(const s of sides){for(let j=0;j<9;j++)f.rod([s*.76,y+.67,-2.46+j*.63],[s*.76,y+1.13,-2.46+j*.63],.017,light);rail(f,s*.86,y+.67,-2.58,2.83);}
    f.box(0,y+1.15,.19,1.65,.056,5.77,light);house(f,0,y+.66,-2.94,1.25,.45,.93,light);
  }
}
function rescue(f,id){
  const rib=id==="buster",col=rib?0x54595b:0x202e56,top=hull(f,{colour:col,deckColour:0x696b66,depth:.71});
  if(rib){
    for(const s of sides){seam(f,[[s*.035,.83,-4.94],[s*.56,.83,-4.23],[s*.9,.77,-3.08],[s,.75,-1.7],[s,.75,2.44],[s*.88,.74,4.43]],.15,black);
      for(let i=0;i<3;i++){const z=-.17+i*1.03;f.box(s*.38,top+.18,z,.37,.31,.57,0x7c7a68);f.box(s*.38,top+.38,z+.22,.34,.37,.08,black);}}
    house(f,0,top,-1.66,.96,.55,.72,0x526161);
    for(const s of sides)f.rod([s*.68,top,3.12],[s*.61,top+1.15,3.1],.052,metal);
    f.rod([-.61,top+1.15,3.1],[.61,top+1.15,3.1],.054,black);
  }else{
    house(f,0,top,-.05,1.52,.87,4.24,0xe0782e);
    f.box(0,top+.90,-.05,1.6,.10,4.39,0xd68238);house(f,0,top+.96,.76,.94,.32,.95,0xdb8036);
    f.rod([0,top+.98,1.49],[0,top+1.82,1.52],.044,black);
    for(const s of sides){rail(f,s*.91,top+.03,-2.23,2.48);f.box(s*.965,.58,0,.021,.096,3.55,0xdd7e3b);}
  }
}
const metal=0x626969;
function cupa(f){
  const stations=[[-3.43,.11,.46],[-3.18,.207,.41],[-2.65,.267,.39],[-1.7,.307,.39],[-.6,.325,.37],[.65,.323,.39],[1.9,.297,.40],[2.78,.244,.415],[3.27,.19,.45],[3.43,.154,.49]];
  const ring=([z,w,h])=>[[-w,h,z],[-w*.96,h*.55,z],[-w*.75,h*.20,z],[-w*.32,0,z],[w*.32,0,z],[w*.75,h*.20,z],[w*.96,h*.55,z],[w,h,z],
    [w-.042,h-.008,z],[(w-.048)*.82,h*.45,z],[(w-.048)*.53,.078,z],[-(w-.048)*.53,.078,z],[-(w-.048)*.82,h*.45,z],[-w+.042,h-.008,z]];
  const rings=stations.map(ring),tones=[0x594333,0x594234,0x514033,0x4a3b31,0x544033,0x5a4435,0x584234,0x8c6c4b,0x66503d,0x594634,0x70573f,0x5d4937,0x70553c,0x8c6c4b];
  for(let i=1;i<rings.length;i++)for(let j=0;j<tones.length;j++){
    const k=(j+1)%tones.length;panel(f,[rings[i-1][j],rings[i][j],rings[i][k],rings[i-1][k]],tones[j]);
  }
  for(const r of [rings[0],rings.at(-1)])panel(f,r.slice(0,8),0x68513b);
  for(const [z,w,h] of [stations[1],stations.at(-2)])f.box(0,h-.015,z,w*1.87,.067,.15,0x74583e);
}
function openBoat(f,id){
  const gondola=id==="gondola",pletna=id==="pletna";
  const colour=gondola?0x302e30:wood,inner=gondola?0x462f35:0xcbac80;
  const stations=[[-5,.03,.87],[-4.30,.45,.49],[-3.03,.83,.36],[0,1,.32],[3.03,.86,.36],[4.28,.48,.49],[4.89,.04,.79]];
  if(pletna)stations.splice(4,3,[3.03,.98,.36],[4.28,.95,.38],[4.89,.88,.39]);
  const ring=([z,w,h])=>{const x=gondola?.15*Math.cos(z*.36):0;
    return [[x-w,h,z],[x-w*.82,.12,z],[x,.035,z],[x+w*.82,.12,z],[x+w,h,z],[x+w*.91,h-.04,z],[x,.13,z],[x-w*.91,h-.04,z]];};
  const rings=stations.map(ring);
  if(pletna)panel(f,[rings.at(-1)[0],rings.at(-1)[1],rings.at(-1)[2],rings.at(-1)[3],rings.at(-1)[4]],wood);
  for(let i=1;i<rings.length;i++)for(let j=0;j<8;j++){let k=(j+1)%8;panel(f,[rings[i-1][j],rings[i][j],rings[i][k],rings[i-1][k]],j<4?colour:inner);}
  for(const z of gondola?[-.35,.34]:[-2,-1,0,1,2])f.box(0,.38,z,1.50,.065,.25,gondola?0x874348:wood);
  if(gondola){
    const pts=[[0,.71,-4.95],[0,1.25,-5.03],[0,1.48,-4.85],[0,.93,-4.86]];panel(f,pts,"metal");
    for(let i=0;i<6;i++)f.box(0,.81+i*.079,-4.97,.062,.039,.30,"grey");
    f.box(0,.51,.48,1.17,.26,.12,0x873c43);
  }else if(pletna){
    for(const s of sides)for(const z of [-2.3,2.3])f.rod([s*.82,.39,z],[s*.82,1.52,z],.044,wood);
    roundedTunnel(f,.88,1.50,-2.55,2.53,0x4067a0);
    for(const z of [-2.55,-1.28,0,1.28,2.53])roundedTunnel(f,.90,1.50,z,z+.032,0x707a87);
    for(const s of sides)f.rod([s*.37,.88,2.93],[s*1.50,.15,3.86],.044,wood);
  }
}
function monitor(f,id){
  const sava=id==="sava",y=hull(f,{colour:sava?0xafb4af:0x707c79,depth:.55,stern:.45});
  house(f,0,y,0,1.20,.30,2.23,hullGrey);house(f,0,y+.32,-.28,.81,.25,.91,hullGrey);
  if(sava){
    f.rod([0,y+.27,.80],[0,y+1.94,.80],.12,hullGrey);f.rod([0,y+1.91,.8],[0,y+1.97,.8],.134,black);
    for(const s of sides){seam(f,[[s*.38,y,.88],[s*.38,y+.45,.88],[s*.38,y+.53,.82],[s*.38,y+.54,.72]],.066,hullGrey);}
  }else funnel(f,0,y+.35,.80,1.33,.13,metal);
  for(const z of sava?[-2.14,2.20]:[-2.16]){
    f.rod([0,y,z],[0,y+.28,z],sava?.48:.72,hullGrey);
    for(const s of sides)f.rod([s*.18,y+.19,z-.21],[s*.18,y+.21,z-(sava?1.05:.95)],.043,metal);
  }
  f.rod([0,y,-.06],[0,y+1.85,-.06],.031,metal);
  for(const s of sides)rail(f,s*.91,y+.035,-2.39,2.5);
}
const hullGrey=0x808887;
function fishing(f){
  const y=hull(f,{colour:0x776649,deckColour:wood,stern:.34});
  house(f,0,y,-1.15,1.27,.66,1.52,0xccac72);f.rod([0,y,-2.36],[0,y+1.49,-2.36],.055,wood);
  for(const s of sides)f.rod([s*.69,y,1.73],[s*.60,y+1.23,2.02],.048,wood);
  f.rod([-.60,y+1.23,2.02],[.60,y+1.23,2.02],.045,wood);
  for(let i=0;i<6;i++)f.rod([-.51,y+.14,2.53+i*.13],[.51,y+.14,2.53+i*.13],.110,0x647561);
}
export const riverDesigns={luzern:paddle,kisfaludy:paddle,buergenstock:ferry,limmat:ferry,dunaj:harmonia,
  shannon:rescue,buster:rescue,gondola:openBoat,pletna:openBoat,cupa,lajta:monitor,sava:monitor,kaszub:fishing};

