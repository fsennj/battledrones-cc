import {figure} from "../bundesheer/gebaeude-figuren.mjs";
import {threeTone} from "../bundeswehr/flecktarn.mjs";
import {seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1];
export function catalogueFigure(f,{id}){
  const infantry=id==="pesak",jump=id==="vysadkar",pilot=id==="pilot",mechanic=id==="technik";
  figure(f,{family:pilot?"pilot":"militia",headwear:infantry||jump?"standard":"bare",fieldEquipment:infantry,suitColour:mechanic?0x374447:pilot?0x50583f:0x586049});
  if(infantry||jump){
    const cover=jump?0x565849:0x767a59;
    f.egg(0,1.678,.01,.318,.239,.321,cover);
    if(infantry){
      for(let k=0;k<13;k++){const a=k*2.40,x=Math.sin(a)*.135,z=Math.cos(a)*.134;
        f.egg(x,1.68+.041*Math.sin(k*2.5),z,.10,.060,.074,k%3===0?0x777957:0x686b4d);}
      f.egg(0,1.24,.217,.378,.461,.266,0x52584a);
    }else{
      f.egg(0,1.225,.233,.40,.465,.270,0x746c50);
      for(const s of sides){seam(f,[[s*.152,1.00,.30],[s*.18,1.235,.333],[s*.143,1.421,.181],[s*.135,1.43,.025],[s*.157,1.30,-.128],[s*.087,1.05,-.171]],.020,0xb49d6d);
        seam(f,[[s*.152,1.390,.26],[-s*.133,1.070,.328]],.019,0xa28f64);}
    }
  }else{
    f.egg(0,1.676,.016,.234,.133,.246,0x54483d);
    if(mechanic){
      f.parts=f.parts.filter(p=>!["armL","armR"].includes(p.userData.joint));
      for(const s of sides){
        f.rod([s*.219,1.365,.012],[s*.274,1.223,-.021],.103,0x6d8371,.084);
        f.rod([s*.273,1.225,-.023],[s*.303,1.09,-.05],.078,"skin",.065);
        f.rod([s*.303,1.09,-.05],[s*.221,1.047,-.194],.062,"skin",.052);
        f.egg(s*.211,1.04,-.19,.11,.105,.118,0x313b3c);
        seam(f,[[s*.18,1.14,-.145],[s*.141,1.374,-.11],[s*.124,1.413,.018],[s*.143,1.16,.14]],.027,0x38464a);}
      f.box(0,1.182,-.14,.265,.25,.036,0x39474a);
    }else if(pilot){
      f.egg(.264,1.297,-.003,.050,.098,.084,0x48566a);
      for(const s of sides){f.box(s*.123,1.277,-.138,.124,.060,.021,0x454e48);
        f.box(s*.123,1.285,-.151,.089,.010,.009,0xb8c0ae);}
    }else{
      f.egg(0,1.516,-.082,.174,.085,.103,0x605044);
      f.box(-.229,.994,.015,.135,.207,.183,0x827559);
      f.box(-.229,1.061,-.084,.139,.052,.020,0x675e47);
      for(const s of sides){f.egg(s*.266,.986,-.105,.109,.128,.117,0x647971);f.rod([s*.12,1.42,.10],[s*.16,1.10,-.161],.019,0x64624d);}
    }
  }
  if(!pilot&&!mechanic)threeTone(f,new Set([0x586049]),14);
}

