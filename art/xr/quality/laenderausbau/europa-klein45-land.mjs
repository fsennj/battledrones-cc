import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {bodyStudies} from "./europa-klein45-fahrzeugprofile.mjs";
import {sides,metal,wood,dark,light,glass,ring,wheels,stripeWindows,tint} from "./europa-klein45-form.mjs";

function cab(f,x,y,z,w,l,h,col){
  f.box(x,y+h*.46,z,w,h*.92,l,col);
  f.box(x,y+h*.55,z-l*.508,w*.85,h*.55,.048,glass,-.07);
  for(const s of sides){f.box(x+s*w*.505,y+h*.56,z,.048,h*.54,l*.73,glass);
    f.rod([x+s*w*.45,y+h*.62,z-l*.38],[x+s*w*.63,y+h*.68,z-l*.43],.032,metal);
    f.box(x+s*w*.633,y+h*.65,z-l*.43,.091,h*.17,.085,dark);}
  f.box(x,y+h*.98,z,w*1.03,h*.085,l*1.02,col);
}
function lights(f,w,z,y){
  for(const s of sides){f.box(s*w*.38,y,z,.23,.15,.059,light);f.box(s*w*.46,y,z,.095,.12,.065,0xd2923e);}
}
function tracks(f,x,length,r,col){
  for(const s of sides){for(const e of sides)f.rod([s*(x-.13),r,e*(length*.5-r)],[s*(x+.25),r,e*(length*.5-r)],r,dark);
    for(const y of [r*.16,r*1.85])f.box(s*x,y,0,.48,r*.25,length-r*1.85,dark);
    const n=Math.max(4,Math.round(length/(r*1.7)));
    for(let j=0;j<n;j++){const z=(j/(n-1)-.5)*(length-r*2);f.wheel(s*x,r,z,r*.7,.38);}}
}
function buses(f,r,c){
  const k=r.form,[w,l,h]=r.size,old=k==="heritagebus",double=k==="doubledeck",coach=k==="coach",rail=["railcoach","railcar","diesel"].includes(k),windowN=rail?11:coach?8:5;
  const wr=Math.min(h*.145,w*.21),floor=wr*.95;
  if(rail){for(const e of sides)for(const off of [-.052,.052])wheels(f,w*.36,wr,(e*.33+off)*l,wr,.14);}
  else for(const z of [-.29,.32])wheels(f,w*.434,wr,z*l,wr,w*.125);
  const nose=old?.13:0,body=h*(double?.85:.8),baseZ=l*nose*.5,length=l*(1-nose);
  if(k==="diesel"){
    f.hull([[-l*.5,w*.15,h*.38,h*.10],[-l*.458,w*.43,h*.49,h*.28],[-l*.369,w*.51,h*.50,h*.37],[l*.37,w*.51,h*.50,h*.37],[l*.47,w*.42,h*.47,h*.24],[l*.50,w*.20,h*.38,h*.1]],c,10);
    for(const s of sides){f.box(s*w*.224,h*.706,-l*.442,w*.31,h*.185,.095,glass,-.38);
      for(let j=0;j<13;j++)f.box(s*w*.494,h*.56,l*(-.24+j*.041),.065,h*.24,l*.018,metal);}
    lights(f,w,-l*.483,h*.41);return;
  }
  f.box(0,floor+body*.5,baseZ,w*.95,body,length,c);f.box(0,floor+body*.99,baseZ,w,.1,length,old?light:metal);
  if(old){
    f.box(0,h*.36,-l*.432,w*.54,h*.24,l*.14,c);
    f.box(0,h*.36,-l*.503,w*.45,h*.21,.06,metal);
  }
  for(let j=0;j<(double?2:1);j++){
    const y=floor+body*(double?(.38+j*.41):.65),wh=body*(double?.23:.43);
    stripeWindows(f,w*.48,y,baseZ,length*.87,windowN,wh);
    for(const s of sides)for(const e of sides)f.box(s*w*.214,y,baseZ+e*length*.503,w*.365,wh,.06,glass);
  }
  if(k!=="railcoach")lights(f,w,-l*.50,h*.29);
  for(const s of sides){f.box(s*w*.478,h*.37,baseZ,.06,.09,length*.9,light);}
  if(!rail){f.box(w*.485,h*.43,-l*.227,.08,h*.59,l*.075,metal);f.box(w*.51,h*.51,-l*.227,.05,h*.39,l*.051,glass);}
  if(k==="railcar"||k==="railcoach")for(const s of sides)f.box(0,h*.52,s*l*.505,w*.45,h*.54,.11,dark);
}
function car(f,r,c){
  const k=r.form,[w,l,h]=r.size,vintage=["vintage","landaulet","touring","roadster"].includes(k),race=k==="roadster",bug=k==="beetle",open=k==="formula"||race;
  const wr=w*(open?.19:vintage?.198:.174);
  for(const z of [-.31,.32])wheels(f,w*.435,wr,l*z,wr,w*.128,vintage?light:metal);
  f.box(0,wr*.85,0,w*.74,wr*.49,l*.82,dark);
  const bw=w*(open?.20:.44);
  f.hull([[-l*.48,bw*.62,wr*1.30,wr*.47],[-l*.38,bw*.9,wr*1.39,wr*.59],[-l*.12,bw,wr*1.57,wr*.64],[l*.28,bw,wr*1.55,wr*.6],[l*.47,bw*.79,wr*1.4,wr*.47]],c,10);
  if(open){
    if(k==="formula"){f.box(0,wr*.49,-l*.472,w*.92,.09,l*.115,c);f.box(0,wr*1.9,l*.445,w*.77,.09,l*.084,c);
      for(const s of sides)f.box(s*w*.29,wr*1.27,l*.09,w*.25,wr*.8,l*.36,c);}
    f.egg(0,wr*1.98,l*.094,w*.39,wr*.89,l*.195,dark);f.rod([0,wr*1.9,l*.22],[0,h,l*.21],wr*.28,c,.09);
  }else if(bug){f.egg(0,h*.63,.06*l,w*.85,h*.65,l*.56,c);
    for(const s of sides){f.egg(s*w*.365,h*.72,0,w*.105,h*.255,l*.26,glass);for(const e of sides)f.egg(s*w*.40,wr*1.55,e*.30*l,w*.30,wr*1.63,l*.256,c);}
    f.egg(0,h*.707,-l*.173,w*.69,h*.24,l*.095,glass);
  }else{
    const cabZ=vintage?l*.123:k==="estate"?l*.063:l*.028,cl=l*(vintage?.48:k==="estate"?.68:.50),cw=w*(vintage?.75:.827);
    cab(f,0,wr*1.67,cabZ,cw,cl,h-wr*1.72,c);
    if(vintage){for(const s of sides){f.box(s*w*.438,wr*.72,.006*l,w*.17,.09,l*.65,dark);
      for(const e of sides)f.egg(s*w*.428,wr*1.55,e*.31*l,w*.22,wr*.52,l*.217,c);}
      f.box(0,wr*1.56,-l*.481,w*.38,wr*1.01,.09,metal);
      if(k==="landaulet")f.box(0,h*1.015,cabZ+cl*.22,cw*1.06,.085,cl*.5,dark);}
    if(k==="rally"){f.box(0,h*.91,l*.405,w*.84,.089,l*.07,c);for(const x of [-.22,0,.22])f.egg(x,h*.38,-l*.476,.155,.15,.078,light);}
  }lights(f,w,-l*.466,wr*1.53);
}
function bike(f,r,c){
  const m=r.form!=="bike",scoot=r.form==="scooter",[w,l,h]=r.size,rad=l*(scoot?.126:.174);
  for(const z of [-l*.35,l*.35]){
    ring(f,0,rad,z,rad*.86,rad*(m?.152:.073),dark,"x");for(let j=0;j<8;j++){
      const a=j*Math.PI/8;f.rod([0,rad-rad*.81*Math.sin(a),z-rad*.81*Math.cos(a)],[0,rad+rad*.81*Math.sin(a),z+rad*.81*Math.cos(a)],.0065,metal);}
  }
  const points=[[0,rad,-l*.35],[0,h*.76,-l*.21],[0,h*.62,l*.14],[0,rad,l*.35],[0,rad*.90,l*.03],[0,h*.76,-l*.21]];
  for(let i=1;i<points.length;i++)f.rod(points[i-1],points[i],m?.046:.023,c);
  f.rod(points[2],points[4],.028,c);f.egg(0,h*.73,l*.13,w*.52,.085,l*.19,dark);
  f.rod([0,h*.80,-l*.21],[0,h*.94,-l*.25],.024,metal);f.rod([-w*.5,h*.94,-l*.25],[w*.5,h*.94,-l*.25],.021,metal);
  if(r.id==="btt"){
    for(const s of sides){
      const x=s*.061;
      f.rod([x,rad,-l*.35],[x,h*.51,-l*.28],.024,metal);
      f.rod([x,h*.51,-l*.28],[x,h*.74,-l*.21],.030,dark);
      f.rod([0,rad*.91,l*.03],[s*.115,rad*.91+s*.082,l*.03],.015,metal);
      f.box(s*.149,rad*.91+s*.082,l*.03,.082,.029,.069,dark);
    }
    f.rod([0,rad*1.14,l*.19],[0,h*.58,-l*.025],.033,metal);
    ring(f,.042,rad,-l*.35,rad*.36,.015,metal,"x");
  }
  if(m){f.egg(0,h*.47,0,w*.53,h*.40,l*.42,c);f.egg(0,h*.66,-l*.285,w*.52,h*.36,l*.15,c);
    f.egg(0,h*.69,-l*.34,w*.35,h*.11,.042,light);}
}
function carriage(f,r,c){
  const k=r.form,[w,l,h]=r.size,open=k==="landau"||k==="wagon";
  for(const z of [-.30,.32])for(const s of sides){
    const rad=w*(z<0?.28:.35),x=s*w*.445;ring(f,x,rad,z*l,rad*.95,rad*.052,dark,"x");
    for(let j=0;j<8;j++){const a=j*Math.PI/8;f.rod([x,rad+rad*.93*Math.cos(a),z*l+rad*.93*Math.sin(a)],[x,rad-rad*.93*Math.cos(a),z*l-rad*.93*Math.sin(a)],.014,wood);}
  }
  f.box(0,h*.32,0,w*.89,h*.12,l*.81,c);
  if(!open){cab(f,0,h*.40,l*.08,w*.79,l*.49,h*.55,c);}
  else{for(const z of [-.2,.11,.32]){f.box(0,h*.48,l*z,w*.74,.14,.37,wood);f.box(0,h*.63,l*(z+.045),w*.74,h*.25,.075,c);}
    if(k==="wagon"){for(const z of [-.33,.30])for(const s of sides)f.rod([s*w*.40,h*.43,z*l],[s*w*.40,h*.96,z*l],.041,metal);f.box(0,h*.98,0,w*.94,.13,l*.82,c);}}
  for(const s of sides)f.rod([s*w*.185,h*.24,-l*.19],[s*w*.24,h*.21,-l*.53],.035,wood);
}
function funicamp(f){
  const blue=0x2b5080,glass="glass",dark=0x293844;
  const ring=(y,w,l)=>Array.from({length:12},(_,i)=>{
    const a=(i+.5)*Math.PI/6;
    const sx=Math.sin(a),sz=Math.cos(a);
    return [Math.sign(sx)*Math.abs(sx)**.66*w,y,Math.sign(sz)*Math.abs(sz)**.66*l];
  });
  const loops=[ring(.08,1.01,1.48),ring(.37,1.36,1.94),ring(.68,1.46,2.08),ring(1.61,1.49,2.15),ring(2.25,1.32,1.97),ring(2.42,1.12,1.67)];
  for(let j=1;j<loops.length;j++)for(let i=0;i<12;i++){
    const k=(i+1)%12;panel(f,[loops[j-1][i],loops[j-1][k],loops[j][k],loops[j][i]],j===3||j===4?glass:blue);
    if(j===3||j===4)f.rod(loops[j-1][i],loops[j][i],.030,dark);
    if(j===2||j===4)f.rod(loops[j][i],loops[j][k],.042,blue);
  }
  panel(f,loops[0],dark);panel(f,loops.at(-1),blue);
  f.box(0,2.46,0,.91,.12,1.53,dark);
  for(const z of [-.53,.53]){
    f.rod([.45,2.49,z],[.82,2.78,z],.078,metal);
    f.rod([.82,2.78,z],[.80,3.84,z],.078,metal);
    f.rod([.80,3.84,z],[0,4.16,z],.078,metal);
    f.box(0,4.16,z,.51,.15,.96,dark);
    for(const e of sides)f.rod([-.20,4.23,z+e*.29],[.20,4.23,z+e*.29],.16,metal);
  }
}
export function vehicles(f,r,c){
  const k=r.form,[w,l,h]=r.size;
  if(bodyStudies[r.id])return bodyStudies[r.id](f);
  if(["bus","heritagebus","coach","doubledeck","railcar","railcoach","diesel"].includes(k))return buses(f,r,c);
  if(["vintage","landaulet","touring","sedan","beetle","estate","formula","roadster","rally"].includes(k))return car(f,r,c);
  if(["bike","motorbike","scooter"].includes(k))return bike(f,r,c);
  if(["landau","coachbody","wagon"].includes(k))return carriage(f,r,c);
  if(k==="gondola"){
    return funicamp(f);
  }
  if(k==="chairlift"){f.box(0,h*.27,0,w,.15,l*.72,dark);f.box(0,h*.37,l*.27,w,h*.24,.1,dark);
    for(const s of sides){f.rod([s*w*.48,h*.28,0],[s*w*.47,h*.60,l*.15],.045,metal);f.rod([s*w*.47,h*.60,l*.15],[0,h*.69,0],.045,metal);}
    f.rod([0,h*.68,0],[0,h,0],.069,metal);f.rod([-w*.48,h*.42,-l*.23],[w*.48,h*.42,-l*.23],.044,metal);return;}
  const tracked=["tank","tracked","groomer","skidoo-trailer","excavator"].includes(k),simple=["trailer","skidoo-trailer"].includes(k),work=["crane","loader","forklift","excavator","tractor","towtractor"].includes(k);
  const wr=w*(work?.228:.176),floor=wr*1.23;
  if(tracked)tracks(f,w*.395,l*(k==="tank"?.76:.84),wr*.96,c);
  else for(const z of [-.29,.31])wheels(f,w*.403,wr,z*l,wr,w*.155);
  f.box(0,floor,0,w*.85,wr*.68,l*.82,tracked?c:dark);
  if(k==="tank"||k==="tracked"||k==="apc"){
    f.hull([[-l*.47,w*.35,h*.40,h*.08],[-l*.27,w*.50,h*.45,h*.19],[l*.37,w*.48,h*.46,h*.205],[l*.47,w*.42,h*.4,h*.14]],c,8);
    if(k==="apc"){cab(f,0,h*.57,-l*.16,w*.77,l*.40,h*.37,c);}
    else{const start=-l*.10;f.egg(0,h*.67,start,w*.70,h*.43,l*.29,c);f.rod([0,h*.7,start-l*.07],[0,h*.73,-l*.63],w*.027,c,w*.02);
      for(const s of sides)f.box(s*w*.23,h*.82,start,.25,.08,.41,dark);}
    for(let i=0;i<4;i++)f.box(0,h*.65,l*(.18+i*.042),w*.55,.044,l*.025,metal);return;
  }
  if(simple){f.box(0,floor+.25,0,w*.87,.33,l*.78,c);for(let i=0;i<4;i++)f.box(0,floor+.54,l*(-.24+i*.15),w*.71,.35,l*.12,wood);
    f.rod([0,floor,-l*.3],[0,floor*.8,-l*.56],.05,metal);return;}
  if(k==="quad"||k==="golfcart"||k==="e-cart"){
    f.box(0,floor+.22,-l*.26,w*.79,.34,l*.23,c);f.box(0,floor+.38,l*.10,w*.73,.15,l*.26,dark);
    f.box(0,floor+.54,l*.16,w*.7,.33,.11,dark);f.box(0,floor+.20,l*.32,w*.86,.22,l*.23,c);
    if(k!=="quad"){for(const s of sides)for(const z of [-.24,.22])f.rod([s*w*.4,floor+.21,z*l],[s*w*.40,h*.96,z*l],.033,metal);
      f.box(0,h*.98,0,w*.91,.08,l*.57,c);}
    else f.rod([-w*.33,h*.81,-l*.17],[w*.33,h*.81,-l*.17],.029,metal);return;
  }
  if(k==="steam"){
    f.rod([0,h*.45,-l*.47],[0,h*.45,l*.11],w*.28,c);cab(f,0,floor,l*.26,w*.85,l*.28,h-floor,c);
    f.rod([0,h*.55,-l*.33],[0,h*.89,-l*.33],w*.09,metal,w*.13);return;
  }
  const rearCab=k==="excavator"||k==="tractor"||k==="loader"||k==="forklift",short=work||k==="groomer";
  const cz=l*(rearCab?.12:-.245),ch=Math.max(h*(k==="crane"||k==="excavator"?.28:.44),.5),cl=l*(short?.28:.32);
  cab(f,k==="excavator"?-w*.16:0,floor+wr*.24,cz,w*(rearCab?.60:.84),cl,ch,c);
  lights(f,w,cz-cl*.506,floor+wr*.39);
  const yy=floor+wr*.41;
  if(k==="crane"||k==="excavator"||k==="loader"){
    const ex=k==="excavator"?w*.17:0;
    const a=[ex,yy,l*.07],b=[ex,h*.82,-l*.13],d=[ex,k==="loader"?yy*.69:h*.54,-l*.44];
    f.rod(a,b,w*.087,c,w*.073);f.rod(b,d,w*.075,c,w*.045);
    f.rod([ex+.07,yy,l*.02],[ex+.07,h*.67,-l*.12],w*.027,metal);
    if(k==="crane")f.rod(d,[ex,h*.15,-l*.44],.034,metal);
    else f.box(ex,d[1],d[2],w*(k==="loader"?.94:.36),h*.13,l*.145,c,.28);
  }else if(k==="forklift"){
    for(const s of sides){f.box(s*w*.233,h*.49,-l*.237,.093,h*.83,.12,metal);
      f.box(s*w*.23,wr*.28,-l*.375,.124,.077,l*.33,metal);}
  }else if(k==="tractor"||k==="towtractor"){f.box(0,yy+.23,-l*.23,w*.61,.65,l*.42,c);f.rod([w*.21,yy+.35,-l*.08],[w*.21,h*.87,-l*.08],.051,metal);}
  else if(k==="bowser"){f.rod([0,yy+h*.21,-l*.035],[0,yy+h*.21,l*.425],w*.405,c);for(let j=0;j<3;j++)ring(f,0,yy+h*.21,l*(.03+.15*j),w*.405,.044,metal);}
  else if(k==="groomer"||k==="snowplough"){f.box(0,wr*.88,-l*.424,w*1.10,wr*.98,l*.075,c,.19,.08);for(const s of sides)f.rod([s*w*.18,yy,-l*.09],[s*w*.35,wr*.9,-l*.42],.083,metal);
    f.box(0,yy+.39,l*.20,w*.79,.74,l*.41,c);}
  else if(k==="offroad"){cab(f,0,yy,l*.13,w*.8,l*.51,ch*.94,c);f.box(0,yy+.11,-l*.36,w*.8,.27,l*.23,c);}
  else{f.box(0,yy+ch*.49,l*.17,w*.86,ch*.99,l*.54,c);
    if(k==="ambulance"){for(const s of sides)f.cross(s*w*.445,yy+ch*.57,l*.15,w*.32);f.box(0,yy+ch*1.05,-l*.17,w*.55,.14,.22,0x466482);}
    for(const s of sides)f.box(s*w*.434,yy+ch*.46,l*.17,.04,.086,l*.5,light);}
}

