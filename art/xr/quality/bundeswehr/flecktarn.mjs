import {Color,MathUtils} from "three";
import {TessellateModifier} from "three/addons/modifiers/TessellateModifier.js";

// Broad painted fields continue over adjacent armour panels. Glazing, rubber,
// badges and exposed hardware keep their original material colours.
const bodyColours=new Set([0x515946,0x374337,0x586049,0x778168,0x58614d,0x606651]);
const splitPanels=new TessellateModifier(.32,10);
export function threeTone(f,coating=bodyColours,patternScale=1){
  const panels=patternScale===1?splitPanels:new TessellateModifier(Math.max(.04,.32/patternScale),10);
  const colour=new Color(), base=new Color(), brown=new Color(0x65564a), charcoal=new Color(0x343a35);
  for(const [i,part] of f.parts.entries()){
    base.fromBufferAttribute(part.getAttribute("color"),0);
    if(!coating.has(base.getHex()))continue;
    const geom=panels.modify(part), pos=geom.getAttribute("position"), rgb=geom.getAttribute("color");
    for(let j=0;j<pos.count;j++){
      const x=pos.getX(j)*patternScale, y=pos.getY(j)*patternScale, z=pos.getZ(j)*patternScale;
      const band=Math.sin(2.16*z+.95*x-.88*y+.80*Math.sin(2.13*y-.45*x));
      const patch=Math.cos(1.53*z-1.42*x+1.14*y+.61*Math.sin(1.35*z+1.17*y));
      colour.copy(base).lerp(brown, MathUtils.smoothstep(band,.31,.66))
        .lerp(charcoal,MathUtils.smoothstep(patch+.27*band,.68,.96));
      rgb.setXYZ(j,colour.r,colour.g,colour.b);
    }
    f.parts[i]=geom;
  }
}
