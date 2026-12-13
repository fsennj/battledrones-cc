import {air} from "./west45-air.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], grey=0x9ca6ad, graphite=0x485157, white=0xd4d8d6;
function badge(f,x,y,z,s,r){
  for(const [delta,size,ink] of [[0,1,0xaf4239],[.014,.66,0xe5b745],[.024,.28,0xae4139]])
    f.rod([x+s*delta,y,z],[x+s*(delta+.017),y,z],r*size,ink);
}
export function flyingHornet(f,row){
  air(f,row);
  const [w,l,h]=row.size, axis=h*.402;
  for(const s of sides){
    // Enlarged gear and the two pale fairings establish the photographed landing silhouette.
    const x=s*w*.129,z=l*.061;
    f.wheel(x,.28,z,.28,.19);
    seam(f,[[s*1.03,axis-.22,.99],[s*1.16,.85,1.35],[x,.29,z]],.068,white);
    f.rod([s*1.03,axis-.13,.61],[s*1.34,.75,1.21],.052,white);
    const pod=[[-l*.218,.035,.94,.045],[-l*.190,.208,.95,.198],[-l*.134,.331,.965,.302],[l*.046,.354,.96,.312],[l*.133,.253,.975,.246],[l*.174,.041,.989,.071]];
    f.hull(pod,grey,16);f.parts.at(-1).translate(s*w*.18,0,0);
    f.box(s*w*.18,axis-.42,-.22,.16,.50,1.20,grey);
    f.slab([[s*.76,-l*.266],[s*1.18,-l*.175],[s*1.68,-l*.112],[s*1.31,-l*.107],[s*.65,-l*.140]],axis+.095,.074,grey);
    const wingRoot=axis+.14;badge(f,s*.845,wingRoot+.075,l*.279,s,.139);
    for(const dir of sides)seam(f,[[s*1.12,axis+1.05,4.52+dir*.16],[s*1.19,axis+1.33,4.52-dir*.16]],.024,graphite);
  }
  f.rod([0,axis-.38,-l*.295],[0,.267,-l*.290],.073,white);
  for(const s of sides)f.wheel(s*.078,.207,-l*.293,.207,.12);
}
export function greyNH90(f,row){
  air(f,row);const body=0x7d8992,light=0x939fa7;
  dutchTint(f,{[0x626851]:body});
  // The aft-quarter photograph shows broad sponsons and two raised exhaust cowls.
  for(const s of sides){
    f.hull([[-1.42,.042,1.20,.06],[-.83,.259,1.27,.204],[.57,.356,1.34,.30],[1.68,.288,1.31,.274],
      [2.28,.071,1.33,.124]],body,12);f.parts.at(-1).translate(s*1.24,0,0);
    f.hull([[-1.23,.20,3.54,.12],[-.80,.42,3.58,.30],[.38,.50,3.62,.39],[1.44,.44,3.54,.39],[1.98,.32,3.47,.29]],body,16);
    f.parts.at(-1).translate(s*.68,0,0);
    const lip=[[s*.57,3.64,1.96],[s*1.14,3.67,1.79],[s*1.20,3.43,1.98],[s*.58,3.39,2.18]];
    panel(f,lip,graphite);seam(f,[...lip,lip[0]],.045,light);
    seam(f,[[s*1.17,1.90,1.12],[s*1.18,1.97,2.82],[s*.70,2.30,4.07],[s*.34,2.86,7.85]],.040,graphite);
    f.box(s*1.25,2.59,-.15,.049,1.56,1.88,body);
    for(const z of [-.61,.26]){f.box(s*1.283,2.68,z,.042,.82,.59,graphite);f.box(s*1.31,2.68,z,.037,.73,.49,"glass");}
    f.rod([s*1.29,3.43,-1.34],[s*1.29,3.43,1.05],.051,graphite);
    f.box(s*1.312,2.22,.50,.056,.058,.24,graphite);
    badge(f,s*.60,3.16,4.21,s,.133);
    f.wheel(s*.167,.246,-2.36,.246,.135);
  }
  f.box(0,3.94,.04,.64,.20,1.97,body);
}
