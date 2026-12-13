import {panel,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],black=0x323c40,metal=0x798084,white=0xe9e7dc,red=0xb24740;

export function bogies(f,w,l,axles,radius) {
  for(const end of sides){
    const centre=end*l*.34, spacing=axles===3?1.80:2.46;
    f.box(0,radius*1.17,centre,w*.73,radius*.83,spacing*(axles-1)+radius,black);
    for(let i=0;i<axles;i++)for(const side of sides){
      const z=centre+spacing*(i-(axles-1)/2);
      f.wheel(side*.77,radius,z,radius,.17);
      f.rod([side*w*.32,radius,z],[side*w*.38,radius,z],radius*.43,metal);
    }
  }
}

// The end planes lean in towards the roof. Each coloured band shares an edge
// with the next one, including across the corners of the windscreen surround.
export function carbody(f,w,l,rings){
  let lower;
  for(const [y,half,front,rear,ink] of rings){
    const x=w*half;
    const upper=[[-x*.84,y,l*front],[x*.84,y,l*front],[x,y,l*front+.20],[x,y,l*rear-.18],
      [x*.86,y,l*rear],[-x*.86,y,l*rear],[-x,y,l*rear-.18],[-x,y,l*front+.20]];
    if(lower)for(let i=0;i<upper.length;i++){const next=(i+1)%upper.length;panel(f,[lower[i],lower[next],upper[next],upper[i]],ink);}
    else panel(f,upper,black);
    lower=upper;
  }
  panel(f,lower,rings.at(-1)[4]);
}

export function te33a(f,{size:[w,l,h]}){
  const blue=0x315f9b,silver=0xb3b8b7,orange=0xd45a3c;
  bogies(f,w,l,3,.526);
  f.box(0,.81,0,w*.63,.70,l*.39,black);
  carbody(f,w,l,[[1.02,.39,-.485,.485,blue],[1.50,.485,-.487,.487,blue],
    [2.42,.49,-.487,.487,blue],[2.55,.49,-.487,.487,orange],[2.62,.49,-.487,.487,silver],
    [3.02,.49,-.487,.487,orange],[4.18,.46,-.477,.477,silver],[4.47,.40,-.467,.467,silver]]);
  for(const end of sides){
    const wind=(y)=>end*l*(.487-.010*(y-3.02)/1.16)+end*.018;
    for(const s of sides){
      panel(f,[[s*.019,3.02,wind(3.02)],[s*w*.404,3.10,wind(3.1)],[s*w*.371,4.04,wind(4.04)],[s*.019,4.05,wind(4.05)]],"glass");
      if(end<0)parkedWiper(f,s*.61,1.06,3.10,wind);
      f.egg(s*w*.391,2.87,end*l*.489,.174,.174,.082,white);
      f.box(s*w*.48,3.54,end*l*.432,.049,.62,.67,"glass");
      f.box(s*w*.49,2.27,end*l*.392,.055,1.84,.045,metal);
    }
    f.box(0,1.15,end*l*.497,.47,.38,.25,black);
    f.egg(0,4.22,end*l*.473,.35,.16,.12,white);
  }
  for(const s of sides){
    for(let j=0;j<4;j++)f.box(s*w*.478,3.66,l*(-.13+j*.063),.065,.42,.43,"glass");
    for(let j=0;j<12;j++)f.box(s*w*.474,3.64,l*.21+j*.092,.08,.57,.042,black);
  }
  f.box(0,4.59,-l*.073,w*.35,.20,.74,metal);
  f.rod([0,4.63,-l*.073],[0,h,-l*.073],.114,black);
}

export function georgianKiss(f,{size:[w,l,h]}){
  bogies(f,w,l,2,.45);
  const nose=y=>-l*.491+Math.max(0,y-h*.32)*.43;
  carbody(f,w,l,[[.71,.395,-.486,.491,black],[1.29,.48,-.491,.491,white],
    [h*.32,.495,-.491,.491,white],[h*.78,.495,nose(h*.78)/l,.491,white],[h*.945,.423,nose(h*.945)/l,.491,white]]);
  for(const side of sides){
    const x=side*w*.497;
    f.box(x,h*.544,l*.045,.032,.31,l*.823,red);
    for(let i=0;i<8;i++){
      const z=l*(-.238+i*.066);
      for(const y of [.323,.752])f.box(x,y*h,z,.043,h*.135,l*.058,"glass");
    }
    for(const z of [-.33,.388]){f.box(x,h*.404,z*l,.065,h*.49,.94,red);f.box(x+side*.04,h*.47,z*l,.033,h*.24,.60,"glass");}
    f.box(x,h*.614,-l*.385,.043,h*.13,.70,"glass");
    const x1=side*w*.394;
    panel(f,[[side*.009,h*.368,nose(h*.368)-.02],[x1,h*.40,nose(h*.40)-.02],[x1*.78,h*.822,nose(h*.822)-.02],[side*.009,h*.825,nose(h*.825)-.02]],"glass");
    parkedWiper(f,side*w*.15,w*.28,h*.389,y=>nose(y)-.075);
    f.box(side*w*.33,1.52,-l*.490,.38,.12,.075,white);
    f.rod([side*.24,h*.920,l*.096],[side*.24,h*.979,l*.13],.031,red);
    f.rod([side*.24,h*.979,l*.13],[side*.24,h*.985,l*.059],.028,red);
  }
  f.box(0,h*.989,l*.059,1.55,.055,.08,black);
  f.box(0,h*.946,l*.17,1.70,.19,l*.30,metal);
  f.box(0,h*.421,l*.493,w*.622,h*.584,.19,black);
  f.box(0,1.14,-l*.496,.46,.40,.28,black);
}

export function maz203(f,{size:[w,l,h]}){
  const yellow=0xe4b83d, front=-l*.492;
  for(const z of [-.293,.277])for(const side of sides)f.wheel(side*w*.422,.476,l*z,.476,.28);
  carbody(f,w,l,[[.23,.47,-.49,.49,yellow],[.67,.5,-.492,.492,yellow],
    [h*.91,.5,-.492,.492,yellow],[h*.965,.47,-.488,.488,yellow]]);
  for(const side of sides){
    const x=side*(w*.5+.013);
    f.box(x,h*.618,0,.038,h*.426,l*.976,black);
    for(let i=0;i<12;i++)f.box(x+side*.027,h*.619,l*(-.449+i*.081),.026,h*.375,l*.075,"glass");
    if(side>0)for(const z of [-.411,-.018,.376]){
      f.box(x+.045,h*.439,z*l,.041,h*.709,1.26,black);
      for(const dz of [-.31,.31]){f.box(x+.078,h*.459,z*l+dz,.023,h*.634,.567,yellow);
        f.box(x+.101,h*.486,z*l+dz,.018,h*.492,.443,"glass");}
    }
    // Visible wheel openings follow the upper part of each tyre.
    for(const z of [-.293,.277]){f.egg(x+side*.007,.48,z*l,.061,.98,1.04,black);f.wheel(side*(w*.5+.041),.476,l*z,.445,.05);}
  }
  f.box(0,h*.555,front-.032,w*.941,h*.471,.04,"glass");
  f.box(0,h*.850,front-.036,w*.94,h*.117,.042,black);
  for(const side of sides){
    parkedWiper(f,side*w*.218,w*.392,h*.34,()=>front-.069);
    f.egg(side*w*.411,h*.189,front-.033,.094,.094,.049,white);
    f.box(side*w*.488,h*.70,front-.16,.13,.27,.105,black);
    f.rod([side*w*.46,h*.771,front],[side*w*.49,h*.747,front-.16],.021,black);
  }
  f.box(0,h*.622,l*.494,w*.815,h*.38,.045,"glass");
  for(const z of [-.19,.07,.35])f.box(0,h*.975,l*z,w*.47,.092,.67,yellow);
}
