import {Color} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {wheel,blades} from "../bundesheer/luftfahrt.mjs";

const sides=[-1,1],silver=0xdaa943,orange=0xcb6f36,blue=0x38526b,red=0xa64947,white=0xdfded1;
export function roundel(f,x,y,z,r){
  for(let k=0;k<3;k++){const a=k*Math.PI*2/3,p=[[x,z]];
    for(let j=0;j<=12;j++){const t=a+j*Math.PI/18;p.push([x+r*Math.cos(t),z+r*Math.sin(t)]);}
    f.slab(p,y,.009,[red,white,blue][k]);}
  f.rod([x,y+.010,z],[x,y+.017,z],r*.176,orange);
}
export function dutchTint(f,palette){
  const c=new Color(),out=new Color();
  for(const part of f.parts){const a=part.attributes.color,colour=palette[c.fromBufferAttribute(a,0).getHex()];if(colour===undefined)continue;out.setHex(colour);
    for(let i=0;i<a.count;i++)a.setXYZ(i,out.r,out.g,out.b);}
}
export function instructor(f,{size:[w,l,h]}){
  const warm=0xc25841,olive=0xd7a43d,nose=-l*.448;
  f.hull([[nose,.377,h*.551,.339],[-l*.409,.547,h*.553,.398],[-l*.289,.583,h*.531,.430],[-l*.175,.678,h*.491,.407],[l*.076,.681,h*.481,.427],[l*.18,.589,h*.492,.385],[l*.419,.166,h*.527,.162],[l*.481,.071,h*.538,.097]],silver,20);
  const yy=h*.625,zz=-l*.029;f.egg(0,yy,zz,1.374,.927,2.019,0x526c78);
  for(const band of [-.69,-.14,.48,.84]){const z=zz+band,rx=.699*Math.sqrt(1-(band/1.028)**2),ry=.470*Math.sqrt(1-(band/1.028)**2),arc=[];
    for(let j=0;j<=14;j++){const a=(j/14)*Math.PI;arc.push([Math.cos(a)*rx,yy+Math.sin(a)*ry,z]);}seam(f,arc,.025,silver);}
  seam(f,[[0,yy+.294,zz-.80],[0,yy+.478,zz-.04],[0,yy+.398,zz+.58],[0,yy+.206,zz+.894]],.021,silver);
  f.hull([[nose-.002,.38,h*.551,.34],[-l*.409,.555,h*.553,.405],[-l*.35,.568,h*.541,.415]],warm,20);
  f.box(0,h*.663,-l*.292,.856,.037,l*.208,olive,-.042);
  for(const s of sides){
    f.slab([[s*.38,-l*.215],[s*w*.393,-l*.178],[s*w*.484,-l*.146],[s*w*.5,-l*.094],[s*w*.489,-l*.018],[s*w*.397,l*.036],[s*.38,l*.071]],h*.417,.085,silver);
    f.slab([[s*w*.412,-l*.171],[s*w*.484,-l*.145],[s*w*.50,-l*.094],[s*w*.489,-l*.018],[s*w*.409,l*.028]],h*.504-.116,.009,warm);
    roundel(f,s*w*.292,h*.417+.089,-l*.060,w*.038);
    f.slab([[s*.054,l*.349],[s*w*.182,l*.345],[s*w*.205,l*.387],[s*w*.19,l*.417],[s*w*.014,l*.457]],h*.529,.055,silver);
    const x=s*w*.095;f.rod([s*.68,h*.419,-l*.076],[x,h*.235,-l*.064],.052,0x767e7e);
    f.rod([x,h*.235,-l*.064],[s*w*.124,h*.108,-l*.120],.06,silver);wheel(f,s*w*.124,h*.107,-l*.12,h*.104);
    const badgeX=s*.637;for(let n=0;n<3;n++){
      const pts=[[badgeX,h*.482,l*.103]];for(let j=0;j<=10;j++){const a=(n+j/10)*2*Math.PI/3;pts.push([badgeX,h*.482+.185*Math.sin(a),l*.103+.185*Math.cos(a)]);}panel(f,pts,[red,white,blue][n]);}
    f.rod([s*.479,h*.525,nose+.12],[s*.479,h*.525,nose-.039],.118,0x47534e);
  }
  const tail=[[.035,h*.491,l*.302],[.035,h*.805,l*.377],[.035,h*.922,l*.428],[.035,h*.94,l*.491],[.035,h*.535,l*.488]];
  for(const s of sides){const p=tail.map(([x,y,z])=>[s*x,y,z]);panel(f,p,warm);}
  f.rod([0,h*.50,l*.42],[0,h*.137,l*.429],.039,0x767e7e);
  wheel(f,0,h*.084,l*.428,h*.078);
  f.rod([0,h*.559,nose],[0,h*.56,nose-.295],.157,0x7c8383,.086);
  blades(f,0,h*.56,nose-.187,h*.403,2,"prop",0x454b4a);
}


