import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {sides,ring} from "./europa-klein45-form.mjs";

export function funicamp(f){
  const frame=0x68777a,glass=[0x35505a,0x304a53,0x3d5860,0x344e54],concrete=0xc1beb0,red=0xb54839;
  // Street-level pavilion and glazed upper volume only; the underground
  // parking structure extends well beyond the footprint of this exhibit.
  const start=-9.8,end=15.7,half=5.8,roofAt=z=>19.7-5.6*(z-start)/(end-start),sillAt=z=>6.0-2.0*(z-start)/(end-start);
  f.box(0,.2,0,14,.4,33.4,concrete);
  f.box(0,2.18,5.1,11.65,3.56,21.1,0x929b99);
  for(const s of sides){
    panel(f,[[s*5.48,.38,start+.58],[s*5.48,sillAt(start),start+.58],[s*5.48,sillAt(end),end],[s*5.48,.38,end]],0x99a09c);
    for(let j=0;j<6;j++)f.box(s*5.50,2.31,-5.3+j*3.45,.12,2.64,2.72,0x4c6369);
    for(let i=0;i<8;i++){
      const a=start+(end-start)*i/8,b=a+(end-start)/8;
      for(let j=0;j<6;j++){
        const top=(z,k)=>sillAt(z)+(roofAt(z)-sillAt(z))*k/6;
        panel(f,[[s*half,top(a,j),a],[s*half,top(b,j),b],[s*half,top(b,j+1),b],[s*half,top(a,j+1),a]],glass[(i+j*2)%4]);
        f.rod([s*half,top(a,j),a],[s*half,top(b,j),b],.043,frame);
      }
      f.rod([s*half,sillAt(a),a],[s*half,roofAt(a),a],.042,frame);
    }
    seam(f,[[s*half,roofAt(start),start],[s*half,roofAt(end),end],[s*half,sillAt(end),end]],.082,frame);
  }
  panel(f,[[-half,roofAt(start),start],[half,roofAt(start),start],[half,roofAt(end),end],[-half,roofAt(end),end]],0x5b676a);
  for(const z of [start,end]){
    const base=z===start?10.65:sillAt(z),h=roofAt(z);
    for(let i=0;i<5;i++)for(let j=0;j<4;j++){
      const x=-half+2*half*i/5,y=base+(h-base)*j/4,w=2*half/5,dy=(h-base)/4;
      f.box(x+w/2,y+dy/2,z,w,dy,.06,glass[(i+j)%4]);
      f.box(x,y+dy/2,z,.075,dy,.105,frame);f.box(x+w/2,y,z,w,.095,.11,frame);
    }
    for(const s of sides)f.box(s*half,(h+base)/2,z,.112,h-base,.13,frame);
    f.box(0,h,z,2*half,.11,.12,frame);
  }
  for(const s of sides){
    f.box(s*5.48,3.01,start+.58,.47,5.66,.53,concrete);
    f.rod([s*4.48,.50,-8.0],[s*3.1,7.20,-12.08],.40,concrete,.47);
    for(const x of [s*1.45,s*4.42]){
      f.box(x,8.64,-11.65,.22,.30,8.2,frame);
      f.box(x,9.71,-11.65,.15,.15,8.2,frame);
      for(let i=0;i<5;i++){const z=-15.7+i*1.59;f.rod([x,8.64,z],[x,9.71,z+.78],.072,frame);f.rod([x,9.71,z+.78],[x,8.64,z+1.59],.072,frame);}
    }
    f.box(s*3,8.13,-9.5,4.4,.49,3.3,red);
    for(const z of [-15.4,-13.4,-11.4,-9.4])f.box(s*2.94,9.74,z,3.2,.13,.16,frame);
    for(let i=0;i<9;i++)f.box(s*6.15,.39+.18*i,9.6+.46*i,1.2,.24+.34*i,.48,concrete);
  }
  f.box(-1.30,1.97,-10.5,7.35,3.15,7.04,0x995140);
  f.box(-1.30,2.05,-14.045,5.25,2.94,.12,0x435f64);
  for(const x of [-3.75,-2.5,-1.25,0,1.25])f.box(x,2.05,-14.13,.09,2.94,.1,frame);
  f.box(-1.30,3.84,-10.55,7.8,.22,7.68,frame,-.10);
}

export function liftMechanic(f){
  const fabric=0x49464a,web=0x303035,shine=0xb6b9b2,green=0x66735b;
  figure(f,{family:"militia",headwear:"bare",suitColour:fabric,fieldEquipment:false});
  // Reuse the proportioned study figure. Replace the arms and generic belt details.
  f.parts=f.parts.filter(g=>!["armL","armR"].includes(g.userData.joint));
  f.joint="torso";
  for(const s of sides){
    const elbow=s<0?[-.28,1.09,-.03]:[.29,1.10,-.12],hand=s<0?[-.25,.93,-.09]:[.26,1.22,-.29];
    f.rod([s*.212,1.342,0],elbow,.091,fabric,.073);f.rod(elbow,hand,.074,fabric,.051);f.egg(...hand,.10,.128,.096,0x494740);
    seam(f,[[s*.118,1.00,-.15],[s*.141,1.245,-.158],[s*.135,1.399,-.070],[s*.138,1.414,.055],[s*.127,1.10,.159]],.024,web);
    f.rod([s*.138,1.36,.122],[s*.13,1.235,.159],.017,shine);
    f.box(s*.19,.751,s*.04,.12,.075,.248,web);
    ring(f,s*.224,.905,-.057,.04,.009,shine);
    f.box(s*.183,.77,-.058,.036,.05,.026,shine);
  }
  f.egg(0,1.496,-.021,.247,.162,.249,0x4d6b7a);
  for(const [x,y,z,c] of [[-.070,1.52,-.119,0xac6848],[.027,1.51,-.143,0xd1a447],[-.026,1.47,-.136,0xa76650],[.078,1.48,-.107,0xc5ab68],[-.109,1.50,-.062,0xcead6a]])
    f.box(x,y,z,.048,.021,.013,c,0,.2,x*4);
  f.egg(0,1.678,.012,.266,.160,.276,green);
  f.egg(0,1.657,-.137,.227,.029,.174,green);
}

