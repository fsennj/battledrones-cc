import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";

const sides=[-1,1],black=0x303535,grey=0xbabeb7;
export function harbourPilot(f){
  const shirt=0xe0dfd6,red=0xc43b43,trousers=0x3c4246;
  figure(f,{family:"pilot",headwear:"bare",suitColour:shirt,fieldEquipment:false});
  // Replace the standing limbs with the separate supports visible in the ladder photograph.
  f.parts=f.parts.filter(part=>["torso","head"].includes(part.userData.joint));
  const legs=[
    {hip:[-.102,.932,.009],knee:[-.187,.727,-.231],ankle:[-.181,.491,-.083]},
    {hip:[.105,.934,.006],knee:[.132,.549,-.044],ankle:[.145,.093,.005]}
  ];
  for(const {hip,knee,ankle} of legs){f.rod(hip,knee,.125,trousers,.095);f.egg(...knee,.193,.163,.189,trousers);f.rod(knee,ankle,.096,trousers,.073);
    f.egg(ankle[0],ankle[1]-.028,ankle[2]-.064,.173,.137,.288,black);f.box(ankle[0],ankle[1]-.086,ankle[2]-.072,.173,.027,.24,0x7b8251);}
  f.hull([[.968,.196,0,.155],[1.046,.220,0,.171],[1.260,.252,0,.181],[1.367,.229,0,.159],[1.423,.145,0,.108]],red,12);f.parts.at(-1).rotateX(-Math.PI/2);
  const arms=[
    [[-.222,1.351,.003],[-.305,1.178,-.062],[-.294,1.311,-.248]],
    [[.222,1.35,.003],[.371,1.349,-.075],[.395,1.492,-.204]]
  ];
  for(const [sh,el,hand] of arms){const cuff=sh.map((v,i)=>v+(el[i]-v)*.68);
    f.rod(sh,cuff,.086,shirt,.079);f.rod(cuff,el,.065,"skin",.061);f.rod(el,hand,.063,"skin",.046);f.egg(...hand,.083,.108,.080,black);}
  for(const s of sides){
    seam(f,[[s*.134,1.395,-.093],[s*.136,1.289,-.160],[s*.091,1.055,-.166]],.027,black);
    seam(f,[[s*.125,1.398,.088],[s*.097,1.320,.151],[s*.055,1.202,.183]],.028,black);
    seam(f,[[s*.045,1.059,.166],[s*.146,1.077,.138],[s*.202,1.095,.066],[s*.209,1.096,-.064],[s*.136,1.087,-.151]],.021,grey);
    f.box(s*.198,1.033,.091,.076,.089,.057,black);}
  seam(f,[[-.19,1.138,.089],[-.054,1.202,.179],[.054,1.202,.179],[.19,1.141,.090]],.031,black);
  f.egg(0,1.695,0,.270,.143,.255,red);f.egg(0,1.661,.115,.185,.030,.155,red);
  const letters=[[[0,0],[0,1],[.52,1],[.52,.54],[0,.54]],[[.78,1],[.78,0]],[[1.03,1],[1.03,0],[1.49,0]],[[1.73,0],[1.73,1],[2.21,1],[2.21,0],[1.73,0]],[[2.40,1],[3.03,1]],[[2.71,1],[2.71,0]]];
  for(const path of letters)seam(f,path.map(([x,y])=>[(x-1.51)*.072,1.259+y*.050,.175-Math.abs(x-1.51)*.008]),.005,grey);
}

export function vamtac(f,{size:[w,l,h]}){
  const olive=0x727a60,dark=0x515b4c,pane=0x576c73,tyre=0x303432;
  const p=([x,y,z])=>[x*w,y*h,z*l],face=(pts,c)=>panel(f,pts.map(p),c),line=(pts,r,c)=>seam(f,pts.map(p),r,c);
  // Datum is body height. The photographed detachable roof accessory is outside this study.
  const sections=[[-.498,.311,.382,.333,.518],[-.419,.361,.445,.313,.571],[-.256,.371,.445,.289,.616],[-.197,.365,.433,.265,.643],[-.123,.366,.422,.264,.986],[.145,.367,.422,.258,.997],[.458,.315,.402,.303,.777],[.492,.292,.377,.328,.705]];
  const ring=([z,bottom,top,y1,y2])=>[[-bottom,y1,z],[bottom,y1,z],[top,y2,z],[-top,y2,z]];
  for(let j=1;j<sections.length;j++){const a=ring(sections[j-1]),b=ring(sections[j]);for(let k=0;k<4;k++)face([a[k],a[(k+1)%4],b[(k+1)%4],b[k]],olive);}
  face(ring(sections[0]),olive);face(ring(sections.at(-1)),olive);
  for(const s of sides){
    for(const z of [-.342,.314]){
      const r=.471,xx=s*w*.407;f.wheel(xx,r,z*l,r,w*.17);
      f.rod([s*w*.48,r,z*l],[s*w*.496,r,z*l],r*.559,olive);
      for(let k=0;k<24;k++){const a=k*Math.PI/12,yy=r+r*.96*Math.sin(a),zz=z*l+r*.96*Math.cos(a);
        f.box(xx,yy,zz,w*.169,r*.077,r*.139,tyre,-a);}
      for(let k=0;k<8;k++){const a=k*Math.PI/4;f.egg(s*w*.50,r+r*.352*Math.sin(a),z*l+r*.352*Math.cos(a),.019,.046,.046,dark);}
      const arch=[[s*.502,.276,z-.112],[s*.502,.465,z-.081],[s*.502,.52,z-.051],[s*.502,.52,z+.068],[s*.502,.433,z+.103],[s*.502,.308,z+.124]];
      for(let k=1;k<arch.length;k++){const a=arch[k-1],b=arch[k];face([a,b,[s*.357,b[1],b[2]],[s*.357,a[1],a[2]]],dark);line([a,b],.026,olive);}
    }
    for(const [za,zb] of [[-.166,-.002],[.002,.165]]){
      const shell=[[s*.391,.33,za+.012],[s*.403,.33,zb-.012],[s*.429,.908,zb],[s*.425,.936,za+.031],[s*.405,.749,za]];
      face(shell,dark);const inner=shell.map(([x,y,z])=>[x+s*.004,.630+(y-.630)*.964,(za+zb)/2+(z-(za+zb)/2)*.958]);face(inner,olive);
      const front=za<0?.042:.021,window=[[s*.427,.757,za+.019],[s*.428,.757,zb-.020],[s*.434,.912,zb-.020],[s*.433,.918,za+front]];
      face(window,black);face(window.map(([x,y,z])=>[x+s*.004,.835+(y-.835)*.814,(za+zb)/2+(z-(za+zb)/2)*.858]),pane);
      f.box(s*w*.435,h*.69,l*(zb-.037),.028,.029,.126,black);
      for(const y of [.469,.714])f.box(s*w*.425,h*y,l*(za+.013),.032,.052,.086,dark);}
    const wind=[[s*.019,.678,-.194],[s*.386,.675,-.193],[s*.382,.948,-.129],[s*.020,.961,-.128]];
    face(wind,pane);line([...wind,wind[0]],.022,dark);
    line([[s*.395,.71,-.176],[s*.496,.815,-.192],[s*.497,.871,-.192]],.017,black);f.box(s*.496*w,.875*h,-.192*l,.042,.125,.09,black);
    line([[s*.442,.277,-.165],[s*.462,.261,-.144],[s*.462,.261,.154],[s*.435,.283,.177]],.032,dark);
    f.box(s*w*.327,h*.459,-l*.5,.194,.148,.031,dark);f.egg(s*w*.331,.463*h,-.507*l,.113,.103,.025,0xe3dfc7);
    f.box(s*.333*w,h*.563,l*.497,.111,.050,.023,0xa56a4b);
    f.egg(s*.417*w,h*.594,.433*l,.026,.065,.054,0xb87d48);
    f.box(s*.39*w,h*.695,l*.362,.048,.033,.123,black);}
  f.box(0,h*.411,-l*.500,w*.412,h*.124,.041,dark);
  for(let j=0;j<8;j++)f.box(w*(-.17+j*.049),h*.411,-l*.506,.014,h*.108,.018,black);
  f.box(0,h*.319,-l*.491,w*.822,.072,.061,dark);
  for(const s of sides){
    line([[s*.272,.622,-.248],[s*.285,.577,-.405],[s*.260,.554,-.449]],.013,dark);
    line([[s*.277,.655,.493],[s*.277,.382,.493],[s*.031,.354,.493]],.012,dark);
    f.box(s*w*.415,h*.705,l*.268,.037,.078,.063,black);
    f.box(s*w*.408,h*.697,l*.268,.042,.031,.079,olive);}
}
