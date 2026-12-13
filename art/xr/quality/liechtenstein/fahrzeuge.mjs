import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {red,white,yellow,blue,glass,seal,metal,graphite,sides,wheel,axles,sill,lightbar,sideStripe,glazingCab,noseLights} from "./fahrgestell.mjs";

function ladder(f,x,y,z,length,width){
  for(const s of sides)f.box(x+s*width/2,y,z,.049,.102,length,metal);
  const n=Math.ceil(length/.34);
  for(let j=0;j<n;j++)f.rod([x-width/2,y,z+length*((j+.5)/n-.5)],[x+width/2,y,z+length*((j+.5)/n-.5)],.025,metal);
}
function rear(f,w,z,y){
  f.box(0,y,z,w*.94,.17,.22,graphite);
  for(const s of sides){
    f.box(s*w*.378,y+.16,z,.26,.14,.14,seal);
    f.box(s*w*.39,y+.16,z+.08,.163,.092,.031,0xac343a);
    f.box(s*w*.342,y+.16,z+.08,.066,.092,.033,0xca8449);
  }
}
function hookBody(f,w,start,end,deck,top,renault){
  const mid=(start+end)/2,len=end-start;
  for(const s of sides){
    f.box(s*w*.243,deck-.17,mid,.105,.23,len+.19,graphite);
    f.rod([s*w*.34,deck-.20,end-.20],[s*w*.465,deck-.20,end-.20],.16,graphite);
  }
  seam(f,[[0,deck-.18,end-.44],[0,deck+.03,start+.01],[0,deck+.78,start-.25],[0,deck+.78,start+.015]],.102,metal);
  const bodyWidth=w*.92;
  f.box(0,(deck+top)/2,mid,bodyWidth,top-deck,len,red);
  for(const s of sides){
    const x=s*(bodyWidth/2+.016);
    f.box(x,deck+.09,mid,.040,.089,len+.04,metal);
    f.box(x,top-.035,mid,.038,.065,len+.04,metal);
    for(const z of [start+.021,end-.022])f.box(x,(deck+top)/2,z,.044,top-deck,.063,metal);
    if(renault){
      for(const y of [deck+.19,top-.16])f.box(x,y,mid,.039,.071,len-.20,yellow);
      for(const z of [start+.12,end-.12])f.box(x,(deck+top)/2,z,.039,top-deck-.31,.071,yellow);
    }else for(const y of [deck+.21,top-.42])sideLine(f,x,[[start+.06,y+.18],[start+len*.18,y+.18],[start+len*.25,y],[start+len*.57,y],[start+len*.66,y+.18],[end-.06,y+.18]],.061,yellow);
  }
  for(const s of sides){
    f.box(s*w*.215,(deck+top)/2,end+.024,w*.417,top-deck-.17,.052,red);
    f.rod([s*w*.26,deck+.16,end+.067],[s*w*.26,top-.12,end+.067],.028,metal);
  }
}
function sideLine(f,x,points,h,colour){
  for(let j=1;j<points.length;j++){
    const [z,y]=points[j-1],[b,k]=points[j];
    panel(f,[[x,y,z],[x,k,b],[x,k+h,b],[x,y+h,z]],colour);
  }
}
function shutter(f,x,y,z,width,height){
  const s=Math.sign(x);
  f.box(x,y,z,.074,height+.08,width+.08,seal);
  f.box(x+s*.036,y,z,.042,height,width,0x929896);
  for(let j=1;j<11;j++)f.box(x+s*.064,y-height*.5+height*j/11,z,.019,.018,width-.055,0x67716e);
  f.box(x+s*.083,y-height*.42,z,.039,.040,width*.56,graphite);
}
function lockers(f,w,l,start,end,deck,top,id){
  const mid=(start+end)/2,len=end-start,rw=id==="rw",width=w*.94;
  f.box(0,(deck+top)/2,mid,width,top-deck,len,red);
  for(const s of sides){
    if(rw||id==="tlf"){
      const x=s*width*.506;
      for(const fraction of [.33,.67])f.box(x,(deck+top)/2,start+len*fraction,.035,top-deck-.12,.022,graphite);
      if(rw)f.box(x,deck+(top-deck)*.72,start+len*.15,.042,(top-deck)*.52,len*.18,seal);
      for(const fraction of [.18,.50,.82])f.box(x,deck+.23,start+len*fraction,.052,.045,.20,graphite);
      const stripe=[[.01,.23],[.19,.23],[.32,.55],[.63,.55],[.77,.27],[.98,.27]];
      for(const [offset,colour] of [[0,white],[.115,yellow]]){
        sideLine(f,x+s*.035,stripe.map(([z,y])=>[start+len*z,deck+(top-deck)*y+offset]),.067,colour);
      }
    }else{
      for(let j=0;j<3;j++)shutter(f,s*width*.505,deck+(top-deck)*.54,start+len*(j+.5)/3,len*.288,(top-deck)*.72);
    }
    f.box(s*width*.502,top+.012,mid,.095,.105,len+.06,metal);
    if(!rw&&id!=="tlf")sideLine(f,s*(width*.5+.107),[[start+.03,deck+.04],[start+len*.20,deck+.04],[start+len*.32,deck+.29],[end-.09,deck+.29]],.077,yellow);
  }
  const base=top+.13;
  ladder(f,-w*.225,base,mid,len*.93,.43);
  if(rw){
    f.box(w*.214,base+.04,mid,.48,.20,len*.67,metal);
    f.box(.27,base+.22,end-.34,.64,.15,.13,graphite);
  }else{
    f.rod([.35,top,-.05+mid],[.35,top+.26,mid],.12,graphite);
    f.rod([.35,top+.26,mid],[.35,top+.41,mid-.65],.081,metal,.063);
  }
  f.box(0,deck+(top-deck)*.49,end+.021,width*.80,(top-deck)*.80,.062,graphite);
  for(let j=1;j<=9;j++)f.box(0,deck+(top-deck)*(.12+j*.072),end+.063,width*.77,.061,.023,metal);
}
function aerial(f,w,l){
  const start=-l*.224,end=l*.47,mid=(start+end)/2;
  f.box(0,1.32,mid,w*.94,.94,end-start,red);
  for(const s of sides){
    for(let j=0;j<4;j++)shutter(f,s*w*.475,1.35,start+(end-start)*(j+.5)/4,1.23,.58);
    for(const z of [-1.30,3.21]){f.box(s*w*.46,.80,z,.213,.42,.44,white);f.box(s*w*.46,.55,z,.32,.07,.42,graphite);}
  }
  f.rod([0,1.79,2.15],[0,2.15,2.15],.77,graphite);
  f.box(0,2.28,2.21,1.32,.49,1.62,white);
  for(const [y,z,len,width] of [[2.52,.45,5.45,.81],[2.92,.08,6.74,.65],[3.18,-1.09,5.51,.46]]){
    f.box(0,y,z,width,.32,len,white);
  }
  ladder(f,-.50,2.89,-.01,6.72,.25);
  for(const s of sides)f.rod([s*.37,2.03,2.33],[s*.37,2.68,.74],.103,metal);
  const z=-l*.427;
  f.box(0,2.69,z,1.92,.17,1.11,metal);
  for(const x of [-.91,0,.91])for(const dz of [-.48,.48])f.rod([x,2.76,z+dz],[x,3.54,z+dz],.037,white);
  for(const y of [3.04,3.52])seam(f,[[-.92,y,z-.48],[.92,y,z-.48],[.92,y,z+.48],[-.92,y,z+.48],[-.92,y,z-.48]],.038,white);
}
function appliance(f,row){
  const {id,size:[w,l,h]}=row,hook=id==="volvo"||id==="renault",platform=id==="hubretter";
  const front=-l*.473,end=l*.475,r=platform?.49:.506;
  const stations=platform?[-l*.309,l*.173,l*.328]:[-l*.304,l*.301];
  axles(f,w,stations,r);
  const cabTail=front+(hook?1.99:platform?2.18:id==="tlf"?3.02:2.76);
  const roof=platform?2.63:hook?h*.835:h*.88,belt=1.74,hood=front+.062;
  sill(f,w*.936,front,cabTail,.62,belt,stations,r,red);
  glazingCab(f,{w:w*.956,front,glassBase:hood,roofStart:front+.26,roofEnd:cabTail-.10,rear:cabTail,belt,roof,ink:red,divisions:hook||platform?[cabTail-.17]:[front+1.26,cabTail-.18],rearGlass:false});
  if(platform){
    for(const side of sides){
      const x=side*w*.479;
      panel(f,[[x,.80,front+.34],[x,.80,front+1.16],[x,roof-.14,front+1.16],[x,roof-.14,front+.35]],seal);
      for(const z of [front+.55,front+.92])f.box(x+side*.016,1.70,z,.033,1.42,.30,glass);
      f.box(x+side*.025,1.30,front+.73,.04,.07,.74,graphite);
    }
  }
  f.box(0,1.14,front-.031,w*.895,.96,.11,id==="tlf"||id==="bergtlf"?white:red);
  noseLights(f,w,front-.102,1.22,true);
  for(let j=0;j<4;j++)f.box(0,1.41+j*.083,front-.101,w*.67,.043,.040,graphite);
  f.box(0,.74,front-.056,w*.96,.20,.21,white);
  for(const s of sides){
    lightbar(f,s*w*.329,roof+.020,front+.47,.32);
    f.box(s*w*.459,.76,cabTail-.36,.26,.092,.64,metal);
    f.box(s*w*.474,1.47,front+.93,.034,.053,.149,graphite);
  }
  sideStripe(f,w*.474,[[front+.20,1.37],[front+.77,1.13],[cabTail-.10,1.13]],.078,yellow);
  const start=cabTail+(hook?.42:.10);
  if(platform)aerial(f,w,l);
  else if(hook)hookBody(f,w,start,end,1.17,h-.055,id==="renault");
  else lockers(f,w,l,start,end,1.14,h-.32,id);
  rear(f,w,end+.008,.71);
}

const vans={
  sprinter:{nose:.10,back:.468,r:.355,belt:1.19,deck:.36,top:2.56,windows:3,roofBand:.20,rake:.72},
  atemwagen:{nose:.092,back:.463,r:.348,belt:1.16,deck:.36,top:2.47,windows:3,roofBand:.16,rake:.61},
  peugeot:{nose:.098,back:.449,r:.331,belt:1.08,deck:.30,top:1.83,windows:3,rake:.72},
  t4:{nose:.076,back:.463,r:.324,belt:1.02,deck:.32,top:1.91,windows:3,rake:.62},
  sanbus:{nose:.189,back:.461,r:.359,belt:1.23,deck:.37,top:2.62,windows:1},
  materialbus:{nose:.175,back:.460,r:.344,belt:1.14,deck:.36,top:2.42,windows:1},
  defender:{nose:.270,back:.449,r:.393,belt:1.18,deck:.51,top:2.05,windows:3},
  jeep:{nose:.280,back:.122,r:.374,belt:1.09,deck:.415,top:1.85,windows:2},
  nef:{nose:.235,back:.443,r:.343,belt:.93,deck:.305,top:1.62,windows:3}
};
function rack(f,w,roof,a,b){
  for(const s of sides){
    for(const z of [a+.15,b-.15])f.box(s*w*.397,roof+.08,z,.06,.16,.10,graphite);
    for(const y of [roof+.16,roof+.27])f.rod([s*w*.419,y,a],[s*w*.419,y,b],.026,metal);
  }
  for(let j=0;j<7;j++){
    const z=a+(b-a)*j/6;f.rod([-w*.421,roof+.16,z],[w*.421,roof+.16,z],.025,metal);
  }
}
function modernFront(f,w,z,belt,deck,ink,crossover){
  const low=deck+.075,mid=belt-.235;
  panelBody(f,w*.91,z-.094,z+.18,low,mid,mid+.046,.028,.012,ink);
  panelBody(f,w*.85,z-.113,z+.13,low-.038,low+.09,low+.13,.034,.012,graphite);
  const face=(x,y)=>[x*w,y,z-.108+Math.max(0,Math.abs(x)-.315)*.38];
  panel(f,[face(-.30,mid+.014),face(.30,mid+.014),face(.24,mid-.085),face(-.24,mid-.085)],seal);
  for(const sign of sides){
    const light=(x,y)=>face(sign*x,y);
    panel(f,[light(.22,mid+.013),light(.416,mid+.067),light(.427,mid+.137),light(.272,mid+.10)],glass);
    panel(f,[light(.25,mid+.055),light(.42,mid+.105),light(.42,mid+.128),light(.27,mid+.085)],white);
    f.rod([sign*w*.18,low+.051,z-.123],[sign*w*.32,low+.064,z-.112],.014,metal);
  }
  f.box(0,low+.15,z-.114,.29,.065,.019,white);
  if(crossover)f.rod([0,mid-.004,z-.115],[0,mid-.004,z-.132],.048,metal);
}
function archTrim(f,w,z,r,ink){
  for(const sign of sides){
    const points=Array.from({length:17},(_,i)=>{
      const angle=Math.PI*i/16;
      return [sign*w*.477,r+(r+.066)*Math.sin(angle),z+(r+.066)*Math.cos(angle)];
    });
    seam(f,points,.032,ink);
  }
}
function van(f,{id,size:[w,l]}){
  const v=vans[id],pick=id==="jeep",land=id==="defender",doctor=id==="nef",med=id==="sanbus",stock=id==="materialbus";
  const ink=med||stock?white:doctor?0xe0d346:red,front=-l*.477,end=l*.475,belt=v.belt;
  const stations=[-l*(land?.298:.304),l*.303],hoodEnd=front+l*v.nose,rearZ=l*v.back,roof=v.top;
  axles(f,w,stations,v.r);
  const modern=doctor||id==="peugeot"||med||stock||id==="sprinter";
  const drop=doctor?.14:modern?.17:.06;
  sill(f,w*.943,front,pick?rearZ:end,v.deck,belt,stations,v.r,ink,{end:hoodEnd,drop});
  // The bonnet rises from its leading edge to the windscreen base.
  const hoodTop=belt+(land?.112:.073),glassBase=hoodEnd;
  panelBody(f,w*(land?.72:.86),front-.016,hoodEnd+.09,belt-drop-.05,belt-drop+.015,hoodTop,.035,.018,ink);
  if(!land&&!modern){
    // Taper the nose forward of the front arches.
    const half=w*.471,z=front-.016;
    f.box(0,belt-.12,z,w*.913,.18,.09,ink);
    for(const s of sides)f.box(s*(half-.045),v.r*1.07,z+.114,.093,.14,.18,graphite);
  }
  const roofStart=glassBase+(v.rake??(land?.15:doctor?.68:.51)),roofEnd=rearZ-(doctor?.70:pick?.23:land?.08:.19);
  const divs=v.windows===1?[Math.min(roofStart+1.01,roofEnd-.10)]:Array.from({length:v.windows},(_,j)=>roofStart+(roofEnd-roofStart)*(j+1)/v.windows-.075);
  glazingCab(f,{w:w*.961,front,glassBase,roofStart,roofEnd,rear:rearZ,belt,roof,ink,divisions:divs,rearGlass:!stock&&!med,roofBand:v.roofBand});
  if(stock||med){
    // Closed sides, with door seams and a high brake light on the rear panel.
    for(const s of sides){
      const x=s*w*.466;
      seam(f,[[x,belt-.18,divs[0]+.11],[x,roof-.13,divs[0]+.14],[x,roof-.13,roofEnd-.10]],.013,metal);
      f.box(x,belt+.10,divs[0]+.25,.04,.054,.21,graphite);
    }
  }
  if(med||stock){
    sideStripe(f,w*.474,[[front+.12,.70],[glassBase+.043,.63],[end-.040,.63]],med?.23:.117,med?yellow:blue);
    sideStripe(f,w*.475,[[front+.12,.96],[hoodEnd,.91],[end-.04,.91]],.081,blue);
  }else if(!doctor){
    sideStripe(f,w*.474,[[front+.13,.82],[hoodEnd,.85],[hoodEnd+.69,.71],[pick?rearZ-.03:end-.05,.71]],id==="t4"?.036:.062,id==="t4"?white:yellow);
  }else{
    sideStripe(f,w*.475,[[front+.14,.64],[0,.55],[end-.12,.76]],.092,blue);
  }
  if(modern){
    modernFront(f,w,front,belt,v.deck,ink,doctor);
    for(const station of stations)archTrim(f,w,station,v.r,doctor?graphite:ink);
    if(doctor)for(const sign of sides){
      f.box(sign*w*.462,v.deck+.033,.03,.071,.10,l*.48,graphite);
      seam(f,[[sign*w*.359,roof+.026,roofStart+.09],[sign*w*.359,roof+.066,roofStart+.25],[sign*w*.359,roof+.066,roofEnd-.18],[sign*w*.359,roof+.026,roofEnd-.06]],.024,graphite);
    }
  }else{
    f.box(0,v.deck+.088,front-.07,w*.903,.16,.15,land?metal:pick||id==="atemwagen"?graphite:white);
    noseLights(f,w,front-.066,belt-.22,land);
  }
  for(const s of sides){
    f.box(s*w*.422,.66,(pick?rearZ:end)+.003,.115,.19,.075,0xa3393e);
    if(pick||land)f.box(s*w*.439,v.r*2+.099,stations[0],w*.17,.154,v.r*2.22,land?white:ink);
  }
  if(pick){
    const a=rearZ+.03,b=end,d=b-a,mid=(a+b)/2;
    f.box(0,.98,mid,w*.94,.16,d,metal);
    for(const s of sides){
      f.box(s*w*.446,1.26,mid,.095,.45,d,metal);
      for(const y of [1.11,1.25,1.40])f.box(s*w*.474,y,mid,.039,.025,d-.03,white);
    }
    f.box(0,1.26,b,w*.93,.47,.084,metal);
  }
  if(land){
    rack(f,w,roof,roofStart+.13,roofEnd-.10);
    seam(f,[[-w*.43,.56,front-.16],[-w*.43,1.27,front-.16],[w*.43,1.27,front-.16],[w*.43,.56,front-.16]],.043,metal);
    for(const x of [-.27,.27])f.rod([x,.59,front-.16],[x,1.27,front-.16],.032,metal);
    const start=f.parts.length;wheel(f,.1,1.17,0,.36,.22);
    for(const part of f.parts.slice(start))part.rotateY(-Math.PI/2).translate(.16,0,end+.027);
  }
  if(id==="sprinter")f.box(w*.447,roof-.14,.67,.145,.14,l*.53,white);
  if(!stock&&id!=="peugeot"&&!med)lightbar(f,0,roof+(land?.28:.014),roofStart+.18,doctor?.83:w*.69);
  if(med)for(const s of sides)f.box(s*w*.383,roof-.04,roofStart+.12,.16,.09,.21,0x5481a0);
  rear(f,w,end+.015,v.deck+.082);
}
export function vehicle(f,row){
  if(vans[row.id])return van(f,row);
  appliance(f,row);
}
