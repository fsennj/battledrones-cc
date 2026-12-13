import {gable,gate,shell,opening} from "../tschechien/standort.mjs";
import {building as coastal} from "../kroatien/zgrade.mjs";

const plaster=0xd8ceb6,roof=0x9c5e49,iron=0x54656b,stone=0xaa9c86,brick=0xb17d61;
const sides=[-1,1];
function hall(f,museum){
  const w=museum?22:28,d=museum?14:19,h=museum?5.30:6.60,rise=museum?1.57:2.32,near=-d/2;
  shell(f,w,d,h,museum?plaster:0xb3bdb7);gable(f,0,0,w,d,h,rise,museum?0x798983:0x586b74,plaster);
  for(const s of sides){
    const x=s*w/2;
    for(let i=0;i<5;i++){
      const z=d*(i-2)*.195;
      opening(f,x+s*.07,museum?3.04:4.42,z,museum?1.62:2.56,museum?2.61:1.06,-s*Math.PI/2,museum);
    }
    f.rod([x,h+.07,near-.15],[0,h+rise+.04,near-.15],.089,iron);
    f.rod([x*.5,h+.05,near-.15],[x*.25,h+rise*.77,near-.15],.073,iron);
  }
  f.box(0,h+.04,near-.16,w,.17,.16,iron);
  if(museum){
    f.box(0,h+rise+.29,0,4.2,.80,d*.81,iron);
    for(const s of sides)for(let j=0;j<7;j++)f.box(s*2.13,h+rise+.32,(j-3)*1.40,.06,.53,1.26,"glass");
    f.box(0,h+rise+.76,0,4.64,.17,d*.85,iron);
    f.box(0,1.84,near-.38,8.13,3.68,.84,stone);
    for(let j=-2;j<=2;j++)opening(f,j*1.36,2.03,near-.84,1.19,2.58);
    f.box(0,3.70,near-1.30,8.79,.21,2.37,iron);
    for(const x of [-3.83,3.83])f.box(x,1.84,near-2.31,.18,3.68,.18,iron);
  }else{
    for(let j=0;j<8;j++){
      const x=(j-3.5)*3.20;
      f.box(x,3.08,near-.10,3.13,6.10,.15,0x758b8e);
      for(let i=0;i<3;i++)f.box(x,3.60+i*.72,near-.20,2.87,.55,.08,"glass");
      f.box(x+1.49,3.04,near-.19,.071,5.94,.12,iron);
    }
    const x=w/2+1.99;
    f.box(x,1.56,1.04,4.02,3.12,d*.80,plaster);
    f.box(x,3.24,1.04,4.34,.22,d*.83,iron);
    gate(f,x,1.04-d*.404,1.43,2.36);
    for(const z of [-3.05,1.10,5.21])opening(f,x+2.08,1.89,z,1.58,1.07,-Math.PI/2);
  }
}
function rescue(f){
  const pale=0xd7d7cf,frame=0xa73d39,dark=0x455358;
  shell(f,17,11.4,7.65,pale);
  for(const s of sides){f.box(0,7.75,s*5.73,17.16,.29,.24,pale);f.box(s*8.53,7.75,0,.23,.29,11.47,pale);}
  for(const x of [-5.43,0,5.43]){
    f.box(x,2.09,-5.78,4.87,3.92,.17,frame);
    f.box(x,2.04,-5.91,4.47,3.57,.13,dark);
    for(const y of [.71,1.53,2.34,3.15])f.box(x,y,-6.01,4.49,.088,.09,frame);
    for(const dx of [-1.50,0,1.50]){f.box(x+dx,5.97,-5.78,1.32,1.64,.14,"glass");f.box(x+dx,5.95,-5.87,1.34,.048,.052,pale);}
  }
  f.box(0,4.22,-5.91,17.16,.29,.65,pale);
  for(const z of [-3.65,-1.1,1.45,3.98])for(const side of sides)opening(f,side*8.55,5.94,z,1.42,1.50,-side*Math.PI/2);
}
export function building(f,row){
  switch(row.id){
    case "hangar":return hall(f,false);
    case "museum":return hall(f,true);
    case "rescuebase":return rescue(f);
    default:return coastal(f,{id:({barracks:"vojarna",boatshed:"camci",engineers:"radionica",clinic:"ambulanta",harbour:"luka"})[row.id]});
  }
}
