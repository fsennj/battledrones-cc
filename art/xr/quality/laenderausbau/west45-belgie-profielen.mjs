import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],grey=0x8b9595,dark=0x515d60,steel=0x748081;
function penant(f,w,l,free,code){
  const glyphs={F:[[[0,0],[0,1],[.60,1]],[[0,.52],[.46,.52]]],P:[[[0,0],[0,1],[.45,1],[.60,.85],[.60,.63],[.47,.51],[0,.51]]],
    9:[[[.58,.54],[.12,.54],[0,.69],[0,.87],[.12,1],[.46,1],[.60,.85],[.60,.17],[.45,0],[.09,0]]],
    3:[[[0,.92],[.16,1],[.46,1],[.60,.86],[.60,.63],[.45,.50],[.20,.50]],[[.45,.50],[.60,.36],[.60,.14],[.45,0],[.13,0],[0,.10]]],
    0:[[[.14,0],[.46,0],[.60,.16],[.60,.84],[.46,1],[.14,1],[0,.84],[0,.16],[.14,0]]],
    2:[[[0,.83],[.14,1],[.47,1],[.60,.84],[.57,.63],[0,0],[.60,0]]]};
  const height=free*.267;
  for(const s of sides)for(const [j,letter]of [...code].entries())for(const stroke of glyphs[letter]){
    const pts=stroke.map(([cx,cy])=>{const y=free*.582+height*cy,z=-l*.303-s*height*(j*.83+cx-1.55),t=(z/l+.39)/.16,b=.63+.29*t,rim=free*(1.19-.13*t);
      return [s*(w*.43*b+(y-free*.37)/(rim-free*.37)*w*.07*b+.068),y,z];});
    seam(f,pts,height*.066,0x394246);
    seam(f,pts.map(([x,y,z])=>[x+s*.033,y+.016,z-.017]),height*.029,0xcad1ca);}
}
export function belgianProfile(f,{id,size:[w,l,h]}){
  if(id==="piranha"){
    // Upright roof silhouette on the photographed AIV, represented only as exterior bulk.
    const x=.08,z=-.32,level=2.29,paint=0x627258;
    f.rod([x,level-.051,z],[x,level+.118,z],.314,paint,.263);
    f.box(x,level+.296,z,.287,.384,.279,paint,-.094);
    f.box(x-.18,level+.354,z-.063,.227,.324,.415,paint);
    f.box(x+.143,level+.415,z-.053,.201,.188,.306,0x4d5e47);
    f.box(x-.181,level+.367,z-.282,.138,.094,.022,0x39494c);
    return;
  }
  penant(f,w,l,h*(id==="f930-leopold-i"?.265:.23),id==="f930-leopold-i"?"F930":"P902");
  if(id==="f930-leopold-i"){
    const z=-l*.099;
    const sections=[[.494,.266,.067],[.602,.261,.065],[.723,.191,.058],[.844,.123,.047],[.897,.096,.038]];
    const ring=([cy,b,d])=>[[-b*.68,-d],[-b,-d*.41],[-b,d*.51],[-b*.63,d],[b*.68,d],[b,d*.47],[b,-d*.44],[b*.64,-d]].map(([x,zz])=>[w*x,cy*h,z+l*zz*.51]);
    for(let j=1;j<sections.length;j++){const a=ring(sections[j-1]),b=ring(sections[j]);for(let k=0;k<8;k++)panel(f,[a[k],a[(k+1)%8],b[(k+1)%8],b[k]],grey);}
    for(const s of sides){
      f.egg(s*w*.214,h*.607,z+l*.010,w*.139,h*.079,w*.149,0xb7bdb7);
      f.box(s*w*.203,h*.564,z+l*.012,w*.197,.197,l*.045,steel);}
    f.box(0,h*.911,z,w*.253,h*.027,l*.052,dark);
    f.box(0,h*.945,z,w*.043,h*.056,l*.010,grey);
    f.box(0,h*.972,z,w*.313,h*.033,l*.022,grey);
  }else{
    const deck=h*.23,z=-l*.193,roof=deck+h*.252;
    f.box(0,roof,z,w*.959,.148,l*.267,grey);
    f.box(0,roof-.105,z,w*.936,.100,l*.260,dark);
    for(const s of sides){f.rod([s*w*.122,roof,l*-.121],[s*w*.054,h*.811,l*-.118],.074,grey);
      for(let j=0;j<3;j++){const y=h*(.602+j*.063);f.rod([s*w*(.101-j*.015),y,l*-.122],[-s*w*(.085-j*.015),y+h*.051,l*-.117],.034,grey);}}
    f.rod([0,h*.80,l*-.117],[0,h*.982,l*-.117],.052,dark);
    for(const t of [.66,.79])f.box(0,t*h,l*-.117,w*.359,.115,.142,grey);
    for(const s of sides){
      const x=s*w*.477;f.box(x,deck+h*.086,-l*.076,w*.065,.107,l*.346,steel);
      for(let j=0;j<7;j++){const zz=l*(-.247+j*.057);f.rod([x,deck+h*.091,zz],[x,deck+h*.155,zz],.029,grey);}
      f.rod([x,deck+h*.156,-l*.247],[x,deck+h*.156,l*.097],.037,grey);
      f.rod([x*.94,roof-.041,z-.102*l],[x*.90,deck+h*.145,z-.106*l],.046,grey);
      f.box(s*w*.345,deck+h*.099,l*.210,w*.16,h*.056,l*.138,0x5b6563);
      for(let j=0;j<4;j++)f.box(s*w*.364,deck+h*.139,l*(.164+j*.030),w*.142,.063,.090,steel);}
  }
}
