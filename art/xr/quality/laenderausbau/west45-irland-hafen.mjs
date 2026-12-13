import {CylinderGeometry} from "three";
import {seam,panel} from "../bundesheer/modelloberflaechen.mjs";
import {gable,opening} from "../tschechien/standort.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";

const sides=[-1,1],dark=0x384244,metal=0xa4aaa7,whitePaint=0xe2e2d9,red=0xb63b32;
function disc(f,y,x,z,r,height,c){f.part(new CylinderGeometry(r,r,height,32),c,x,y,z);}
function defender(f,{size:[w,l,h]}){
  const white=0xe3e5db,orange=0xe95d36,glass=0x455f6c,r=w*.201;
  chassis(f,w,l,r,[-.309,.295]);
  f.box(0,h*.509,l*.077,w*.903,h*.295,l*.670,white);
  f.box(0,h*.805,l*.096,w*.876,h*.169,l*.598,white);
  f.box(0,h*.904,l*.097,w*.942,h*.043,l*.618,white);
  for(const s of sides){
    const pane=[[s*.018*w,h*.649,-l*.242],[s*.409*w,h*.649,-l*.242],[s*.409*w,h*.877,-l*.191],[s*.018*w,h*.877,-l*.191]];
    panel(f,pane,glass);seam(f,[...pane,pane[0]],.025,white);}
  for(const s of sides)for(const z of [-.309,.295]){
    const pts=Array.from({length:11},(_,j)=>{const a=j*Math.PI/10;return [s*w*.47,r+r*1.15*Math.sin(a),l*z+r*1.15*Math.cos(a)];});
    seam(f,pts,.042,0x535754);}
  f.box(0,h*.30,-l*.448,w*.935,.105,.119,dark);
  f.box(0,h*.475,-l*.326,w*.838,h*.213,l*.253,white);f.box(0,h*.592,-l*.322,w*.756,.058,l*.249,white);
  f.box(0,h*.479,-l*.453,w*.405,h*.161,.052,dark);for(let i=0;i<5;i++)f.box(0,h*(.422+i*.026),-l*.462,w*.374,.013,.023,metal);
  for(const s of sides)f.egg(s*w*.335,h*.482,-l*.46,.145,.145,.039,white);
  for(const s of sides){
    const x=s*w*.472;
    f.box(x,h*.728,l*.095,.051,h*.23,l*.516,white);
    for(const z of [-.075,.095,.267])f.box(x+s*.033,h*.736,l*z,.025,h*.193,l*.15,glass);
    for(const z of [-.31,-.108,.102,.307])f.box(x+s*.013,h*.493,l*z,.049,h*.103,l*.174,orange);
    f.box(x,h*.551,l*.159,.060,.028,l*.52,orange);
    f.rod([s*w*.41,h*.943,-l*.185],[s*w*.41,h*.943,l*.40],.024,metal);
    f.rod([s*w*.412,h*.993,-l*.187],[s*w*.412,h*.993,l*.402],.020,metal);
    for(const zz of [-.18,.012,.209,.398])f.rod([s*w*.412,h*.900,l*zz],[s*w*.412,h*.993,l*zz],.018,metal);}
  for(const z of [-.18,-.022,.135,.296,.399])f.rod([-w*.411,h*.943,l*z],[w*.411,h*.943,l*z],.019,metal);
  for(const s of sides){f.box(s*w*.27,h*.72,l*.405,w*.37,h*.23,.038,glass);
    for(let i=0;i<3;i++)f.box(s*w*(.12+.113*i),h*.471,l*.421,w*.075,h*.21,.045,i%2?orange:0xd8d04a,0,0,s*.42);}
  for(const s of sides){
    // Alternating panels shift by half a tile between the two rows.
    for(let j=0;j<6;j++)for(let k=0;k<2;k++)f.box(s*w*.488,h*(.452+k*.070),l*(-.279+j*.113),.026,h*.065,l*.107,(j+k)%2?orange:white);
    f.box(s*w*.49,h*.405,-l*.196,.040,.042,l*.34,dark);
    f.rod([s*w*.477,h*.777,-l*.242],[s*w*.517,h*.773,-l*.244],.014,dark);
    f.box(s*w*.517,h*.75,-l*.244,.045,.133,.079,dark);
    f.box(s*w*.394,h*.643,l*.421,.074,h*.48,.043,0xb6b8a4);
    for(const z of [-.309,.295])f.rod([s*w*.488,r,l*z],[s*w*.5,r,l*z],r*.53,metal);}
  f.rod([0,h*.55,l*.413],[0,h*.55,l*.492],r*.828,dark);
}
function courtown(f,{size:[w,l,h]}){
  const e=h*.62,walls=0x9c9384,trim=0x996e58,blue=0x344e78;
  f.box(0,e*.5,0,w,e,l,walls);gable(f,0,0,w,l,e,h-e,0x657076,walls);
  const z=-l*.502;
  f.box(0,h*.294,z,w*.792,h*.545,.13,blue);
  for(let i=0;i<10;i++)f.box(w*((i+.5)/10-.5)*.793,h*.298,z-.081,.030,h*.532,.037,0x3d5881);
  for(const s of sides){for(let b=0;b<8;b++)f.box(s*w*.432,h*(.048+.073*b),z-.031,w*.073,h*.069,.20,b%2?0xb5a999:0xa59884);
    for(const y of [.61,.749])f.box(0,h*y,z-.025,w*(y>.7?.44:.96),.12,.15,trim);
    for(const zz of [-.24,.184])opening(f,s*w*.506,e*.62,zz*l,.91,1.24,-s*Math.PI/2);
    for(const y of [.175,.562])f.box(s*w*.502,h*y,0,.11,.098,l,trim);
    for(let i=0;i<8;i++)f.box(s*w*.503,h*.368,l*(-.45+i*.129),.085,h*.57,.086,trim);}
  const tones=[0x998f81,0xa49b8b,0x969285,0xb1a797,0xa39c8d];
  for(const s of sides)for(let k=0;k<16;k++)for(let j=0;j<28;j++){
    const y=e*(k+.5)/16,zz=l*((j+.5+(k%2)*.42)/28-.5);
    if(Math.abs(zz)>l*.487 || [.175,.562].some(v=>Math.abs(y/h-v)<.020))continue;
    if([-.24,.184].some(a=>Math.abs(zz-a*l)<.62)&&Math.abs(y-e*.62)<.72)continue;
    const noise=((k*17+j*13+j*k*7)%19)/19;
    if(noise<.36)continue;
    f.box(s*w*.500,y,zz,.030,e*(.033+noise*.019),l*(.020+noise*.010),tones[(k*7+j*3)%tones.length]);}
  opening(f,0,h*.691,z-.073,w*.18,h*.160);
  const navy=0x2f4465;
  for(const s of sides){
    f.rod([s*w*.51,h*.606,z-.118],[0,h*.995,z-.118],.099,navy);
    f.box(s*w*.221,h*.439,z-.115,w*.090,h*.038,.035,0xcecec2);
    f.box(s*w*.301,h*.652,z-.11,w*.103,h*.044,.041,navy);
    for(let i=0;i<6;i++)f.box(s*w*.223+(.035*i-.088),h*.44,z-.136,.017,h*.012,.012,navy);}
  f.box(0,h*.807,z-.121,w*.24,h*.051,.062,navy);
  f.box(0,h*.807,z-.160,w*.205,h*.018,.031,0xe3e0d0);
  f.box(0,h*.295,z-.111,.037,h*.529,.030,navy);
}
function powerCart(f,{size:[w,l,h]}){
  const blue=0x287fbb,body=l*.823,z0=l*.014,axles=[-.281,.318];
  for(const a of axles){const z=a*l;f.rod([-w*.42,h*.142,z],[w*.42,h*.142,z],.034,dark);
    for(const s of sides)f.wheel(s*w*.442,h*.142,z,h*.142,w*.095);}
  f.box(0,h*.281,z0,w*.94,h*.108,body*1.064,dark);f.box(0,h*.623,z0,w*.884,h*.582,body,blue);
  for(const s of sides){const x=s*w*.448;for(let i=0;i<2;i++){f.box(x,h*.638,l*(.085+i*.203),.026,h*.424,l*.194,0x2a78a6);f.box(x+s*.016,h*.605,l*(.129+i*.195),.021,.048,.037,dark);}
    f.box(x,h*.668,-l*.149,.049,h*.231,l*.134,dark);f.box(x+s*.03,h*.724,-l*.158,.013,h*.045,l*.057,metal);
    f.rod([s*w*.328,h*.281,-l*.277],[0,h*.66,-l*.451],.027,dark);}
  for(let j=0;j<8;j++)f.box(0,h*(.376+j*.067),z0-body*.504,w*.782,h*.037,.058,0x345e77,-.19);
  for(const s of sides){f.box(s*w*.468,h*.289,z0,.062,.079,body*.973,dark);
    seam(f,[[s*w*.46,h*.39,l*.28],[s*w*.461,h*.302,l*.115],[s*w*.461,h*.30,-l*.05],[s*w*.46,h*.36,-l*.17]],.026,0x2d3335);}
  for(const s of sides){const x=s*w*.492;
    f.box(x,h*.31,z0,.046,h*.114,body*.961,0x333a3b);
    for(let j=0;j<2;j++){const p=Array.from({length:19},(_,k)=>{const a=k*Math.PI/9;return [x+s*.024,h*(.384+.032*Math.cos(a)),l*(.038+.064*j+.195*Math.sin(a))];});seam(f,p,.018,dark);}
    for(const z of axles)f.rod([s*w*.485,h*.142,z*l],[s*w*.503,h*.142,z*l],h*.078,metal);
    f.box(s*w*.448,h*.76,-l*.115,.047,h*.140,l*.089,0x313c42);
    for(const dz of [-.041,-.022,0,.021])f.egg(s*w*.469,h*.756,l*(-.115+dz),.020,.023,.016,metal);}
  f.rod([0,h*.92,-l*.074],[0,h*.949,-l*.074],.066,dark);
  f.rod([-w*.337,h*.92,l*.355],[-w*.337,h*.978,l*.355],.031,0xd48d45);
  f.rod([w*.222,h*.90,l*.214],[w*.222,h*.997,l*.214],.037,dark);
}
function pump(f,{size:[w,l,h]}){
  const black=0x292d2e;
  for(const s of sides){const x=s*w*.477;seam(f,[[x,h*.04,-l*.414],[x,h*.04,l*.411],[x,h*.11,l*.48],[x,h*.90,l*.48],[x,h*.972,l*.411],[x,h*.972,-l*.411],[x,h*.90,-l*.48],[x,h*.11,-l*.48],[x,h*.04,-l*.414]],.008,black);}
  for(const y of [.041,.968])for(const s of sides)f.rod([-w*.48,y*h,s*l*.407],[w*.48,y*h,s*l*.407],.008,black);
  f.egg(0,h*.295,-l*.135,w*.62,h*.362,l*.325,metal);
  for(let i=0;i<7;i++)f.box(w*.223,h*(.238+i*.031),-l*.133,w*.265,.006,l*.258,0x787e7a);
  f.egg(0,h*.627,-l*.146,w*.73,h*.305,l*.444,red);
  f.box(0,h*.624,-l*.144,w*.594,h*.198,l*.369,red);
  disc(f,h*.785,0,-l*.176,.022,.011,black);
  f.rod([-w*.145,h*.342,-l*.116],[-w*.408,h*.342,-l*.116],h*.184,red);
  for(let j=0;j<12;j++){const a=Math.PI*j/6;f.egg(-w*.415,h*(.342+.129*Math.sin(a)),-l*.116+h*.129*Math.cos(a),.004,.011,.014,black);}
  f.box(0,h*.495,-l*.339,w*.38,h*.272,l*.139,black);
  f.rod([w*.115,h*.37,-l*.146],[w*.334,h*.37,-l*.146],h*.188,red);
  for(let j=0;j<15;j++){const a=j*2*Math.PI/15;f.egg(w*.34,h*(.37+.13*Math.sin(a)),-l*.146+h*.13*Math.cos(a),.006,.012,.012,black);}
  for(const s of sides)f.box(s*w*.245,h*.103,0,w*.105,.016,l*.697,black);
  f.egg(0,h*.387,l*.189,w*.582,h*.481,l*.374,metal);
  f.rod([0,h*.380,l*.224],[0,h*.380,l*.45],.034,metal);f.rod([0,h*.381,l*.45],[0,h*.381,l*.466],.026,black);
  f.rod([0,h*.516,l*.169],[0,h*.799,l*.169],.034,metal);f.rod([0,h*.764,l*.169],[0,h*.764,l*.397],.032,metal);
}
function buoy(f,{size:[w,l,h]}){
  const green=0x36815b,r=Math.min(w,l)*.49;
  for(const [y,a,b,k]of [[.054,.71,.93,.106],[.16,.93,1,.106],[.262,1,.962,.10],[.326,.962,.82,.029]])f.part(new CylinderGeometry(r*b,r*a,h*k,32),green,0,h*y,0);
  f.box(0,h*.580,0,w*.453,h*.41,l*.453,green);
  for(const side of sides){const x=side*w*.30;
    f.box(0,h*.658,side*l*.23,w*.398,h*.132,.031,0x50795a);
    for(const z of [-.265,.265]){seam(f,[[x*1.38,h*.341,z*l],[x*1.33,h*.42,z*l],[x*.75,h*.87,z*l]],.027,green);
      f.rod([x*.748,h*.342,z*l],[x*.748,h*.87,z*l],.022,green);
      for(let j=0;j<6;j++){const y=.39+j*.079;f.rod([x*.77,h*y,z*l],[x*(1.39-(y-.34)*1.18),h*y,z*l],.012,green);}}
    f.egg(side*w*.34,h*.34,0,w*.108,h*.09,l*.085,green);}
  for(const s of sides){
    const letters=[[[0,0],[0,1]],[[0,.48],[.48,1]],[[0,.48],[.52,0]],[[.91,0],[.91,1]],[[1.27,1],[1.27,0],[1.71,0]],[[2.00,1],[2.00,0],[2.40,0]],[[2.62,0],[2.87,1],[3.15,0]],[[2.74,.39],[3.04,.39]],[[3.40,1],[3.40,0],[3.84,0]],[[4.00,0],[4.26,1],[4.52,0]],[[4.11,.39],[4.40,.39]]];
    for(const line of letters)seam(f,line.map(([x,y])=>[s*w*(x-2.25)*.074,h*(.635+y*.053),s*l*.244]),.007,whitePaint);}
  f.rod([0,h*.776,0],[0,h*.846,0],.056,metal);disc(f,h*.911,0,0,.076,h*.14,0x354f4d);disc(f,h*.988,0,0,.083,h*.018,green);
}
function hillStretcher(f,{size:[w,l,h]}){
  const frame=0xc48941;
  for(const s of sides){const x=s*w*.461;
    seam(f,[[s*w*.30,h*.95,-l*.49],[x,h*.93,-l*.419],[x,h*.91,l*.383],[s*w*.33,h*.93,l*.49]],.018,frame);
    seam(f,[[s*w*.30,h*.95,-l*.49],[s*w*.369,h*.13,-l*.377],[s*w*.369,h*.11,l*.35],[s*w*.33,h*.93,l*.49]],.016,frame);
    for(let i=0;i<8;i++){const z=l*(-.35+.10*i);f.rod([x,h*.91,z],[s*w*.368,h*.147,z],.010,frame);}
    for(const t of sides)f.rod([-w*.30,h*.94,t*l*.491],[w*.30,h*.94,t*l*.491],.018,frame);}
  f.box(0,h*.234,0,w*.67,.034,l*.77,0xcc9f40);
  f.egg(0,h*.539,l*.009,w*.703,h*.504,l*.829,0xd4a749);
  for(const zz of [-.27,-.098,.087,.273])seam(f,[[-w*.359,h*.55,l*zz],[-w*.226,h*.737,l*zz],[0,h*.789,l*zz],[w*.223,h*.733,l*zz],[w*.36,h*.55,l*zz]],.018,dark);
  for(const s of sides)seam(f,[[s*w*.321,h*.57,-l*.385],[s*w*.344,h*.653,0],[s*w*.31,h*.57,l*.38]],.017,0xb77735);
}
export const irishHarbour={"land-rover-defender-110":defender,rnli:courtown,wagen:powerCart,"tragbare-hochwasserpumpe":pump,westkuste:buoy,"gebirgsrettungs-korbtrage":hillStretcher};
