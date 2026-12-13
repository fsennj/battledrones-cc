import {Shape,ExtrudeGeometry,TorusGeometry} from "three";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],brick=0xa36d59,stone=0xbab1a0,slate=0x58656a,olive=0x6b755d;
function glass(f,x,y,z,w,h,s=-1){
  f.box(x,y,z,w+.13,h+.14,.14,"cream");f.box(x,y,z+s*.09,w,h,.052,"glass");
  f.box(x,y,z+s*.13,.059,h,.033,"cream");f.box(x,y+h*.065,z+s*.13,w,.054,.033,"cream");
  f.box(x,y-h*.531,z+s*.069,w+.21,.11,.24,"stone");
}
function extrusion(f,points,x,z,depth,c){
  const shape=new Shape();points.forEach(([u,v],i)=>i?shape.lineTo(u,v):shape.moveTo(u,v));shape.closePath();
  f.part(new ExtrudeGeometry(shape,{depth,bevelEnabled:false}),c,x,0,z-depth/2);
}
function nissen(f){
  const r=2.47,d=10.59,foot=.29,c=0x79857a;
  const arc=Array.from({length:23},(_,i)=>{const a=Math.PI*i/22;return [r*Math.cos(a),foot+r*Math.sin(a)];});
  extrusion(f,[[r,0],...arc,[-r,0]],0,0,d,c);
  for(let j=0;j<54;j++){
    const z=-d/2+(j+.5)*d/54;
    seam(f,arc.map(([x,y])=>[x,y,z]),j%9===0?.040:.016,j%9===0?slate:0x879186);
  }
  for(const s of sides){
    extrusion(f,[[r,0],...arc,[-r,0]],0,s*(d/2+.025),.09,brick);
    for(const x of [-1.48,1.48])glass(f,x,1.16,s*(d/2+.086),.76,.82,s);
    f.box(0,1.02,s*(d/2+.097),.97,2.04,.12,"cream");
    f.box(0,1.01,s*(d/2+.17),.83,1.91,.038,olive);
    for(const i of [-.28,-.14,0,.14,.28])f.box(i,1.03,s*(d/2+.193),.014,1.80,.015,slate);
    f.box(.31,1.01,s*(d/2+.21),.095,.056,.043,"metal");
  }
  f.rod([1.69,1.97,1.42],[1.69,3.03,1.42],.099,"metal");f.rod([1.69,3.03,1.42],[1.69,3.14,1.42],.162,"metal",.031);
}
function watch(f){
  const render=0x878d79;
  f.box(-.66,1.34,0,10.58,2.68,8.09,render);f.box(-.66,2.74,0,10.84,.18,8.35,stone);
  f.box(-.83,4.05,.63,9.46,2.58,6.51,render);f.box(-.83,5.42,.63,9.91,.23,6.95,slate);
  const front=-2.66;
  for(const x of [-4.08,-.92,2.22])glass(f,x,4.19,front,1.83,1.42);
  for(const z of [-2.76,4.02]){
    for(let i=0;i<=6;i++)f.box(-5.68+i*1.61,5.91,z,.045,.84,.045,"metal");
    for(const y of [5.92,6.32])f.rod([-5.68,y,z],[3.98,y,z],.032,"metal");
  }
  for(const x of [-5.68,3.98]){
    for(const z of [-1.06,.63,2.32])f.box(x,5.91,z,.045,.84,.045,"metal");
    for(const y of [5.92,6.32])f.rod([x,y,-2.76],[x,y,4.02],.032,"metal");
  }
  for(const s of sides){
    for(let i=0;i<4;i++){
      const z=-1.67+i*1.48,x=-.83+s*4.74;
      f.box(x,4.28,z,.133,1.42,1.34,"cream");f.box(x+s*.084,4.28,z,.052,1.23,1.19,"glass");
    }
    for(const x of [-4.58,-2.45,.30,2.46])glass(f,x,1.52,4.05*s,1.23,.99,s);
  }
  f.box(-.89,2.80,-3.69,9.77,.20,2.21,"stone");
  for(let i=0;i<8;i++)f.box(-5.64+i*1.38,3.31,-4.73,.066,1.02,.066,"metal");
  for(const y of [3.32,3.81])f.rod([-5.68,y,-4.73],[3.99,y,-4.73],.043,"metal");
  for(let j=0;j<14;j++)f.box(4.85,.105+j*.196,-3.95+j*.357,1.47,.19,.36,"stone");
  for(const x of [4.16,5.50]){
    for(const i of [0,4,8,13])f.box(x,.64+i*.196,-3.95+i*.357,.058,1.04,.06,"metal");
    f.rod([x,1.16,-3.95],[x,3.71,.69],.048,"metal");
  }
  f.box(4.34,2.80,1.18,2.48,.20,1.03,"stone");f.rod([-3.96,5.52,2.53],[-3.96,7.25,2.53],.055,"metal");
}
function roof(f,x,z,w,d,y,rise){
  extrusion(f,[[-w/2,y],[0,y+rise],[w/2,y]],x,z,d,brick);
  const a=Math.atan2(rise,w/2);
  for(const s of sides){
    f.box(x+s*w*.25,y+rise*.5,z,Math.hypot(w/2,rise)+.35,.186,d+.37,slate,0,0,-s*a);
    f.rod([x+s*w*.51,y,z-d/2],[x+s*w*.51,y,z+d/2],.091,"metal");
  }
}
function arched(f,x,z,w,sill,h,s){
  const r=w/2,cy=sill+h-r,points=[[-r,sill],[r,sill],[r,cy]];
  for(let i=1;i<=16;i++)points.push([r*Math.cos(Math.PI*i/16),cy+r*Math.sin(Math.PI*i/16)]);
  extrusion(f,points,x,z,.082,"glass");
  const curve=points.slice(2).map(([xx,yy])=>[x+xx,yy,z+s*.054]);seam(f,curve,.082,stone);
  for(const dx of [-r,0,r])f.box(x+dx,(cy+sill)/2,z+s*.045,.071,cy-sill,.074,stone);
  f.box(x,cy,z+s*.06,w,.068,.073,stone);
}
function drill(f){
  f.box(0,2.81,3.24,15.93,5.62,19.46,brick);roof(f,0,3.24,16.02,19.56,5.60,3.55);
  const front=-10.89;
  f.box(0,4.2,-8.08,18.39,8.4,5.53,brick);roof(f,0,-8.08,18.5,5.64,8.42,.97);
  f.box(0,4.37,front,3.81,8.74,.45,brick);
  extrusion(f,[[-1.95,8.73],[0,10.06],[1.95,8.73]],0,front,.49,brick);
  seam(f,[[-2.00,8.75,front-.29],[0,10.14,front-.29],[2.00,8.75,front-.29]],.105,slate);
  for(const x of [-8.74,-2.16,2.16,8.74])f.box(x,4.15,front,.37,8.3,.40,brick);
  for(const x of [-7,-4.07,0,4.07,7]) {
    const z=front-(x===0?.34:.12);
    for(const y of x===0?[6.64]:[1.80,6.64]) {
      glass(f,x,y,z,1.52,2.29);
      for(const dx of [-.25,.25])f.box(x+dx,y,z-.14,.035,2.29,.047,"cream");
      f.box(x,y-.51,z-.14,1.52,.038,.047,"cream");
    }
  }
  f.box(0,3.95,front-.31,2.36,1.12,.15,stone);
  for(const y of [3.78,4.03,4.27])f.box(0,y,front-.40,1.65,.045,.02,"cream");
  for(const s of sides){
    for(let j=0;j<7;j++){
      const z=-4.56+j*2.66;
      f.box(s*8.015,2.77,z,.27,5.55,.41,brick);
      f.box(s*7.99,3.43,z+1.20,.10,2.10,1.40,stone);
      f.box(s*8.05,3.43,z+1.20,.044,1.93,1.23,"glass");
      f.box(s*8.08,3.43,z+1.20,.033,.079,1.23,stone);
    }
  }
  arched(f,0,-11.38,2.31,.05,3.43,-1);
  f.box(0,1.23,-11.45,2.21,2.40,.072,"wood");f.box(0,1.23,-11.50,.047,2.40,.038,"metal");
  for(const x of [-6.29,6.29]){f.box(x,8.17,-7.48,.83,2.31,.97,brick);f.box(x,9.34,-7.48,.99,.24,1.11,stone);}
}
const buildings={nissen,watch,drill};
export function site(f,{id}){buildings[id](f);}
function guard(f){
  figure(f,{family:"militia",headwear:"bare"});f.parts=f.parts.filter(p=>p.userData.joint==="head");
  const scarlet=0xae3c3c,navy=0x303744;
  for(const s of sides){
    f.egg(s*.097,.086,-.034,.175,.161,.282,"rubber");
    f.rod([s*.097,.13,0],[s*.098,.55,.005],.078,navy,.09);
    f.rod([s*.098,.54,.005],[s*.085,.96,.01],.094,navy,.108);
    f.rod([s*.179,.95,.012],[s*.181,.54,.01],.009,scarlet);
    f.rod([s*.203,1.36,.004],[s*.241,1.106,0],.081,scarlet,.068);
    f.rod([s*.241,1.11,0],[s*.24,.972,-.013],.067,scarlet,.055);
    f.rod([s*.24,1.032,-.013],[s*.24,.973,-.013],.06,navy);
    f.egg(s*.24,.943,-.012,.088,.127,.091,"white");
  }
  f.hull([[.91,.211,0,.143],[1.047,.181,0,.132],[1.33,.226,0,.149],[1.421,.142,0,.106]],scarlet,12);
  f.parts.at(-1).rotateX(-Math.PI/2);
  f.box(0,1.046,0,.398,.065,.295,"white");f.box(0,1.046,-.158,.059,.044,.019,"ochre");
  f.rod([0,1.396,0],[0,1.438,0],.113,navy);
  for(let j=0;j<7;j++)f.egg(0,1.104+j*.040,-.142,.023,.023,.023,0xb7a06c);
  for(const s of sides)f.box(s*.177,1.382,0,.103,.043,.167,scarlet);
  f.egg(0,1.813,.003,.346,.441,.328,0x303231);
  for(let i=0;i<16;i++){
    const a=i*2*Math.PI/16;
    f.egg(.149*Math.cos(a),1.816+.015*Math.cos(a*3),.14*Math.sin(a),.049,.23,.047,i%3?0x353734:0x393b37);
  }
  f.egg(-.159,1.845,-.039,.048,.204,.063,0xdedbc9);
  seam(f,[[-.125,1.65,-.075],[-.095,1.555,-.111],[0,1.526,-.13],[.095,1.555,-.111],[.125,1.65,-.075]],.011,"ochre");
}
export function person(f,{id}){
  if(id==="guards")return guard(f);
  const helmeted=["infantry","para","marine"].includes(id);
  figure(f,{family:id==="medic"?"medic":id==="pilot"?"pilot":"militia",headwear:"bare"});
  if(helmeted){
    const shell=id==="marine"?0x9f8461:0x7b755a;
    f.joint="head";f.egg(0,1.686,.008,.342,.237,.341,shell);
    f.egg(0,1.649,-.012,.347,.067,.36,shell);
    for(const side of sides){
      f.egg(side*.15,1.603,.018,.082,.141,.129,shell);
      seam(f,[[side*.142,1.66,.08],[side*.14,1.55,-.024],[side*.068,1.50,-.08]],.014,0x44483e);
    }
    for(let i=0;i<18;i++) {
      const a=i*Math.PI/9;
      f.egg(.151*Math.cos(a),1.684+(i%3)*.016,.157*Math.sin(a),.048,.042,.049,i%2?0x686b55:0x998c69);
    }
    if(id==="marine"){
      f.egg(0,1.519,-.020,.260,.128,.241,0x655b49);
      f.egg(-.157,1.57,.033,.091,.156,.135,0x55574a);
    }
    const pack=id==="para"?.445:id==="marine"?.385:.348;
    f.joint="torso";f.egg(0,1.203,.239,.39,pack,.254,shell);
    for(const side of sides){
      f.egg(side*.174,1.142,.236,.145,.22,.151,0x706c50);
      f.box(side*.168,1.171,-.179,.122,.18,.11,shell,.035,0,side*.06);
      f.box(side*.168,1.229,-.235,.124,.046,.017,0x867b5e);
    }
  }
  if(id==="medic"){
    f.joint="head";
    f.egg(0,1.68,.006,.312,.216,.311,"olive");
    f.egg(0,1.644,-.008,.321,.047,.334,0x545841);
    for(const s of sides){
      f.egg(s*.136,1.625,.003,.060,.101,.116,0x62644e);
      seam(f,[[s*.143,1.639,-.016],[s*.100,1.526,-.063],[s*.045,1.499,-.078]],.012,0x555242);
      f.joint=s<0?"armL":"armR";
      const hand=s<0?[-.217,1.103,-.212]:[.265,.98,-.110];
      f.egg(...hand,.111,.141,.117,0x495aab);
      f.joint="head";
    }
    f.joint="torso";
  }
  if(id==="pilot"){
    f.joint="head";
    f.egg(0,1.681,.018,.327,.256,.324,0x595d4a);
    f.egg(0,1.687,-.105,.298,.152,.193,0x665c50);
    f.box(0,1.692,-.201,.121,.043,.012,0xa98757);
    for(const side of sides){
      f.egg(side*.140,1.608,.012,.081,.163,.148,0x424a3c);
      f.rod([side*.143,1.582,-.025],[side*.07,1.493,-.072],.015,0x363931);
    }
    f.joint="torso";seam(f,[[-.179,1.385,-.107],[-.045,1.246,-.174],[.148,1.056,-.150]],.041,0x737867);
  }
  // Small woven recognition patch on the sleeve; edging stays visible at catalogue scale.
  f.box(.295,1.297,0,.026,.062,.095,0x454d52);
  f.box(.312,1.297,0,.012,.016,.091,"cream");f.box(.314,1.297,0,.012,.057,.016,"cream");
}
export function boat(f){
  const grey=0x576164,tube=0x2d3337;
  f.hull([[-3.80,.15,.99,.12],[-3.12,.78,.78,.34],[-2.03,1.17,.52,.40],[.23,1.21,.49,.42],[2.91,1.12,.51,.41],[3.51,1.00,.55,.34]],grey,10);
  f.slab([[-.12,-3.61],[.12,-3.61],[.97,-2.71],[1.12,-1.17],[1.04,3.37],[-1.04,3.37],[-1.12,-1.17],[-.97,-2.71]],.86,.085,0x858d88);
  for(const s of sides){
    const pts=[[s*.04,1.39,-3.63],[s*.79,1.20,-3.06],[s*1.18,.94,-2.08],[s*1.23,.89,1.94],[s*1.12,.87,3.43]];
    seam(f,pts,.235,tube);
    for(const p of pts)f.egg(...p,.47,.47,.47,tube);
    const grabs=[];
    for(const z of [-2.0,-1.27,-.54,.19,.92,1.65]){
      const x=s*(1.198+(z+2)*.013);f.box(x,1.119,z,.113,.049,.093,grey);
      grabs.push([x,1.153,z],[x+s*.059,1.094,z+.36]);
    }
    seam(f,grabs,.016,0x92917f);
    for(const z of [-1.62,-.39,.85,2.12])f.box(s*1.228,1.108,z,.22,.040,.136,"metal");
    for(const z of [.05,.91,1.79]){
      const x=s*.49;
      f.rod([x,.94,z],[x,1.23,z],.105,"metal");
      f.egg(x,1.26,z,.49,.14,.59,"rubber");f.box(x,1.47,z+.20,.425,.41,.10,"rubber",.10);
    }
    f.rod([s*.86,.94,2.68],[s*.77,2.50,2.68],.066,"metal");
    f.rod([s*.91,.94,3.32],[s*.77,2.50,2.68],.057,"metal");
  }
  f.rod([-.77,2.5,2.68],[.77,2.5,2.68],.064,"metal");
  for(const z of [2.52,2.97]){f.box(0,.979,z,1.52,.052,.40,grey);f.box(.56,1.017,z,.141,.031,.045,"metal");}
  f.box(0,1.253,3.24,1.89,.67,.123,grey);
  f.box(0,.968,-2.30,1.01,.065,1.03,grey);
  for(const x of [-.35,.35])f.box(x,1.010,-2.26,.124,.032,.062,"metal");
  f.box(0,1.25,-.78,1.31,.69,.81,grey);f.box(0,1.74,-1.02,1.23,.43,.055,"glass",.20);
  f.box(0,1.49,-.36,1.11,.291,.091,"frame",-.23);
  f.box(-.25,1.53,-.311,.32,.154,.028,"glass",-.23);
  f.part(new TorusGeometry(.146,.023,7,18),"rubber",.287,1.47,-.254,-.29);
  for(const s of sides)f.rod([s*.63,1.47,-1.11],[s*.63,2.00,-1.00],.032,"metal");
  f.rod([-.63,2,-1],[.63,2,-1],.034,"metal");f.rod([.43,2.51,2.69],[.43,2.90,2.69],.023,"dark");
}
