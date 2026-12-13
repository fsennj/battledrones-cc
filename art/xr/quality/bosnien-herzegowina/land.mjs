import {tracked as usTracked,wheeled as usWheeled} from "../usa/land.mjs";
import {tracked as bridge} from "../slowenien/land.mjs";
import {wheeled as transport} from "../kroatien/land.mjs";
import {cab,chassis,lamps} from "../bundeswehr/land.mjs";
import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";

const green=0x56644f,trim=0x3f4b42,ochre=0xb4a04e,sides=[-1,1];
export function tracked(f,row){
  if(row.id==="m113")return usTracked(f,row);
  if(row.id==="most")return bridge(f,{...row,id:"mt55"});
  running(f,3.46,6.48,.55,.35,6);
  panelBody(f,3.32,-2.95,3.95,.72,1.52,1.64,.82,.39,green);
  for(const s of sides){
    f.box(s*1.48,1.33,.50,.55,.12,6.57,trim);
    for(let j=0;j<4;j++)f.box(s*1.48,1.50,-1.69+j*.97,.49,.30,.91,green);
    f.egg(s*1.35,1.47,-2.52,.19,.18,.15,"white");
    for(let j=0;j<11;j++)f.box(s*.64,1.67,2.20+j*.126,.99,.052,.073,trim);
  }
  f.hull([[-1.61,.45,1.98,.37],[-1.07,1.19,2.01,.56],[-.30,1.43,2.08,.64],[.68,1.34,2.12,.57],[1.52,.93,2.15,.42],[1.86,.57,2.20,.30]],green,18);
  f.egg(0,2.03,-1.45,.99,.73,.68,trim);
  f.rod([0,2.04,-1.52],[0,2.11,-5.48],.132,green,.073);
  f.rod([0,2.08,-3.74],[0,2.09,-4.30],.151,trim,.134);
  f.egg(.52,2.74,.06,.96,.53,.95,green);f.rod([.52,2.93,.06],[.52,3.01,.06],.34,trim);
  for(let j=0;j<8;j++){
    const a=j*Math.PI/4;f.box(.52+.413*Math.sin(a),2.76,.06+.413*Math.cos(a),.132,.074,.048,"glass",0,a);
  }
  f.rod([-.56,2.58,.12],[-.56,2.70,.12],.30,trim);
  for(const s of sides)seam(f,[[s*1.0,2.20,.78],[s*1.32,2.39,1.08],[s*1.11,2.38,2.0],[s*.56,2.32,2.03]],.047,trim);
}

function service(f,{id,size:[w,l,h]}){
  const van=id==="deminbus",pickup=id==="vp",hum=id==="hmmwv";
  const ink=pickup?0x354b43:green,front=-l*.48,end=l*.47;
  const r=hum?.435:pickup?.37:.40,wind=front+(hum?1.32:pickup?1.18:van?.58:.32);
  const roof=van?h*.96:hum?h*.975:pickup?h*.92:h*.83,back=van?end:hum?-.08:pickup?.71:wind+1.48;
  chassis(f,w,l,r,[-.31,.31]);panelBody(f,w*.89,front,end,.65,.99,1.03,.15,.07,ink);
  if(wind>front+.29)panelBody(f,w*.85,front,wind+.16,.92,hum?1.18:1.10,hum?1.31:1.27,.11,.02,ink);
  cab(f,w*.87,wind,back,1.02,roof,hum?.42:pickup?.49:van?.59:.18,ink);
  if(van||pickup){
    for(const s of sides){
      const z0=wind+.65,z1=back-.13,middle=(z0+z1)/2;
      f.box(s*w*.45,roof-.43,middle,.035,.50,z1-z0,ink);
      const n=van?4:2,step=(z1-z0)/n;
      for(let j=0;j<n;j++)f.box(s*w*.459,roof-.43,z0+step*(j+.5),.031,.43,step-.095,"glass");
      f.box(s*w*.456,1.18,middle,.033,.12,z1-z0,van?0xd77538:0xd6d7c7);
    }
  }
  if(!van){
    const mid=(back+end)/2,d=end-back-.054;
    if(hum){
      f.box(0,1.02,mid,w*.86,.10,d,trim);
      for(const s of sides){f.box(s*w*.425,1.25,mid,.07,.42,d,ink);
        for(let j=0;j<3;j++)f.box(s*w*.444,1.25,back+d*(j+.48)/3,.065,.37,.09,trim);}
      f.box(0,1.24,end,w*.85,.41,.08,ink);
    }else{
      const top=pickup?roof-.065:h*.98,base=pickup?1.0:1.06;
      panelBody(f,w*.91,back+.06,end,base,top,top,.08,.07,ink);
      for(const s of sides){
        if(pickup)f.box(s*w*.457,top-.26,mid,.03,.31,d*.68,"glass");
        else {
          const x=s*w*.466,y=2.11,r=.31;
          f.rod([x,y,mid],[x+s*.019,y,mid],r,"white");
          f.box(x+s*.03,y,mid,.019,r*1.48,r*.48,"red");
          f.box(x+s*.03,y,mid,.021,r*.48,r*1.48,"red");
        }
        f.box(s*w*.213,(base+top)/2,end+.022,w*.39,top-base-.11,.05,trim);
        f.box(s*w*.213,(base+top)/2,end+.056,w*.365,top-base-.17,.032,ink);
      }
    }
  }
  f.box(0,.73,front-.03,w*.91,.15,.15,trim);f.box(0,1.01,front-.025,w*.57,.19,.08,trim);
  for(let j=-3;j<=3;j++)f.box(j*w*.071,1.01,front-.076,.034,.16,.025,ink);
  lamps(f,w,1.03,front-.067);
  if(van)for(const side of sides){
    const stripe=(z,y)=>[w*.24*side,y,z];
    const a=stripe(front+.12,1.112),b=stripe(wind+.10,1.269);
    panel(f,[[a[0]-.08,a[1],a[2]],[a[0]+.08,a[1],a[2]],[b[0]+.08,b[1],b[2]],[b[0]-.08,b[1],b[2]]],0xd77538);
  }
  if(pickup){
    const z=front-.19;
    seam(f,[[-w*.41,.77,z+.08],[-w*.38,1.21,z],[-w*.30,1.28,z],[w*.30,1.28,z],[w*.38,1.21,z],[w*.41,.77,z+.08]],.046,0x303934);
    for(const s of sides)f.rod([s*w*.23,.79,z],[s*w*.23,1.28,z],.034,0x303934);
  }
  if(hum)threeTone(f,new Set([ink,trim]),1.13);
  if(pickup||id==="rettung"){
    f.box(0,roof+.033,wind+.83,w*.61,.062,.20,trim);
    for(const s of sides)f.box(s*w*.225,roof+.108,wind+.83,w*.17,.10,.18,0x467ca9);
  }
}
function tipper(f,[w,l]){
  chassis(f,w,l,.51,[-.31,.19,.35]);cab(f,w*.89,-l*.48,-l*.19,1.06,2.85,.24,green);
  lamps(f,w,1.20,-l*.485);const start=-l*.14,end=l*.48,z=(end+start)/2;
  f.box(0,1.34,z,w*.9,.21,end-start,trim);
  for(const s of sides){
    f.box(s*w*.445,1.83,z,.103,.96,end-start,green);
    for(let j=0;j<6;j++)f.box(s*w*.468,1.83,start+.19+j*(end-start-.39)/5,.065,.96,.076,trim);
    f.box(0,1.83,s===1?end:start,w*.91,.93,.13,green);
  }
  f.box(0,2.38,start,w*.96,.085,.88,green);
}
function loader(f,[w]){
  chassis(f,w,5,.65,[-.29,.32]);
  panelBody(f,w*.80,.51,2.64,.76,1.67,1.45,.12,.22,ochre);
  cab(f,1.50,-.58,1.04,1.28,3.07,.17,ochre);
  for(const s of sides){
    const x=s*.79;
    for(let j=0;j<6;j++)f.box(s*1.035,1.29,1.27+j*.17,.036,.39,.067,trim);
    seam(f,[[x,1.54,.08],[x,1.61,-1.32],[x,.61,-2.63]],.138,ochre);
    f.rod([x,.77,-.32],[x,1.33,-1.53],.091,trim,.061);
    f.rod([x,.19,-3.48],[x,.68,-2.62],.066,trim);
  }
  f.box(0,.22,-3.05,w*.99,.14,1.03,ochre);f.box(0,.52,-2.61,w*.99,.72,.16,ochre,-.22);
  for(const s of sides)f.box(s*w*.478,.43,-3.02,.09,.43,.88,ochre,-.30);
}
export function wheeled(f,row){
  if(row.id==="humsan")return usWheeled(f,{...row,id:"ambulance"});
  if(["pritsche","wasser"].includes(row.id))return transport(f,{...row,id:row.id==="wasser"?"cisterna":"teretni"});
  if(row.id==="kipper")return tipper(f,row.size);
  if(row.id==="lader")return loader(f,row.size);
  service(f,row);
}
