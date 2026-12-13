import {seam} from "../bundesheer/modelloberflaechen.mjs";

// Stroke coordinates for painted hull markings, measured in letter heights.
const strokes={
  " ":[],
  ".":[[[.27,.015],[.35,.015]]],
  D:[[[0,0],[0,1],[.36,1],[.62,.77],[.62,.23],[.36,0],[0,0]]],
  M:[[[0,0],[0,1],[.31,.54],[.64,1],[.64,0]]],
  9:[[[.62,.58],[.48,.49],[.14,.49],[0,.63],[0,.86],[.14,1],[.48,1],[.62,.86],[.62,.16],[.48,0],[.11,0]]],
  A:[[[0,0],[.32,1],[.66,0]],[[.11,.34],[.54,.34]]],
  C:[[[.64,.82],[.51,1],[.16,1],[0,.84],[0,.16],[.16,0],[.50,0],[.64,.17]]],
  E:[[[.62,1],[0,1],[0,0],[.62,0]],[[0,.49],[.47,.49]]],
  G:[[[.63,.84],[.51,1],[.14,1],[0,.84],[0,.15],[.15,0],[.50,0],[.63,.13],[.63,.46],[.36,.46]]],
  H:[[[0,0],[0,1]],[[.64,0],[.64,1]],[[0,.50],[.64,.50]]],
  I:[[[.32,0],[.32,1]],[[.09,0],[.54,0]],[[.09,1],[.54,1]]],
  N:[[[0,0],[0,1],[.64,0],[.64,1]]],
  O:[[[.16,1],[.48,1],[.63,.84],[.63,.16],[.48,0],[.16,0],[0,.16],[0,.84],[.16,1]]],
  R:[[[0,0],[0,1],[.49,1],[.62,.85],[.62,.61],[.49,.49],[0,.49]],[[.30,.49],[.66,0]]],
  U:[[[0,1],[0,.18],[.14,0],[.48,0],[.63,.16],[.63,1]]],
  X:[[[0,1],[.64,0]],[[.64,1],[0,0]]],
  2:[[[0,.78],[.12,1],[.49,1],[.62,.84],[.62,.66],[0,0],[.64,0]]],
  W:[[[0,1],[.16,0],[.40,.57],[.64,0],[.83,1]]],
  L:[[[.04,1],[.04,0],[.61,0]]],
  0:[[[.16,1],[.48,1],[.63,.84],[.63,.16],[.48,0],[.16,0],[0,.16],[0,.84],[.16,1]]],
  1:[[[.06,.77],[.31,1],[.31,0]],[[.10,0],[.53,0]]],
  3:[[[.02,.92],[.16,1],[.49,1],[.62,.86],[.62,.64],[.48,.50],[.20,.50]],
     [[.48,.50],[.62,.39],[.62,.14],[.48,0],[.15,0],[0,.10]]],
  4:[[[.48,0],[.48,1],[0,.36],[.66,.36]]]
};
export function hullLabel(f,rings,text,zCenter,baseline,height,ink){
  const advance=.87;
  for(const side of [-1,1]){
    const edge=side>0?1:0,chine=side>0?2:5;
    // Project both inscriptions onto the flared topsides so the lettering follows the bow.
    function onHull(z,y){
      const end=rings.findIndex(r=>r[edge][2]>=z), a=rings[end-1],b=rings[end];
      const t=(z-a[edge][2])/(b[edge][2]-a[edge][2]);
      const lerp=(key,axis)=>a[key][axis]+t*(b[key][axis]-a[key][axis]);
      const top=lerp(edge,1),bottom=lerp(chine,1);
      const x=lerp(chine,0)+(y-bottom)/(top-bottom)*(lerp(edge,0)-lerp(chine,0));
      return [x+side*.075,y,z];
    }
    for(const [i,letter] of [...text].entries())for(const stroke of strokes[letter]){
      const points=stroke.map(([x,y])=>onHull(zCenter-side*height*(i*advance+x-text.length*advance/2),baseline+y*height));
      seam(f,points,height*.044,ink);
    }
  }
}
