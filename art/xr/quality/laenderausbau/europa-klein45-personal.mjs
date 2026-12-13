import {person} from "../liechtenstein/figuren.mjs";
import {build as ceremonial} from "./nordatlantik-kleinstaaten.mjs";
import {sides,dark,wood,light,metal,ring,tint} from "./europa-klein45-form.mjs";
const styles={skier:"skiretter",climber:"bergretter",explorer:"bergretter",medic:"samariterin",diver:"atemschutz",geologist:"bergretter",sailor:"flugretter",flagger:"gemeindeschutz"};
export function personnel(f,r,c){
  const k=r.form;
  if(["swiss-band","standard"].includes(k)&&r.country==="VA")ceremonial(f,{id:"gala",country:"VA",category:"Figuren"});
  else{
    const style=r.id==="marshaller"&&r.country==="MT"?"logistik":styles[k]||"logistik";
    person(f,{id:style});
    // Only the depot worker carries a crate in the base figure. These figures
    // hold their own tools, so omit the crate and its two retaining lips.
    if(style==="logistik")f.parts.splice(-3);
    if(k==="trumpeter"||r.id==="ara"||r.id==="marshaller"&&r.country==="MT")f.parts=f.parts.filter(part=>{
      part.computeBoundingBox();
      const {min,max}=part.boundingBox,x=(min.x+max.x)/2,y=(min.y+max.y)/2;
      return !(Math.abs(x)>.17&&y>.97&&y<1.4);
    });
    tint(f,[0x54808a,0xbc403d,0xd9d350,0x447e93,0xda8242,0x354857],c);
  }
  if(r.id==="marshaller"&&r.country==="MT"){
    const yellow=0xc4bc4f,darkCloth=0x495563;
    f.box(0,1.18,-.099,.38,.39,.12,yellow);
    f.box(0,1.18,.11,.38,.39,.102,yellow);
    for(const s of sides){
      const elbow=[s*.242,1.12,-.03],hand=[s*.279,.982,-.159];
      f.rod([s*.204,1.341,-.005],elbow,.079,darkCloth,.064);
      f.rod(elbow,hand,.065,darkCloth,.044);f.egg(...hand,.099,.103,.093,"skin");
      f.rod([s*.28,.985,-.16],[s*.31,.86,-.178],.022,dark);f.rod([s*.31,.86,-.178],[s*.392,.53,-.211],.029,0xee843f);
      f.rod([s*.119,1.014,-.169],[s*.124,1.34,-.164],.012,light);
      f.egg(s*.131,1.592,0,.071,.136,.108,darkCloth);
    }
    f.box(0,1.077,-.171,.37,.026,.016,light);return;
  }
  if(["standard","flagger"].includes(k)){
    const gala=r.id==="bandiera"||k==="standard",x=.32,top=gala?2.32:1.42;
    f.rod([x,.29,-.16],[x,top,-.16],.016,wood);
    for(let j=0;j<4;j++)f.box(x+.064+j*.125,top-.17,-.17-.021*Math.sin(j),.13,.33,.015,j===2?light:c,0,.1*Math.sin(j));
  }else if(k==="smith"||k==="mechanic"){
    if(k==="smith"){f.box(0,1.035,-.17,.39,.58,.04,wood);f.rod([.22,.98,-.21],[.40,1.2,-.22],.021,wood);f.box(.4,1.21,-.22,.14,.065,.085,metal);}
    else{f.box(.24,1.02,-.27,.30,.19,.135,metal);f.box(.24,1.143,-.27,.13,.031,.042,dark);}
  }else if(k==="fisher"||k==="rower"){
    f.egg(0,1.713,0,.32,.14,.33,c);f.rod([0,1.665,0],[0,1.685,0],.189,c);
    if(k==="rower"){
      f.rod([-.52,.42,-.24],[.55,1.43,-.24],.024,wood);f.box(-.48,.48,-.24,.117,.39,.044,wood,0,0,-.77);
      if(r.id==="ara")for(const s of sides){
        const x=s*.19,y=.42+(x+.52)*1.01/1.07,elbow=[s*.27,1.14,-.086];
        f.rod([s*.197,1.34,0],elbow,.081,c,.069);f.rod(elbow,[x,y,-.24],.066,c,.046);
        f.egg(x,y,-.238,.101,.104,.093,"skin");
      }
    }
    else{for(let j=0;j<3;j++)ring(f,.32,1.025,-.21+j*.021,.115,.013,wood);}
  }else if(k==="geologist"||k==="curator"){
    f.box(-.24,1.10,-.29,.21,.038,.25,k==="curator"?light:wood,-.21);
    f.rod([.23,1.04,-.23],[.36,1.21,-.28],.013,wood);
    if(k==="geologist"){f.box(.35,1.22,-.28,.13,.041,.047,metal);f.egg(0,1.715,.01,.32,.19,.32,light);}
  }else if(k==="explorer"||k==="climber"){
    for(let j=0;j<4;j++)ring(f,.19,1.02,-.15-j*.019,.114,.009,0xbb9147);
    f.rod([.3,1.07,-.18],[.38,.07,-.34],.013,metal);
  }else if(k==="diver"){
    f.egg(0,1.62,-.145,.245,.102,.069,dark);f.egg(0,1.626,-.177,.188,.061,.041,"glass");
    for(const s of sides){f.rod([s*.11,.94,.21],[s*.11,1.34,.21],.083,0xe1b654);
      f.box(s*.12,.061,-.17,.147,.049,.40,dark);}
  }else if(k==="cyclist"||k==="pilot"){
    if(r.id==="flugmadur"){
      const navy=0x343e51,brass=0xceac5a;
      f.egg(0,1.715,.003,.310,.14,.30,navy);f.egg(0,1.672,-.082,.265,.03,.238,dark);
      f.box(0,1.687,-.138,.132,.026,.035,brass);
      f.box(0,1.328,-.129,.096,.176,.035,light);
      f.rod([0,1.38,-.151],[0,1.235,-.157],.018,navy);
      for(const s of sides)for(let j=0;j<3;j++)f.box(s*.234,1.052+j*.026,-.089,.118,.014,.112,brass);
      f.box(-.10,1.261,-.141,.085,.018,.024,brass);
      return;
    }
    f.egg(0,1.69,0,.309,.194,.32,k==="cyclist"?c:dark);f.egg(0,1.63,-.133,.235,.08,.054,"glass");
    if(k==="pilot")for(const s of sides)f.egg(s*.139,1.59,.005,.069,.13,.123,dark);
    else{
      for(const s of sides){
        f.egg(s*.123,1.589,-.016,.082,.157,.165,c);
        f.rod([s*.137,1.587,-.048],[s*.105,1.492,-.184],.030,c);
      }
      f.rod([-.11,1.492,-.184],[.11,1.492,-.184],.033,c);
      f.egg(0,1.689,-.117,.290,.049,.263,c);
    }
  }else if(k==="trumpeter"||k==="swiss-band"){
    if(k==="trumpeter"){
      const brass=0xc7a959;
      // The bell points forward from the lips. Both hands meet the valves.
      f.rod([0,1.536,-.131],[.034,1.517,-.49],.013,brass,.029);
      f.rod([.034,1.517,-.49],[.036,1.52,-.59],.029,brass,.082);
      ring(f,.034,1.46,-.34,.069,.010,brass,"x");
      for(const s of sides){
        f.rod([s*.205,1.32,0],[s*.24,1.139,-.135],.071,0x343e51,.065);
        f.rod([s*.24,1.14,-.135],[s*.057,1.461,-.322],.063,0x343e51,.039);
        f.egg(s*.051,1.466,-.331,.094,.101,.077,light);
      }
      f.rod([-.155,1.36,-.13],[.15,.989,-.17],.020,light);f.box(0,.983,-.018,.36,.044,.28,light);
      f.rod([0,1.681,0],[0,1.75,0],.137,0x333c48,.146);
    }else f.rod([-.15,1.51,-.213],[.26,1.51,-.252],.014,wood);
  }else if(k==="gardener"){f.rod([.31,.15,-.29],[.22,1.26,-.23],.016,wood);f.box(.31,.13,-.29,.137,.23,.025,metal);}
  else if(k==="usher"){f.box(-.125,1.27,-.146,.09,.045,.016,light);}
  else if(k==="sailor"){for(const s of sides)f.egg(s*.116,1.22,-.15,.12,.32,.10,0xd4973b);}
}

