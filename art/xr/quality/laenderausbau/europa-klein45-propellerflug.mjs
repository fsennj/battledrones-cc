import {blades,fin} from "../bundesheer/luftfahrt.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {sides,glass,metal,light,dark} from "./europa-klein45-form.mjs";

function insignia(f,s,x,y,z,r){
  for(const [i,ink] of [0xd1b759,0x304962,light,0x984d41].entries()){
    const rr=r*(1-i*.22);
    f.rod([s*(x+.008*i),y,z],[s*(x+.008*i+.012),y,z],rr,ink);
  }
}
export function fighter(f,row){
  const [w,l,h]=row.size,spit=row.form==="warbird",c=spit?0xc4a477:0x907c58,sideColour=0x806a55;
  const y=h*.42,r=w*.048;
  f.hull([[-l*.445,r*.61,y+.09,r*.64],[-l*.364,r*.84,y+.095,r*.94],[-l*.169,r,y+.085,r*1.07],[-l*.015,r*.98,y+.04,r*1.07],[l*.18,r*.69,y+.07,r*.8],[l*.405,r*.23,y+.16,r*.34],[l*.49,r*.10,y+.27,r*.18]],c,16);
  const canopy=-l*.042;
  f.egg(0,y+r*.84,canopy,r*1.48,r*1.13,l*.204,glass);
  for(const z of [-.30,.13,.34]){
    const rad=r*(Math.abs(z)>.25?.61:.72);
    for(let j=0;j<8;j++){const a=j*Math.PI/8,b=(j+1)*Math.PI/8;
      f.rod([rad*Math.cos(a),y+r*.88+rad*.72*Math.sin(a),canopy+z*l*.205],[rad*Math.cos(b),y+r*.88+rad*.72*Math.sin(b),canopy+z*l*.205],.019,c);}
  }
  const wingY=y-r*.37;
  for(const s of sides){
    const wing=spit?[[0,-.20],[.21,-.20],[.36,-.163],[.45,-.112],[.50,-.024],[.489,.032],[.40,.086],[.23,.134],[0,.143]]:[[0,-.19],[.20,-.186],[.471,-.073],[.50,-.018],[.48,.05],[.19,.13],[0,.14]];
    f.slab(wing.map(([x,z])=>[s*w*x,z*l]),wingY,.105,c);
    const z=l*.025;
    for(const [j,ink] of [0x314459,0xa65a49].entries())f.rod([s*w*.345,wingY+.107+j*.010,z],[s*w*.345,wingY+.117+j*.010,z],w*(j?.027:.079),ink);
    f.slab([[0,l*.34],[s*w*.105,l*.334],[s*w*.173,l*.367],[s*w*.166,l*.423],[s*w*.06,l*.455],[0,l*.452]],y+.22,.075,c);
    for(let j=0;j<6;j++)f.box(s*r*.889,y+.22,-l*.341+j*.123,.095,.094,.084,metal);
    insignia(f,s,r*.725,y+.09,l*.17,r*.69);
    const wheelX=s*w*(spit?.086:.145);
    f.rod([s*w*.13,wingY,-l*.085],[wheelX,.405,-l*.13],.069,metal);
    f.wheel(wheelX,.36,-l*.134,.36,.132);
    f.box(s*w*.142,wingY-.073,l*.020,.42,.19,.8,sideColour);
  }
  fin(f,.022,y+.21,l*.31,l*.18,h*.43,c);
  f.wheel(0,.134,l*.378,.133,.069);
  blades(f,0,y+.10,-l*.453,w*.148,spit?4:3,"prop",dark);
  f.hull([[-l*.50,.037,y+.1,.037],[-l*.475,r*.56,y+.1,r*.56],[-l*.449,r*.65,y+.1,r*.65]],c,12);
}
export function firefighting(f,row){
  const [w,l,h]=row.size,c=0xddb438,y=h*.47,b=w*.039;
  f.hull([[-l*.46,b*.46,y,.44],[-l*.36,b*.75,y,.50],[-l*.20,b,y,.66],[l*.09,b*.96,y+.12,.71],[l*.23,b*.58,y+.20,.43],[l*.45,b*.16,y+.39,.17]],c,12);
  f.egg(0,y+.65,l*.037,b*1.6,.95,l*.19,glass);
  f.box(0,y+.58,-l*.148,b*1.53,.23,l*.186,c);
  for(const s of sides){
    f.slab([[0,-l*.13],[s*w*.43,-l*.121],[s*w*.50,-l*.083],[s*w*.495,l*.038],[s*w*.29,l*.078],[0,l*.118]],y-.43,.14,c);
    f.slab([[s*w*.278,-l*.115],[s*w*.39,-l*.111],[s*w*.43,-l*.088],[s*w*.30,-l*.079]],y-.281,.013,0x385880);
    f.slab([[0,l*.32],[s*w*.16,l*.35],[s*w*.161,l*.42],[0,l*.423]],y+.33,.09,c);
    panel(f,[[s*b*.883,y,-l*.21],[s*b*.885,y+.14,-l*.21],[s*b*.68,y+.35,l*.14],[s*b*.67,y+.21,l*.14]],0x3e526b);
    f.rod([s*b*.74,y-.26,-l*.12],[s*w*.091,.47,-l*.15],.086,metal);f.wheel(s*w*.092,.42,-l*.15,.42,.19);
  }
  fin(f,.015,y+.32,l*.25,l*.217,h*.48,c,.29);
  for(const side of sides){
    const x=side*.102,z=l*.25,base=y+.32;
    panel(f,[[x,base+.03,z+.02],[x,base+h*.37,z+l*.052],[x,base+h*.30,z+l*.15],[x,base+.03,z+l*.209]],0x3d577d);
    const cx=side*b*.38;f.rod([cx,y+.72,-l*.044],[cx,y+1.06,l*.012],.034,c);f.rod([cx,y+1.08,l*.012],[cx,y+.97,l*.093],.033,c);
  }
  f.rod([0,y+.06,l*.39],[0,.17,l*.419],.049,metal);
  f.wheel(0,.17,l*.419,.17,.095);
  blades(f,0,y,-l*.469,w*.079,5,"prop",dark);
  f.egg(0,y,-l*.48,.44,.44,.55,0x757b79);
}

