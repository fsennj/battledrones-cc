import {TorusGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";
import {person as fieldFigure} from "../slowakei/standort.mjs";

const sides=[-1,1],navy=0x424c54,gold=0xb7a36c,neoprene=0x363c3d;
function diver(f){
  f.egg(0,.967,0,.40,.38,.29,neoprene);
  f.egg(0,1.231,0,.478,.54,.315,neoprene);
  f.rod([0,1.35,0],[0,1.53,0],.09,neoprene);
  f.egg(0,1.591,0,.261,.309,.256,neoprene);
  for(const s of sides){
    const x=s*.112;
    f.rod([x,.95,0],[1.18*x,.54,s*.027],.116,neoprene,.090);
    f.rod([1.18*x,.54,s*.027],[1.26*x,.15,s*.043],.088,neoprene,.064);
    f.egg(1.27*x,.096,s*.043-.047,.166,.187,.275,"rubber");
    f.egg(1.18*x,.54,s*.027-.069,.148,.194,.068,0x4b5351);
    f.rod([s*.209,1.35,.007],[s*.265,1.13,-.027],.082,neoprene,.065);
    f.rod([s*.265,1.13,-.027],[s*.255,1.015,-.16],.067,neoprene,.053);
    f.egg(s*.255,.991,-.162,.103,.134,.097,"rubber");
    f.rod([s*.085,.996,.203],[s*.085,1.427,.203],.093,0x9aa4a1);
    f.egg(s*.085,1.425,.203,.185,.146,.185,0x9aa4a1);
    f.rod([s*.085,1.467,.203],[s*.085,1.510,.203],.039,"metal");
    for(const y of [1.10,1.34])f.rod([s*.085,y,.203],[s*.085,y+.035,.203],.098,"rubber");
    seam(f,[[s*.16,.99,-.085],[s*.16,1.25,-.15],[s*.125,1.43,-.043],[s*.12,1.43,.17]],.027,"rubber");
    f.box(s*.063,1.612,-.119,.126,.097,.075,"frame",0,-s*.14);
    f.box(s*.057,1.615,-.157,.094,.065,.019,"glass",0,-s*.14);
  }
  f.box(0,.996,-.146,.38,.056,.043,"rubber");
  f.egg(0,1.52,-.135,.088,.076,.077,"metal");
  seam(f,[[0,1.52,-.16],[.098,1.51,-.174],[.195,1.48,-.092],[.199,1.48,.105],[.087,1.50,.206]],.019,"rubber");
}
function guard(f,ceremonial){
  figure(f,{family:"militia",headwear:"bare"});
  f.parts=f.parts.filter(p=>p.userData.joint==="head");
  const coat=ceremonial?0x354c52:0x4c514c;
  for(const s of sides){
    f.egg(s*.10,.079,-.039,.169,.144,.276,"rubber");
    f.rod([s*.10,.13,0],[s*.10,.54,.009],.079,navy,.098);
    f.rod([s*.10,.52,.009],[s*.088,.98,0],.098,navy,.115);
    f.rod([s*.208,1.34,0],[s*.252,1.11,.012],.080,coat,.066);
    f.rod([s*.252,1.11,.012],[s*.245,.966,-.035],.067,coat,.051);
    f.egg(s*.244,.936,-.038,.105,.134,.10,"white");
    f.box(s*.165,1.24,-.131,.099,.061,.033,coat);
  }
  f.hull([[.90,.180,0,.121],[1.05,.191,0,.140],[1.26,.234,0,.150],[1.38,.174,0,.118]],coat,14);
  f.parts.at(-1).rotateX(-Math.PI/2);
  for(let j=0;j<4;j++)f.egg(0,1.03+j*.079,-.151,.024,.024,.016,gold);
  for(const s of sides)f.box(s*.074,1.32,-.11,.086,.112,.039,0x3d4644,0,0,s*.37);
  seam(f,[[.16,1.386,-.074],[.214,1.36,-.113],[.243,1.25,-.105],[.205,1.183,-.093],[.153,1.26,-.125]],.011,gold);
  f.egg(0,1.693,-.050,.307,.045,.301,"rubber");f.egg(0,1.727,.007,.316,.127,.286,coat);
  f.box(0,1.716,-.142,.037,.040,.016,gold);
  if(ceremonial){
    f.egg(0,1.697,.002,.311,.032,.284,gold);
    for(let j=0;j<3;j++)f.egg(0,1.04+j*.014,0,.381,.012,.291,gold);
    for(const s of sides)seam(f,[[s*.155,1.375,-.078],[s*.197,1.31,-.125],[s*.202,1.239,-.136],[s*.151,1.202,-.149],[s*.103,1.248,-.161]],.009,gold);
  }
}
export function person(f,{id,ceremonial}){
  if(id==="potapljac")return diver(f);
  if(id==="gardist")guard(f,ceremonial);
  else if(id==="gornik"){
    figure(f,{family:"alpine"});
    for(let j=0;j<4;j++)f.part(new TorusGeometry(.114,.015,6,22),0xa88051,-.12,1.20,.32+j*.016);
    for(const s of sides)f.box(s*.215,.779,.035,.053,.076,.065,"metal");
  }else fieldFigure(f,{id:({vojak:"strelec",medic:"zdravotnik",pilot:"pilot"})[id]});
  for(const [j,c] of ["white",0x445f86,0xa64d4b].entries())f.box(.300,1.33-j*.017,.012,.018,.016,.078,c);
}
