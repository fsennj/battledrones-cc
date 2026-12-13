import {jetShoulders,tandemCanopy} from "./aussenkonturen-at.mjs";
import {cabinDetails, canopyFrame, planeDetails, propDetails, runner} from "./luftfahrt-details.mjs";
import {panel, seam} from "./modelloberflaechen.mjs";
import {TorusGeometry} from "three";
import {herculesBody,rescueCabin} from "./transportkonturen.mjs";

export function fin(f,x,y,z,length,height,color,sweep=.28){
  f.slab([[0,0],[height,length*sweep],[height,length*.56],[0,length]],0,.09,color);
  f.parts.at(-1).rotateZ(Math.PI/2).translate(x,y,z);
}
export function blades(f,x,y,z,r,n,axis,colour){
  for(let i=0;i<n;i++){
    f.slab([[r*.055,-r*.027],[r*.96,-r*.033],[r,r*.023],[r*.32,r*.045]],0,r*.012,colour);
    const g=f.parts.at(-1);g.rotateY(i*2*Math.PI/n);if(axis==="prop")g.rotateX(Math.PI/2);
    if(axis==="tail")g.rotateZ(Math.PI/2);g.translate(x,y,z);
  }
  propDetails(f,x,y,z,r,n,axis,0);
}
export function wheel(f,x,y,z,r){
  f.rod([x,y+.34,z+.08],[x,y,z],r*.22,"metal");f.wheel(x,y,z,r,r*.60);
}
function roundel(f,x,y,z,r){
  // White Austrian triangle on the red wing disc, seen from above.
  f.rod([x,y,z],[x,y+.016,z],r,"red");
  f.slab([[x-r*.73,z-r*.36],[x+r*.73,z-r*.36],[x,z+r*.84]],y+.017,.012,"white");
}
export function drone(f,{size:[w,l,h]}){
  f.hull([[-l*.50,.025,h*.39,.026],[-l*.36,.115,h*.41,.084],[-l*.09,.136,h*.4,.119],[l*.11,.06,h*.43,.05]],0xb2b7b2);
  for(const s of [-1,1]){
    f.slab([[0,-l*.15],[s*w*.47,-l*.105],[s*w*.5,-l*.045],[s*w*.495,l*.045],[s*w*.25,l*.095],[0,l*.10]],h*.53,.026,"grey");
    f.rod([s*w*.136,h*.50,-l*.26],[s*w*.136,h*.50,l*.48],.027,"dark",.017);
    f.egg(s*w*.136,h*.5,-l*.15,.092,.09,.26,"grey");
    blades(f,s*w*.136,h*.51,-l*.25,w*.056,2,"prop","rubber");
    fin(f,s*w*.136,h*.48,l*.27,l*.22,h*.47,"grey");
    const wingTop=h*.53+.028;
    panel(f,[[s*w*.21,wingTop,l*.057],[s*w*.47,wingTop,l*.012],
      [s*w*.47,wingTop,l*.035],[s*w*.21,wingTop,l*.084]],0xa2aaa9);
    seam(f,[[s*w*.21,wingTop,l*.056],[s*w*.47,wingTop,l*.012]],.002,"frame");
    for(const z of [-.06,.23,.39]) f.rod([s*w*.136,h*.5,l*z],[s*w*.136,h*.5,l*z+.018],.029,"metal");
    f.rod([s*w*.136,h*.51,-l*.237],[s*w*.136,h*.51,-l*.270],.036,"grey",.013);
  }
  f.slab([[-w*.15,l*.37],[w*.15,l*.37],[w*.15,l*.49],[-w*.15,l*.49]],h*.59,.021,"grey");
  f.egg(0,h*.23,-l*.26,.135,.12,.14,"frame");
  f.egg(0,h*.194,-l*.284,.074,.047,.070,"glass");
  f.egg(0,h*.64,-l*.23,.155,.039,.24,0x929a96);
  f.hull([[-l*.48,.032,h*.401,.028],[-l*.42,.085,h*.416,.061],[-l*.33,.117,h*.415,.084]],0xd1d5ce);
  for(const s of [-1,1]) for(const z of [-.255,-.18])
    f.box(s*.058,h*.660,l*z,.017,.008,.032,"metal");
}
export function plane(f,{family:k,size:[w,l,h],country,id},wingMark=roundel,propellerBlades=4,cargoPaint,engineStations=k==="fan"?[.23]:[.215,.365]){
  const cargo=["fourprop","fan"].includes(k),jet=["delta","twinjet"].includes(k),high=k==="highprop";
  const body=jet?0x98a2a5:k==="diamond"?"white":k==="fourprop"?(cargoPaint??0x667064):k==="fan"?0x758481:"olive";
  const bw=w*(cargo?.072:jet?.095:high?.049:.060),mid=h*(cargo?.42:jet?.33:.48);
  const deep=h*(cargo?.205:jet?.135:.19);
  const austrianHercules=country==="AT"&&id==="hercules";
  const austrianM346=country==="AT"&&id==="m346";
  if(austrianHercules){
    herculesBody(f,l,bw,mid,deep,body);
  }else if(high){
    f.hull([[-l*.495,bw*.36,mid,deep*.36],[-l*.450,bw*.59,mid,deep*.56],
      [-l*.265,bw*.72,mid,deep*.73],[-l*.165,bw*1.10,mid+deep*.10,deep*1.14],
      [l*.142,bw*1.08,mid+deep*.10,deep*1.09],[l*.423,bw*.20,mid+deep*.45,deep*.25]],body,8);
    for(const s of [-1,1]) panel(f,[[s*bw*.70,mid+deep*.72,-l*.268],
      [0,mid+deep*.75,-l*.275],[0,mid+deep*1.17,-l*.163],
      [s*bw*.81,mid+deep*1.145,-l*.162]],"glass");
  }else{
    f.hull([[-l*.50,bw*(cargo?.19:.045),mid,deep*(cargo?.23:.09)],[-l*(cargo?.452:.405),bw*(cargo?.72:.56),mid,deep*.72],[-l*.285,bw*.93,mid,deep],[-l*.02,bw,mid,deep],[l*.22,bw*.88,mid+deep*.12,deep*.88],[l*.465,bw*.20,mid+deep*.8,deep*.18]],body,14);
    if(austrianM346)tandemCanopy(f,w,l,h);
    else f.egg(0,mid+deep*.62,-l*(cargo?.33:.215),bw*(cargo?1.7:1.40),deep*(cargo?.92:1.58),l*(cargo?.11:.28),"glass");
    if(!austrianM346 && (k==="trainer"||k==="twinjet"||k==="diamond")){
      const cy=mid+deep*(k==="diamond"?.68:.88),cz=-l*.145;
      f.egg(0,cy,cz,bw*1.52,deep*1.51,l*.171,0x52727e);
      canopyFrame(f,{y:cy,z:cz,width:bw*1.52,height:deep*1.51,depth:l*.171},[-.52,.50],body);
    }
  }
  if(austrianM346) jetShoulders(f,w,l,h);
  if(!cargo && !austrianM346)f.box(0,mid+deep*1.05,-l*.18,bw*1.27,.065,l*.01,body);
  const wy=mid+deep*(high?1.12:cargo?.72:-.44),outerZ=k==="delta"?.23:k==="fan"?.23:jet?.15:.085;
  for(const s of [-1,1]){
    const outline=k==="fourprop"||high
      ? [[s*bw*.50,-l*.11],[s*w*.33,-l*.11],[s*w*.499,-l*.062],[s*w*.493,l*.045],[s*w*.31,l*.105],[s*bw*.45,l*.12]]
      : [[s*bw*.6,-l*(k==="delta"?.23:.12)],[s*w*.499,l*outerZ],[s*w*.49,l*(outerZ+.07)],[s*bw*.45,l*(k==="delta"?.35:.16)]];
    f.slab(outline,wy,Math.max(.055,w*.009),body);
    const raisedTail=k==="fan"||k==="diamond";
    const tailY=raisedTail?h*.91:mid+deep*.40;
    const tailRoot=raisedTail?.368:.30;
    if(k!=="delta")f.slab([[0,l*tailRoot],[s*w*.182,l*.414],[s*w*.17,l*.459],[0,l*.438]],tailY,w*.005,body);
    if(k==="delta")f.slab([[s*bw*.45,-l*.285],[s*w*.194,-l*.19],[s*w*.175,-l*.151],[s*bw*.68,-l*.17]],mid+.15,w*.007,"grey");
    if(k==="diamond") {
      f.slab([[s*w*.468,l*.068],[s*w*.502,l*.092],[s*w*.502,l*.149],[s*w*.469,l*.133]],0,w*.004,"white");
      f.parts.at(-1).translate(-s*w*.468,0,0).rotateZ(s*.67).translate(s*w*.468,wy+.07,0);
    }
    if(high)f.rod([s*bw*.7,mid-deep*.72,-l*.01],[s*w*.34,wy,l*.015],.056,body);
    const under=austrianHercules?.062:cargo?.126:jet?.13:.11;
    if(austrianHercules){
      f.hull([[-l*.10,bw*.13,mid-deep*.57,deep*.24],[-l*.048,bw*.33,mid-deep*.55,deep*.49],
        [l*.131,bw*.36,mid-deep*.53,deep*.50],[l*.196,bw*.15,mid-deep*.45,deep*.29]],body,14);
      f.parts.at(-1).translate(s*bw*.90,0,0);
    }
    wheel(f,s*w*under,h*.064,l*(high?-.115:.075),h*.064);
    if(cargo)wheel(f,s*w*under,h*.064,l*.12,h*.064);
    if(cargo){
      for(const ratio of engineStations){
        const x=s*w*ratio,z=l*(ratio*.25-.07),yy=wy-h*.088;
        f.egg(x,yy,z,w*.062,h*(k==="fan"?.22:.16),l*.18,body);
        if(k==="fourprop")blades(f,x,yy,z-l*.088,w*.052,propellerBlades,"prop","rubber");
        else{
          f.rod([x,yy,z-l*.07],[x,yy,z-l*.088],w*.031,"metal",w*.030);
          f.rod([x,yy,z-l*.089],[x,yy,z-l*.090],w*.0255,"rubber");
          f.part(new TorusGeometry(w*.028,.0028*w,6,28),"grey",x,yy,z-l*.09);
        }
      }
      for(let i=0;i<6;i++)f.egg(s*bw*.95,mid+deep*.27,l*(-.17+i*.056),.085,.24,.29,"glass");
    }
    if(jet){f.egg(s*bw*.68,mid-deep*.18,l*.10,bw*.93,deep*1.3,l*.53,body);
      f.rod([s*bw*.66,mid,l*.31],[s*bw*.66,mid,l*.39],bw*.41,"metal");}
  }
  fin(f,.04,mid,l*.215,l*.275,h-mid,body,jet?.62:.48);
  if(!jet&&!cargo){blades(f,0,mid,-l*.476,w*.114,k==="trainer"?3:k==="diamond"?3:4,"prop","rubber");}
  wheel(f,0,h*.049,(high?.391:-.31)*l,h*.049);
  wingMark(f,w*.36,wy+Math.max(.055,w*.009)+.008,l*(k==="fourprop"||high?0:outerZ*.80+.035),w*.024);
  planeDetails(f,{family:k,w,l,h,bw,mid,deep,wy,outerZ,body,engineStations,customGlazing:austrianHercules||austrianM346});
  if(k==="delta"){
    const z=-l*.20,y=mid-deep*.61;
    f.hull([[z,bw*.63,y,deep*.35],[z+l*.058,bw*.77,y+deep*.04,deep*.46],[z+l*.16,bw*.63,mid-deep*.25,deep*.43]],0x829095,8);
    f.box(0,y,z-.021,bw*.98,deep*.42,.042,"frame");
    f.box(0,y,z-.049,.059,deep*.44,.036,"grey");
  }
  if(high){
    for(const s of [-1,1]){
      f.rod([s*bw*.62,mid-deep*.76,-l*.18],[s*w*.111,h*.082,-l*.115],.057,"metal");
      f.rod([s*bw*.82,mid-deep*.60,-l*.001],[s*w*.11,h*.082,-l*.115],.045,body);
    }
  }
}
export function helicopter(f,{family:k,size:[diam,len,h],country}){
  const hawk=k==="hawk",lion=k==="lion",bell=k==="bell",historic=k==="alouette";
  const bladesN=hawk?4:lion?5:historic?3:2, radius=diam/2;
  // AB212/Kiowa list the fuselage length. S-70/AW169 list the overall rotor envelope.
  const tail=hawk||lion?Math.min((len-radius)/1.02,(len-radius-h*.245)/.965):len*.70,nose=hawk||lion?-len*.23:-len*.30;
  const cabin=tail*.34,width=(hawk?2.40:lion?2.20:bell?2.48:historic?1.95:1.70)/2;
  const mid=h*.40,deep=h*.226,colour=historic?0x717d79:k==="kiowa"?0x88805e:hawk?0x586158:bell?0x5d725c:"olive";
  const customGlazing=country==="AT"&&(bell||historic);
  if(customGlazing)rescueCabin(f,k,width,nose,cabin,mid,deep,colour);
  else{
    f.hull([[nose,width*.09,mid,deep*.16],[nose*.84,width*.7,mid-.02,deep*.75],[nose*.48,width,mid,deep],[cabin*.36,width,mid,deep],[cabin,width*.66,mid+deep*.36,deep*.73],[cabin*1.19,width*.35,mid+deep*.50,deep*.36]],colour,14);
    f.egg(0,mid+deep*.29,nose*.69,width*1.74,deep*1.34,Math.abs(nose)*.67,"glass");
  }
  if((k==="kiowa"||historic)&&!customGlazing){
    const y=mid+deep*.10,z=nose*.71,depth=Math.abs(nose)*.65;
    f.egg(0,y,z,width*1.77,deep*1.56,depth,0x5b7880);
    canopyFrame(f,{y,z,width:width*1.77,height:deep*1.56,depth},historic?[-.57,.18,.72]:[-.29,.69],colour);
  }
  if(bell&&!customGlazing){
    f.hull([[nose*.51,width*.89,mid,deep*.86],[nose*.27,width*1.07,mid,deep*1.02],[cabin*.47,width*1.04,mid,deep*.97],[cabin*.77,width*.88,mid+deep*.13,deep*.84]],colour,8);
  }
  if(!customGlazing)f.box(0,mid+deep*.60,nose*.75,.06,deep*.84,Math.abs(nose)*.52,colour,-.22);
  for(const s of [-1,1]){
    if((hawk||lion||bell)&&!customGlazing){
      const pane=[[s*width*.32,mid+deep*.79,nose*.894],[s*width*.702,mid+deep*.784,nose*.784],
        [s*width*.851,mid+deep*.16,nose*.814],[s*width*.327,mid+deep*.09,nose*.961]];
      panel(f,pane,hawk?0x475b62:0x607e80);seam(f,[...pane,pane[0]],.024,colour);
    }
    for(let i=0;i<(k==="kiowa"?1:historic&&customGlazing?2:3);i++){
      const z=nose*.39+i*(cabin*.80-nose*.39)/3;
      if (hawk && s === 1 && i === 1) {
        // Dark recess stays in the fuselage when the glazed cabin door slides aft.
        f.box(width*1.02,mid,z,.05,deep*1.65,1.30,"rubber");
        f.joint="sideDoor";
        f.box(width*1.06,mid,z,.06,deep*1.65,1.33,"olive");
        f.box(width*1.10,mid+deep*.31,z,.035,deep*.80,1.10,"glass");
        f.box(width*1.10,mid-deep*.25,z-.43,.04,.06,.16,"metal");
        f.joint="hull";
        continue;
      }
      f.box(s*width*.985,mid+deep*.31,z,.065,deep*.80,Math.abs(cabin-nose)*.112,"glass");
      f.box(s*width*.985,mid-deep*.2,z+.18,.08,.06,.16,"metal");
    }
    if(bell||lion||k==="kiowa"){
      runner(f,s,width,mid,deep,nose,cabin,k);
    }else{wheel(f,s*width*1.09,.19,hawk?nose*.33:cabin*.44,.19);}
    if(!historic)f.egg(s*width*.48,mid+deep*1.05,cabin*.30,width*.80,h*.21,cabin*1.20,colour);
    if(hawk||bell||lion){
      f.rod([s*width*.54,mid+deep*1.10,cabin*.62],[s*width*.54,mid+deep*1.13,cabin*.92],width*.23,"metal");
      f.rod([s*width*.54,mid+deep*1.13,cabin*.91],[s*width*.54,mid+deep*1.13,cabin*.94],width*.19,"rubber");
    }
    if(hawk)f.rod([s*width*.72,mid-deep*.18,nose*.29],[s*width*1.25,.26,nose*.29],.115,"olive");
    f.slab([[0,tail*.66],[s*width*1.87,tail*.74],[s*width*1.79,tail*.80],[0,tail*.78]],mid+.42,.07,colour);
  }
  const boomRoot=historic&&customGlazing?[cabin*.46,width*.58,mid-deep*.12,deep*.42]:[cabin*.81,width*.55,mid+deep*.46,deep*.46];
  f.hull([boomRoot,[tail*.72,width*.18,mid+deep*.70,deep*.20],[tail,width*.10,mid+deep*.96,deep*.11]],colour,10);
  if(historic){
    for(const s of [-1,1]) f.rod([s*width*.89,mid-deep*.11,cabin*.14],[s*width*.26,mid+deep*.65,cabin*1.62],.055,"metal");
  }
  if(hawk)for(const s of [-1,1]){
    f.rod([s*width*.93,mid-deep*.43,nose*.23],[s*width*1.09,.21,nose*.33],.104,"metal");
    f.box(s*width*.69,mid+deep*1.12,cabin*.38,.36,.18,.76,colour);
  }
  const historicalTail=historic&&customGlazing;
  if(historicalTail){
    for(const side of [-1,1]){
      const tip=side*width*1.76;
      f.egg(tip,mid+.42,tail*.755,.085,h*.151,tail*.105,colour);
      f.rod([side*width*.66,mid-deep*.38,cabin*.28],[side*width*1.09,.21,cabin*.44],.048,"metal");
    }
    const guardY=mid+deep*.97;
    seam(f,[[width*.15,guardY,tail*.97],[width*.16,guardY-.40,tail*1.035],
      [width*.16,guardY-.45,tail*1.09],[width*.16,guardY-.32,tail*1.125],
      [width*.16,guardY+.04,tail*1.142],[width*.15,guardY+.10,tail*1.117],
      [width*.14,guardY,tail*.98]],.019,0x97815a);
  }else fin(f,0,mid+deep*.5,tail*.78,tail*.24,h*.37,colour,.63);
  const rotorY=h*.945;
  f.rod([0,mid+deep*.90,0],[0,rotorY,0],.14,"metal");
  f.joint="mainRotor";
  blades(f,0,rotorY,0,radius,bladesN,"main","rubber");
  f.joint="hull";
  f.egg(0,rotorY+.035,0,.51,.18,.51,"metal");
  f.joint="tailRotor";
  blades(f,width*.23,mid+deep*(historicalTail?.97:1.79),tail*.965,h*.245,hawk?4:historic?3:2,"tail","metal");
  f.joint="hull";
  if(hawk||historic)wheel(f,0,.155,hawk?tail*.60:nose*.54,.155);
  cabinDetails(f,{k,w:width,mid,deep,nose,cabin,tail,h,colour,customGlazing});
}
