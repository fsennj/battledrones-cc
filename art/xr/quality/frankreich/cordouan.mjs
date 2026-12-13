import {CylinderGeometry} from "three";
import {panel, seam} from "../bundesheer/modelloberflaechen.mjs";

const stone=0xc2bba9, ashlar=0x9d998e, trim=0xd4cbb6, darkStone=0x64645b;
const metal=0x52564f, panes=0x536f74;
const turn=Math.PI*2;
const radial=(a,r,y,t=0)=>[r*Math.sin(a)+t*Math.cos(a),y,r*Math.cos(a)-t*Math.sin(a)];
function drum(f,bottom,top,r0,r1,colour) {
  f.part(new CylinderGeometry(r1,r0,top-bottom,48),colour,0,(bottom+top)/2,0);
}
function circularRail(f,r,base,height) {
  const rim=[];
  for(let i=0;i<32;i++) {
    const a=turn*i/32;
    f.rod(radial(a,r,base),radial(a,r,base+height),.063,metal);
    rim.push(radial(a,r,base+height));
  }
  seam(f,[...rim,rim[0]],.085,metal);
}
function windowBay(f,a,r,y,w,h,balcony=false) {
  const p=(u,v,d=0)=>radial(a,r+d,y+v,u);
  panel(f,[p(-w/2,0),p(w/2,0),p(w/2,h),p(-w/2,h)],0x545851);
  panel(f,[p(-w*.36,.16,.035),p(w*.36,.16,.035),p(w*.36,h-.14,.035),p(-w*.36,h-.14,.035)],panes);
  seam(f,[p(0,.15,.07),p(0,h-.12,.07)],.052,trim);
  for(const s of [-1,1]) {
    f.rod(p(s*w*.56,-.11,.03),p(s*w*.56,h+.11,.03),.12,trim);
    seam(f,[p(s*w*.77,h+.12,.10),p(0,h+.64,.10)],.13,trim);
  }
  seam(f,[p(-w*.73,-.08,.12),p(w*.73,-.08,.12)],balcony?.19:.14,ashlar);
  seam(f,[p(-w*.76,h+.12,.10),p(w*.76,h+.12,.10)],.11,trim);
}
export function cordouan(f) {
  // The circular enclosure is 41 m across. Its visible tide band follows the
  // battered masonry. The annular building leaves an open court around the tower.
  drum(f,0,1.14,20.5,20.24,0x53594f);
  drum(f,1.14,2.52,20.24,19.83,0x74776a);
  drum(f,2.52,4.52,19.83,19.12,0x949286);
  drum(f,4.52,5.63,19.12,18.75,ashlar);
  for(let i=0;i<48;i++) {
    const a=turn*i/48,b=turn*(i+1)/48;
    panel(f,[radial(a,18.75,5.62),radial(b,18.75,5.62),radial(b,18.67,7.40),radial(a,18.67,7.40)],stone);
    panel(f,[radial(a,18.67,7.40),radial(b,18.67,7.40),radial(b,13.07,7.77),radial(a,13.07,7.77)],ashlar);
    panel(f,[radial(a,13.07,7.77),radial(b,13.07,7.77),radial(b,13.07,4.5),radial(a,13.07,4.5)],trim);
    if(i%3===0) {
      const centre=(a+b)/2;
      panel(f,[radial(centre,13.02,5.65,-.42),radial(centre,13.02,5.65,.42),
        radial(centre,13.02,6.83,.42),radial(centre,13.02,6.83,-.42)],darkStone);
    }
  }
  // Door and ladder on the seaward face seen in the low-tide photograph.
  const gate=(x,y)=>radial(Math.PI,20.5-.28*y+.09,y,x);
  panel(f,[gate(-.92,1.55),gate(.92,1.55),gate(.92,3.98),gate(-.92,3.98)],darkStone);
  for(const x of [-.40,.40])seam(f,[gate(x,1.0),gate(x,7.33)],.057,metal);
  for(let j=0;j<20;j++)seam(f,[gate(-.41,1.05+j*.32),gate(.41,1.05+j*.32)],.04,metal);
  drum(f,4.5,9.45,8.0,7.98,stone);
  for(const [y,h,r] of [[8.9,.45,8.34],[9.75,.39,8.09],[10.23,.20,7.88],[19.95,.41,7.17],[20.54,.35,7.21],[21.98,.32,6.92]]) {
    drum(f,y,y+h,r,r,trim);
  }
  drum(f,9.42,20.63,7.58,6.81,stone);
  // Pediment and twin columns mark the entrance projecting into the courtyard.
  const entrance = (x,y,z) => radial(-2.20,z,y,x);
  panel(f,[entrance(-1.32,5.63,8.15),entrance(1.32,5.63,8.15),
    entrance(1.32,9.30,8.15),entrance(-1.32,9.30,8.15)],darkStone);
  for(const s of [-1,1]) {
    const column=(y)=>entrance(s*1.77,y,9.34);
    f.rod(column(5.62),column(9.26),.31,trim,.27);
    f.rod(column(9.23),column(9.54),.38,ashlar);
    panel(f,[entrance(s*2.15,9.41,7.43),entrance(s*2.15,9.41,9.88),
      entrance(0,10.96,9.88),entrance(0,10.96,7.43)],stone);
  }
  panel(f,[entrance(-2.21,9.46,9.91),entrance(2.21,9.46,9.91),entrance(0,11.02,9.91)],trim);
  seam(f,[entrance(-1.57,9.65,9.94),entrance(0,10.73,9.94),entrance(1.57,9.65,9.94)],.10,ashlar);

  for(let j=0;j<12;j++) {
    const a=turn*j/12;
    f.rod(radial(a,7.56,10.15),radial(a,6.86,19.97),.25,trim,.21);
    if(j%2===0)windowBay(f,a+turn/24,7.28,12.25,1.03,1.72);
    else windowBay(f,a+turn/24,7.00,16.20,.83,1.33);
  }
  drum(f,20.6,25.9,6.78,6.40,stone);
  drum(f,25.73,26.24,7.03,6.98,trim);
  drum(f,26.24,26.8,6.98,6.47,ashlar);
  // One tapered extension with staggered openings. The former stack of six
  // identical cornices broke up the long plain silhouette of this upper shaft.
  const shaftRadius=y=>6.37-(y-26.8)*(6.37-3.13)/(58.9-26.8);
  drum(f,26.8,58.9,6.37,3.13,stone);
  for(const [y,phase] of [[30.5,0],[39.8,.16],[47.7,.32],[54.8,.48]]) {
    for(let i=0;i<4;i++)windowBay(f,turn*i/4+phase,shaftRadius(y)+.06,y,1.04,2.05);
  }
  drum(f,58.85,59.42,3.34,3.72,ashlar);
  drum(f,59.42,59.85,3.76,3.87,trim);
  circularRail(f,3.63,59.84,.93);
  drum(f,59.85,60.87,2.47,2.34,metal);
  drum(f,60.87,64.78,2.12,2.12,panes);
  for(let i=0;i<12;i++){
    const a=turn*i/12;
    f.rod(radial(a,2.14,60.81),radial(a,2.14,64.81),.085,metal);
    if(i===2||i===3)panel(f,[radial(a,2.15,61.02),radial(a+turn/12,2.15,61.02),radial(a+turn/12,2.15,64.67),radial(a,2.15,64.67)],0x974f4b);
  }
  drum(f,64.76,65.08,2.43,2.37,metal);
  drum(f,65.08,65.91,2.33,.24,0x66796e);
  f.egg(0,66.18,0,.70,.70,.70,metal);
  f.rod([0,66.5,0],[0,68,0],.065,metal,.027);
}
