import {spanishVessels} from "./spanien-schiffsprofile.mjs";
import {spanishLandDrawings} from "./spanien-landkonturen.mjs";
import {greyNH90, flyingHornet} from "./spanien-flugkonturen.mjs";
import {spanishC295} from "./irland-flugzeuge6.mjs";
import {displayTrainer} from "./spanien-schulflugzeuge.mjs";
import {elcano} from "./spanien-elcano.mjs";
import {greimPortrait, flightSuitPortrait, medicalPortrait} from "./spanien-portraets.mjs";
import {harbourPilot,vamtac} from "./spanien-lotse-vamtac6.mjs";
import {marin, berdeogas, terracedHouses, depot, hangarH6} from "./spanien-bauten6.mjs";
import {Shape,ExtrudeGeometry} from "three";
import {gable,opening} from "../tschechien/standort.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
import {umeEngine, renfe, harbourBuoy, passengerStairs, lifeRaft} from "./spanien-zivile-fahrzeuge.mjs";
import {pegaso} from "./west45-iberien-fahrzeuge.mjs";
import {wildfirePump,lightTower,shelter} from "./west45-iberien-geraete.mjs";
import {paradeSailor} from "./west45-iberien-werft-personal.mjs";
const signs=[-1,1],stone=0xa49f8c,slate=0x767974,terra=0xa36449,trim=0xd7d1bf;
export function granaryOnStilts(f,{country,size:[w,l,h]}){
  const galicia=country==="ES",base=h*.289,top=h*.759,col=galicia?0x8d8e7e:stone;
  for(const x of signs)for(const z of [-.39,0,.39]){
    const xx=x*w*.349,zz=z*l;f.rod([xx,.015,zz],[xx,base,zz],w*.102,col,w*.087);
    f.rod([xx,base,zz],[xx,base+h*.055,zz],w*.174,col,w*.168);}
  f.box(0,h*.364,0,w*.973,h*.088,l,col);
  for(const x of signs)for(let k=0;k<34;k++){
    const z=l*(-.483+k*.0292);f.box(x*w*.473,(h*.402+top)/2,z,w*.061,top-h*.402,l*.022,col);
    if(k%9===0)f.box(x*w*.474,(h*.405+top)/2,z,w*.101,top-h*.394,l*.039,0x9a9685);}
  for(const s of signs){f.box(0,(h*.402+top)/2,s*l*.488,w*.968,top-h*.402,l*.035,col);
    f.box(0,h*.549,s*l*.512,w*.361,h*.276,.048,0x776e5d);}
  gable(f,0,0,w*1.074,l*1.021,top,h*.174,galicia?0x837d62:col,col);
  for(const s of signs){const z=s*l*.479;if(galicia&&s>0)continue;
    f.rod([0,h*.917,z],[0,h*.999,z],.054,col);f.rod([-.112,h*.965,z],[.112,h*.965,z],.047,col);}
}
function delfin(f,{size:[w,l,h]}){
  const ink=0x40494c,deck=0x535c5f;
  const sections=[[-.499,.005,.393,.011],[-.468,.205,.357,.074],[-.412,.341,.324,.148],[-.318,.435,.292,.192],[-.099,.49,.282,.213],[.161,.491,.282,.216],[.294,.415,.293,.18],[.393,.281,.301,.122],[.485,.051,.318,.051],[.5,.003,.326,.013]];
  f.hull(sections.map(([z,r,y,ry])=>[z*l,w*r,h*y,h*ry]),ink,30);
  const top=[[0,-.498],[-.183,-.41],[-.253,-.29],[-.258,.29],[-.12,.418],[0,.474],[.12,.418],[.258,.29],[.253,-.29],[.183,-.41]];
  f.slab(top.map(([x,z])=>[x*w,z*l]),h*.444,h*.059,deck);
  f.egg(0,h*.527,-l*.394,w*.411,h*.169,l*.054,ink);
  const sail=[[-.121,.059,.639,.133],[-.108,.113,.643,.153],[-.076,.141,.648,.164],[.064,.148,.651,.164],[.091,.131,.647,.157],[.108,.063,.631,.140]];
  f.hull(sail.map(([z,r,y,ry])=>[z*l,r*w,y*h,ry*h]),ink,16);
  for(const [z,frac] of [[-.066,.94],[-.031,1],[.029,.965],[.069,.893]])f.rod([0,h*.799,z*l],[0,h*frac,z*l],.057,deck);
  for(const s of signs)for(let j=0;j<36;j++){const z=l*(-.282+j*.0157);f.box(s*w*.256,h*.477,z,.040,.105,.142,0x313a3e);}
}
function tidalStore(f,{size:[w,l,h]}){
  const wall=h*.825,shape=new Shape(),ground=h*.091,r=l*.107,spring=h*.185;
  shape.moveTo(-l/2,ground);
  for(const z of [-.316*l,0,.316*l]){shape.lineTo(z-r,ground);shape.lineTo(z-r,spring);
    shape.absarc(z,spring,r,Math.PI,0,true);shape.lineTo(z+r,ground);}
  shape.lineTo(l/2,ground);shape.lineTo(l/2,wall);shape.lineTo(-l/2,wall);shape.closePath();
  f.part(new ExtrudeGeometry(shape,{depth:w,bevelEnabled:false,curveSegments:12}),stone,-w/2,0,0,0,Math.PI/2);
  gable(f,0,0,w*1.03,l*1.018,wall,h*.175,terra,stone);
  for(const s of signs)for(const z of [-.297,0,.297])opening(f,s*w*.504,h*.654,l*z,w*.107,h*.188,-s*Math.PI/2);
}
const spanishModels = {
  ...spanishLandDrawings,
  ...spanishVessels,
  "ef-18m-hornet": flyingHornet,
  nh90: greyNH90,
  "casa-c-295": spanishC295,
  "pilatus-pc-21": displayTrainer,
  "casa-c-101-aviojet": displayTrainer,
  "juan-sebastian-de-elcano": elcano,
  greim: greimPortrait,
  pilot: flightSuitPortrait,
  sanitatsdienst: medicalPortrait,
  practico: harbourPilot,
  "uro-vamtac": vamtac,
  ume: umeEngine,
  atlantik: harbourBuoy,
  vorfeld: passengerStairs,
  seenotrettungsinsel: lifeRaft,
  arcade: marin,
  hangar: hangarH6,
  "andalusische-lokremise": depot,
  "kastilisches-stadthaus": terracedHouses,
  "pegaso-3046": pegaso,
  "waldbrandpumpe-auf-rahmen": wildfirePump,
  "mobiler-einsatzscheinwerfer": lightTower,
  "ume-tent": shelter,
  sailor: paradeSailor,
  "renfe-252": renfe,
  "galicischer-horreo": berdeogas,
  "kantabrischer-fischereischuppen": tidalStore,
  isaac: delfin
};

export function spanishDrawing(f, row) {
  const draw = spanishModels[row.id];
  if (!draw) return false;
  draw(f, row);
  return true;
}

export function spanishFinish(f,{id,size:[w,l,h]}){
  const tint=p=>dutchTint(f,p);
  if(id==="guardia-real"){tint({[0x63735d]:0x374457});f.egg(0,1.811,.002,.156,.278,.149,0x9c4542);f.box(0,1.726,-.121,.088,.066,.017,0xd0aa55);}
  if(id==="ume-fireman"){tint({[0x354857]:0xaf5135,[0xd1b967]:0xd2a34d});}
  if(id==="la-mancha"){f.box(0,h*.144,w*.205,w*.071,h*.249,.069,0x666351);}
}

