import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
const signs=[-1,1],charcoal=0x42474a;
export function winterSailor(f){
 figure(f,{family:"pilot",headwear:"bare"});f.parts=f.parts.filter(p=>p.userData.joint!=="torso");
 dutchTint(f,{[0x55604c]:charcoal,[0x3d483e]:charcoal});f.hull([[.594,.218,.018,.168],[.90,.192,0,.151],[1.26,.238,0,.157],[1.39,.168,0,.119]],charcoal,16);f.parts.at(-1).rotateX(-Math.PI/2);
 f.egg(0,1.69,.013,.306,.144,.275,0x373e41);
 for(const a of signs){f.box(a*.071,1.32,-.122,.103,.157,.044,0x353c3e,-.09,0,a*.24);for(let j=0;j<5;j++)f.egg(a*.079,.825+j*.102,-.151,.028,.028,.022,0xb7b4a5);}
}
export function portablePump(f,{size:[w,l,h]}) {
  const red=0xad423d,maroon=0x913734,metal=0xa5aaa0,tyre=0x383c3c;
  const axle=.12*l,cy=.295*h,r=.287*h;
  f.box(0,.37*h,0,w*.72,.103,l*.799,red);
  for(const s of signs){
    const x=s*w*.413;
    f.rod([x-.087,cy,axle],[x+.087,cy,axle],r,tyre);
    f.rod([x,cy,axle],[x+s*.094,cy,axle],r*.72,red);
    f.rod([x+s*.092,cy,axle],[x+s*.115,cy,axle],r*.31,maroon);
    for(let i=0;i<14;i++){
      const a=i*Math.PI/14,b=(i+1)*Math.PI/14;
      const edge=(dx,t)=>[x+dx,cy+(r+.043)*Math.sin(t),axle+(r+.043)*Math.cos(t)];
      panel(f,[edge(-.11,a),edge(-.11,b),edge(.11,b),edge(.11,a)],red);
    }
    const xx=s*w*.300,y=.629*h;
    f.rod([xx,y,-.379*l],[xx,y,.422*l],.066,0x777d76);
    for(let i=0;i<36;i++){
      const z=l*(-.368+i*.0221);f.rod([xx,y,z],[xx,y,z+.014],.070,metal);
    }
    for(const z of [-.36,.391]) f.rod([xx,y,z*l],[xx,y,(z+.022)*l],.09,0xb8b7a3);
    f.rod([s*w*.264,.37*h,-.265*l],[0,.27*h,-.49*l],.031,steel);
  }
  f.egg(0,.593*h,-.319*l,w*.40,h*.38,l*.196,red);
  f.rod([-.216,.607*h,-.382*l],[.216,.607*h,-.382*l],.088,red);
  for(const s of signs){
    const x=s*.149;
    f.rod([x,.605*h,-.356*l],[x,.752*h,-.399*l],.067,red);
    f.rod([x,.749*h,-.399*l],[x,.82*h,-.423*l],.080,metal);
    seam(f,[[x,.837*h,-.409*l],[x,.89*h,-.417*l],[x,.9*h,-.34*l]],.018,red);
  }
  f.egg(0,.539*h,.153*l,.40,.39,.68,maroon);
  f.box(0,.708*h,.175*l,.42,.217,.59,red);
  f.rod([0,.81*h,.19*l],[0,.95*h,.19*l],.074,metal);
  f.egg(0,.964*h,.19*l,.216,.063,.20,red);
}
const steel=0x596460;
