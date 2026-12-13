import { TorusGeometry } from "three";
import { tyre } from "./pandur.mjs";
import { panelBody } from "./land-aussendetails.mjs";

// Open-sided, canvas-topped exhibition miniature. Nose towards -Z.
export function sandviper(f,w,l,h) {
  const tan=0xa18b70, pale=0xb7a78a, cloth=0xc7b99e, seam=0x6a5845;
  const tyreR=.37, roof=h-.10, front=-l*.46, tail=l*.43;
  f.box(0,.48,0,w*.60,.20,l*.87,"rubber");
  f.box(0,.66,0,w*.89,.12,l*.88,tan);
  panelBody(f,w*.86,front,-l*.145,.71,1.13,1.22,.05,.025,tan);
  f.box(0,1.18,-l*.287,w*.64,.075,l*.285,pale,.062);
  for(const s of [-1,1]) {
    const x=s*w*.43;
    for(const z of [-l*.292,l*.294]) {
      tyre(f,s,x,z,tyreR,.235);
      f.box(x,.84,z,.24,.10,.59,tan);
      for(const end of [-1,1]) f.box(x,.74,z+end*.35,.24,.08,.235,tan,-end*.65);
    }
    f.box(x,.97,l*.245,.095,.52,l*.36,tan);
    f.rod([x,.66,-l*.16],[x,.66,l*.095],.041,"dark");
    f.box(s*.40,.84,-.16,.44,.15,.43,seam);
    f.box(s*.40,1.10,.02,.44,.51,.11,seam,.13);
    f.rod([x,1.17,-l*.15],[x,roof,-l*.116],.038,pale);
    f.rod([x,.85,l*.088],[x,roof,l*.09],.04,tan);
    f.rod([x,1.12,tail],[x,roof,tail],.034,tan);
    f.rod([x,roof,-l*.116],[x,roof,tail],.035,pale);
    // Side stowage has a rounded flap, projecting pockets and retaining straps.
    for(const z of [l*.147,l*.29]) {
      f.egg(x,1.41,z,.26,.53,.53,0x856849);
      f.box(x+s*.115,1.37,z,.070,.225,.31,0x937554);
      f.egg(x+s*.07,1.59,z,.23,.14,.45,0xa28965);
      for(const end of [-1,1]) f.box(x+s*.146,1.40,z+end*.125,.023,.36,.03,seam);
    }
    f.rod([x,1.36,-l*.13],[s*w*.495,1.50,-l*.14],.021,"dark");
    f.box(s*w*.495,1.54,-l*.14,.052,.145,.10,"dark");
    f.rod([s*.63,.99,front-.045],[s*.63,.99,front-.105],.107,seam);
    f.rod([s*.63,.99,front-.106],[s*.63,.99,front-.123],.081,"cream");
    f.box(s*.65,1.117,front+.022,.10,.045,.09,"orange");
    f.box(s*.65,.87,tail+.034,.11,.07,.05,"red");
  }
  f.box(0,.95,front-.032,.95,.23,.06,"rubber");
  for(let i=0;i<4;i++) f.box(0,.871+i*.05,front-.07,.91,.015,.027,tan);
  f.box(0,.71,front-.10,w*.94,.13,.16,tan);
  f.box(0,.99,tail,w*.86,.56,.083,tan);
  for(const y of [1.54,roof]) f.rod([-w*.43,y,tail],[w*.43,y,tail],.031,pale);
  f.box(.31,.93,tail+.155,.68,.37,.25,0x7b8279);
  for(const x of [.08,.54]) f.box(x,.93,tail+.282,.032,.38,.012,seam);
  f.box(0,1.16,-l*.14,w*.81,.135,.15,"dark");
  f.part(new TorusGeometry(.144,.018,6,18),"dark",.39,1.203,-l*.098,-.62);
  // Low canvas across the front and around the raised circular roof opening.
  const xmin=-w*.45, xmax=-xmin, z0=-l*.127, z1=l*.30, centre=.29, rad=.32;
  for(const [left,right] of [[xmin,-rad],[rad,xmax]]) f.box((left+right)/2,roof,(z0+z1)/2,right-left,.105,z1-z0,cloth);
  for(const [start,end] of [[z0,centre-rad],[centre+rad,z1]]) f.box(0,roof,(start+end)/2,rad*2,.105,end-start,cloth);
  for(const s of [-1,1]) for(const end of [-1,1]) {
    const corner=[[s*rad,centre+end*rad]];
    for(let j=0;j<=8;j++) corner.push([s*rad*Math.cos(j*Math.PI/16),centre+end*rad*Math.sin(j*Math.PI/16)]);
    f.slab(corner,roof-.0525,.105,cloth);
  }
  f.part(new TorusGeometry(rad,.035,6,32),pale,0,roof+.066,centre,Math.PI/2);
  for(const s of [-1,1]) {
    for(const z of [z0+.08,centre-.10,z1-.10]) {
      f.rod([s*w*.435,roof+.015,z+.088],[s*w*.29,roof+.057,z],.018,pale,.004);
    }
    f.rod([s*w*.44,roof-.12,-l*.115],[s*w*.44,roof-.12,l*.285],.091,cloth);
    for(const z of [l*.10,l*.25]) f.rod([s*w*.44,roof-.12,z-.021],[s*w*.44,roof-.12,z+.021],.095,seam);
  }
}
