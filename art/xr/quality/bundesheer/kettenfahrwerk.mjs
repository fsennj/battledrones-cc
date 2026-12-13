import * as T from "three";
import {shovel} from "./pandur.mjs";
import {parkedWiper} from "./modelloberflaechen.mjs";

const rubber = 0x343736, treadSteel = 0x595e56, rim = 0x727762;
const sides = [-1,1];

function bandPath(flatHalf, radius, centreY) {
  const points=[];
  for(const end of [1,-1]) {
    for(let i=0;i<=10;i++) {
      const angle=(end>0?-.5:.5)*Math.PI + i*Math.PI/10;
      const z=end*flatHalf + radius*Math.cos(angle), y=centreY + radius*Math.sin(angle);
      points.push(new T.Vector2(-z,y));
    }
  }
  return points;
}

function roller(f,x,y,z,r,thickness,side) {
  const face=x+side*thickness/2;
  const cylinder=(radius,depth,at,ink)=>{
    f.part(new T.CylinderGeometry(radius,radius,depth,16),ink,at,y,z,0,0,Math.PI/2);
  };
  cylinder(r,thickness,x,rubber);
  cylinder(r*.83,.048,face+side*.017,"olive");
  cylinder(r*.62,.025,face+side*.048,"dark");
  cylinder(r*.46,.036,face+side*.079,rim);
  cylinder(r*.20,.046,face+side*.108,"olive");
  for(let i=0;i<6;i++) {
    const a=i*Math.PI/3;
    f.box(face+side*.104,y+r*.345*Math.sin(a),z+r*.345*Math.cos(a),.021,r*.114,r*.11,treadSteel);
  }
}

export function running(f,w,l,centerZ,r,count) {
  const outer=r*1.085, centreY=outer+.024, half=l*.5-outer, width=w*.233;
  const loop=new T.Shape(bandPath(half,outer,centreY));
  loop.holes.push(new T.Path(bandPath(half,outer*.785,centreY)));
  const body=new T.ExtrudeGeometry(loop,{depth:width,bevelEnabled:false});
  body.rotateY(Math.PI/2);
  const loopLength=4*half+2*Math.PI*outer;
  const shoes=Math.max(18,Math.round(loopLength/(r*.65)));
  function beltPoint(distance) {
    if(distance<=2*half) return [-half+distance,centreY-outer,0];
    distance-=2*half;
    if(distance<Math.PI*outer) {
      const a=-Math.PI/2+distance/outer;
      return [half+outer*Math.cos(a),centreY+outer*Math.sin(a),-Math.PI/2-a];
    }
    distance-=Math.PI*outer;
    if(distance<=2*half) return [half-distance,centreY+outer,Math.PI];
    const a=Math.PI/2+(distance-2*half)/outer;
    return [-half+outer*Math.cos(a),centreY+outer*Math.sin(a),-Math.PI/2-a];
  }
  for(const s of sides) {
    const x=s*w*.379;
    f.part(body.clone(),rubber,x-width/2,0,centerZ);
    for(let i=0;i<shoes;i++) {
      const [z,y,angle]=beltPoint((i+.5)*loopLength/shoes);
      f.box(x,y,centerZ+z,width+.044,r*.099,(loopLength/shoes)*.78,treadSteel,angle);
      f.box(x,y,centerZ+z,width*.52,r*.153,(loopLength/shoes)*.54,rubber,angle);
    }
    for(let i=0;i<count;i++) {
      const z=centerZ+half*(-1+2*i/(count-1));
      const wheelR=Math.min(r*.78,half/(count-1)*.96);
      const endWheel=i===0 || i===count-1;
      const y=centreY+(endWheel?.035:-.115)*r;
      roller(f,x,y,z,wheelR,width*.76,s);
    }
    f.box(x,centreY+outer+.042,centerZ,width+.09,.085,l*.92,"olive");
  }
}

function grip(f,x,y,z,span) {
  for(const dz of [-span/2,span/2]) f.box(x,y+.045,z+dz,.038,.09,.043,"dark");
  f.box(x,y+.094,z,.041,.039,span+.044,rim);
}

function deckChest(f,x,y,z,width,depth,height) {
  f.box(x,y+height*.48,z,width,height*.96,depth,"dark");
  f.box(x,y+height*.61,z,width*.97,height*.69,depth*.97,"olive");
  f.box(x,y+height,z,width*1.026,.046,depth*1.016,rim);
  for(const dz of [-.30,.30]) {
    f.box(x,y+height*.50,z+depth*dz,width*1.02,.067,.048,treadSteel);
  }
}

function rearLamps(f,w,z,h) {
  for(const side of sides) {
    f.box(side*w*.33,h,z,.23,.145,.091,"dark");
    f.box(side*w*.32,h,z+.051,.122,.081,.030,"red");
    f.box(side*w*.366,h,z+.051,.060,.080,.030,"orange");
  }
}

export function trackedFinish(f,k,w,l,h,body,z,r) {
  const rear=z+l*body*.45, deck=h*.60;
  const railY = r*2.19+.10;
  for(const side of sides) {
    const x=side*w*.39;
    for(const step of [-.27,-.07,.13,.32]) {
      const fz=z+l*body*step;
      f.box(x,railY,fz,w*.155,.045,l*body*.173,"light");
      f.box(side*w*.444,railY+.033,fz,.042,.032,l*body*.152,rim);
    }
    for(const step of [-.19,.23]) grip(f,side*w*.441,railY+.012,z+l*body*step,.22);
    const frontZ=z-l*body*.45;
    f.box(side*w*.32,deck*.88,frontZ,.22,.149,.181,"dark");
    f.box(side*w*.32,deck*.88,frontZ-.097,.152,.093,.025,"cream");
  }
  rearLamps(f,w,z+l*body*.5,h*.47);
  if (["tank","howitzer","ifv"].includes(k)) {
    for(const s of sides) {
      for(const dz of [.21,.36]) {
        deckChest(f,s*w*.316,deck,z+l*body*dz,w*.165,l*body*.121,.15);
      }
    }
    const panelZ = z+l*body*.313, panelX=-w*.10;
    f.box(panelX,deck+.025,panelZ,w*.45,.046,l*body*.19,"dark");
    for(let i=0;i<10;i++) {
      f.box(panelX,deck+.066,panelZ+l*body*(-.084+i*.019),w*.42,.041,l*body*.008,rim,-.20);
    }
    shovel(f,w*.12,deck,rear-l*body*.115);
    return;
  }
  if (k==="command") {
    const y=h*.90+.075;
    deckChest(f,0,y,l*.11,w*.40,l*.114,.14);
    for(const s of sides) {
      for(let i=0;i<3;i++) f.box(s*w*.349,h*.70,(-.18+i*.09)*l,.033,h*.18,l*.065,"dark");
      for(const dz of [-.12,.13]) grip(f,s*w*.26,y,l*dz,.28);
    }
  } else {
    for(const s of sides) {
      f.rod([s*w*.40,deck+.07,-l*.22],[s*w*.40,deck+.07,l*.19],.042,0x84745a);
      for(const dz of [-.15,.11]) f.box(s*w*.40,deck+.07,l*dz,.105,.104,.058,treadSteel);
    }
    deckChest(f,w*.325,deck,l*.32,w*.23,l*.14,.24);
    if(k==="blade") {
      for(let i=-3;i<=3;i++) {
        f.box(i*w*.116,h*.192,-l*.479-.109,.067,h*.18,.038,treadSteel,-.2);
      }
    } else if(k!=="crane") {
      const iy=h*.63, iz=l*.31;
      const postY=h*.985, postZ=l*.325;
      f.rod([-w*.105,postY,postZ],[w*.105,postY,postZ],.095,rim);
      for(const s of sides) {
        f.rod([s*w*.12,deck,l*.37],[s*w*.09,postY-.03,postZ],.050,"olive");
      }
      f.rod([-w*.16,iy,iz],[w*.16,iy,iz],.18,"dark");
      for(let i=-3;i<=3;i++) f.rod([i*w*.039-.014,iy,iz],[i*w*.039+.014,iy,iz],.191,rim);
    }
  }
}

export function articulatedFinish(f,k,w,l,h,viking=false) {
  const rearY=h*.77+.060;
  const light=k==="tandem-light";
  for(const s of sides) {
    for(const [z,width] of [[-.275,.44],[.26,.46]]) {
      for(const dz of viking?[]:[-.21,.18]) {
        const posZ=(z+dz*width)*l;
        f.box(s*w*.46,h*.618,posZ,.035,h*.22,l*width*.29,"dark");
        f.box(s*w*.46+s*.021,h*.624,posZ,.025,h*.177,l*width*.265,"glass");
        f.box(s*w*.469,h*.493,posZ+l*width*.13,.035,.055,.12,rim);
      }
      f.box(s*w*.465,h*.412,z*l,.105,.07,l*width*.78,"olive");
      if(!light) grip(f,s*w*.37,rearY,z*l,l*width*.68);
    }
    f.rod([s*w*.24,h*.33,-l*.07],[s*w*.24,h*.33,l*.045],.063,"metal");
    if(light){
      f.rod([s*w*.35,h*.474,-l*.475],[s*w*.35,h*.474,-l*.485],.111,"dark");
      f.rod([s*w*.35,h*.474,-l*.485],[s*w*.35,h*.474,-l*.489],.082,"cream");
      f.box(s*w*.35,h*.564,-l*.479,.081,.066,.053,"orange");
    }else{
      f.box(s*w*.347,h*.544,-l*.475,.22,.16,.085,"frame");
      f.box(s*w*.347,h*.548,-l*.475-.054,.168,.114,.029,"cream");
      f.box(s*w*.37,h*.811,-l*.424,.22,.121,.161,"dark");
    }
    f.rod([s*w*.45,h*.64,-l*.415],[s*w*.52,h*.708,-l*.428],.021,"dark");
    f.box(s*w*.52,h*.712,-l*.428,.101,.161,.076,"dark");
    const front=-l*(.275+.44*.45),backset=l*.44*(light?.065:.123),slope=backset/(h*.505);
    const cos=1/Math.hypot(1,slope);
    parkedWiper(f,s*w*.205,w*(viking?.264:.331),h*.63-h*(viking?.066:.087)*cos,y=>front+(y-h*.265)*slope-.060-.009/cos);
  }
  deckChest(f,-w*.11,rearY,l*.27,w*.38,l*.115,.13);
  for(let i=0;i<5;i++) {
    const x=w*(-.23+i*.111);
    f.box(x,rearY+.014,l*.35,.033,.026,l*.12,treadSteel);
  }
  rearLamps(f,w,l*.47,h*.43);
}

export function utilityTrackFinish(f,k,w,l,h) {
  const upper=h*.85, big=k==="mv10";
  for(const s of sides) {
    for(let i=0;i<3;i++) {
      const z=(.01+i*.11)*l;
      f.box(s*w*.348,h*.57,z,.051,h*.28,l*.091,"dark");
      f.box(s*w*.348+s*.031,h*.57,z,.027,h*.23,l*.084,"light");
      f.box(s*w*.348+s*.048,h*.62,z,.017,.042,.087,rim);
    }
    f.box(s*w*.23,upper,l*.28,.19,.118,.12,"orange");
    f.box(s*w*.275,h*.62,-l*.16,.157,.091,.087,"cream");
    grip(f,s*w*.22,upper,l*.02,.23);
  }
  deckChest(f,w*.085,big?h*.93:upper,l*.22,w*.31,l*.12,.086);
  rearLamps(f,w,l*.456,h*.48);
}
