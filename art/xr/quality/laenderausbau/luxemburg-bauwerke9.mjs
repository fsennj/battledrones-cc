import {gable, opening} from "../tschechien/standort.mjs";
import {panel, seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1], iron=0x465055, glass=0x526c77, slate=0x5c6367, cream=0xdad7ca;

// Eight preserved bays of the exhibition building at Belval. The long glazed
// strips turn the corner onto the end elevation, as recorded by the fabricator.
function moellerei(f,{size:[w,l,h]}) {
  const brick=0x786457, beam=0x534b47, eave=.915*h;
  f.box(0,eave/2,0,w,eave,l,brick);
  gable(f,0,0,w,l,eave,h-eave,slate,brick);
  const bay=l/8;
  for(const s of sides) {
    for(let i=0;i<8;i++) {
      const z=bay*(i-3.5);
      for(const [low,high] of [[.23,.42],[.73,.895]]) {
        const y=h*(low+high)/2, height=h*(high-low);
        f.box(s*(w/2+.03),y,z,.065,height,bay-.10,glass);
        for(let k=0;k<5;k++) f.box(s*(w/2+.09),y,z+bay*(k/5-.40),.08,height,.082,iron);
        f.box(s*(w/2+.09),height*.30+y,z,.09,.078,bay,iron);
      }
      f.box(s*(w/2+.10),eave*.5,z-bay/2,.12,eave,.113,beam);
      for(const y of [.22,.425,.715])f.box(s*(w/2+.10),h*y,z,.11,.128,bay,beam);
    }
    const z=s*(l/2+.05);
    for(const [low,high] of [[.23,.42],[.73,.895]]) {
      f.box(0,h*(low+high)/2,z,w*.94,(high-low)*h,.085,glass);
      for(let i=0;i<17;i++) f.box(w*(i/17-.47),h*(low+high)/2,z+s*.068,.102,(high-low)*h,.087,iron);
    }
    f.box(0,h*.124,z,w*.22,h*.247,.11,iron);
    for(const x of [-.053,.053]) f.box(x*w,h*.119,z+s*.089,w*.095,h*.208,.07,glass);
  }
  // Lettering sits on the precise brick band between the two runs of windows.
  const strokes={m:[[[0,0],[0,.7],[.22,.7],[.3,.55],[.38,.7],[.60,.7],[.67,.59],[.67,0]]],o:[[[.4,.15],[.32,.04],[.13,.02],[0,.17],[0,.55],[.09,.68],[.28,.68],[.39,.56],[.4,.15]]],l:[[[.12,1],[.12,.10],[.18,.03]]],e:[[[0,.40],[.42,.40],[.40,.56],[.31,.68],[.15,.68],[0,.54],[0,.19],[.13,.04],[.32,.04],[.42,.13]]],r:[[[0,0],[0,.68]],[[0,.48],[.15,.65],[.32,.68]]],i:[[[.08,0],[.08,.67]],[[.08,.89],[.08,.96]]]};
  let offset=0;
  for(const letter of 'mollerei'){
    for(const stroke of strokes[letter])seam(f,stroke.map(([u,v])=>[w/2+.23,h*.48+v*3.1,-.28*l+offset+u*3.1]),.081,cream);
    if(letter==='o')for(const u of [.11,.29])f.rod([w/2+.23,h*.48+2.55,-.28*l+offset+u*3.1],[w/2+.23,h*.48+2.76,-.28*l+offset+u*3.1],.083,cream);
    offset+=({m:.85,l:.31,i:.28}[letter]??.57)*3.1;
  }
}

function binsfeld(f,{size:[w,l,h]}) {
  const plaster=0xe0ded2, timber=0x76746c, eave=h*.67;
  const wide=w*.78,deep=l*.71,cx=w*.09,cz=l*.14;
  f.box(cx,eave*.50,cz,wide,eave,deep,plaster);
  gable(f,cx,cz,wide,deep,eave,h-eave,slate,plaster);
  const ax=-w*.19,az=-l*.28,aw=w*.56,ad=l*.39,ae=h*.414;
  f.box(ax,ae*.5,az,aw,ae,ad,plaster);gable(f,ax,az,aw,ad,ae,h*.176,slate,timber);
  const z=az-ad/2;
  f.box(ax,ae*.5,z-.025,aw,ae,.09,timber);
  for(let n=0;n<16;n++){const x=ax+aw*((n+.5)/16-.5);f.box(x,ae*.50,z-.083,.055,ae,.051,slate);}
  f.box(ax,ae*.4,z-.13,aw*.47,ae*.80,.045,0x444541);
  for(const s of sides)f.box(ax+s*aw*.222,ae*.38,z-.179,.14,ae*.76,.064,0x675844);
  for(let i=0;i<3;i++)f.box(ax,.12*(i+1),z-.23*(3-i),aw*.54,.24*(i+1),.29,0x99978c);
  for(const side of sides)for(const tz of [.00,.25])opening(f,cx+side*wide*.505,eave*.57,l*tz,.78,1.08,-side*Math.PI/2);
  // Exposed white gable carries the four dark S-shaped wall ties in the photo.
  for(const side of sides)for(const y of [eave*.59,eave*.98]) {
    const x=cx+side*wide*.28,front=cz-deep/2-.055;
    seam(f,[[-.18,.42],[-.27,.31],[-.18,.06],[.12,-.14],[.18,-.34],[.04,-.42]].map(([u,v])=>[x+u,y+v,front]),.041,iron);
  }
}

function hangarBay(f,{size:[w,l,h]}) {
  const wall=0xc4c5c1,roof=0x969da0, top=h*.855;
  f.box(0,.15,0,w,.30,l,0xa6a7a1);
  f.box(0,top*.5,l*.49,w,top,.18,wall);
  for(const s of sides){
    f.box(s*w*.49,top*.5,0,.24,top,l,wall);
    f.box(s*w*.489,top*.82,0,.30,h*.080,l*.92,glass);
    for(let j=0;j<16;j++)f.box(s*w*.492,top*.52,l*((j+.5)/16-.5),.30,top*.95,.082,roof);
  }
  for(const side of sides){
    const y=top+(h-top)*.5;
    f.box(side*w*.249,y,0,Math.hypot(w*.5,h-top),.24,l,roof,0,0,-side*Math.atan2(h-top,w/2));
  }
  for(let i=0;i<7;i++){
    const z=l*(i/6-.485);
    f.rod([-w*.48,top-.94,z],[w*.48,top-.94,z],.126,iron);
    for(const s of sides)f.rod([0,h-.30,z],[s*w*.49,top-.17,z],.144,iron);
    for(let j=0;j<12;j++){
      const x=w*(j/12-.5),dx=w/12,peak=top-.18+(h-top)*(1-Math.abs(2*(x+dx/2)/w));
      seam(f,[[x,top-.94,z],[x+dx/2,peak,z],[x+dx,top-.94,z]],.068,iron);
    }
  }
  // One open bay of the game building, with the sliding door leaves stacked at its sides.
  for(const s of sides)for(let i=0;i<3;i++){
    const x=s*w*(.40+i*.016),z=-l*.491+i*.16;
    f.box(x,top*.49,z,w*.155,top*.98,.15,wall);
    f.box(x,top*.085,z-.10,w*.151,top*.101,.065,glass);
    for(const u of [-.053,0,.053])f.box(x+u*w,top*.085,z-.15,.077,top*.101,.056,wall);
  }
}

export const luxVenues = {belval:moellerei,osling:binsfeld,hangar:hangarBay};
