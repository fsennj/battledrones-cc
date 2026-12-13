import {blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {canopyFrame} from "../bundesheer/luftfahrt-details.mjs";
import {glazing,fenestron} from "../schweiz/luft.mjs";
import {rotor} from "../tschechien/luft.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1];
export function aircraft(f,{id,size:[w,l,h]}){
  const tandem=id==="galeb",ink=tandem?0xa6aeaa:0x777f70,y=1.47;
  f.hull([[-l*.5,.064,y-.09,.064],[-l*.41,.38,y-.03,.36],[-l*.27,.59,y,.58],[-l*.08,.67,y,.70],[l*.14,.64,y,.62],[l*.42,.34,y+.15,.34]],ink,18);
  const d=l*(tandem?.265:.157),z=l*(tandem?-.208:-.162);
  f.egg(0,y+.53,z,.96,.83,d,"glass");canopyFrame(f,{y:y+.53,z,width:.96,height:.83,depth:d},tandem?[-.14,.6]:[.58],ink);
  for(const s of sides){
    f.egg(s*.57,y-.03,-.04,.72,.67,2.43,ink);
    f.egg(s*.57,y-.024,-1.02,.49,.45,.48,0x384347);
    f.slab([[s*.45,-l*.098],[s*w*.476,-l*.012],[s*w*.480,l*.070],[s*.47,l*.148]],y-.22,.113,ink);
    f.egg(s*w*.477,y-.15,l*.019,.38,.40,l*.19,ink);
    f.slab([[0,l*.287],[s*w*.204,l*.354],[s*w*.191,l*.426],[0,l*.395]],y+.20,.078,ink);
    seam(f,[[s*w*.23,y-.096,l*.092],[s*w*.447,y-.096,l*.049]],.014,"metal");
    f.rod([s*.78,y-.24,.62],[s*1.27,.25,.71],.055,"metal");wheel(f,s*1.27,.25,.71,.25);
  }
  f.rod([0,y-.32,-l*.28],[0,.17,-l*.28],.048,"metal");wheel(f,0,.18,-l*.28,.18);
  fin(f,0,y+.23,l*.178,l*.274,h-y-.23,ink,.51);
  f.rod([0,y+.15,l*.40],[0,y+.15,l*.445],.33,"metal",.30);
  f.rod([0,y+.15,l*.445],[0,y+.15,l*.449],.25,"rubber");
}
function skids(f,w,z0,z1){
  for(const s of sides){
    for(const z of [z0+.91,z1-.60])f.rod([s*w*.62,.77,z],[s*w,.18,z],.063,"metal");
    seam(f,[[s*w,.38,z0],[s*w,.17,z0+.33],[s*w,.14,z0+.65],[s*w,.14,z1]],.079,"metal");
  }
}
export function rotary(f,row){
  const {id,size:[diam]}=row;
  if(id==="mi8")return rotor(f,{...row,id:"mi171"},()=>{});
  const gaz=id==="gazela",ink=gaz?0x66705e:id==="hueyii"?0x3e4941:0x63705b;
  const w=gaz?.69:1.18,y=gaz?1.18:1.60,r=gaz?.77:.99;
  const sections=gaz?[[-2.31,.08,1.24,.17],[-2.03,.47,1.22,.56],[-1.39,w,y,.83],[-.23,w,y,.85],[.82,.52,y+.12,.65],[1.62,.27,y+.33,.32],[4.44,.107,y+.75,.12]]
    :[[-3.32,.37,1.49,.36],[-3.05,.90,1.57,.65],[-2.12,w,y,r],[1.48,w,y,r],[2.14,.80,1.77,.77],[3.33,.42,2.13,.41],[7.46,.133,2.52,.145]];
  f.hull(sections,ink,18);
  for(const s of sides){
    for(const [a,b] of [[.095,.69],[.75,1.55]])glazing(f,sections.slice(1,3),s,a,b,.02,.975,ink);
    if(gaz)for(const [a,b] of [[.13,.8],[.84,1.7]])glazing(f,sections.slice(2,4),s,a,b,.03,.94,ink);
    else{
      for(const [z,d] of [[-1.67,.76],[-.65,.81],[.30,.83]]){
        f.box(s*w,1.86,z,.074,.76,d+.10,"frame");f.box(s*(w+.045),1.87,z,.038,.64,d,"glass");
      }
      const x=s*(w+.032);
      seam(f,[[x,1.04,-1.22],[x,2.29,-1.22],[x,2.29,.94],[x,1.04,.94],[x,1.04,-1.22]],.023,ink);
      f.box(x,1.42,.76,.08,.06,.18,"metal");
    }
  }
  const mast=gaz?2.64:3.60;
  f.egg(0,mast-.61,gaz?.54:.66,gaz?.62:1.09,gaz?.53:.92,gaz?1.39:2.92,ink);
  f.rod([0,mast-.55,gaz?.93:1.62],[0,mast-.51,gaz?1.49:2.26],gaz?.18:.28,"metal");
  f.rod([0,mast-.51,gaz?1.49:2.26],[0,mast-.51,gaz?1.53:2.29],gaz?.14:.22,"rubber");
  f.rod([0,mast-.60,0],[0,mast,0],.097,"metal");blades(f,0,mast,0,diam/2,gaz?3:2,"main",0x383e3e);
  const tail=gaz?4.94:7.39;
  if(gaz){const start=f.parts.length;fenestron(f,0,0,ink);for(const p of f.parts.slice(start))p.scale(.73,.73,.73).translate(0,2.01,tail);}
  else{
    fin(f,0,2.43,tail-.55,1.21,1.64,ink,.83);
    blades(f,.19,3.87,tail+.27,1.08,2,"tail",0x424942);
  }
  for(const s of sides)f.slab([[0,tail*.65],[s*w*1.74,tail*.69],[s*w*1.65,tail*.77],[0,tail*.74]],gaz?1.84:2.42,.068,ink);
  skids(f,w*1.13,gaz?-1.95:-2.67,gaz?1.10:1.87);
}
