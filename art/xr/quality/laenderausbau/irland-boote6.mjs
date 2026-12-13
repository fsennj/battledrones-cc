import {modelSpace,sides} from "./irland-aussenformen6.mjs";

const tar=0x292e2c,plank=0xa57c51,edge=0x8d663f,rope=0x646154;
function hull(m,sections,deck){
  const section=(z,r,y,s)=>[[0,.012,z],[s*r*.56,y*.19,z],[s*r*.91,y*.58,z],[s*r,y,z]];
  for(const s of sides)for(let j=1;j<sections.length;j++){
    const a=section(...sections[j-1],s),b=section(...sections[j],s);
    for(let k=0;k<3;k++)m.face([a[k],a[k+1],b[k+1],b[k]],k===0?0x453d34:tar);
    m.line([a[3],b[3]],deck?.040:.018,edge);
    if(deck)m.face([a[3],b[3],[0,b[3][1],b[3][2]],[0,a[3][1],a[3][2]]],plank);
  }
  const [z,r,y]=sections.at(-1);
  m.face([...section(z,r,y,-1),...section(z,r,y,1).reverse()],tar);
}
function currach(f,{size}){
  const m=modelSpace(f,size),sections=[[-.496,.012,.99],[-.438,.211,.885],[-.29,.416,.756],[-.10,.485,.687],[.10,.489,.669],[.31,.456,.725],[.489,.318,.827]];
  hull(m,sections,false);
  for(let j=0;j<sections.length-1;j++){const [z,r,y]=sections[j],[zz,rr,yy]=sections[j+1];
    for(let k=0;k<3;k++){const t=(k+.38)/3,R=r*(1-t)+rr*t,Y=y*(1-t)+yy*t,Z=z*(1-t)+zz*t;
      m.line([[-R*.983,Y*.978,Z],[-R*.875,Y*.60,Z],[-R*.53,Y*.236,Z],[0,.057,Z],[R*.53,Y*.236,Z],[R*.875,Y*.60,Z],[R*.983,Y*.978,Z]],.009,plank);}}
  for(const [z,ww] of [[-.25,.80],[.014,.94],[.285,.88]])m.box(0,.616,z,ww,.053,.032,plank);
  for(const s of sides){m.line([[s*.24,.67,.33],[s*.18,.71,-.274]],.015,edge);m.oval(s*.174,.712,-.311,.077,.034,.126,edge);}
}
function hooker(f,{size}){
  const m=modelSpace(f,size),mast=-.125;
  hull(m,[[-.323,.004,.179],[-.287,.215,.151],[-.165,.426,.117],[.072,.498,.104],[.28,.417,.124],[.445,.216,.152],[.497,.055,.173]],true);
  m.line([[0,.156,mast],[0,.792,mast]],.079,plank);m.line([[0,.147,-.272],[0,.218,-.496]],.055,edge);
  m.line([[0,.236,mast],[.070,.189,.49]],.057,edge);m.line([[0,.755,mast],[.034,.994,.105]],.051,edge);
  const skins=[[[0,.245,-.12],[.004,.754,-.12],[.034,.99,.105],[.072,.212,.476]],[[0,.736,-.141],[0,.201,-.324],[.031,.202,-.146]],[[0,.735,-.160],[0,.216,-.496],[.029,.22,-.327]]];
  skins.forEach((pts,i)=>{m.face(pts,[0x983b30,0xa43c2f,0xc34c33][i]);m.line([...pts,pts[0]],.015,edge);});
  for(const s of sides)m.line([[s*.34,.125,-.057],[0,.785,mast],[s*.36,.126,.023]],.011,rope);
}
function tallShip(f,{size}){
  const m=modelSpace(f,size);
  hull(m,[[-.304,.008,.264],[-.285,.245,.244],[-.23,.437,.219],[0,.496,.205],[.28,.476,.218],[.41,.377,.242],[.492,.252,.257]],true);
  m.box(0,.249,.111,.575,.066,.163,0x936f4f);
  for(const z of [-.117,.228]){m.box(0,.231,z,.371,.047,.066,0x806246);for(let j=0;j<8;j++)m.box(-.154+j*.044,.257,z,.012,.007,.058,tar);}
  for(const s of sides){for(let j=0;j<24;j++){const z=-.247+j*.028,r=Math.min(.48,.317+Math.min((z+.25)*1.3,(.45-z)*1.0));
    m.line([[s*r,.221,z],[s*r,.259,z]],.049,edge);if(j)m.line([[s*r,.26,z],[s*r,.26,z-.027]],.04,edge);}
    m.line([[s*.154,.244,-.291],[s*.026,.359,-.421]],.069,0xc2a77c);}
  m.line([[0,.243,-.319],[0,.392,-.498]],.14,plank);
  for(const s of sides){m.line([[s*.37,.193,-.25],[s*.494,.185,.02],[s*.47,.197,.29],[s*.28,.229,.478]],.112,0xe0dbcf);
    for(let j=0;j<11;j++)m.box(s*.484,.186,-.12+j*.03,.018,.018,.014,tar);}
  for(const [z,height,levels] of [[-.224,.88,4],[.019,.991,4],[.293,.802,0]]){
    m.line([[0,.195,z],[0,height,z+.017]],.189,plank);
    for(let k=0;k<levels;k++){const y=.405+(height-.46)*k/3,span=.488-.078*k;
      m.line([[-span,y,z],[span,y,z]],.128,edge);
      for(const s of sides)m.line([[s*span,y,z],[0,y+.097,z+.01]],.026,rope);}
    for(const s of sides){for(const dz of [-.06,-.03,0,.03,.06])m.line([[s*.424,.213,z+dz],[0,height*.76,z+.012]],.026,rope);
      for(let k=1;k<9;k++){const t=k/10;m.line([[s*.424*(1-t),.213+(height*.76-.213)*t,z-.06*(1-t)],[s*.424*(1-t),.213+(height*.76-.213)*t,z+.06*(1-t)]],.018,rope);}}
  }
  m.line([[0,.383,-.497],[0,.88,-.207],[0,.99,.036],[0,.80,.309],[0,.256,.487]],.025,rope);
  m.line([[0,.458,.293],[0,.566,.485]],.075,plank);m.line([[0,.279,.293],[0,.317,.487]],.093,plank);
}
export const irishBoats6={currach,"galway-hooker":hooker,"jeanie-johnston":tallShip};
