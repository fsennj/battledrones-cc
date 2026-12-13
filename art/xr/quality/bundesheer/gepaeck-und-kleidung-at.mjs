import { panel } from "./modelloberflaechen.mjs";

export function alpinePack(f) {
  f.egg(0,1.355,.231,.433,.672,.319,0x645e4f);
  f.box(0,1.54,.254,.378,.19,.276,0x756b56,-.11);
  for(const s of [-1,1]){
    f.egg(s*.176,1.345,.259,.095,.35,.175,0x655f50);
    f.rod([s*.152,1.28,.393],[s*.159,1.61,.38],.019,0x40473c);
  }
  const z=.267,y=1.741,half=.292,r=.104;
  f.rod([-half,y,z],[half,y,z],r,0xb19c85);
  for(const s of [-1,1]){
    const x=s*half;
    f.rod([x,y,z],[x+s*.005,y,z],r*.94,0x564f48);
    f.rod([x+s*.006,y,z],[x+s*.009,y,z],r*.68,0x887763);
    f.rod([x+s*.01,y,z],[x+s*.013,y,z],r*.39,0x594f45);
    f.rod([s*.192-.016,y,z],[s*.192+.016,y,z],r+.008,0x665c49);
  }
}

export function reserveTrousers(f) {
  // Polygonal folds and alternating cloth panels follow the two bent trouser legs.
  const cloth=[0x69705d,0x827d5f,0x505951,0x9b9477,0x656957];
  for(const s of [-1,1]){
    const rings=[
      [.154,.101,.116,.005],[.198,.099,.111,-.002],[.295,.110,.111,-.002],
      [.384,.103,.108,.003],[.456,.121,.113,-.014],[.505,.109,.114,-.013],
      [.547,.118,.119,-.006],[.638,.125,.134,.008],[.740,.139,.140,.009],
      [.845,.136,.135,.014],[.933,.127,.129,.014]
    ].map(([y,rx,rz,off],i)=>Array.from({length:12},(_,j)=>{
      const a=j*Math.PI/6+(i%2?.048:-.048), cx=s*(.127-.026*y);
      return [cx+rx*Math.sin(a),y+.008*Math.sin(2*a+i*.6),s*.041+off+rz*Math.cos(a)];
    }));
    for(let i=1;i<rings.length;i++) {
      f.joint=s<0?(i<6?"shinL":"thighL"):(i<6?"shinR":"thighR");
      for(let j=0;j<12;j++){
        const a=rings[i-1][j],b=rings[i-1][(j+1)%12],c=rings[i][(j+1)%12],d=rings[i][j];
        const shade=(i*17+j*7+(s+1)*3+i*j)%cloth.length;
        panel(f,[a,b,c],cloth[shade]);panel(f,[a,c,d],cloth[(i+j)%3===0?(shade+1)%cloth.length:shade]);
      }
    }
    f.joint=s<0?"thighL":"thighR";
    f.box(s*.217,.726,s*.041+.021,.075,.194,.193,0x686b55);
    f.box(s*.254,.787,s*.041+.017,.019,.063,.193,0x8c8669,0,0,s*.14);
  }
  f.joint="torso";
  f.egg(0,1.420,0,.190,.139,.178,0x4d504a);
  f.joint="head";
  f.rod([0,1.717,-.011],[0,1.742,-.011],.135,0x666d57);
  f.box(0,1.754,-.105,.073,.071,.071,0x534e46);
  f.joint="torso";
}
