import {modelSpace,sides} from "./irland-aussenformen6.mjs";

const grey=0x939b9b,sideGrey=0x879092,deck=0x626e6e,light=0xc6c8bc,glass=0x4c6066;
function ship(f,{id,size}){
  const m=modelSpace(f,size),beckett=id==="beckett",step=beckett?.14:.05;
  const stations=[[-.498,.006,.303],[-.447,.175,.281],[-.333,.346,.255],[-.202,.454,.246],[-.039,.496,.241],[step,.499,.242],[step+.011,.499,.209],[.316,.482,.207],[.494,.427,.218]];
  function ring([z,r,y],s){return [[0,.007,z*.967],[s*r*.73,.038,z*.98],[s*r*.96,.108,z*.991],[s*r,y,z]];}
  for(const s of sides)for(let i=1;i<stations.length;i++){const a=ring(stations[i-1],s),b=ring(stations[i],s);for(let k=0;k<3;k++)m.face([a[k],a[k+1],b[k+1],b[k]],k===0?0x714d42:sideGrey);
    m.face([a[3],b[3],[0,b[3][1],b[3][2]],[0,a[3][1],a[3][2]]],deck);}
  m.face([...ring(stations.at(-1),-1),...ring(stations.at(-1),1).reverse()],sideGrey);
  const deckhouse=(z1,z2,w1,w2,y,bottom,colour)=>{
    const foot=[[-w1,bottom,z1],[-w2,bottom,z2],[w2,bottom,z2],[w1,bottom,z1]],roof=foot.map(([x,_,z])=>[x*.937,y,z+.009]);
    for(let i=0;i<4;i++)m.face([foot[i],foot[(i+1)%4],roof[(i+1)%4],roof[i]],colour);m.face(roof,grey);};
  const fore=beckett?-.271:-.246,back=beckett?.192:.129;
  deckhouse(fore,back,.328,.399,.371,.237,grey);deckhouse(fore+.032,back-.059,.280,.308,.466,.362,sideGrey);
  const br=beckett?-.143:-.104;
  deckhouse(br-.045,br+.098,.349,.337,.546,.452,grey);
  for(const s of sides){for(let j=0;j<4;j++)m.box(s*(.046+j*.083),.51,br-.037,.066,.039,.006,glass);
    for(let j=0;j<6;j++)m.box(s*.330,.51,br-.025+j*.022,.01,.033,.017,glass);
    for(let j=0;j<13;j++)m.oval(s*.381,.315,fore+.13+j*.018,.016,.025,.008,glass);
    m.oval(s*.387,.383,back+.017,.108,.074,.093,0xc17a49);
    for(const z of [back+.102,back+.139,back+.175])m.oval(s*.367,.285,z,.113,.058,.038,light);
    if(!beckett){m.line([[s*.305,.237,.435],[s*.305,.405,.443],[s*.186,.429,.446]],.119,grey);
      m.oval(s*.273,.438,.443,.179,.076,.051,0xbb7c50);}
    for(let j=0;j<25;j++){const z=-.347+j*.033,r=Math.min(.47,.32+(z+.347)*.64),y=z<=step?.246:.211;
      m.line([[s*r,y,z],[s*r,y+.037,z]],.035,light);if(j)m.line([[s*Math.min(.47,r-.01),y+.036,z-.032],[s*r,y+.036,z]],.030,light);}}
  const zp=beckett?-.017:.038;
  if(beckett){deckhouse(zp-.068,zp+.074,.194,.203,.684,.456,grey);deckhouse(zp-.038,zp+.062,.103,.127,.782,.673,grey);}
  for(const s of sides){m.line([[s*(beckett?.101:.185),beckett?.71:.472,zp+.025],[s*.027,.868,zp]],.092,grey);
    m.line([[s*.023,.864,zp],[s*.018,.972,zp]],.066,light);}
  for(const [y,span] of [[.707,.181],[.818,.183],[.899,.126],[.958,.081]]){m.line([[-span,y,zp],[span,y,zp]],.070,grey);m.line([[span*.80,y,zp],[span*.80,y+.031,zp]],.043,light);}
  m.line([[0,.752,zp],[0,.994,zp]],.059,grey);
  for(const s of sides){m.box(s*.136,.477,back-.035,.116,.189,.054,sideGrey);m.box(s*.136,.571,back-.034,.119,.018,.054,0x565e5d);}
}
export const irishShips6={"le-roisin":ship,beckett:ship};
