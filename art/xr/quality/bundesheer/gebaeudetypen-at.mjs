import { panel } from "./modelloberflaechen.mjs";

const zinc=0x535e62, flashing=0x737b7c, timber=0xb08a62, concrete=0xa7a395;
const sides=[-1,1];

function pitchedRoof(f,w,d,eave,rise) {
  const pitch=Math.atan2(rise,d*.5),len=Math.hypot(d*.5,rise);
  for(const s of sides) {
    f.box(0,eave+rise*.5,s*d*.25,w,.14,len,zinc,s*pitch);
    for(let i=1;i<Math.floor(w/.92);i++) {
      const x=-w*.5+i*.92;
      f.box(x,eave+rise*.5+.075,s*d*.25,.036,.038,len,flashing,s*pitch);
    }
    const x=s*(w*.5-.13);
    panel(f,[[x,eave,-d*.5],[x,eave+rise,0],[x,eave,d*.5]],timber);
  }
  f.box(0,eave+rise+.064,0,w,.085,.20,flashing);
}

export function accommodation(f,{size:[w,d,h]}) {
  const depth=d*.452,wall=h-1.19,story=(wall-.28)/3;
  f.box(0,.14,0,w-.39,.28,depth*2,concrete);
  f.box(0,(wall+.28)/2,0,w-.48,wall-.28,depth*2-.08,timber);
  for(const s of sides){
    const face=s*depth;
    for(let n=0;n<3;n++) {
      const sill=.28+story*n;
      f.box(0,sill+.11,face,w-.33,.22,.11,0x44483d);
      for(let j=0;j<12;j++) {
        const x=w*((j+.5)/12-.5)*.977;
        const glassWidth=j%4===2?1.12:.84;
        f.box(x,sill+story*.53,face+s*.04,glassWidth+.16,story*.88,.12,0x4c4940);
        f.box(x,sill+story*.54,face+s*.112,glassWidth,story*.80,.045,0x4d6265);
        f.box(x+glassWidth*.1,sill+story*.55,face+s*.144,.06,story*.82,.040,0x786c56);
        f.box(x+w*.027,sill+story*.53,face+s*.031,.72,story*.87,.10,j%3===0?0xc19771:0xb98c61);
      }
    }
    for(let n=0;n<3;n++)f.box(s*(w*.5-.2),.4+n*story,0,.12,.19,depth*2,0x46483e);
  }
  const pitch=Math.atan2(1.02,depth+.19);
  pitchedRoof(f,w,2*(depth+.19),wall,1.02);
  for(const s of sides)for(const x of [-w*.30,-w*.061,w*.285]) {
    const z=s*depth*.50,y=wall+.52;
    f.box(x,y+.10,z,w*.177,.095,depth*.69,0x484f52,s*pitch);
    for(let j=0;j<6;j++) {
      f.box(x+w*.177*((j+.5)/6-.5),y+.164,z,w*.026,.035,depth*.65,0x435762,s*pitch);
    }
  }
  f.box(w*.12,wall+1.00,-.56,w*.13,.43,1.48,zinc);
  f.box(0,1.22,-depth-.16,2.45,2.44,.15,0x443f38);
  for(const s of sides)f.box(s*.55,1.23,-depth-.254,1.02,2.19,.042,0x4d6265);
  f.box(0,2.52,-depth-.47,2.85,.13,.98,flashing);
}

export function logisticsHall(f,{family,size:[w,d,h]}) {
  const shop=family==="workshop", bays=shop?3:2, xLimit=w*.48, zLimit=d*.48;
  const roofRise=shop?.96:.44,eave=h-roofRise-.12, under=shop?4.75:3.85;
  const span=xLimit*2/bays;
  const trim=shop?0x67726e:0x85867c;
  f.box(0,.09,0,2*xLimit,.18,2*zLimit,concrete);
  f.box(0,eave*.5,zLimit-.10,2*xLimit,eave,.21,shop?0xbcb8a6:concrete);
  for(const s of sides) {
    const x=s*(xLimit-.11), top=eave-.35;
    f.box(x,under*.44,0,.22,under*.88,2*zLimit,shop?0xb7b5a7:concrete);
    f.box(x,(eave+top)/2,0,.24,eave-top,2*zLimit,trim);
    const modules=shop?6:5;
    for(let j=0;j<modules;j++) {
      const z=zLimit*2*((j+.5)/modules-.5);
      const width=zLimit*2/modules-.20,low=under*.88;
      f.box(x,(top+low)/2,z,.17,top-low,width,shop?0x71898a:0x9ca49a);
      f.box(x,low+.10,z,.25,.19,width,trim);
      f.box(x,top-.24,z,s===1?.23:.24,.089,width,trim);
      f.box(x+s*.11,(top+low)*.5,z,.051,top-low,.075,trim);
      f.box(x-s*.02,eave*.5,z-width*.5-.11,shop?.29:.46,eave,shop?.21:.35,shop?0x777e70:0x8e8d81);
    }
    f.rod([x,.19,zLimit+.075],[x,eave,zLimit+.075],.072,flashing);
  }
  for(let i=0;i<=bays;i++) {
    const x=-xLimit+i*span;
    f.box(x,eave*.5,-zLimit,.44,eave,.49,concrete);
  }
  f.box(0,(eave+under)*.5,-zLimit,2*xLimit,eave-under,.32,shop?0xa9aea0:concrete);
  for(let i=0;i<bays;i++) {
    const x=-xLimit+(i+.5)*span,open=shop&&i===1;
    const bottom=open?under*.84:.12,gw=span-.48;
    f.box(x,(under+bottom)/2,-zLimit-.015,gw,under-bottom,.14,trim);
    for(let y=bottom+.18;y<under-.04;y+=.43)f.box(x,y,-zLimit-.095,gw-.09,.038,.033,0x98a19b);
    if(!open)for(let k=0;k<4;k++)f.box(x+gw*((k+.5)/4-.5),under*.67,-zLimit-.113,gw*.18,.42,.045,0x54686a);
    if(open){
      f.box(x,.19,0,gw-.12,.035,2*zLimit-.14,0x747c75);
      f.box(x,eave*.46,zLimit-.26,gw,eave*.88,.06,0x798278);
      for(const s of sides)f.box(x+s*gw*.32,.214,-zLimit*.47,.075,.016,zLimit*.88,0xb7a66e);
      const chestX=x+gw*.32, chestZ=-zLimit+1.23;
      f.box(chestX,.77,chestZ,.97,1.05,.60,0x4e7482);
      f.box(chestX,1.32,chestZ,1.04,.073,.66,0x454e4b);
      for(const y of [.40,.58,.76,.94,1.12])f.box(chestX,y,chestZ-.312,.77,.033,.026,0xa0aca9);
    }
    for(const s of sides)f.box(x+s*gw*.50,under*.50,-zLimit-.12,.085,under,.09,flashing);
  }
  for(const frac of [-.47,-.15,.18,.47]) {
    const z=frac*d;
    f.box(0,eave-.36,z,xLimit*2,.24,.14,shop?0x8b948c:0x4e6d80);
    for(let j=0;j<5;j++)f.rod([-xLimit+j*2*xLimit/5,eave-.47,z],[-xLimit+(j+1)*2*xLimit/5,eave-.15,z],.05,shop?0x8d9489:0x4e6d80);
  }
  pitchedRoof(f,w,d,eave,roofRise);
}
