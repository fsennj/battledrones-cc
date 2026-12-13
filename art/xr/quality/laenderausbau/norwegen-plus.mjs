import {Color,TorusGeometry} from "three";
import {air} from "./norwegen-luft.mjs";
import {vehicle} from "./norwegen-fahrzeuge.mjs";
import {buildings} from "./norwegen-bauten.mjs";
import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {person} from "../liechtenstein/figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],wood=0x986f4c, rope=0xb19c77,red=0xbb463f,linen=0xe0dece,navy=0x324b67;
function tint(f,map){
  const c=new Color();
  for(const g of f.parts){
    const attr=g.attributes.color,ink=map[c.fromBufferAttribute(attr,0).getHex()];
    if(ink===undefined)continue;c.setHex(ink);for(let i=0;i<attr.count;i++)attr.setXYZ(i,c.r,c.g,c.b);
  }
}
function flag(f,x,y,z,h){
  f.box(x,y,z,.015,h,h*1.39,red);
  for(const s of sides)for(const [dx,col,t] of [[.011,linen,.24],[.022,navy,.12]]){
    f.box(x+s*dx,y,z-h*.21,.008,h,h*t,col);f.box(x+s*(dx+.003),y,z,.009,h*t,h*1.39,col);
  }
}
function uniform(f,id){
  if(id==="flyger"){
    figure(f,{family:"pilot"});tint(f,{[0xd3c6ac]:0xabb2af});
    f.egg(0,1.53,-.135,.149,.111,.072,"frame");
    seam(f,[[.06,1.52,-.151],[.09,1.46,-.181],[.118,1.38,-.19],[.146,1.30,-.161]],.015,"rubber");
    f.box(.263,1.27,-.012,.028,.047,.076,red);
  }else if(id==="redningsmann"){
    person(f,{id:"flugretter"});tint(f,{[0xd9d350]:0x69776b,[0x324f70]:0x535f55,[0xe0dbbc]:0xafb7b5});
    for(const s of sides){
      seam(f,[[s*.15,1.35,-.10],[s*.112,1.24,-.176],[s*.078,1.04,-.154],[s*.144,.91,-.122]],.022,0x414a4e);
      f.box(s*.115,1.254,-.18,.061,.083,.027,linen);
      f.egg(s*.115,1.16,-.15,.099,.135,.097,0x77827b);
    }
  }else if(id==="deck"){
    figure(f,{family:"pilot",headwear:"bare"});tint(f,{[0x55604c]:0x394b59});
    f.egg(0,1.69,.002,.282,.161,.29,0x373e45);f.rod([0,1.645,0],[0,1.679,0],.142,0x48515a);
    for(const s of sides){
      f.egg(s*.111,1.225,-.113,.15,.35,.118,0xdd8441);
      f.box(s*.109,1.298,-.16,.077,.07,.027,linen);
      f.rod([s*.08,1.02,-.133],[s*.15,1.27,-.158],.020,"dark");
    }
    f.box(0,1.138,-.169,.121,.037,.04,"dark");
  }else{
    figure(f,{family:"pilot",headwear:"bare"});tint(f,{[0x55604c]:0x89795e,[0x3d483e]:0x685948});
    // Separate fur trim around the face leaves the nose and eyes visible.
    f.egg(0,1.63,.032,.345,.36,.29,0x8b795e);
    for(let i=0;i<15;i++){
      const a=i*Math.PI*2/15;f.egg(.141*Math.cos(a),1.60+.153*Math.sin(a),-.104,.074,.074,.068,i%2?0xa89779:0xb9a78a);
    }
    f.egg(0,1.569,-.092,.228,.239,.118,"skin");f.egg(0,1.565,-.155,.041,.047,.035,"skin");
    for(const s of sides){
      f.box(s*.045,1.593,-.146,.023,.010,.008,0x645345);
      f.egg(s*.124,.201,s*.041-.011,.218,.312,.314,0x736453);
      f.egg(s*.265,s>0?1.104:.982,s>0?-.216:-.109,.133,.152,.14,0x77614a);
    }
    f.egg(0,1.20,.173,.33,.42,.18,0x887455);
    for(const s of sides)seam(f,[[s*.163,1.36,-.06],[s*.151,1.25,-.145],[s*.133,1.10,-.144]],.023,wood);
  }
}
function ring(f,x,y,z,r,t,c,flat=false){
  const geometry=new TorusGeometry(r,t,7,32);if(flat)geometry.rotateX(Math.PI/2);
  f.part(geometry,c,x,y,z);
}
function slede(f){
  for(const s of sides){
    const x=s*.263;
    seam(f,[[x,.52,-1.17],[x,.37,-1.05],[x,.11,-.89],[x,.055,-.65],[x,.059,1.17]],.040,wood);
    seam(f,[[x,.52,-1.17],[x,.62,-.94],[x,.63,-.68],[x,.49,-.53],[x,.40,-.26],[x,.40,1.11]],.030,wood);
    for(const z of [-.72,-.13,.52,.99]){
      f.rod([x,.08,z],[x,.42,z+.12],.027,wood);
      for(let j=0;j<3;j++)f.rod([x-.038,.402,z+.081+j*.031],[x+.038,.416,z+.081+j*.032],.009,rope);
    }
  }
  for(let j=0;j<8;j++)f.box(0,.402,-.64+j*.233,.56,.037,.093,wood);
  for(const x of [-.17,0,.17])f.box(x,.427,.13,.045,.031,1.85,0xb5946f);
}
function skis(f){
  for(const s of sides){
    const x=s*.122;
    f.slab([[x-.026,-.96],[x+.026,-.96],[x+.051,-.72],[x+.045,.95],[x+.034,1.07],[x-.034,1.07],[x-.046,.94],[x-.051,-.72]],.025,.028,wood);
    seam(f,[[x,.038,-.76],[x,.059,-.91],[x,.121,-1.041],[x,.156,-1.09]],.035,wood);
    f.box(x,.066,.05,.082,.026,.17,0x765c44);
    seam(f,[[x-.044,.065,.038],[x-.038,.106,-.013],[x+.038,.106,-.013],[x+.044,.065,.038]],.012,0x584638);
    const px=s*.21;f.rod([px,.057,-.88],[px,.076,.93],.011,wood);
    ring(f,px,.065,-.72,.057,.006,rope);f.rod([px,.076,.75],[px,.077,.96],.017,0x674f3d);
  }
}
function tent(f){
  const top=[0,1.82,0],skirt=0x8d8072;
  for(let i=0;i<4;i++){
    const corner=j=>[(j===0||j===3?-1:1)*.89,.069,(j%4<2?-1:1)*.89],a=corner(i),b=corner((i+1)%4);
    panel(f,[a,b,top],i%2?0x94897c:0x9e9384);
    seam(f,[a,top],.012,skirt);
    seam(f,[a,[a[0]*1.30,.034,a[2]*1.30]],.008,rope);
  }
  panel(f,[[-.49,.075,-.903],[.41,.075,-.903],[.007,1.33,-.26]],0x9d8668);
  seam(f,[[.11,.073,-.917],[.10,.68,-.62],[.006,1.32,-.277]],.012,rope);
  f.rod([0,1.78,0],[0,2.46,0],.017,wood);flag(f,0,2.27,.19,.28);
}
function float(f){
  const cy=.17,r=.158;
  f.egg(0,cy,0,2*r,2*r,2*r,0x628982);
  const point=(a,b)=>[r*1.007*Math.sin(b)*Math.cos(a),cy+r*1.007*Math.cos(b),r*1.007*Math.sin(b)*Math.sin(a)];
  for(let j=0;j<10;j++)for(const shift of [-1,1]){
    const points=[];for(let k=1;k<13;k++)points.push(point((j+k*shift*.34)*Math.PI/5,k*Math.PI/14));
    seam(f,points,.0038,rope);
  }
  for(const t of [.24,.75])ring(f,0,cy+Math.cos(t*Math.PI)*r,0,Math.sin(t*Math.PI)*r,.004,rope,true);
  seam(f,[[-.018,.315,0],[-.033,.366,0],[-.019,.398,0],[.019,.398,0],[.032,.368,0],[.016,.317,0]],.008,rope);
}
function beacon(f){
  for(const s of sides)for(const t of sides){
    f.rod([s*.82,.03,t*.82],[s*.56,1.38,t*.56],.062,"metal");
    f.rod([s*.82,.03,t*.82],[-s*.56,1.38,t*.56],.028,"metal");
  }
  // The photographed light at Rotskjæringsneset has a tapered white skirt above short exposed feet.
  for(const side of sides){
    panel(f,[[side*.86,.48,-.86],[side*.86,.48,.86],[side*.56,2.70,.56],[side*.56,2.70,-.56]],linen);
    panel(f,[[-.86,.48,side*.86],[.86,.48,side*.86],[.56,2.70,side*.56],[-.56,2.70,side*.56]],linen);
  }
  f.box(0,2.70,0,1.25,.07,1.25,"metal");
  f.rod([0,2.71,0],[0,3.22,0],.55,linen);f.rod([0,3.22,0],[0,3.57,0],.57,"glass");
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4;f.rod([.57*Math.sin(a),3.22,.57*Math.cos(a)],[.57*Math.sin(a),3.56,.57*Math.cos(a)],.030,"metal");
  }
  f.rod([0,3.55,0],[0,3.70,0],.83,red);f.rod([0,3.68,0],[0,4.09,0],.83,red,.13);
  f.rod([0,4.05,0],[0,4.30,0],.065,"metal",.027);
}
function lifebuoy(f){
  f.box(0,.055,0,.44,.095,.38,"metal");f.rod([0,.08,.081],[0,1.68,.081],.041,"metal");
  for(const s of sides)seam(f,[[0,1.42,.07],[s*.21,1.43,.03],[s*.22,1.36,-.082]],.027,"metal");
  ring(f,0,1.17,-.035,.29,.078,0xde7940);
  for(let j=0;j<4;j++){
    const a=j*Math.PI/2+.59;
    f.part(new TorusGeometry(.29,.081,9,7,.34).rotateZ(a),linen,0,1.17,-.035);
  }
  const pts=[];for(let j=0;j<=20;j++){const a=2*Math.PI*j/20,r=.365+.022*Math.cos(4*a);pts.push([r*Math.sin(a),1.17+r*Math.cos(a),-.034]);}seam(f,pts,.011,rope);
}
const props={slede,ski:skis,telt:tent,kavl:float,lykt:beacon,ring:lifebuoy};
export function build(f,row){
  if(row.category==="Gebäude")return buildings(f,row);
  if(row.category==="Figuren")return uniform(f,row.id);
  if(row.category==="Geräte und Systeme")return props[row.id](f);
  if(row.category==="Flugzeuge"||row.category==="Hubschrauber")return air(f,row);
  return vehicle(f,row);
}
