import {bugatti35b} from "./monaco-bugatti.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {arch,gable,glass,dark,light,metal,wood,sides,ring,tint} from "./europa-klein45-form.mjs";
import {transitBus} from "./europa-klein45-bergbetrieb.mjs";
import {malteseSwimmer,malteseWorkshop} from "./europa-klein45-malta-werkstatt.mjs";
import {princessAlice,solarFerry} from "./europa-klein45-monaco-hafen.mjs";
const cream=0xdfc9a3,ochre=0xc8ab84,pink=0xc7a787,slate=0x626d70;
function archedPane(f,x,y,z,r,straight,stone){
  f.box(x,y+straight/2,z,2*r,straight,.11,glass);
  f.rod([x,y+straight,z-.05],[x,y+straight,z+.051],r,glass);
  arch(f,x,y+straight,z-.1,r+.087,.17,.18,stone);
}
function palace(f){
  f.box(3.5,4.71,0,34.6,9.42,19,cream);f.box(3.5,9.52,0,34.8,.34,19.25,ochre);
  f.box(3.5,4.64,-9.62,34.49,.46,.62,light);
  for(let j=0;j<11;j++){const x=19-j*2.74;archedPane(f,x,5.32,-9.57,.72,1.54,light);if(j<6)f.box(x,2.91,-9.57,.66,1.32,.095,glass);}
  for(let j=0;j<5;j++){const x=3.63-j*2.73;archedPane(f,x,1.13,-9.76,.94,1.84,cream);}
  for(const [x,z,w,d,h] of [[-13.11,-3.69,6.4,9.41,17.43],[-18.17,3.79,5.69,9.67,13.92],[19.1,.22,3.85,7.65,10.9]]){
    f.box(x,h/2,z,w,h,d,ochre);
    f.box(x,h-.52,z,w*1.06,.49,d*1.04,cream);
    for(const a of sides)for(let i=0;i<4;i++)f.box(x+w*(i/4-.37),h+.27,z+a*d*.46,w*.128,.79,d*.13,cream);
    archedPane(f,x,h*.65,z-d*.505,.39,.99,cream);
  }
}
function casino(f){
  f.box(0,4.54,0,26.7,9.08,14.40,pink);
  for(const y of [.43,4.24,8.80])f.box(0,y,0,26.93,.32,14.67,cream);
  for(const x of [-11.15,-8.9,8.9,11.15])for(const y of [2.0,6.4])f.box(x,y,-7.27,1.22,2.05,.12,glass);
  f.box(0,4.72,-5.49,12.68,9.43,4.69,ochre);
  for(const x of [-4.58,-2.29,0,2.29,4.58]){f.box(x,4.71,-7.91,.26,9.36,.39,cream);if(x!==4.58)f.box(x+1.14,6.58,-7.90,1.68,2.25,.12,glass);}
  f.box(0,3.75,-8.47,11.98,.26,2.24,slate);
  for(const s of sides){
    const x=s*6.22;f.box(x,6.11,-5.49,3.68,12.22,4.96,cream);
    f.box(x,12.26,-5.49,3.94,.36,5.13,ochre);f.egg(x,12.83,-5.49,3.91,5.12,4.97,ochre);
    f.rod([x,14.84,-5.49],[x,16.72,-5.49],.135,slate,.044);
    archedPane(f,x,10.12,-8.02,.47,.89,ochre);
    for(let j=0;j<2;j++){const dx=s*(9.3+j*2.63);f.box(dx,9.71,-4.4,1.52,1.38,1.62,ochre);f.egg(dx,10.48,-4.4,1.64,.82,1.81,cream);}
  }
  f.rod([0,10.23,-7.86],[0,10.23,-8.12],1.24,cream);f.rod([0,10.23,-8.14],[0,10.23,-8.23],.75,dark);
  for(const [xx,yy] of [[.24,10.64],[-.31,10.26]])f.rod([0,10.23,-8.25],[xx,yy,-8.25],.051,light);
}
function devote(f){
  f.box(-.62,3.02,.31,8.24,6.04,18.8,cream);gable(f,-.62,6.02,.31,8.63,19.33,2.71,0x89654d);
  f.box(-.57,3.02,-9.29,9.68,6.04,.91,cream);f.box(-.57,7.59,-9.28,6.19,3.16,.83,cream);
  panel(f,[[-3.66,9.15,-9.80],[2.52,9.15,-9.80],[-.57,12.78,-9.80]],cream);
  for(const y of [5.93,9.07])f.box(-.57,y,-9.71,y<8?9.74:6.38,.25,.48,light);
  archedPane(f,-.57,.09,-9.87,.98,3.13,light);archedPane(f,-.57,6.22,-9.80,.55,1.55,light);
  for(const x of [-3.81,2.63])archedPane(f,x,.62,-9.85,.49,2.22,light);
  for(const s of sides)f.box(-.57+s*1.13,10.12,-9.78,.36,1.73,.37,cream);
  f.rod([-.57,12.72,-9.36],[-.57,13.9,-9.36],.093,slate);f.box(-.57,13.52,-9.36,.79,.14,.18,slate);
  const x=-4.27,z=-4.57;f.box(x,5.0,z,2.25,10.0,2.30,cream);
  for(const s of sides)for(const t of sides)f.box(x+s*.91,12.57,z+t*.94,.39,5.24,.41,ochre);
  arch(f,x,13.91,z-.93,.72,.26,.49,cream);f.box(x,15.21,z,2.41,.33,2.49,cream);f.egg(x,15.36,z,2.35,1.57,2.43,cream);
  f.rod([x,15.99,z],[x,16.85,z],.092,slate);
}
function yachtClub(f){
  const deckHeights=[3.7,7.6,11.4,15.2,18.8,22];
  deckHeights.forEach((y,i)=>{
    const l=204-i*20.5,z=i*4.11,w=27.4-i*.73,h=i?y-deckHeights[i-1]:y;
    f.box(0,y-h/2,z,w*.77,h,l*.945,glass);
    const polygon=[[-w*.47,z-l*.49],[w*.32,z-l*.50],[w*.50,z-l*.43],[w*.50,z+l*.403],[w*.30,z+l*.50],[-w*.45,z+l*.49],[-w*.50,z+l*.44],[-w*.50,z-l*.40]];
    f.slab(polygon,y-.29,.35,light);
    for(const s of sides)for(let j=0;j<17;j++)f.box(s*w*.387,y-h/2,z+l*(j/17-.46),.17,h,.21,light);
  });
  for(const z of [-20.5,28.9]){f.rod([0,22,z],[0,30,z],.17,light,.084);for(const s of sides)f.rod([s*5.88,22,z],[0,28.74,z],.061,metal);}
}
function pelorus(f){const brass=0xb79754;
  f.rod([0,0,0],[0,.12,0],.34,metal);f.rod([0,.11,0],[0,.94,0],.16,brass,.132);
  f.rod([0,.93,0],[0,1.035,0],.267,brass,.409);f.rod([0,1.032,0],[0,1.087,0],.409,dark);
  ring(f,0,1.092,0,.395,.032,brass,"y");
  for(let j=0;j<16;j++){const a=j*Math.PI/8;f.box(.327*Math.sin(a),1.100,.327*Math.cos(a),.015,.013,.058,light,0,a);}
  f.box(0,1.131,0,.061,.037,.646,brass);
  for(const s of sides){f.box(0,1.224,s*.287,.083,.182,.038,brass);f.box(0,1.251,s*.31,.026,.093,.013,dark);}
}
export const monacoStudies={grandprix:bugatti35b,alice:princessAlice,"bateau-bus":solarFerry,palais:palace,casino,devote,club:yachtClub,optique:pelorus,plongeur:f=>malteseSwimmer(f,{id:"ghaddas"}),"deux-roues":malteseWorkshop.bizzilla,cam:f=>{transitBus(f,{id:"cam"});tint(f,[0xeab630],0xe6e6dd);for(const s of sides)f.box(s*1.246,.77,0,.046,.27,11.40,0xb83e42);}};

