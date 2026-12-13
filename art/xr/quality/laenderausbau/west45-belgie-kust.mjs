import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

import {hullLabel} from "./schiffskennungen.mjs";

const sides=[-1,1], ivory=0xe5e1cd, white=0xe3e1d4, steel=0x647172;
function block(f,x,y,z,w,h,d,ink){f.box(x,y+h*.5,z,w,h,d,ink);}

export function belgianVessel(f,{id,size:[w,l,h]}){
  const survey=id==="rv-belgica",paint=survey?white:0x315e48,deck=survey?0x858c86:0x88795f;
  const stations=[[-.50,.015,.39],[-.455,.24,.37],[-.36,.69,.32],[-.22,.95,.273],[0,1,.231],[.32,.98,.213],[.49,survey?.926:.76,.211]];
  const rings=stations.map(([z,width,free])=>{const rim=h*free*(survey?1.22:.90);
    return [[-w*width*.5,rim,z*l],[w*width*.5,rim,z*l],[w*width*.462,rim*.55,z*l],[w*width*.366,rim*.23,z*l],[w*width*.24,.025,z*l],[-w*width*.24,.025,z*l],[-w*width*.366,rim*.23,z*l],[-w*width*.462,rim*.55,z*l]];});
  for(let i=1;i<rings.length;i++){
    for(let j=0;j<8;j++){const k=(j+1)%8;panel(f,[rings[i-1][j],rings[i-1][k],rings[i][k],rings[i][j]],j===0?deck:j>=3&&j<=5?0x535755:paint);}
  }
  panel(f,rings[0],paint);panel(f,rings.at(-1),paint);
  for(const s of sides){
    const edge=rings.map(r=>r[s<0?0:1]);
    seam(f,edge,survey?.087:.083,survey?steel:ivory);
    for(let i=1;i<edge.length;i++){const a=edge[i-1],b=edge[i];
      for(let k=0;k<5;k++){const t=k/5,x=a[0]+(b[0]-a[0])*t,y=a[1]+(b[1]-a[1])*t,z=a[2]+(b[2]-a[2])*t;f.rod([x,y,z],[x,y+.47,z],.038,steel);}}
    seam(f,edge.map(([x,y,z])=>[x,y+.46,z]),.039,steel);
  }
  if(!survey){
    const labelRings=rings.map(r=>[r[0],r[1],r[2],r[3],r[6],r[7]]);
    hullLabel(f,labelRings,"O.129",-l*.218,h*.165,h*.046,ivory);
    hullLabel(f,labelRings,"AMANDINE",-l*.113,h*.167,h*.020,ivory);
  }
  const bz=-l*(survey?.167:.08),base=h*(survey?.296:.26);
  block(f,0,base-.18,bz,w*.83,h*.118,l*.27,ivory);
  for(const s of sides)for(let j=0;j<7;j++)f.box(s*w*.42,base+h*.065,bz+l*(j-3)*.033,.07,h*.048,l*.018,0x48595c);
  if(survey){
    block(f,0,base+h*.108,bz,w*.78,h*.126,l*.213,white);
    const floor=base+h*.232;block(f,0,floor,bz,w*.985,.29,l*.229,white);
    const y=floor+.28;block(f,0,y,bz,w*.917,h*.094,l*.195,white);
    for(let j=-6;j<=6;j++)f.box(j*w*.064,y+h*.051,bz-l*.1,w*.054,h*.055,.10,0x415761);
    for(const s of sides)for(let j=-3;j<=3;j++)f.box(s*w*.465,y+h*.051,bz+j*l*.023,.105,h*.055,l*.019,0x415761);
    block(f,0,y+h*.093,bz,w*.976,.25,l*.222,white);
    for(const [z,t] of [[bz+l*.046,.97],[bz-l*.163,.84]]){
      const bottom=z<bz?h*.334:y+h*.095,top=t*h;
      for(const s of sides){f.rod([s*w*.068,bottom,z+l*.012],[s*w*.024,top,z],.12,steel);f.rod([s*w*.055,bottom+(top-bottom)*.28,z],[0,top-.6,z],.095,steel);}
      for(const k of [.43,.59,.77])f.box(0,bottom+(top-bottom)*k,z,w*(1-k)*.83,.19,.29,steel);
      f.egg(0,top,z,.84,1.05,.84,white);
      f.egg(w*.056,bottom+(top-bottom)*.67,z,.66,.78,.66,white);
    }
    const stackZ=-l*.015;
    block(f,0,h*.217,stackZ,w*.237,h*.489,l*.095,white);
    block(f,0,h*.707,stackZ,w*.237,h*.099,l*.095,0x41494b);
    for(let j=0;j<4;j++)f.box(0,h*(.811+j*.013),stackZ,w*.255,.095,l*.107,0x485052);
    for(const s of sides)for(const t of sides)f.rod([s*w*.053,h*.78,stackZ+t*l*.021],[s*w*.054,h*.879,stackZ+t*l*.023],.16,0x454c4e);
    for(const s of sides){
      const x=s*w*.34,z=l*.374;block(f,x,h*.24,z,w*.123,h*.170,l*.083,white);
      f.box(x,h*.423,z,w*.240,.30,l*.127,white);
      for(const sign of sides)f.rod([x+sign*w*.071,h*.423,z+l*.035],[x+sign*w*.071,h*.527,z-l*.032],.17,white);
      f.rod([x-w*.073,h*.528,z-l*.032],[x+w*.075,h*.528,z-l*.032],.19,white);
      f.rod([x,h*.528,z-l*.032],[x,h*.478,z+l*.062],.15,0xc9cabc);
      f.rod([x,h*.478,z+l*.062],[x,h*.438,z+l*.064],.069,steel);
      f.egg(s*w*.314,h*.329,l*.073,w*.119,.66,l*.09,0xb64d38);}
    f.rod([-w*.262,h*.280,l*.472],[w*.262,h*.280,l*.472],.247,0x3a4346);
    f.rod([-w*.11,h*.302,l*.113],[w*.11,h*.302,l*.113],.77,0x626f71);
    for(const s of sides)f.rod([s*w*.115,h*.302,l*.113],[s*w*.122,h*.302,l*.113],.912,steel);
    f.rod([0,h*.29,l*.173],[0,h*.661,l*.175],.116,white);
    // Aft deck sides rise towards the two machinery platforms, leaving the transom gap open.
    for(const s of sides){
      const side=[[.087,.255],[.166,.254],[.245,.249],[.389,.248],[.482,.247]],rail=[[.087,.392],[.166,.384],[.245,.415],[.389,.469],[.482,.458]];
      for(let j=1;j<side.length;j++){
        const p=(z,y)=>[s*w*(.496-(z-.087)*.081),h*y,l*z];
        panel(f,[p(...side[j-1]),p(...side[j]),p(...rail[j]),p(...rail[j-1])],white);
        f.rod(p(...rail[j-1]),p(...rail[j]),.108,steel);}
      for(const v of [.185,.226,.267,.308,.349,.39,.431])f.box(s*w*(.494-(v-.087)*.081),h*.341,l*v,.15,.49,l*.014,0x54646b);
      f.box(s*w*.346,h*.363,l*.477,w*.213,h*.204,.30,white);
      const x=s*w*.232,z=l*.274;
      f.box(x,h*.283,z,w*.246,.42,l*.085,steel);
      f.rod([x-w*.087,h*.316,z],[x+w*.087,h*.316,z],.62,0x58646a);
      for(let k=-3;k<=3;k++)f.rod([x+k*.19-.028,h*.316,z],[x+k*.19+.028,h*.316,z],k%3===0?.79:.66,0x8e958c);}
  }else{
    block(f,0,base+h*.105,bz,w*.65,h*.108,l*.15,ivory);
    for(let j=-2;j<=2;j++)f.box(w*j*.116,base+h*.174,bz-l*.078,w*.093,h*.049,.086,0x40545a);
    block(f,0,base+h*.209,bz,w*.718,.18,l*.166,steel);
    for(const [z,top] of [[-.254,.956],[.24,.703]]){
      f.rod([0,h*.27,l*z],[0,h*top,l*(z+.037)],.16,0x647373,.078);
      f.rod([-w*.234,h*(top-.15),l*(z+.028)],[w*.234,h*(top-.15),l*(z+.028)],.075,steel);
      for(const s of sides)for(const ez of [z-.119,z+.126])
        f.rod([0,h*(top-.035),l*(z+.036)],[s*w*.43,h*.306,l*ez],.032,steel);
    }
    f.rod([0,h*.224,l*.065],[0,h*.529,l*.083],.60,0x978856,.51);
    f.rod([0,h*.502,l*.079],[0,h*.548,l*.086],.52,0x384544);
    for(const s of sides)f.rod([s*w*.37,h*.22,l*.34],[s*w*.32,h*.389,l*.38],.12,steel);
    f.rod([-w*.32,h*.389,l*.38],[w*.32,h*.389,l*.38],.12,steel);
  }
}
