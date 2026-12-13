import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], grey=0x758087;
function hullLetters(f,text,y,zStart) {
  const lettering={
    A:["00 25 40","12 32"],C:["45 15 04 01 10 40"],E:["45 05 00 40","03 33"],
    F:["00 05 45","03 33"],I:["05 45","25 20","00 40"],L:["05 00 40"],
    O:["10 30 41 44 35 15 04 01 10"],R:["00 05 35 44 43 32 02","22 40"],Y:["05 23 45","23 20"]
  };
  const advance=.71,unit=.137;
  for(const s of sides)for(const [i,letter] of [...text].entries())for(const path of lettering[letter]??[]){
    const points=path.split(" ").map(p=>{
      const yOff=Number(p[1])*unit,offset=i*advance+Number(p[0])*unit;
      const z=zStart+(s===1?text.length*advance-offset:offset),yy=y+yOff;
      const x=2.79*Math.sqrt(Math.max(0,1-((yy-5.53)/2.74)**2))+.038;
      return [s*x,yy,z];
    });
    seam(f,points,.048,0x535f64);
  }
}
function roundedNose(f,shape) {
  const [nose,transition,centre,rise]=shape;
  // Warp both the body and its window panels through the same stations.
  for(const part of f.parts){
    const pos=part.getAttribute("position");
    let touched=false;
    for(let i=0;i<pos.count;i++){
      const z=pos.getZ(i);if(z>=transition)continue;
      const t=Math.max(0,Math.min(1,(z-nose)/(transition-nose)));
      const bulge=1+rise*(1-t)*(1-t);
      pos.setXYZ(i,pos.getX(i)*bulge,centre+(pos.getY(i)-centre)*bulge,z+(1-t)*(1-t)*.64);
      touched=true;
    }
    if(touched)part.computeVertexNormals();
  }
}
export function aircraftFinish(f,{id,size:[w,l,h]}) {
  if(id==="atlas"||id==="globemaster"){
    const atlas=id==="atlas";
    roundedNose(f,atlas?[-22.5,-15.0,4.52,.68]:[-26.5,-18.95,5.08,.72]);
    for(const s of sides){
      const zp=atlas?-18.77:-23.18,y=atlas?5.76:6.40;
      const glass=atlas?0x374852:0x3c505b;
      panel(f,[[s*.10,y+.29,zp-.66],[s*1.52,y+.27,zp+.20],[s*1.68,y+.92,zp+1.40],[s*.12,y+1.07,zp+.41]],glass);
      if(atlas)f.egg(s*.062,4.41,-21.03,1.30,1.32,1.16,0x535754);
    }
    return;
  }
  if(id==="lightning"){
    const y=h*.38;
    for(const s of sides){
      const a=[s*.82,y+.34,-3.12],b=[s*1.42,y+.20,-3.44],c=[s*1.43,y-.38,-2.95],d=[s*.91,y-.41,-2.78];
      const aft=[[s*.94,y+.60,.30],[s*1.72,y+.24,.89],[s*1.62,y-.29,.96],[s*1.03,y-.47,.39]];
      panel(f,[a,b,c,d],0x38454d);
      for(const [j,k] of [[0,1],[1,2],[2,3]])panel(f,[[a,b,c,d][j],[a,b,c,d][k],aft[k],aft[j]],j===0?0x747c80:0x606a70);
      seam(f,[a,b,c],.041,grey);
    }
    return;
  }
  if(id==="voyager"){
    hullLetters(f,"ROYAL AIR FORCE",6.12,-10.9);
    for(const s of sides){
      const x=s*.112,z=l*.368,y=12.4;
      for(const [dz,col] of [[-.20,0x9b4950],[.20,0x424e74]])f.box(x,y,z+dz,.032,.55,.39,col);
      for(const zDoor of [-l*.31,-l*.19,l*.245]){
        const xDoor=s*2.784;
        seam(f,[[xDoor,5.21,zDoor-.42],[xDoor,6.51,zDoor-.42],[xDoor,6.62,zDoor+.35],[xDoor,5.20,zDoor+.35],[xDoor,5.21,zDoor-.42]],.039,0xb6ab83);
      }
    }
  }
}
export function rotorFinish(f,{id,size:[diam,l,h]}) {
  if(id==="chinook"){
    // The aft pylon of the photographed ZD984 carries an anniversary flag treatment.
    for(const s of sides){
      const profile=[[4.48,3.54],[5.50,5.03],[6.36,5.24],[6.85,4.14],[6.92,3.52]];
      const xAt=(z,y)=>s*(.68-(y-3.54)*.146);
      const points=profile.map(([z,y])=>[xAt(z,y),y,z]);
      panel(f,points,0x43567b);
      for(const [z1,y1,z2,y2] of [[4.83,3.65,6.47,5.04],[5.46,4.81,6.73,3.76],[4.98,4.11,6.62,4.27]]){
        let a=[xAt(z1,y1)+s*.014,y1,z1],b=[xAt(z2,y2)+s*.014,y2,z2];
        f.rod(a,b,.091,0xd4d3c8);
        a=[a[0]+s*.077,y1,z1];b=[b[0]+s*.077,y2,z2];f.rod(a,b,.038,0xa54e50);
      }
    }
    return;
  }
  if(id==="merlin"){
    f.egg(-1.59,h*.393,-.45,1.16,1.67,1.63,0x677278);
    for(const s of sides)f.box(s*.84,h*.405+1.39,.12,.43,.48,1.25,0x4e5b61);
  }
  if(id==="wildcatarmy"||id==="wildcat"){
    const mid=h*.427;
    for(const s of sides){
      const x=s*1.10;
      const pilot=[[x,mid-.08,-2.77],[x,mid+.65,-2.18],[x,mid+.69,-1.69],[x,mid-.08,-1.76]];
      panel(f,pilot,0x475e69);seam(f,[...pilot,pilot[0]],.035,grey);
      f.rod([s*.98,mid-.78,-1.36],[s*1.18,mid-1.0,-1.29],.049,grey);
      f.rod([s*1.18,mid-1,-1.29],[s*1.18,mid-1,.57],.06,grey);
      const dark=id==="wildcatarmy"?0x5a6863:0x687379;
      panel(f,[[x,mid-.57,.86],[x,mid+.56,1.22],[s*.91,mid+.59,1.86],[s*.96,mid-.46,1.95]],dark);
    }
  }
  if(id==="apache"){
    const mid=h*.346;
    for(const s of sides){
      f.egg(s*.88,mid-.24,-2.05,.72,.69,2.51,0x606956);
      f.egg(s*.86,mid-.21,-2.97,.65,.59,.79,0x66715c);
    }
    f.egg(0,mid-.34,-4.55,.76,.65,.70,0x525b50);
    f.egg(-.185,mid-.31,-4.80,.24,.21,.23,0x647783);
  }
}
