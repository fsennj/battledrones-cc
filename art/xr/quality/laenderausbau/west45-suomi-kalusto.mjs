import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
import {chassis} from "../bundeswehr/land.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {wheel,blades} from "../bundesheer/luftfahrt.mjs";
import {dutchTint} from "./west45-nl-lucht.mjs";
const sides=[-1,1],olive=0x727653,dark=0x414747,white=0xd9d8c9,blue=0x4b7391,orange=0xcc733d,glass=0x566d79;
export function vinka(f,{size:[w,l,h]}){
 const cy=h*.464;
 f.hull([[-.482,.032,.91,.05],[-.449,.249,.974,.235],[-.351,.435,1,.315],[-.216,.512,1,.376],[-.061,.612,1,.409],[.076,.59,.96,.405],[.28,.315,.96,.266],[.469,.076,1,.109]].map(([z,rx,y,ry])=>[z*l,rx,cy*y,ry]),olive,20);
 const windY=cy+.31,z=-l*.013;f.egg(0,windY,z,1.194,.766,1.731,glass);
 for(const j of [-.72,-.29,.22,.69]){const q=Math.sqrt(1-(j/.876)**2),points=[];for(let k=0;k<=12;k++){const a=Math.PI*k/12;points.push([.609*q*Math.cos(a),windY+.394*q*Math.sin(a),z+j]);}seam(f,points,.023,olive);}
 for(const s of sides){const wing=[[.038,-.113],[.473,-.081],[.499,-.049],[.479,.122],[.075,.143]].map(([x,q])=>[s*w*x,q*l]);f.slab(wing,cy-.228,.083,olive);
  f.slab([[.364,-.090],[.473,-.081],[.499,-.049],[.479,.122],[.37,.13]].map(([x,q])=>[s*w*x,q*l]),cy-.143,.011,orange);
  f.slab([[0,.332],[.214,.354],[.207,.427],[0,.443]].map(([x,q])=>[s*w*x,l*q]),cy+.102,.049,olive);
  const blade=[[s*.047,cy+.061,l*.294],[s*.053,h*.956,l*.362],[s*.053,h*.991,l*.432],[s*.047,cy+.049,l*.449]];panel(f,blade,orange);
  const x=s*.632;f.rod([s*.453,cy-.34,.09*l],[x,.179,.102*l],.038,white);wheel(f,x,.170,.103*l,.16);
  f.box(s*.422,cy*.969,-l*.33,.053,.22,l*.166,orange);
  for(const [a,ink] of [[.142,blue],[.101,white],[.066,blue]])f.rod([s*.465,cy+.081,.126*l],[s*(.483+(.142-a)*.11),cy+.081,.126*l],a,ink);}
 f.rod([0,cy-.178,-l*.322],[0,.151,-l*.309],.033,white);wheel(f,0,.146,-l*.309,.136);
 blades(f,0,cy,-l*.465,h*.33,2,"prop",dark);f.rod([0,cy,-l*.458],[0,cy,-l*.496],.155,white,.032);
}
export function masi(f,{size:[w,l,h]}){
 chassis(f,w,l,h*.187,[-.316,.319]);const grey=0x70705d;
 panelBody(f,w*.882,-l*.451,-l*.106,h*.296,h*.814,h*.828,l*.045,.05,grey);
 f.box(0,h*.838,-l*.265,w*.908,.088,l*.304,grey);
 for(const s of sides){const p=[[s*.029*w,h*.798,-l*.408],[s*.357*w,h*.798,-l*.408],[s*.361*w,h*.577,-l*.432],[s*.028*w,h*.577,-l*.432]];
  panel(f,p,glass);seam(f,[...p,p[0]],.025,dark);f.box(s*w*.442,h*.69,-l*.242,.04,h*.184,l*.181,glass);
  f.rod([s*w*.41,h*.761,-l*.341],[s*w*.507,h*.732,-l*.348],.023,dark);f.box(s*w*.500,h*.712,-l*.346,.048,.127,.065,dark);
  f.box(s*w*.432,h*.448,l*.192,.12,h*.192,l*.572,grey);f.box(s*w*.353,h*.399,-l*.455,.225,.145,.064,white);}
 f.box(0,h*.482,-l*.454,w*.537,h*.165,.068,dark);for(let i=0;i<5;i++)f.box(0,h*(.425+i*.027),-l*.46,w*.535,.035,.038,grey);
 f.box(0,h*.391,l*.19,w*.86,.128,l*.588,grey);
 const z0=-l*.097,z1=l*.486;
 const ring=z=>[[-w*.438,h*.523,z],[-w*.438,h*.728,z],[-w*.374,h*.891,z],[-w*.203,h*.953,z],[w*.201,h*.953,z],[w*.374,h*.891,z],[w*.438,h*.728,z],[w*.438,h*.523,z]];
 const a=ring(z0),b=ring(z1);for(let j=0;j<a.length-1;j++)panel(f,[a[j],b[j],b[j+1],a[j+1]],0x79796a);panel(f,b,0x707366);
 for(const s of sides)for(let j=0;j<6;j++)seam(f,[[s*w*.439,h*.684,l*(-.069+j*.102)],[s*w*.435,h*.533,l*(-.064+j*.102)],[s*w*.419,h*.495,l*(-.063+j*.102)]],.014,dark);
}
export function fieldCrew(f,{id,size:[w,l,h]}){
 if(id==="forstwart"){dutchTint(f,{[0x65746d]:0xc77541,[0x55604c]:0xc77541,[0x3d483e]:0x555950});for(const s of sides)f.box(s*.1,1.2,-.155,.034,.31,.025,0xc6c285);}
 if(id==="rettungsdienst"){
   dutchTint(f,{[0x447e93]:0xb3a47f,[0x354857]:0xac9f7e,[0xb7c1bb]:0xd9d49a});
   // The Yle portrait shows a long orange rescue aid carried by the medic on the left.
   // Replace the narrow handheld bag belonging to the reusable first-aid figure.
   f.parts=f.parts.filter(part=>{
     part.computeBoundingBox();
     const {min,max}=part.boundingBox;
     return !(min.x>.18 && max.x<.427 && min.y>.54 && max.y<.945 && max.z<.012);
   });
   for(const s of sides){
     const x=s*.118,z=s*.033;
     const xx=.297+s*.059;
     f.rod([xx,.476,-.092],[xx,.888,-.092],.017,0xd38736);
     f.rod([xx,.895,-.092],[.297,.935,-.092],.017,0xd38736);
     f.egg(x,.492,z-.081,.16,.245,.097,0x444645);
     f.rod([x,.196,z],[x,.367,z-.010],.092,0xced355,.098);
     f.rod([x,.242,z],[x,.277,z-.006],.096,0xd3d4c3,.099);
     seam(f,[[s*.21,1.203,-.039],[s*.261,1.20,-.075],[s*.318,1.192,-.043]],.013,0xd7d665);
   }
 }
 if(id==="crew")dutchTint(f,{[0xe0ad45]:0xbdd343,[0xc89543]:0xbdd343,[0xd2b353]:0xbdd343});
 if(id==="pelastuslaitos")dutchTint(f,{[0x354857]:0x404645,[0xd1b967]:0xd4d34f});
 if(id==="skisoldat"){for(const s of sides){f.rod([s*.127,.147,-.09],[s*.123,.254,-.075],.088,dark);f.box(s*.169,1.21,-.102,.129,.186,.083,dark);}}
 if(id==="learjet-35a"){dutchTint(f,{[0xe3e4dc]:0x777d59});for(const s of sides){f.egg(s*.638,h*.384,-l*.324,.14,.79,l*.179,0x676d5b);
  f.egg(s*w*.443,h*.342,l*.14,.292,.35,l*.194,olive);}}
 if(id==="saab-35-draken"){dutchTint(f,{[0x8a979a]:0x646e53});f.hull([[-l*.497,.021,h*.400,.018],[-l*.432,w*.034,h*.398,h*.063],[-l*.374,w*.055,h*.398,h*.093]],dark,16);}
 if(id==="vl-viima"){for(let k=0;k<7;k++){const a=Math.PI*2*k/7;f.rod([.201*Math.cos(a),h*.48+.201*Math.sin(a),-l*.422],[.335*Math.cos(a),h*.48+.335*Math.sin(a),-l*.422],.082,ironColour);}for(const s of sides){f.slab([[s*w*.354,-l*.15],[s*w*.497,-l*.137],[s*w*.494,l*.031],[s*w*.354,l*.041]],h*.766,.018,0xb8a461);}}
 if(id==="bandvagn-206"){for(const s of sides)for(const z of [-.28,.27])f.box(s*w*.503,h*.373,l*z,.038,h*.216,l*.146,0x545d4b);}
}
const ironColour=0x434849;
