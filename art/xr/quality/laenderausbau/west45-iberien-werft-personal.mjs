import {CylinderGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1];
export function boatyard(f,{size:[w,l,h]}){
  // The boatwrights work outside in Gaia. The rear building supplies the masonry backdrop.
  const buildingX=-w*.32,buildingWidth=w*.32,wall=0xa19887,stone=0x827e73,timber=0x795a3e,end=l*.489;
  f.box(0,.08,0,w,.16,l,0x8d8976);
  f.box(buildingX,h*.481,0,buildingWidth,h*.938,l*.977,wall);
  const facade=buildingX+buildingWidth/2;
  f.box(buildingX,h*.972,0,buildingWidth*1.023,h*.055,l*.984,stone);
  const masonry=[0xa29682,0x9b9181,0xafa491,0x928b7c];
  for(let i=0;i<9;i++)for(let j=0;j<32;j++){
    const z=l*(-.478+(j+.46*(i%2))*.0302),y=h*(.072+i*.096);
    if((i*7+j*11)%4!==0)f.box(facade+.009,y,z,.028,h*.065,l*.026,masonry[(i*11+j*3)%4]);}
  for(let i=0;i<8;i++){const z=l*(-.422+.12*i),windowW=l*.057;
    for(const [cy,ch] of [[.312,.141],[.689,.250]]){
      if(cy<.4&&i%2===0)continue;
      const base=cy*h-ch*h/2,top=cy*h+ch*h/2;
      f.box(facade+.031,cy*h,z,.083,ch*h,windowW,0x3c3b36);
      for(const s of sides)f.box(facade+.07,cy*h,z+s*(windowW*.52),.12,ch*h+.044,.12,stone);
      const arch=[[facade+.074,top,z-windowW*.52],[facade+.074,top+.124,z-windowW*.26],[facade+.074,top+.161,z],[facade+.074,top+.124,z+windowW*.26],[facade+.074,top,z+windowW*.52]];
      seam(f,arch,.075,stone);
      f.box(facade+.075,base-.035,z,.15,.125,windowW+ .26,stone);
      if(cy>.4&&i%3!==1)f.box(facade+.083,cy*h,z,.025,ch*h,windowW*.90,0x645e50);
      else if(cy<.4)for(let k=-2;k<=2;k++)f.box(facade+.085,cy*h,z+k*.16*windowW,.024,ch*h,.049,stone);}}
  const hullX=w*.158,half=l*.409,height=h*.245;
  for(const z of [-.353,-.22,-.08,.08,.22,.35]){
    f.box(hullX,.31,z*l,w*.552,.28,.32,0x746956);
    for(const s of sides)f.rod([hullX+s*w*.198,.43,z*l],[hullX+s*w*.138,h*.177,z*l],.083,timber);}
  const sections=[[-1,.012,1.91],[-.96,.20,1.39],[-.90,.39,.99],[-.69,.76,.63],[-.42,.94,.56],[0,1,.53],[.44,.92,.58],[.70,.72,.70],[.91,.32,1.13],[.966,.15,1.57],[1,.014,2.00]];
  const point=(section,side,strake)=>{const [z,b,edge]=section;return [hullX+side*w*.176*b*(.62+.38*strake),.49+height*(edge+.018+(strake-1)*.49),z*half];};
  for(const s of sides)for(let i=1;i<sections.length;i++){
    for(let k=0;k<5;k++){const a=k/5,b=(k+1)/5;
      panel(f,[point(sections[i-1],s,a),point(sections[i],s,a),point(sections[i],s,b),point(sections[i-1],s,b)],[0x77583e,0x90704b,0x9f7952,0x987149,0x76563c][k]);}
    f.rod(point(sections[i-1],s,1),point(sections[i],s,1),.055,timber);
    if(i<sections.length-1){const left=point(sections[i],-1,.32),right=point(sections[i],1,.32);
      seam(f,[point(sections[i],-1,.99),left,[hullX,.47,sections[i][0]*half],right,point(sections[i],1,.99)],.061,0x624b35);}}
  for(let j=0;j<5;j++)f.box(w*.409,.31+j*.046,l*.128,w*.036,.041,l*(.312+j*.037),j%2?0xa88a62:timber,0,.033*j);
  for(const z of [-.30,-.01]){const cx=facade+w*.067,cz=z*l;
    for(const side of sides)for(const end of sides)f.rod([cx+side*.52,.15,cz+end*.74],[cx+side*.34,h*.449,cz+end*.46],.075,timber);
    f.box(cx,h*.46,cz,1.18,.16,1.56,timber);
    for(let j=0;j<5;j++)f.rod([cx-.44,.52+j*.56,cz+.63],[cx+.44,.52+j*.56,cz+.63],.061,timber);}
}
export function paradeSailor(f){
  const blue=0x202a3b,white=0xeae9dd,navy=0x263446;
  figure(f,{family:"uniform",headwear:"bare",suitColour:blue,fieldEquipment:false});
  f.joint="head";
  f.part(new CylinderGeometry(.143,.133,.055,28),navy,0,1.683,.006);
  f.part(new CylinderGeometry(.162,.141,.075,28),white,0,1.739,.006);
  f.box(0,1.682,-.128,.077,.014,.013,0xd2b878);
  f.joint="torso";
  f.box(0,.995,0,.451,.092,.332,white);
  f.box(0,.994,-.175,.072,.056,.016,0xa9a18e);
  f.box(0,1.293,.151,.342,.184,.019,0x35415a);
  for(const s of sides){
    f.rod([s*.19,1.38,-.079],[s*.012,1.244,-.177],.020,white);
    f.rod([s*.153,1.387,-.091],[s*.010,1.269,-.18],.009,white);
    f.box(s*.111,.935,-.161,.101,.115,.046,white);
    f.rod([s*.135,1.38,.081],[s*.171,1.328,-.141],.026,white);
    f.rod([s*.171,1.328,-.141],[s*.150,1.010,-.172],.023,white);}
  f.box(0,1.22,-.176,.045,.111,.028,navy,0,0,-.12);
  f.joint="armL";f.box(-.315,1.25,.003,.014,.059,.079,0x91413d);
  f.joint="torso";
}
export function waitingPilot(f){
  const suit=0x495a53,zip=0x777f72;
  figure(f,{family:"pilot",headwear:"bare",suitColour:suit,fieldEquipment:false});
  f.joint="head";
  f.egg(0,1.67,.013,.252,.151,.250,0x38352e);
  f.joint="torso";
  f.rod([0,1.025,-.158],[0,1.380,-.144],.011,zip);
  f.box(-.138,1.302,-.156,.112,.045,.013,0x263c43);
  f.egg(.128,1.287,-.166,.075,.084,.013,0x84917d);
  f.joint="armR";f.egg(.267,1.011,-.135,.234,.244,.236,0x838884);
  f.egg(.271,1.033,-.232,.202,.098,.097,0x293338);
  for(const s of sides)f.egg(.267+s*.115,1.012,-.132,.027,.099,.088,0x4c514c);
  seam(f,[[.322,1.046,-.211],[.357,.985,-.221],[.374,.932,-.158],[.332,.979,-.102]],.014,0x474b48);
  f.joint="torso";
}
