import {modelSpace,sides} from "./irland-aussenformen6.mjs";

const dark=0x34393a,glass=0x627b80,metal=0xa6ada8,cream=0xe2dfc9;
function wheels(f,w,l,axles,r,b,hub){
  for(const z of axles){f.rod([-w*.39,r,l*z],[w*.39,r,l*z],r*.20,dark);
    for(const s of sides){f.wheel(s*(w/2-b/2),r,l*z,r,b);
      f.rod([s*(w*.5-.02),r,l*z],[s*w*.502,r,l*z],r*.53,hub);
      for(let j=0;j<6;j++){const a=j*Math.PI/3;f.egg(s*w*.501,r+r*.35*Math.sin(a),z*l+r*.35*Math.cos(a),.021,r*.135,r*.135,metal);}}}
}
function county(f,{size:[w,l,h]}){
  const m=modelSpace(f,[w,l,h]),red=0xbb4434,chrome=0xc9c9ba;
  wheels(f,w,l,[-.279,.309],.435,.245,red);
  m.box(0,.244,0,.82,.133,.925,dark);
  m.box(0,.521,-.223,.945,.511,.541,red);m.box(0,.676,-.224,.927,.243,.524,red);
  m.box(0,.525,.249,.965,.531,.486,red);
  for(const s of sides){m.box(s*.236,.683,-.495,.445,.209,.015,glass);
    for(const [z,width] of [[-.418,.104],[-.258,.157],[-.095,.139]])m.box(s*.473,.686,z,.015,.215,width,glass);
    m.box(s*.476,.488,-.237,.017,.027,.512,0xe5c653);
    for(const z of [.115,.325]){m.box(s*.485,.512,z,.010,.402,.182,0xa4a8a0);for(let j=0;j<13;j++)m.box(s*.492,.331+j*.03,z,.007,.006,.174,0x828985);}
    for(const x of [.315,.412])m.oval(s*x,.310,-.50,.066,.063,.019,cream);
    m.box(s*.45,.404,-.498,.067,.038,.019,cream);m.oval(s*.397,.841,-.412,.072,.078,.057,0x426f9c);
    for(const y of [.851,.967])m.line([[s*.147,y,-.462],[s*.147,y,.483]],.026,chrome);
    for(let j=0;j<16;j++){const z=-.458+j*.061;m.line([[s*.148,.853,z],[s*.148,.963,z+.031]],.014,chrome);}
  }
  for(let j=0;j<23;j++){const z=-.455+j*.042;m.line([[-.15,.852,z],[.15,.852,z]],.019,chrome);}
  m.box(0,.498,.494,.78,.362,.008,0x969b96);
  for(let j=0;j<13;j++)m.box(0,.336+j*.026,.500,.749,.006,.006,0x757d79);
  m.box(0,.301,.494,.93,.033,.02,dark);
  m.box(0,.334,-.494,.444,.112,.024,dark);m.box(0,.232,-.493,.945,.042,.024,dark);
}
function bus(f,{size:[w,l,h]}){
  const m=modelSpace(f,[w,l,h]),gold=0xc5b450,green=0x657444;
  wheels(f,w,l,[-.293,.314],.485,.242,0x66664c);
  m.box(0,.469,0,.953,.562,.985,green);m.box(0,.733,.014,.958,.486,.954,gold);
  m.box(0,.972,.012,.947,.038,.951,0xaaa66e);
  for(const s of sides){
    for(let j=0;j<8;j++){const z=-.411+j*.113;
      for(const y of [.386,.791]){m.box(s*.483,y,z,.012,.199,.104,0x3b4340);m.box(s*.49,y+.002,z,.007,.179,.094,glass);
        m.box(s*.496,y+.034,z,.005,.010,.094,metal);}}
    m.box(s*.231,.791,-.472,.428,.182,.018,glass);m.box(s*.229,.419,-.496,.426,.199,.015,glass);
    m.box(s*.185,.606,-.491,.307,.105,.018,dark);m.box(s*.186,.611,-.502,.25,.017,.006,cream);
    m.oval(s*.383,.223,-.498,.067,.048,.018,cream);}
  for(const s of sides){m.box(s*.229,.784,.49,.419,.180,.018,glass);m.box(s*.233,.399,.495,.399,.158,.012,glass);m.oval(s*.392,.245,.495,.060,.054,.011,0xab5146);}
  m.box(0,.535,-.495,.93,.027,.021,green);m.box(0,.177,-.49,.914,.048,.034,dark);
  for(const z of [-.421,-.358]){m.box(-.491,.346,z,.022,.33,.059,dark);m.box(-.504,.394,z,.008,.177,.046,glass);}
}
function scania(f,{size:[w,l,h]}){
  const m=modelSpace(f,[w,l,h]),olive=0x6e7161;
  wheels(f,w,l,[-.332,-.159,.198,.362],.56,.285,olive);
  m.box(0,.303,0,.81,.142,.944,dark);m.box(0,.581,-.327,.919,.518,.306,olive);
  m.box(0,.87,-.315,.905,.053,.299,olive);m.box(0,.733,-.484,.831,.198,.015,glass);
  m.box(0,.482,-.485,.848,.23,.019,0x414941);
  for(let j=0;j<8;j++)m.box(0,.382+j*.027,-.498,.82,.009,.012,0x89907c);
  for(const s of sides){m.box(s*.465,.736,-.333,.013,.187,.19,glass);m.box(s*.482,.653,-.41,.037,.139,.042,dark);
    m.box(s*.401,.34,-.492,.117,.06,.02,cream);m.box(s*.292,.354,-.498,.018,.21,.015,metal);}
  m.box(0,.638,.156,.943,.652,.661,0x707565);
  for(const s of sides){for(let j=0;j<26;j++)m.box(s*.477,.653,-.161+j*.0255,.011,.596,.007,0x858977);
    for(const z of [-.17,.481])m.box(s*.473,.637,z,.027,.662,.012,olive);}
}
function tractor(f,{size:[w,l,h]}){
  const m=modelSpace(f,[w,l,h]),red=0xb43d35,grey=0x777b73;
  wheels(f,w,l,[.283],.581,.271,0xb9b5a4);wheels(f,w*.78,l,[-.327],.357,.153,0xb9b5a4);
  m.box(0,.318,-.064,.345,.208,.835,grey);m.oval(0,.562,-.227,.499,.242,.523,red);
  m.box(0,.493,-.234,.453,.169,.456,red);m.box(0,.481,-.47,.396,.185,.029,grey);
  for(let j=0;j<11;j++)m.box(-.171+j*.034,.486,-.486,.011,.152,.009,0x474f50);
  for(const s of sides){m.oval(s*.363,.606,.276,.264,.286,.412,red);
    m.box(s*.253,.530,.291,.046,.192,.376,red);m.oval(s*.366,.752,.288,.102,.093,.055,red);
    m.oval(s*.365,.744,.304,.072,.059,.027,0x9b3a32);
    m.oval(s*.242,.559,-.380,.085,.091,.057,cream);}
  m.oval(0,.648,.163,.272,.089,.155,dark);m.oval(0,.715,.219,.284,.159,.045,dark);
  m.line([[0,.49,.054],[0,.688,.013]],.024,grey);
  const ring=Array.from({length:19},(_,i)=>[.118*Math.cos(i*Math.PI/9),.697+.024*Math.sin(i*Math.PI/9),.016+.053*Math.sin(i*Math.PI/9)]);m.line(ring,.012,dark);
  m.line([[-.091,.63,-.185],[-.091,.988,-.185]],.028,dark);m.line([[-.091,.73,-.185],[-.091,.906,-.185]],.044,grey);
  m.box(0,.32,.395,.214,.337,.128,grey);for(const s of sides)m.line([[s*.093,.29,.338],[s*.165,.18,.474]],.029,grey);
}
export const irishRoad6={"county-fire-service":county,dublin:bus,scania,"massey-ferguson-135":tractor};
