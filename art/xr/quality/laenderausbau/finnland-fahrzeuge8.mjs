import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {chassis} from "../bundeswehr/land.mjs";
import {TorusGeometry} from "three";

const sides=[-1,1],rubber=0x32383a,alloy=0x919a99,glass=0x587383,steel=0x636e70;

export function paljakka(f) {
  // 1.42 × .44 × .13 m is the moulded tub. The collapsed fabric rises irregularly above its lip.
  const stations=[[-.71,.051,.130,.105],[-.65,.139,.129,.072],[-.55,.193,.123,.027],
    [-.37,.218,.120,.008],[.30,.220,.121,0],[.57,.204,.128,.012],[.71,.181,.128,.023]];
  const rings=stations.map(([z,x,top,bottom])=>[[-x,top,z],[x,top,z],[x*.85,bottom,z],[-x*.85,bottom,z]]);
  for(let n=1;n<rings.length;n++)for(const j of [1,2,3]){
    const a=rings[n-1],b=rings[n],k=(j+1)%4;panel(f,[a[j],a[k],b[k],b[j]],0xe4e5e0);
  }
  panel(f,rings[0],0xd4d8d2);panel(f,rings.at(-1),0xd6dad4);
  const folds=stations.map(([z,x,top],i)=>[[-x,top,z],[-x*.69,top+[.012,.045,.089,.057,.068,.084,.035][i],z],
    [0,top+[.015,.035,.038,.049,.043,.035,.013][i],z],[x*.72,top+[.009,.034,.064,.043,.081,.065,.037][i],z],[x,top,z]]);
  for(let n=1;n<folds.length;n++)for(let j=0;j<4;j++)panel(f,[folds[n-1][j],folds[n-1][j+1],folds[n][j+1],folds[n][j]],[0x2d5878,0x346d92,0x3c759b,0x375d76][j]);
  function fabricPoint(t,z){
    const i=stations.findIndex(([zz])=>zz>=z), a=folds[i-1],b=folds[i];
    const along=(z-stations[i-1][0])/(stations[i][0]-stations[i-1][0]);
    const transverse=(t+1)*2,left=Math.min(3,Math.floor(transverse)),v=transverse-left;
    const edge=(row,k)=>row[left][k]*(1-v)+row[left+1][k]*v;
    return [edge(a,0)*(1-along)+edge(b,0)*along,edge(a,1)*(1-along)+edge(b,1)*along+.005,z];
  }
  for(const s of sides){
    seam(f,stations.map(([z,x,y])=>[s*x,y+.003,z]),.0049,rubber);
    for(let i=0;i<5;i++){
      const z=-.43+i*.205;
      const lace=Array.from({length:9},(_,j)=>fabricPoint(s*(1-j/4),z+j*.0211));
      seam(f,lace,.0042,0xe6e1d1);
    }
    f.rod([s*.176,.13,.688],[s*.159,.184,.692],.012,rubber);
  }
}

export function buster(f,{size:[w,l]}) {
  const shape=[[-.5,.015,.82,.59],[-.45,.31,.80,.36],[-.34,.69,.76,.18],[-.17,.92,.72,.07],
    [.09,1,.69,.01],[.32,.98,.66,0],[.445,.91,.65,.018]];
  const rings=shape.map(([t,b,y,low])=>{
    const x=w*b/2,z=t*l;
    return [[-x,y,z],[x,y,z],[x*.79,low+.18,z],[0,low,z],[-x*.79,low+.18,z]];
  });
  for(let i=1;i<rings.length;i++)for(let j=1;j<5;j++){
    const a=rings[i-1],b=rings[i],k=(j+1)%5;panel(f,[a[j],a[k],b[k],b[j]],j===1||j===4?0x727b7d:alloy);
  }
  panel(f,rings.at(-1),alloy);
  const floor=shape.map(([t,b,y,low])=>[w*b*.34,Math.max(low+.105,.258),t*l]);
  for(let i=1;i<shape.length;i++){
    const [xa,ya,za]=floor[i-1],[xb,yb,zb]=floor[i];
    panel(f,[[-xa,ya,za],[xa,ya,za],[xb,yb,zb],[-xb,yb,zb]],0x818884);
    for(const s of sides){
      const k=s<0?0:1;panel(f,[rings[i-1][k],rings[i][k],[s*xb,yb,zb],[s*xa,ya,za]],0x9ca5a2);
    }
  }
  for(const s of sides) {
    seam(f,rings.map(r=>r[s<0?0:1]),.033,rubber);
    for(let i=2;i<shape.length;i++){
      const strip=j=>{const [t,b,y]=shape[j];return [s*w*b*.484,y-.105,t*l]};
      const a=strip(i-1),b=strip(i);
      if(i>=4)seam(f,[a,b],.018,0xc57b42);
      seam(f,[rings[i-1][s<0?4:2],rings[i][s<0?4:2]],.012,0xb0b6b0);
    }
  }
  f.box(0,.485,-l*.295,w*.53,.22,l*.134,alloy);
  f.box(0,.481,l*.281,w*.79,.28,l*.173,alloy);
  f.box(0,.634,l*.285,w*.76,.043,l*.158,rubber);
  const cx=w*.217;
  f.box(cx,.562,-.014,w*.272,.48,.41,0x939d9d);
  const pane=[[cx-.253,.766,-.216],[cx+.253,.766,-.216],[cx+.219,1.142,-.139],[cx-.220,1.142,-.139]];
  panel(f,pane,glass);seam(f,[...pane,pane[0]],.016,steel);
  f.part(new TorusGeometry(.111,.014,7,18),rubber,cx,.778,.182,-.46);
  for(const s of sides)seam(f,[[s*.69,.64,1.46],[s*.69,.83,1.25],[s*.70,.83,.97],[s*.69,.66,.91]],.015,alloy);
  f.hull([[l*.420,.095,.898,.213],[l*.456,.191,.930,.266],[l*.501,.134,.906,.196]],rubber,16);
  f.rod([0,.824,l*.470],[0,.170,l*.489],.093,steel,.060);
}

export function polar(f,{size:[w,l,h]}) {
  const whiteLamp=0xe7e2ca,blue=0x344b83,cabZ=-l*.304;
  chassis(f,w,l,.526,[-.332,.189,.335]);
  const baseFront=cabZ-l*.119,back=cabZ+l*.114;
  const cabin=(x,y,nose,corner)=>[[-x+corner,y,nose],[x-corner,y,nose],[x,y,nose+corner],
    [x,y,back],[-x,y,back],[-x,y,nose+corner]];
  const cabinRows=[cabin(w*.394,.947,baseFront+.028,.123),cabin(w*.439,1.46,baseFront,.15),
    cabin(w*.431,2.34,baseFront+.042,.12)];
  for(let i=1;i<cabinRows.length;i++)for(let j=0;j<6;j++){
    const a=cabinRows[i-1],b=cabinRows[i],k=(j+1)%6;panel(f,[a[j],a[k],b[k],b[j]],blue);
  }
  panel(f,cabinRows.at(-1),blue);
  f.box(0,2.77,cabZ+.055,w*.879,.98,l*.203,0x3f4b52);
  f.box(0,3.257,cabZ+.07,w*.883,.14,l*.208,0xa0a5a1);
  const face=cabZ-l*.113, shoulder=cabZ-l*.101;
  const wind=[[-w*.416,2.36,face],[w*.416,2.36,face],[w*.385,3.17,shoulder],[-w*.385,3.17,shoulder]];
  panel(f,wind,glass);seam(f,[...wind,wind[0]],.037,rubber);
  const grill=[[-w*.324,2.26,face-.055],[w*.324,2.26,face-.055],[w*.229,1.119,face-.093],[-w*.229,1.119,face-.093]];
  panel(f,grill,rubber);
  for(let j=0;j<7;j++){
    const width=.48+j*.022; f.box(0,1.23+j*.122,face-.115,w*width,.026,.032,0x596275);
  }
  for(const [y,b] of [[1.47,.257],[1.79,.286],[2.08,.306]])f.box(0,y,face-.105,w*b*2,.054,.045,alloy);
  const badge=[[[.72,.94],[.03,.94],[.03,.53],[.68,.46],[.68,.05],[0,.05]],[[.35,.96],[.35,.05]],
    [[.72,.94],[.03,.94],[.03,.53],[.68,.46],[.68,.05],[0,.05]],[[0,.96],[0,.22],[.1,.05],[.6,.05],[.71,.22],[.71,.96]]];
  for(let i=0;i<badge.length;i++)seam(f,badge[i].map(([u,v])=>[(i-1.82+u)*.173,1.819+v*.125,face-.152]),.013,whiteLamp);
  f.box(0,1.158,face-.143,.475,.099,.028,whiteLamp);
  f.box(0,1.025,face-.074,w*.84,.309,.139,blue);
  for(const s of sides){
    f.box(s*w*.347,1.105,face-.163,.298,.206,.051,0xe4e3ce);
    f.box(s*w*.45,2.802,cabZ-.033,.056,.73,l*.111,glass);
    f.box(s*w*.472,2.73,cabZ-.843,.12,.43,.20,rubber);
    seam(f,[[s*w*.429,2.33,cabZ-.686],[s*w*.435,1.59,cabZ-.64],[s*w*.435,1.48,cabZ+.67],[s*w*.436,3.105,cabZ+.67]],.014,0x29354a);
    f.box(s*w*.438,2.16,cabZ+.47,.023,.039,.18,0x899093);
    for(const z of [-.072,.072])f.rod([s*.452,1.054,face+z],[s*.452,.711,face+z+.10],.03,steel);
    f.box(s*w*.38,.733,cabZ-.56,.41,.075,.62,steel);
    f.rod([s*.40,3.39,cabZ-.83],[s*.40,3.39,cabZ-.94],.083,steel);
    f.rod([s*.40,3.39,cabZ-.94],[s*.40,3.39,cabZ-.964],.073,whiteLamp);
    seam(f,[[s*.291,2.393,face-.018],[s*.211,2.425,face-.022],[s*.105,2.439,face-.023]],.013,rubber);
    seam(f,[[s*w*.399,3.26,cabZ-.78],[s*w*.384,3.49,cabZ-.84],[s*.359,3.49,cabZ-.84]],.04,alloy);
    f.egg(s*w*.314,3.55,cabZ-.83,.17,.14,.15,0xd18c42);
    for(const z of [-.157,.041,.217,.404])f.box(s*w*.44,2.137,z*l,.082,2.63,.118,steel);
  }
  f.box(0,1.26,.152*l,w*.85,.215,l*.567,0x504e43);
  for(let i=0;i<8;i++){
    const tier=i>3, x=tier?(i-5.5)*.51:(i-1.5)*.55,y=tier?2.16:1.64,z=.157*l,rad=i%3?.239:.258;
    f.rod([x,y,z-l*.296],[x,y,z+l*(.29-i*.002)],rad,i%2?0x776451:0x695b4a);
    f.rod([x,y,z+l*(.29-i*.002)],[x,y,z+l*(.29-i*.002)+.022],rad*.956,0xb29973);
  }
}

export function ranger(f,{size:[w,l,h]}) {
  const black=0x383c3e,white=0xe0e1dc;
  // A continuous rubber belt surrounds the bogies; the space above them remains open.
  const belt=[[-.088,.088],[-.045,.025],[.347,.025],[.411,.103],[.415,.214],[.358,.29],[-.027,.357],[-.106,.266]];
  for(let i=0;i<belt.length;i++){
    const a=belt[i],b=belt[(i+1)%belt.length];
    panel(f,[[-.247,a[1],a[0]*l],[.247,a[1],a[0]*l],[.247,b[1],b[0]*l],[-.247,b[1],b[0]*l]],rubber);
    for(const side of sides)seam(f,[[side*.248,a[1],a[0]*l],[side*.248,b[1],b[0]*l]],.015,0x535553);
  }
  for(const side of sides){
    seam(f,[[side*.233,.259,.356*l],[side*.232,.14,-.024*l],[side*.232,.171,.29*l]],.021,alloy);
    for(const t of [-.03,.10,.245,.35])f.rod([side*.247,.154,t*l],[side*.269,.154,t*l],.063,rubber);
  }

  for(const s of sides){
    for(const t of [-.03,.095,.208,.354])f.rod([s*.235,.18,t*l],[s*.264,.18,t*l],.101,steel);
    const x=s*.502;
    const profile=[[-.50,.123],[-.47,.045],[-.41,.006],[-.235,.004],[-.154,.035]];
    for(let i=1;i<profile.length;i++) {
      const [a,b]=profile.slice(i-1,i+1);
      panel(f,[[x-.073,a[1],a[0]*l],[x+.073,a[1],a[0]*l],[x+.073,b[1],b[0]*l],[x-.073,b[1],b[0]*l]],black);
    }
    seam(f,[[x,.12,-l*.50],[x,.21,-l*.479],[x,.22,-l*.45],[x,.059,-l*.398]],.019,black);
    for(const t of [-.284,-.204])f.rod([s*.18,.443,-l*.151],[x,.090,t*l],.028,alloy);
    seam(f,[[x,.08,-l*.273],[s*.36,.401,-l*.234],[s*.285,.51,-l*.258]],.041,steel);
    seam(f,profile.map(([t,y])=>[x-.06,y-.009,t*l]),.021,black);
    seam(f,profile.map(([t,y])=>[x+.06,y-.009,t*l]),.021,black);
  }
  f.hull([[-.411,.16,.51,.092],[-.356,.372,.590,.199],[-.222,.453,.707,.276],
    [-.08,.365,.688,.247],[.056,.294,.532,.136],[.453,.279,.447,.072]].map(([t,x,y,r])=>[t*l,x,y,r]),black,12);
  const hoodRows=[[-.400,.191,.56,.67,.695],[-.337,.384,.59,.79,.842],[-.247,.456,.59,.879,.958],[-.154,.422,.55,.909,1.01],[-.094,.335,.54,.790,.847]];
  const hoodPts=(s,[t,rx,low,shoulder,top])=>[[s*rx*.84,low,t*l],[s*rx,shoulder-.071,t*l],
    [s*rx*.844,shoulder,t*l],[s*rx*.45,top,t*l],[0,top+.036,t*l]];
  for(const s of sides){
    for(let i=1;i<hoodRows.length;i++){
      const a=hoodPts(s,hoodRows[i-1]),b=hoodPts(s,hoodRows[i]);
      for(let j=0;j<4;j++)panel(f,[a[j],a[j+1],b[j+1],b[j]],j===1||j===2?(i===4?0x9faaa8:white):black);
    }
    const cheek=[[s*.164,.7,-l*.393],[s*.365,.811,-l*.303],[s*.442,.887,-l*.208],
      [s*.425,.752,-l*.232],[s*.355,.650,-l*.331]];
    panel(f,cheek,white);
    const trim=[[s*.164,.739,-l*.401],[s*.341,.816,-l*.340],[s*.436,.923,-l*.203],[s*.431,.813,-l*.220],[s*.346,.697,-l*.346]];
    panel(f,trim,white);
    panel(f,[[s*.169,.747,-l*.387],[s*.337,.846,-l*.319],[s*.38,.877,-l*.282],[s*.314,.856,-l*.297]],0xc3c7bb);
    seam(f,[[s*.27,.491,-l*.090],[s*.318,.447,l*.082],[s*.318,.456,l*.394]],.04,steel);
    f.box(s*.205,.493,l*.312,.055,.05,.43,steel);
    f.box(s*.221,.802,-l*.342,.205,.055,.074,0xe3e6dc,-.24,s*.31);
    seam(f,[[s*.278,.45,l*.449],[s*.278,.542,l*.452],[s*.26,.58,l*.411]],.023,black);
  }
  f.hull([[-.052,.13,.744,.095],[.009,.215,.767,.154],[.146,.21,.749,.162],[.21,.17,.698,.10]].map(([t,b,y,r])=>[t*l,b,y,r]),0x47494a,16);
  const pane=[[-.317,.917,-l*.199],[.317,.917,-l*.199],[.276,1.35,-l*.126],[.207,h,-l*.108],[-.207,h,-l*.108],[-.276,1.35,-l*.126]];
  panel(f,pane,"glass");seam(f,[...pane,pane[0]],.009,black);
  for(const s of sides){
    const c=[[s*.317,.917,-l*.199],[s*.276,1.35,-l*.126],[s*.207,h,-l*.108],[s*.285,1.37,-l*.069],[s*.339,1.001,-l*.088]];
    panel(f,c,0x67818b);seam(f,[c[2],c[3],c[4]],.009,black);
  }
  seam(f,[[-.359,.993,-.20],[-.262,1.008,-.25],[0,.967,-.258],[.262,1.008,-.25],[.359,.993,-.20]],.023,rubber);
}
