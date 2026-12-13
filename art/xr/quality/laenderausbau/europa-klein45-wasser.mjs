import {malteseBoat,tuiga} from "./europa-klein45-bootsprofile.mjs";
import {hull,rails,bridge,mast} from "../kroatien/jadran.mjs";
import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {sides,light,metal,wood,dark,glass,ring,tint,stripeWindows} from "./europa-klein45-form.mjs";

function openCraft(f,r,c){
  const k=r.form,raft=k==="raft",kayak=k==="kayak";
  if(raft){for(const s of sides){f.egg(s*1.27,.66,0,.72,.82,6.25,c);f.egg(0,.64,s*2.72,2.52,.83,.82,c);}
    f.box(0,.45,0,2.55,.3,4.75,0x696b61);for(let j=-1;j<=1;j++)f.rod([-1.16,.66,j*1.34],[1.16,.66,j*1.34],.28,c);return;}
  f.hull([[-3.8,.025,.97,.17],[-3.1,.61,.73,.40],[-1.9,1.14,.64,.53],[.4,1.26,.59,.52],[2.4,.89,.67,.45],[3.65,.058,.92,.20]],c,14);
  if(kayak){f.egg(0,.987,.38,1.25,.32,2.4,dark);f.egg(0,1.003,.41,.92,.31,1.97,0x666a63);
    for(const z of [-2.2,2])for(const s of sides)f.rod([s*.60,1.041,z-.29],[-s*.60,1.041,z+.28],.029,dark);return;}
  f.egg(0,1.04,.04,2.16,.31,5.84,wood);
  for(const s of sides){
    for(const z of [-1.5,0,1.5])f.rod([s*.92,1.14,z],[s*.99,1.48,z],.05,wood);
    if(k==="fishing"||k==="gondolaboat")for(const j of [-1,0,1])f.box(s*(1.11-Math.abs(j)*.2),.87,j*1.54,.07,.12,1.61,j===0?0xd4a43f:0xb7463e);

  }
  for(const z of [-1.8,-.32,1.28])f.box(0,1.24,z,1.97,.13,.36,wood);
  if(k==="gondolaboat"){for(const z of [-3.41,3.41])f.box(0,1.46,z,.19,1.33,.21,wood,.18*Math.sign(z));}
}
export function watercraft(f,r,c){
  const k=r.form,[w,l,h]=r.size;
  if(r.id==="tuiga")return tuiga(f);
  if(r.id==="luzzu"||r.id==="dghajsa")return malteseBoat(f,r);
  if(["kayak","raft","rowing","fishing","gondolaboat"].includes(k))return openCraft(f,r,c);
  if(k==="sub"){
    f.egg(0,.84,0,3.17,.97,3.15,c);f.egg(0,.67,0,3.23,.22,3.21,metal);
    f.rod([0,1.18,.04],[0,1.34,.04],.388,c,.34);
    for(const s of sides){
      f.rod([s*.56,.20,-.67],[s*.56,.59,-.65],.10,metal);f.box(s*.56,.15,-.08,.18,.15,1.57,dark);
      f.egg(s*.55,.59,-1.23,.458,.41,.37,metal);f.egg(s*.55,.57,-1.39,.31,.30,.16,glass);
      f.rod([s*.34,1.20,-.07],[s*.42,1.59,-.16],.044,metal);
    }
    f.rod([-.42,1.59,-.16],[.42,1.59,-.16],.046,metal);return;
  }
  const rigged=["sailing","schooner","yacht","merchant"].includes(k),depth=rigged?w*.27:h*(k==="catamaran"?.18:.28);
  const cat=k==="catamaran";
  let rings;
  if(cat){for(const s of sides){const first=f.parts.length;rings=hull(f,w*.24,l,depth);for(const p of f.parts.slice(first))p.translate(s*w*.34,0,0);}
    f.box(0,depth*1.08,0,w*.94,.21,l*.83,c);}
  else{rings=hull(f,w,l,depth);}
  tint(f,[0x738385],c);tint(f,[0x606e70],rigged?wood:0x767a75);
  if(rigged){
    const deck=depth*1.12,positions=k==="schooner"?[-.18,.17]:[k==="yacht"?-.10:0],square=k==="sailing"||k==="merchant";
    for(const zt of positions){
      const z=zt*l,top=h*(k==="schooner"&&zt<0?.84:.97),boom=square?w*.83:l*.24;
      f.rod([0,deck,z],[0,top,z],w*.025,wood,w*.011);
      for(const s of sides){f.rod([s*w*.43,deck,z+l*.12],[0,top*.90,z],w*.006,dark);
        f.rod([0,deck,s*l*.44],[0,top,z],w*.006,dark);}
      if(square){
        f.rod([-boom,top*.89,z],[boom,top*.89,z],w*.019,wood);
        for(let j=0;j<7;j++){
          const a=-1+j*2/7,b=a+2/7;
          panel(f,[[boom*a,top*.87,z],[boom*b,top*.87,z],[boom*b*.87,top*.40,z-w*.28],[boom*a*.87,top*.40,z-w*.28]],j%2===0&&k==="sailing"?0xa24d40:light);
        }
      }else{panel(f,[[0,top*.97,z],[0,deck+(top-deck)*.17,z],[0,deck+(top-deck)*.22,z+boom]],light);
        panel(f,[[.06,top*.81,z],[.06,deck*1.4,z-l*.23],[.06,deck*1.43,z-l*.07]],0xe3d5b4);}
    }
    if(k==="sailing")for(let i=0;i<9;i++)for(const s of sides)f.rod([s*w*.456,deck,l*(-.23+i*.055)],[s*w*.475,deck,l*(-.23+i*.055)],w*.067,i%2?c:0xab654a);
    for(const j of [-2,-1,0,1,2])f.box(0,deck,l*j*.113,w*.72,w*.035,l*.031,wood);

    return;
  }
  const decks=k==="ferry"?3:k==="research"||k==="patrol"||k==="lakeferry"?2:1;
  const bz=k==="trawler"?-.17*l:k==="fastboat"?-.09*l:0;
  for(let j=0;j<decks;j++){
    const width=w*(.77-j*.052),length=l*((k==="fastboat"?.37:k==="trawler"?.40:.70)-j*.08),bh=h*.14;
    f.box(0,depth+(j+.5)*bh,bz,width,bh,length,light);stripeWindows(f,width*.506,depth+(j+.58)*bh,bz,length*.91,Math.max(3,Math.round(length/3)),bh*.42);
    f.box(0,depth+(j+1)*bh,bz,width*1.09,.12,length*1.05,c);
  }
  const top=depth+h*.14*decks;
  bridge(f,0,top,bz-l*.115,w*.64,l*.16,h*.116);
  if(k!=="catamaran"){for(const s of sides)rails(f,rings.map(ring=>ring[s<0?0:1]),Math.min(1.0,w*.08),.043);
    mast(f,0,top+h*.118,bz,w*.38);}
  if(k==="trawler"||k==="research"){
    for(const s of sides)f.rod([s*w*.32,depth,l*.32],[s*w*.30,top+h*.18,l*.34],w*.023,0xd89e47);
    f.rod([-w*.30,top+h*.18,l*.34],[w*.30,top+h*.18,l*.34],w*.025,0xd89e47);
    for(const s of sides)f.box(s*w*.21,depth+.46,l*.20,w*.24,.92,l*.075,0xb86b42);
  }else if(k==="ferry"){for(const s of sides)f.box(s*w*.38,top-.21,0,w*.07,.71,l*.61,c);
    f.box(0,top+h*.07,l*.14,w*.21,h*.18,l*.058,metal);}
  else if(k==="fastboat"||k==="patrol"){for(const s of sides)f.egg(s*w*.36,top*.87,l*.17,w*.19,h*.1,l*.112,0xbe7046);}
}

