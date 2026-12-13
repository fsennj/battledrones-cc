import {specificEquipment} from "./europa-klein45-werkstattprofile.mjs";
import {sides,metal,light,wood,dark,ring,wheels} from "./europa-klein45-form.mjs";

export function equipment(f,r,c){
  if(specificEquipment[r.id])return specificEquipment[r.id](f,r,c);
  const k=r.form;
  if(["wheelset","waterwheel","millstone","winch","turbine"].includes(k)){
    if(k==="millstone"){for(let j=0;j<2;j++){f.rod([0,j*.48,0],[0,.46+j*.48,0],1.1,c);ring(f,0,.47+j*.48,0,.24,.065,dark,"y");}return;}
    const spoked=k==="waterwheel"||k==="wheelset",width=k==="waterwheel"?.64:.98,rad=1.05;
    for(const s of sides){
      if(spoked){ring(f,s*width,rad,0,rad,.13,c,"x");for(let j=0;j<10;j++){
        const a=j*Math.PI/10;f.rod([s*width,rad-rad*.94*Math.sin(a),-rad*.94*Math.cos(a)],[s*width,rad+rad*.94*Math.sin(a),rad*.94*Math.cos(a)],k==="waterwheel"?.055:.031,c);}}
      else{f.rod([s*width,rad,0],[s*(width+.11),rad,0],rad*.97,c);
        f.box(s*(width+.12),.5,0,.15,.97,1.45,c);}
    }
    f.rod([-width*1.13,rad,0],[width*1.13,rad,0],spoked?.15:.67,spoked?c:metal);
    if(k==="waterwheel")for(let j=0;j<18;j++){const a=j*Math.PI/9;f.box(0,rad+rad*Math.sin(a),rad*Math.cos(a),2*width+.07,.21,.10,wood,-a);}
    if(!spoked)for(let j=-4;j<=4;j++)ring(f,j*.18,rad,0,.70,.052,k==="winch"?wood:metal,"x");return;
  }
  if(k==="lift-tower"||k==="ski-rack"||k==="net"||k==="racks"){
    if(k==="lift-tower"){
      f.box(0,.14,0,.96,.28,1.1,metal);f.rod([0,.21,0],[0,3.9,0],.28,c,.17);f.box(0,3.85,0,3.6,.27,.48,c);
      for(const s of sides){for(let j=-2;j<=2;j++){f.rod([s*1.48,3.88,j*.32],[s*1.67,3.88,j*.32],.17,dark);}
        f.rod([s*1.58,3.95,-.89],[s*1.58,3.95,.89],.06,metal);}return;
    }
    for(const s of sides){f.rod([s*1.16,0,0],[s*1.16,1.66,0],.059,c);f.box(s*1.16,.07,0,.3,.13,.81,c);}
    for(const y of [.33,1.24,1.63])f.rod([-1.16,y,0],[1.16,y,0],.046,c);
    if(k==="net"){for(let j=-7;j<=7;j++)f.rod([j*.147,.36,0],[j*.147,1.62,0],.012,wood);for(let j=1;j<=6;j++)f.box(0,.32+j*.189,0,2.15,.019,.019,wood);}
    if(k==="ski-rack"){for(let j=-3;j<=3;j++)f.box(j*.29,1.12,-.18,.118,2.2,.066,j%2?0xb45140:0x557b80,.16,0,.07);}
    if(k==="racks"){for(let j=-2;j<=2;j++){f.rod([j*.41,.13,0],[j*.41,1.4,0],.15,c);f.egg(j*.41,1.4,0,.3,.21,.3,c);f.box(j*.41,1.55,0,.11,.14,.11,metal);f.rod([j*.41-.11,1.56,0],[j*.41+.075,1.56,0],.033,metal);f.egg(j*.41-.11,1.56,0,.097,.105,.10,dark);for(const yy of [.34,1.10])ring(f,j*.41,yy,0,.15,.022,dark,"y");}}return;
  }
  if(k==="lifering"){f.box(0,.075,0,.8,.15,.66,metal);f.rod([0,.10,0],[0,1.81,0],.064,metal);
    ring(f,0,1.34,-.101,.5,.106,c);
    for(const j of [0,1,2,3]){const a=j*Math.PI/2;f.box(.5*Math.sin(a),1.34+.5*Math.cos(a),-.1,.143,.235,.22,light,0,0,-a);}return;}
  if(k==="barrel"||k==="amphora"||k==="creel"){
    if(k==="creel"){for(let z=-3;z<=3;z++){const d=z*.25;for(let j=0;j<8;j++){
      const a=j*Math.PI/8,b=(j+1)*Math.PI/8;f.rod([.62*Math.cos(a),.76*Math.sin(a),d],[.62*Math.cos(b),.76*Math.sin(b),d],.031,c);}}
      for(let j=0;j<=8;j++){const a=j*Math.PI/8;f.rod([.62*Math.cos(a),.76*Math.sin(a),-.75],[.62*Math.cos(a),.76*Math.sin(a),.75],.028,c);}return;}
    const amph=k==="amphora"||r.id==="pithari";
    for(let j=0;j<(amph?3:2);j++){const x=j===2?0:(j-.5)*1.18,z=j===2?.85:0,rad=j===2?.46:.51;
      const levels=amph?[[0,.38],[.23,.64],[.65,1],[.92,.88],[1.08,.40],[1.34,.32],[1.39,.42]]:[[0,.85],[.15,.91],[.59,1],[1.01,.91],[1.15,.85]];
      for(let n=1;n<levels.length;n++){const [ya,ra]=levels[n-1],[yb,rb]=levels[n];f.rod([x,ya,z],[x,yb,z],rad*ra,c,rad*rb);}
      if(amph){for(const s of sides)ring(f,x+s*rad*.52,1.03,z,.13,.033,c);}
      else {
        for(const [y,b] of [[.10,.903],[.24,.935],[.87,.942],[1.035,.908]])ring(f,x,y,z,rad*b,.024,metal,"y");
        for(let k=0;k<12;k++){const a=k*Math.PI/6;
          for(let i=1;i<levels.length;i++){const [y0,r0]=levels[i-1],[y1,r1]=levels[i];
            f.rod([x+Math.cos(a)*rad*r0,y0,z+Math.sin(a)*rad*r0],[x+Math.cos(a)*rad*r1,y1,z+Math.sin(a)*rad*r1],.008,0x70533b);}
        }
      }}return;
  }
  if(k==="bell"||k==="carriage-lamp"){
    if(k==="bell"){for(const s of sides){f.box(s*.72,.75,0,.12,1.5,.2,wood);f.box(s*.72,.075,0,.34,.15,.83,wood);}
      f.box(0,1.57,0,1.56,.17,.23,wood);for(const [y1,y2,a,b] of [[.42,.51,.58,.47],[.51,.87,.47,.30],[.87,1.21,.30,.23],[1.21,1.32,.23,.11]])f.rod([0,y1,0],[0,y2,0],a,c,b);
      f.egg(0,.44,0,.17,.22,.17,dark);
    }else{f.rod([0,0,0],[0,.58,0],.075,c);f.rod([0,.58,0],[0,1.27,0],.23,"glass",.31);f.rod([0,1.27,0],[0,1.48,0],.34,c,.106);
      for(const s of sides)for(const e of sides)f.rod([s*.16,.57,e*.16],[s*.21,1.29,e*.21],.018,c);}return;
  }
  if(["theodolite","telescope","easel","fan","windsock","sundial"].includes(k)){
    if(k==="windsock"){
      for(const side of sides)f.rod([0,3.08,0],[.17,2.99,side*.22],.019,metal);
      f.rod([0,0,0],[0,3.1,0],.052,metal);for(let j=0;j<5;j++)f.rod([j*.31,2.98-j*.091,0],[(j+1)*.31,2.98-(j+1)*.091,0],.3-j*.036,j%2?light:c,.3-(j+1)*.036);return;}
    if(k==="sundial"){f.rod([0,0,0],[0,1.04,0],.28,c,.21);f.rod([0,1.04,0],[0,1.13,0],.61,c);f.rod([0,1.13,-.24],[0,1.49,.19],.035,metal);return;}
    for(let j=0;j<3;j++){const a=2*Math.PI*j/3;f.rod([.71*Math.cos(a),.025,.71*Math.sin(a)],[0,1.15,0],.05,k==="easel"?wood:metal);}
    if(k==="easel"){f.box(0,1.06,-.095,.95,.80,.047,light,-.12);f.box(0,.65,-.14,1.06,.08,.17,wood);}
    else if(k==="fan"){f.rod([0,1.35,-.42],[0,1.56,.49],.65,c);ring(f,0,1.33,-.43,.63,.063,metal);
      for(let j=0;j<6;j++){const a=j*Math.PI/3;f.rod([0,1.34,-.46],[.52*Math.sin(a),1.34+.52*Math.cos(a),-.46],.057,metal);}}
    else{f.rod([0,1.09,0],[0,1.45,0],.13,c);
      if(k==="telescope")f.rod([0,1.32,-.72],[0,1.95,.62],.122,c,.16);
      else{f.box(0,1.49,0,.36,.26,.34,c);f.rod([0,1.51,-.28],[0,1.51,.29],.093,metal);}}return;
  }
  if(["toboggan","handcart","gangway","podium","suitcase"].includes(k)){
    if(k==="podium"||k==="suitcase"){
      for(let j=0;j<3;j++){
        const x=k==="podium"?j-1:.07*(j%2),y=k==="podium"?0:j*.37,h=k==="podium"?[.61,.94,.41][j]:.36;
        f.box(x,y+h*.5,0,k==="podium"?.97:1.44-j*.13,h,.74-j*.03,c);
        if(k==="suitcase"){
          for(const s of sides){f.box(s*.41,y+h*.51,0,.063,h*1.03,.76-j*.03,wood);f.box(s*.41,y+h*.55,-.375+j*.015,.081,.070,.021,metal);}
          f.rod([-.11,y+h*.52,-.38+j*.015],[-.11,y+h*.52,-.46+j*.015],.026,wood);
          f.rod([.11,y+h*.52,-.38+j*.015],[.11,y+h*.52,-.46+j*.015],.026,wood);f.box(0,y+h*.52,-.46+j*.015,.23,.044,.042,wood);
        }
      }return;
    }
    for(const s of sides){f.rod([s*.45,.18,-1.23],[s*.45,.17,1.17],.049,metal);
      if(k==="toboggan")f.rod([s*.45,.18,-1.23],[s*.45,.41,-1.45],.049,metal);
      if(k==="gangway"){for(const z of [-1.3,-.6,.1,.8,1.3])f.rod([s*.46,.24,z],[s*.46,1.08,z],.029,metal);f.rod([s*.46,1.08,-1.33],[s*.46,1.08,1.33],.035,metal);}
    }
    for(let j=-6;j<=6;j++)f.box(0,.31,j*.19,.96,.11,.16,c);
    if(k==="toboggan")f.box(0,.56,.13,.56,.42,.8,c);
    if(k==="handcart"){wheels(f,.55,.34,.15,.34,.11);for(const s of sides)f.rod([s*.4,.32,.65],[s*.39,.78,1.76],.046,wood);}return;
  }
  if(k==="bellows"||k==="anvil"||k==="press"){
    if(k==="bellows"){for(let j=0;j<4;j++)f.egg(0,.17+j*.096,.08,1.1,.16,1.6,j%2?wood:dark);
      f.rod([0,.32,-.57],[0,.32,-1.16],.15,metal,.044);for(const y of [.17,.48])f.box(0,y,.9,.15,.076,.92,wood);}
    if(k==="anvil"){f.rod([0,0,0],[0,.6,0],.41,wood,.36);f.box(0,.69,0,.43,.18,.66,c);f.box(0,.87,.04,.36,.19,.70,c);f.rod([0,.86,-.23],[0,.9,-.71],.17,c,.015);}
    if(k==="press"){for(const s of sides)f.box(s*.56,.82,0,.16,1.63,.32,c);f.box(0,1.58,0,1.28,.18,.37,c);f.box(0,.28,0,1.27,.15,.9,c);
      f.rod([0,.53,0],[0,1.84,0],.078,metal);f.box(0,1.82,0,.85,.069,.08,metal);f.box(0,.62,0,.86,.15,.74,wood);}
    return;
  }
  if(r.id==="ankra"&&r.country==="MT"){
    f.rod([0,.18,0],[0,1.98,0],.083,metal,.059);ring(f,0,2.084,0,.131,.037,metal);
    f.rod([0,1.69,-.46],[0,1.69,.403],.057,metal);f.rod([0,1.69,.403],[0,1.81,.454],.048,metal);
    for(const s of sides){
      f.rod([0,.18,0],[s*.41,.245,0],.099,metal,.078);f.rod([s*.41,.245,0],[s*.68,.57,0],.081,metal,.065);
      f.slab([[s*.51,-.13],[s*.75,-.111],[s*.79,.016],[s*.705,.172],[s*.52,.114]],.54,.079,metal);
      f.rod([s*.64,.52,0],[s*.76,.76,0],.078,metal,.018);
    }return;
  }
  if(k==="anchor"){f.rod([0,.16,0],[0,2.0,0],.073,metal);f.rod([-.74,1.57,0],[.74,1.57,0],.063,wood);ring(f,0,2.09,0,.158,.037,metal);
    for(const s of sides){f.rod([0,.20,0],[s*.64,.46,0],.079,metal);f.rod([s*.64,.46,0],[s*.72,.74,0],.077,metal,.027);}return;}
  if(k==="beacon"||k==="semaphore"){
    const n=k==="beacon"?3:1;for(let j=0;j<n;j++){
      const x=(j-(n-1)*.5)*.6;f.box(x,.13,0,.27,.26,.33,metal);f.rod([x,.15,0],[x,2.39,0],.063,c);
      if(k==="beacon")for(const y of [.95,1.78])f.rod([x,y,0],[x,y+.19,0],.066,light);
      else{f.box(x+.44,2.08,0,.99,.147,.067,c,0,0,.31);f.egg(x,1.77,-.06,.22,.47,.15,dark);}}
    return;
  }
  throw Error("Unknown apparatus "+k);
}

