import {cordouan} from "../frankreich/cordouan.mjs";
import {ladomirova} from "../slowakei/ladomirova.mjs";
import {drinaBridge} from "../bosnien-herzegowina/drina.mjs";
import {CylinderGeometry} from "three";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],wood=0x89694c,trim=0x624e3d,ashlar=0xb5a998,pale=0xd8cbb5,tiles=0x975e4c,shingle=0x615d54;
const upright=(f,x,z,start,end,r,col,top=r)=>f.rod([x,start,z],[x,end,z],r,col,top);
function roundStorey(f,x,z,bottom,top,r0,r1,colour,segments=28){
  f.part(new CylinderGeometry(r1,r0,top-bottom,segments),colour,x,(bottom+top)/2,z);
}
function hip(f,x,z,y,w,l,h,col,ridge=.60){
  const a=[x-w/2,y,z-l/2],b=[x+w/2,y,z-l/2],c=[x+w/2,y,z+l/2],d=[x-w/2,y,z+l/2];
  const u=[x,y+h,z-ridge*l/2],v=[x,y+h,z+ridge*l/2];
  for(const pts of [[a,b,u],[b,c,v,u],[c,d,v],[d,a,u,v]])panel(f,pts,col);
  f.box(x,y-.028,z,w,.056,l,col);
}
function bayRows(f,x,z,y,w,l,h,count){
  for(const side of sides)for(let i=0;i<count;i++){
    const p=z+l*((i+.5)/count-.5),d=l/count*.61;
    f.box(x+side*(w/2+.012),y,p,.032,h,d,trim);f.box(x+side*(w/2+.03),y,p,.024,h*.81,d*.81,"glass");
    f.box(x+side*(w/2+.047),y,p,.02,h*.83,.025,trim);
  }
}
function belfry(f,x,z,y,w,h){
  for(const s of sides)for(const t of sides)f.box(x+s*w*.37,y+h/2,z+t*w*.37,w*.18,h,w*.18,pale);
  f.box(x,y+h,z,w*1.10,.08,w*1.10,pale);f.box(x,y,z,w*1.12,.08,w*1.12,pale);
  upright(f,x,z,y+h*.18,y+h*.69,w*.20,0x75604a,w*.11);
}
function domestic(f,id){
  const fortress=id==="kulla",redhouse=id==="roteshaus",w=2,l=2.80,base=fortress?1.19:.59;
  f.box(0,base/2,0,w*.90,base,l*.95,ashlar);
  const plaster=redhouse?0xa54f3f:0xe3decd;
  f.box(0,base+.36,0,w,.72,l,plaster);bayRows(f,0,0,base+.38,w,l,.41,fortress?4:7);
  if(redhouse){
    hip(f,0,0,base+.72,2.09,2.85,.67,tiles,.98);
    for(let i=0;i<4;i++)f.box(0,base+.77+i*.144,-1.435,1.92-i*.47,.16,.10,plaster);
    f.box(1.11,.99,.62,.87,1.98,.95,ashlar);hip(f,1.11,.62,2,.99,1.07,.92,shingle,.03);
    f.box(1.11,1.81,.62,.93,.38,1.01,pale);
    for(const side of sides){
      const x=1.11+side*.475,z=.62+side*.516;
      for(const y of [1.64,1.83,1.98]){
        f.box(x,y,.62,.038,.035,1.03,trim);
        f.box(1.11,y,z,.94,.035,.038,trim);
      }
      for(const offset of [-.38,0,.38]){
        f.box(x,1.81,.62+offset,.041,.37,.037,trim);
        f.box(1.11+offset,1.81,z,.037,.37,.041,trim);
      }
      for(const y of [.55,1.14])f.box(1.11,y,.62+side*.48,.19,.22,.042,"glass");
    }
    for(const y of [.43,.96]){
      for(const x of [-.64,-.21,.22,.65]){
        f.box(x,y,-1.408,.17,.225,.044,"glass");
        for(const sign of sides)f.box(x+sign*.12,y,-1.414,.055,.235,.048,pale);
      }
    }
    f.box(0,1.53,-1.49,.13,.16,.034,trim);
  }else{
    hip(f,0,0,base+.73,2.21,3.02,fortress?.46:.54,fortress?0x83837d:tiles);
    if(id==="berat"){
      for(const side of sides){
        for(let j=0;j<5;j++){const x=(j-2)*.36;f.box(x,base+.41,side*1.412,.27,.42,.047,trim);f.box(x,base+.41,side*1.445,.206,.35,.029,"glass");f.box(x,base+.41,side*1.47,.022,.35,.024,wood);}
        for(const z of [-1.06,-.57,0,.57,1.06])f.rod([side*.90,base-.25,z],[side*1.008,base+.011,z],.032,wood);
      }
      f.box(0,base+.042,0,2.042,.075,2.837,wood);
    }
    if(fortress){
      f.box(.87,.80,.69,1.04,1.6,1.28,ashlar);f.box(.86,1.83,.69,1.24,.52,1.42,plaster);
      bayRows(f,.86,.69,1.86,1.24,1.42,.32,3);hip(f,.86,.69,2.09,1.35,1.56,.46,0x83837d);
      // Narrow openings in the masonry are distinct from the glazed upper storey.
      for(const s of sides)for(const [y,z] of [[.42,-.32],[.60,.5],[.85,-.76],[.89,.15]]){
        f.box(s*.905,y,z,.024,.175,.105,0x57554f);
        f.rod([s*.908,y+.084,z],[s*.926,y+.084,z],.052,0x57554f);
      }
      for(const x of [-.52,.51])f.box(x,.82,-1.338,.12,.20,.028,0x57554f);
      for(const s of sides)for(const z of [-1.09,-.61,-.13,.35,.84,1.15]){
        f.rod([s*.895,base-.26,z],[s*1.02,base+.024,z],.045,trim);
        f.box(s*.96,base+.021,z,.19,.054,.083,wood);
      }
      for(const s of sides)for(const z of [.15,.63,1.15])f.rod([.87+s*.50,1.33,z],[.87+s*.62,1.60,z],.038,trim);
    }
  }
  f.box(0,base*.43,-l*.477,.39,base*.86,.045,trim);
}
function rhineBridge(f){
  const floor=2.22,eaves=6.72,halfL=67.1,board=0x987658;
  f.box(0,floor-.13,0,5.13,.26,134.2,wood);
  for(let j=-2;j<=2;j++){
    const z=j*22.37;
    // The timber bents are enclosed in tapered jackets. Include the portion visible
    // at low water so the piers read against the full length of the crossing.
    const jacket=(y,width,depth)=>[[-width,y,z-depth],[-width-.38,y,z],[ -width,y,z+depth],
      [width,y,z+depth],[width+.38,y,z],[width,y,z-depth]];
    const base=jacket(-3.90,2.77,1.65),middle=jacket(-.16,2.49,1.24),cap=jacket(1.92,2.25,.93);
    for(let k=0;k<6;k++){
      const next=(k+1)%6;
      panel(f,[base[k],base[next],middle[next],middle[k]],0x948977);
      panel(f,[middle[k],middle[next],cap[next],cap[k]],0x897358);
    }
    panel(f,base,trim);
    for(const s of sides)for(const t of sides){
      const x=s*(t>0?1.95:.72);
      f.rod([x*1.14,.02,z+t*.34],[x,1.98,z+t*.34],.199,trim,.158);
      f.rod([x*1.14,.015,z+t*.34],[x*1.11,.51,z+t*.34],.203,0x575d59,.195);
    }
    f.box(0,1.96,z,5.47,.36,1.30,trim);
    for(const s of sides)f.rod([s*2,.46,z],[s*.28,1.84,z],.101,wood);
  }
  const count=36,step=halfL*2/count;
  for(const s of sides){
    const outer=s*2.54,inner=s*2.34;
    // The weather screen sits outside the Howe lattice. The trusses remain visible through both portals.
    for(let i=0;i<104;i++){
      const d=halfL*2/104,z=-halfL+(i+.5)*d;
      f.box(outer,4.28,z,.132,4.03,d*1.003,i%6===1?0x8a6b50:board);
      f.box(outer+s*.075,4.28,z-d*.46,.026,4.01,.045,0x795e46);
    }
    for(const y of [2.5,6.20])f.box(inner,y,0,.29,.36,halfL*2,trim);
    for(let j=0;j<count;j++){
      const z0=-halfL+j*step,z1=z0+step;
      f.rod([inner,2.65,z0],[inner,6.05,z1],.149,wood);
      f.rod([inner-s*.105,6.05,z0],[inner-s*.105,2.65,z1],.13,0x9d7e60);
      f.rod([inner-s*.18,2.43,z0],[inner-s*.18,6.30,z0],.035,0x585953);
    }
  }
  for(let j=0;j<=count;j+=2){
    const z=-halfL+j*step;f.box(0,eaves-.27,z,4.99,.20,.24,wood);
    for(const s of sides)f.rod([s*2.29,5.53,z],[s*1.28,6.45,z],.111,trim);
  }
  // Leave the gable ends open so that all five timber trestles, deck and trusses read independently.
  for(const s of sides)panel(f,[[s*2.86,eaves,-67.5],[0,8,-67.5],[0,8,67.5],[s*2.86,eaves,67.5]],shingle);
}
function mostarBridge(f){
  // Survey of the upstream elevation: clear span 28.71 m, rise 12.06 m.
  const half=28.71/2,rise=12.06,rad=(half*half+rise*rise)/(2*rise);
  const angle=Math.asin(half/rad),centre=rise-rad;
  const deck=z=>13.09-2.43*(z/15)**2;
  const knots=[[-15,0]];
  for(let i=0;i<=40;i++){const a=-angle+2*angle*i/40;knots.push([rad*Math.sin(a),centre+rad*Math.cos(a)]);}
  knots.push([15,0]);
  for(let j=1;j<knots.length;j++){
    const [za,ya]=knots[j-1],[zb,yb]=knots[j],da=deck(za),db=deck(zb);
    panel(f,[[-2,ya,za],[2,ya,za],[2,yb,zb],[-2,yb,zb]],ashlar);
    panel(f,[[-2,da,za],[2,da,za],[2,db,zb],[-2,db,zb]],pale);
    for(const s of sides){
      const x=s*1.98,out=s*2,inside=s*1.765;
      panel(f,[[x,ya,za],[x,yb,zb],[x,db,zb],[x,da,za]],0xb8b1a3);
      panel(f,[[out,ya,za],[out,yb,zb],[out,yb+.56,zb],[out,ya+.56,za]],j%3===1?0xc6bead:pale);
      for(const xx of [out,inside])panel(f,[[xx,da,za],[xx,db,zb],[xx,db+.91,zb],[xx,da+.91,za]],pale);
      panel(f,[[inside,da+.91,za],[out,da+.91,za],[out,db+.91,zb],[inside,db+.91,zb]],0xd5cbb9);
    }
  }
  for(const z of [-15,15])panel(f,[[-2,0,z],[2,0,z],[2,deck(z),z],[-2,deck(z),z]],ashlar);
}
function bridges(f,id){
  if(id==="rheinbruecke")return rhineBridge(f);
  if(id==="starimost")return mostarBridge(f);
  const visegrad=id==="visegrad",n=visegrad?11:9;
  const span=1.5,r=span*.47,length=n*span,depth=.68;
  const crown=1.02;
  for(let k=0;k<n;k++){
    const center=-length/2+(k+.5)*span;
    for(let i=0;i<20;i++){
      const a=i*Math.PI/20,b=(i+1)*Math.PI/20;
      const zi=center+r*Math.cos(a),zj=center+r*Math.cos(b),yi=.13+crown*Math.sin(a),yj=.13+crown*Math.sin(b);
      const u=crown+.34,v=u;
      for(const s of sides){
        const x=s*depth/2;
        panel(f,[[x,yi,zi],[x,yj,zj],[x,v,zj],[x,u,zi]],visegrad?ashlar:0xd5d0bc);
        const face=s*(depth/2+.012);
        const voussoir=visegrad?(i%2?pale:0xc0b3a1):(i%3?0xaaa18c:0x9b9683);
        panel(f,[[face,yi,zi],[face,yj,zj],[face,yj+.087,zj],[face,yi+.087,zi]],voussoir);
        if(visegrad)f.rod([x,u+.040,zi],[x,v+.040,zj],.049,pale);
        else{
          f.box(x,v+.137,(zi+zj)/2,.057,.275,Math.abs(zj-zi)+.001,0xe7e4d4);
          if(i%4===0)f.box(x+s*.034,v+.137,zi,.007,.263,.010,0xaaa493);
        }
      }
      panel(f,[[-depth/2,yi,zi],[depth/2,yi,zi],[depth/2,yj,zj],[-depth/2,yj,zj]],ashlar);
      panel(f,[[-depth/2,u,zi],[depth/2,u,zi],[depth/2,v,zj],[-depth/2,v,zj]],pale);
    }
    const z=center-span/2;f.box(0,(crown+.34)/2,z,.72,crown+.34,.14,ashlar);
    f.slab([[-.33,z-.11],[.33,z-.11],[.53,z],[.33,z+.11],[-.33,z+.11],[-.53,z]],0,.49,ashlar);
    if(!visegrad)for(const s of sides)f.box(s*depth*.5,crown+.477,z,.057,.275,span-r*2,0xe7e4d4);
  }
  f.box(0,(crown+.34)/2,length/2,.72,crown+.34,.14,ashlar);
  if(visegrad)f.box(.41,crown+.24,0,.49,.21,1.13,pale);
}
function lamp(f,y,r){
  upright(f,0,0,y,y+.10,r*1.34,trim);upright(f,0,0,y+.10,y+.50,r,"glass");
  for(let j=0;j<10;j++){const a=j*Math.PI/5;upright(f,r*Math.cos(a),r*Math.sin(a),y+.11,y+.50,.017,trim);}
  upright(f,0,0,y+.49,y+.68,r*1.23,trim,.045);
}
function roterSand(f){
  const red=0x9d3532,redShade=0x8e322e,ivory=0xe3ded2,iron=0x373e3d;
  const sections=[
    [0,.57,.66,.596,iron],[.57,1.27,.588,.525,ivory],
    [1.27,1.89,.525,.47,red],[1.89,2.51,.47,.423,ivory]
  ];
  for(const [bottom,top,r0,r1,c] of sections){
    roundStorey(f,0,0,bottom,top,r0,r1,c);
    if(bottom>.5)for(let j=0;j<4;j++){
      const a=j*Math.PI/2+.19,r=(r0+r1)*.5;
      f.box(Math.sin(a)*r,(bottom+top)/2,Math.cos(a)*r,.071,.124,.028,iron,0,a);
    }
  }
  roundStorey(f,0,0,2.49,2.60,.425,.535,redShade);
  roundStorey(f,0,0,2.60,3.04,.535,.53,red);
  for(let j=0;j<3;j++){
    const a=j*2*Math.PI/3+.22,x=.43*Math.sin(a),z=.43*Math.cos(a);
    roundStorey(f,x,z,2.51,2.63,.13,.22,redShade,16);
    roundStorey(f,x,z,2.63,3.04,.22,.22,red,16);
    roundStorey(f,x,z,3.04,3.15,.23,.075,redShade,16);
    f.box(x+.216*Math.sin(a),2.84,z+.216*Math.cos(a),.12,.162,.022,0x657575,0,a);
  }
  roundStorey(f,0,0,3.035,3.105,.574,.574,redShade);
  for(let j=0;j<18;j++){
    const a=j*Math.PI/9,b=(j+1)*Math.PI/9,r=.548;
    upright(f,r*Math.sin(a),r*Math.cos(a),3.10,3.24,.008,iron);
    f.rod([r*Math.sin(a),3.24,r*Math.cos(a)],[r*Math.sin(b),3.24,r*Math.cos(b)],.009,iron);
  }
  roundStorey(f,0,0,3.10,3.18,.296,.279,ivory);
  roundStorey(f,0,0,3.18,3.42,.265,.265,0xa1b4ae,16);
  for(let j=0;j<12;j++){const a=j*Math.PI/6;upright(f,.267*Math.sin(a),.267*Math.cos(a),3.17,3.42,.013,iron);}
  roundStorey(f,0,0,3.416,3.57,.325,.064,iron,24);
  upright(f,0,0,3.56,3.69,.019,iron,.011);
}
function minceta(f){
  const stone=0xb9b4a7,rim=0xcdc6b9;
  roundStorey(f,0,0,0,.60,1.56,1.48,stone,36);
  roundStorey(f,0,0,.60,1.21,1.48,1.44,stone,36);
  roundStorey(f,0,0,1.19,1.28,1.49,1.49,rim,36);
  roundStorey(f,0,0,1.28,1.47,1.47,1.47,stone,36);
  // Open gun slots in the lower parapet and a second, set-back circular gallery.
  for(let j=0;j<26;j++){
    const a=j*Math.PI/13,r=1.451;
    f.box(r*Math.sin(a),1.51,r*Math.cos(a),.226,.10,.126,stone,0,a);
    if(j%3===0)f.box(1.483*Math.sin(a),.91,1.483*Math.cos(a),.083,.128,.028,0x65635d,0,a);
  }
  roundStorey(f,0,.025,1.43,2.28,.93,.865,stone,36);
  roundStorey(f,0,.025,2.26,2.36,.875,.995,rim,36);
  roundStorey(f,0,.025,2.35,2.52,.995,.995,stone,36);
  for(let j=0;j<26;j++){
    const a=j*Math.PI/13,r=.948;
    f.box(r*Math.sin(a),2.581,.025+r*Math.cos(a),.137,.126,.137,rim,0,a);
    f.box(.927*Math.sin(a),2.29,.025+.927*Math.cos(a),.082,.155,.115,ashlar,0,a);
  }
}
function vlkolinec(f){
  const stone=0x928778,boards=0x776e5d;
  f.box(0,.16,0,1.04,.32,1.05,stone);
  const low=.25,high=1.63,ring=(y,r)=>[[-r,y,-r],[r,y,-r],[r,y,r],[-r,y,r]];
  for(let k=0;k<7;k++){
    const t=k/7,u=(k+1)/7,lo=ring(low+(high-low)*t,.68-.32*t),hi=ring(low+(high-low)*u,.66-.32*u);
    for(let j=0;j<4;j++){const n=(j+1)%4;
      panel(f,[lo[j],lo[n],hi[n],hi[j]],k%2?boards:0x807664);
      for(let p=1;p<=6;p++){
        const q=(p-.3*(k%2))/7;
        const point=(row,ext)=>[row[j][0]+q*(row[n][0]-row[j][0])+ext*[0,1,0,-1][j],row[j][1],row[j][2]+q*(row[n][2]-row[j][2])+ext*[-1,0,1,0][j]];
        f.rod(point(lo,.003),point(hi,.003),.003,trim);
      }
    }
  }
  for(const s of sides)for(const e of sides)f.box(s*.29,1.88,e*.29,.086,.52,.087,trim);
  f.box(0,1.635,0,.71,.083,.71,wood);
  upright(f,0,0,1.74,1.96,.16,0x665743,.09);
  hip(f,0,0,2.13,.95,.95,.52,0x847e70,.012);
  upright(f,0,0,2.64,2.76,.018,ironCap,.009);
}
const ironCap=0x575652;
function towers(f,id){
  if(id==="rotersand")return roterSand(f);
  if(id==="minceta")return minceta(f);
  if(id==="zvonica")return vlkolinec(f);
  if(id==="campanile"){
    f.box(0,1.43,0,.72,2.86,.72,0xa15944);
    for(const s of sides)for(const t of [-.25,-.08,.09,.25]){
      f.box(s*.369,1.41,t,.019,2.65,.028,0x8a4837);f.box(t,1.41,s*.369,.028,2.65,.019,0x8a4837);}
    // Four open round-headed bays on each face below the red attic.
    for(const [height,width,depth] of [[2.85,.82,.09],[2.95,.87,.08],[3.36,.90,.08],[3.42,.86,.052],[3.67,.81,.05]]){
      f.box(0,height,0,width,depth,width,pale);
    }
    for(const side of sides){
      for(const station of [-.36,-.18,0,.18,.36]){
        f.box(station,3.13,side*.365,.039,.32,.068,pale);
        f.box(side*.365,3.13,station,.068,.32,.039,pale);
      }
      for(const center of [-.27,-.09,.09,.27]){
        for(let j=0;j<6;j++){
          const points=[j,j+1].map(k=>{
            const a=k*Math.PI/6;return [center+.071*Math.cos(a),3.22+.07*Math.sin(a)];
          });
          const [a,b]=points;
          for(const rotate of [false,true]){
            const face=(u,y)=>rotate?[side*.397,y,u]:[u,y,side*.397];
            panel(f,[face(...a),face(...b),face(b[0],3.34),face(a[0],3.34)],pale);
          }
        }
      }
      for(let level=0;level<6;level++)f.box(-.282,.47+level*.384,side*.365,.045,.082,.015,ashlar);
    }
    upright(f,0,0,3.04,3.25,.11,0x645b45,.059);
    f.box(0,3.55,0,.73,.22,.73,0x995a47);
    for(const side of sides)for(const pos of [-.33,.33]){
      f.box(pos,3.55,side*.368,.025,.22,.015,pale);
      f.box(side*.368,3.55,pos,.015,.22,.025,pale);
    }
    hip(f,0,0,3.70,.79,.79,.75,0x77865a,.001);
    for(const x of sides)for(const z of sides)f.rod([x*.39,3.70,z*.39],[0,4.45,0],.012,pale);
    upright(f,0,0,4.45,4.60,.034,0xb99d52,.018);
  }else if(id==="satkula"){
    f.box(0,1.03,0,1.16,2.06,1.14,ashlar);for(const y of [.16,1.30,2.07])f.box(0,y,0,1.27,.08,1.25,pale);
    for(const a of [0,Math.PI/2]){
      const nx=Math.sin(a),nz=-Math.cos(a),at=(h,d)=>[nx*d,h,nz*d];
      f.rod(at(1.69,.568),at(1.69,.608),.272,pale);
      f.rod(at(1.69,.609),at(1.69,.618),.247,0xe2dfd6);
      for(let j=0;j<12;j++){
        const t=j*Math.PI/6,mark=r=>[nx*.623+Math.cos(a)*Math.sin(t)*r,1.69+Math.cos(t)*r,nz*.623+Math.sin(a)*Math.sin(t)*r];
        f.rod(mark(.182),mark(.218),.009,0x42423d);
      }
      seam(f,[at(1.85,.628),at(1.69,.628),[nx*.628+.12*Math.cos(a),1.64,nz*.628+.12*Math.sin(a)]],.012,0x303330);}
    for(const s of sides)for(const t of sides)f.box(s*.472,2.265,t*.461,.236,.36,.229,ashlar);
    upright(f,0,0,2.20,2.32,.102,0x665547,.045);
    f.rod([-.48,2.42,0],[.48,2.42,0],.036,trim);
    hip(f,0,0,2.45,1.31,1.27,.13,tiles,.12);
    f.box(0,.067,-.713,.394,.135,.32,ashlar);
    hip(f,0,-.713,.136,.30,.29,.48,ashlar,.012);
  }
}
function zuraw(f){
  const timber=0x745545,cladding=0x80604a,iron=0x433f37,brick=0xa56049;
  for(const s of sides){
    roundStorey(f,s*.95,.13,0,1.52,.57,.57,brick,24);
    roundStorey(f,s*.95,.13,1.52,1.59,.593,.593,0xb46f53,24);
    roundStorey(f,s*.95,.13,1.59,2.43,.644,.077,tiles,12);
    for(let j=0;j<5;j++){
      const a=Math.PI*(.54+j*.18),x=s*.95+.575*Math.cos(a),z=.13+.575*Math.sin(a);
      f.box(x,.9,z,.075,.184,.028,0x4c4940,0,Math.PI/2-a);
    }
  }
  // The gantry projects over the quay in three progressively higher timber bays.
  for(const [y,h,w,l,z] of [[.93,1.86,.81,1.20,.01],[1.62,1.75,1.06,1.24,-.24],[2.51,1.12,.84,1.36,-.52]]){
    f.box(0,y,z,w,h,l,timber);
    for(let j=0;j<9;j++)f.box(w*((j+.5)/9-.5),y,z-l/2-.014,w/9*.92,h-.018,.025,j%3===0?cladding:timber);
  }
  hip(f,0,-.49,3.08,.99,1.57,.72,tiles,.87);
  f.box(0,2.91,-1.219,.52,.205,.040,iron);f.box(0,1.50,-.871,.41,.236,.036,iron);
  for(const s of sides){
    f.rod([s*.36,.32,-.38],[s*.36,1.05,-.85],.068,trim);
    f.rod([s*.32,1.84,-.74],[s*.32,2.35,-1.186],.054,trim);
    f.box(s*.21,.28,-.582,.115,.56,.14,trim);
  }
  for(const [y,z] of [[.74,-.879],[1.94,-.881],[2.49,-1.214],[2.79,-1.214]])f.box(0,y,z,.82,.045,.042,trim);
}
function sites(f,id){
  if(id==="zuraw")return zuraw(f);
  if(id==="gospa"){
    f.box(0,.61,0,1.45,1.22,2.80,pale);
    hip(f,0,0,1.22,1.68,2.98,.64,tiles);bayRows(f,0,0,.72,1.45,2.8,.40,4);
    const copper=0xa4b6b3,stone=0xd6c9ad;
    roundStorey(f,0,.78,1.51,1.82,.49,.49,pale);
    roundStorey(f,0,.78,1.81,1.87,.55,.55,copper);
    // Upper hemispheres seated on separate stone drums, rather than exposed full spheres.
    for(const [x,z,y,r,h,colour] of [[0,.78,1.87,.56,.64,copper],[.64,-1.08,2.42,.287,.37,0xc9bfa9]]){
      for(let i=0;i<7;i++){
        const a=Math.PI/2*i/7,b=Math.PI/2*(i+1)/7;
        roundStorey(f,x,z,y+h*Math.sin(a),y+h*Math.sin(b),r*Math.cos(a),Math.max(.007,r*Math.cos(b)),colour,24);
      }
      upright(f,x,z,y+h,y+h+.108,.028,trim,.012);
    }
    f.box(.64,1.03,-1.08,.46,2.06,.46,stone);belfry(f,.64,-1.08,2.00,.51,.34);
    roundStorey(f,.64,-1.08,2.33,2.43,.286,.286,stone,16);
  }else{
    const boards=0x675344;
    f.box(-.59,.52,.55,1.23,1.04,1.84,boards);
    hip(f,-.42,.18,1.88*.58,1.88,2.67,.55,tiles,.98);
    // A recessed work bay faces the shore. Posts and the open gallery cast real shadows.
    f.box(-.42,.53,-.70,1.55,.065,.78,wood);
    for(const x of [-1.15,-.67,-.18,.32]){
      f.box(x,.55,-.99,.057,1.06,.066,trim);
      f.rod([x,.83,-.99],[x+.16,1.055,-.99],.022,wood);
    }
    for(const y of [.67,.91])f.box(-.42,y,-.98,1.53,.032,.049,wood);
    for(let j=0;j<14;j++)f.box(-1.13+j*.11,.79,-.98,.023,.25,.037,trim);
    for(let j=0;j<13;j++)f.box(-.59+(j-6)*.09,.65,-.38,.018,.73,.022,wood);
    bayRows(f,-.59,.55,.66,1.23,1.84,.29,3);
    for(let i=0;i<19;i++)f.box(.85,.27-i*.013,1.40-i*.159,.75,.060,.102,wood);
    for(const x of [.54,1.14])f.rod([x,.26,1.53],[x,.012,-1.59],.043,trim);
  }
}
export const buildingDesigns={kulla:domestic,berat:domestic,roteshaus:domestic,rheinbruecke:bridges,starimost:bridges,visegrad:drinaBridge,
  kilenclyuku:bridges,campanile:towers,rotersand:towers,cordouan,minceta:towers,satkula:towers,zvonica:towers,
  chram:ladomirova,gospa:sites,zuraw:sites,squero:sites};
