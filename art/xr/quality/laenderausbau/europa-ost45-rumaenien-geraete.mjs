import {TorusGeometry} from "three";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],dark=0x3b4346,metal=0x858d8d;
export function blower(f,{size:[w,l,h]}){
  const c=0xc14b40,y=h*.492,z=-l*.27,r=w*.407;
  for(const s of sides){
    f.box(s*w*.462,y,0,w*.076,h*.85,l*.88,c);
    f.box(0,y+s*h*.409,0,w*.904,h*.074,l*.88,c);
    f.box(s*w*.372,.060,0,.09,.11,l*.91,dark);
    f.rod([s*w*.452,h*.89,-l*.227],[s*w*.452,h*.97,-l*.227],.022,dark);
  }
  f.rod([-w*.451,h*.97,-l*.227],[w*.451,h*.97,-l*.227],.022,dark);
  f.rod([0,y,-l*.33],[0,y,l*.29],r*.964,dark);
  for(let i=0;i<7;i++){const a=i*2*Math.PI/7;
    const point=(rad,rot)=>[Math.sin(a+rot)*r*rad,y+Math.cos(a+rot)*r*rad,z-.059];
    panel(f,[point(.25,0),point(.94,.16),point(.91,.50),point(.33,.43)],metal);}
  for(let i=1;i<=7;i++)f.part(new TorusGeometry(r*i/7,.0065,5,32),dark,0,y,-l*.435);
  for(let i=0;i<8;i++){const a=i*Math.PI/4;f.rod([0,y,-l*.439],[Math.sin(a)*r,y+Math.cos(a)*r,-l*.439],.005,metal);}
  f.egg(0,y,-l*.439,.089,.089,.035,metal);
}
export function ropeBag(f,{size:[w,l,h]}){
  const orange=0xc96438,black=0x424442;
  // Horizontal fabric bag with reinforced base and two continuous carrying straps.
  f.egg(0,h*.384,0,w*.97,h*.64,l,orange);
  f.egg(0,h*.174,0,w*.90,h*.29,l*.97,black);
  f.egg(0,h*.616,0,w*.77,h*.18,l*.80,black);
  for(const s of sides){
    const z=s*l*.254;
    for(const t of sides){
      f.box(t*w*.444,h*.40,z,w*.064,h*.43,l*.09,0x656c6a);
      f.rod([t*w*.426,h*.60,z],[t*w*.161,h*.93,z],.028,0x686d69);
    }
    f.rod([-w*.165,h*.93,z],[w*.165,h*.93,z],.033,black);
  }
}
export function weatherScreen(f,{size:[w,l,h]}){
  const foot=h*.46,body=h*.396, white=0xe0e0d7;
  f.rod([0,.055,0],[0,foot,0],w*.049,metal);f.rod([0,0,0],[0,.056,0],w*.134,metal);
  for(const t of [-1,0,1]){f.rod([t*w*.25,foot-.04,0],[t*w*.25,foot-.04,l*.30],.029,metal);}
  f.box(0,foot+body*.50,0,w*.72,body,l*.70,0x7b807b);
  for(const s of sides){
    for(let j=0;j<9;j++){
      const y=foot+body*(j+.45)/9;
      f.box(0,y,s*l*.372,w*.786,body*.08,.071,white,-s*.28);
      f.box(s*w*.402,y,0,.071,body*.08,l*.702,white,0,0,s*.28);
    }
    for(const t of sides)f.box(s*w*.403,foot+body*.5,t*l*.371,.044,body+.09,.044,white);
  }
  f.box(0,foot+body+.036,0,w*.91,.071,l*.91,white);
  f.box(0,foot+body+.104,0,w,.083,l,white);f.box(0,foot+body+.147,0,w*.249,.055,l*.32,metal);
}
