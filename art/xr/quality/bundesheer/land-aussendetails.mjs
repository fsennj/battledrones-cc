import * as T from "three";

const tyreBlack = 0x333533, edgeSteel = 0x72776b, strap = 0x454838;
const matCanvas = 0x727762, canvasSeam = 0x626752;

// Eight corners in plan keep the shoulders of a bonnet, cab and roof visible at table height.
export function panelBody(f,width,front,rear,base,frontTop,rearTop,frontInset,rearInset,ink) {
  function ring(w,z0,z1,height0,height1) {
    const cut=Math.min(width*.095,(z1-z0)*.12);
    const points=[[-w+cut,z0],[w-cut,z0],[w,z0+cut],[w,z1-cut],
      [w-cut,z1],[-w+cut,z1],[-w,z1-cut],[-w,z0+cut]];
    return points.map(([x,z])=>[x,height0+(height1-height0)*(z-z0)/(z1-z0),z]);
  }
  const low=ring(width/2,front,rear,base,base);
  const top=ring(width/2-.024,front+frontInset,rear-rearInset,frontTop,rearTop);
  const pts=[];
  for(let i=0;i<8;i++) {
    const j=(i+1)%8;
    pts.push(...low[i],...top[i],...low[j],...low[j],...top[i],...top[j]);
  }
  for(let i=1;i<7;i++) pts.push(...low[0],...low[i],...low[i+1],...top[0],...top[i+1],...top[i]);
  const geo=new T.BufferGeometry();
  geo.setAttribute("position",new T.Float32BufferAttribute(pts,3)); f.part(geo,ink);
}

// The canvas sides are vertical. A crease on each shoulder runs into the shallow crown.
export function canvasBody(f, w, l, h, deck) {
  const bottom = deck + .45, eave = h * .82, crown = h * .96;
  const near = -.14 * l, far = .47 * l, width = w * .465;
  const outline = [[-width,bottom], [width,bottom], [width,eave],
    [width*.76,crown-.035], [0,crown], [-width*.76,crown-.035], [-width,eave]];
  const shape = new T.Shape(outline.map(([x,y]) => new T.Vector2(x,y)));
  f.part(new T.ExtrudeGeometry(shape,{depth:far-near,bevelEnabled:false}),matCanvas,0,0,near);
  for(let i=0;i<6;i++) {
    const z = near + .07 + i * (far-near-.14)/5;
    for(const s of [-1,1]) {
      f.rod([s*(width+.009),bottom-.02,z],[s*(width+.009),eave,z],.015,canvasSeam);
      f.rod([s*width,eave,z],[s*width*.76,crown-.016,z],.015,canvasSeam);
      f.rod([s*width*.76,crown-.016,z],[0,crown+.01,z],.014,canvasSeam);
      f.box(s*(width+.012),bottom-.045,z,.042,.11,.052,strap);
      f.box(s*(width+.034),bottom-.066,z,.018,.045,.040,edgeSteel);
    }
  }
  for(const s of [-1,1]) {
    f.rod([s*width*.82,bottom+.04,far+.012],[s*width*.82,eave-.02,far+.012],.022,strap);
  }
  f.box(0,eave,far+.012,1.65*width,.07,.045,canvasSeam);
}

function locker(f,side,x,y,z,depth,height) {
  f.box(x,y,z,.16,height,depth,"dark");
  const face=x+side*.088;
  f.box(face,y,z,.03,height*.87,depth*.94,"olive");
  for(const end of [-1,1])
    f.box(face+side*.025,y+height*.25,z+end*depth*.33,.032,.065,.11,edgeSteel);
}

function roadCab(f,w,l,h,truck,cabZ,cabD,upper,lower) {
  for(const s of [-1,1]) {
    // Paired supports meet the back of the mirror.
    const mirrorZ=(cabZ-cabD*.39)*l;
    for(const anchorY of [.71,.9]) {
      f.rod([s*w*.454,upper*anchorY,mirrorZ+.046],[s*w*.525,upper*.89,mirrorZ],.019,edgeSteel);
    }
    f.box(s*w*.525,upper*.90,mirrorZ,.15,.27,.085,"dark");
    f.box(s*w*.525,upper*.90,mirrorZ+.048,.112,.218,.023,0x839391);
    const handleZ = (cabZ+cabD*.245)*l;
    f.rod([s*w*.46,lower*1.19,handleZ],[s*w*.46,upper*.73,handleZ],.026,edgeSteel);
    f.box(s*w*.478,upper*.69,handleZ,.042,.07,.13,tyreBlack);
    f.box(s*w*.38,upper+.09,(cabZ-cabD*.43)*l,.116,.056,.075,"orange");
  }
  for(const s of [-1,1]) {
    f.box(s*w*.375,lower*.92,l*.471,.217,.116,.089,tyreBlack);
    f.box(s*w*.358,lower*.93,l*.471+.052,.103,.075,.025,"red");
    f.box(s*w*.420,lower*.93,l*.471+.052,.052,.075,.025,"orange");
  }
  if (truck) {
    for(const s of [-1,1]){
      f.box(s*w*.407,lower*.60,(-.18)*l,.25,.06,l*.10,"metal");
      f.box(s*w*.407,lower*.48,(-.18)*l,.24,.055,l*.094,"dark");
    }
  }
}

export function roadFinish(f,k,w,l,h,truck,cabZ,cabD,upper,lower,r,axles) {
  roadCab(f,w,l,h,truck,cabZ,cabD,upper,lower);
  for(const side of [-1,1]) {
    for(const axle of axles) {
      const z=axle*l, x=side*w*.414;
      // Two upper quarter panels leave the face and tread of each wheel visible.
      for(const end of [-1,1]) {
        const y=r*2.00+.041;
        f.box(x,y,z+end*r*.76,w*.18,.073,r*.70,"olive",end*.54);
      }
      f.box(x,r*2.16+.036,z,w*.18,.073,r*.96,"light");
      f.box(x,r*.98,z+r*1.03,w*.173,r*.82,.038,tyreBlack);
    }
    if(truck) {
      locker(f,side,side*w*.382,lower*.73,l*.025,l*.13,r*.68);
      for(const p of [-.085,.095]) f.box(side*w*.43,lower*1.03,p*l,.035,.048,.083,"orange");
    }
  }
  if(k==="module") {
    const sideW=w*.47;
    for(const s of [-1,1]) {
      for(const z of [.028,.212,.377]) {
        locker(f,s,s*sideW,h*.62,l*z,l*.126,h*.35);
        for(let i=0;i<5;i++) f.box(s*(sideW+.115),h*(.535+i*.031),l*z,.023,.024,l*.111,"metal");
      }
    }
    f.box(0,h*.947,l*.31,w*.58,.11,l*.11,"dark");
    for(let i=0;i<7;i++) f.box(0,h*.965,l*(.265+i*.014),w*.53,.026,.06,edgeSteel);
  } else if(k==="hook" || k==="fold") {
    const deck=r*2.10+.092, top=deck+1.20;
    for(const s of [-1,1]) {
      for(const z of [-.012,.15,.315]) f.box(s*w*.46,deck+.32,l*z,.085,.10,.15,"orange");
      if (k==="fold") {
        for(let i=0;i<10;i++) {
          f.box(s*w*.424,deck+.16+i*.115,l*.18,.06,.046,l*.42,edgeSteel);
        }
      }else{
        f.rod([s*w*.446,top,-l*.10],[s*w*.446,top,l*.46],.045,"light");
        for(let i=0;i<5;i++) f.box(s*w*.257,deck+.18+i*.206,l*.46+.058,.35,.032,.076,edgeSteel);
      }
    }
  } else if(k==="recovery") {
    for(const s of [-1,1]) {
      for(let i=0;i<3;i++){
        const centre=l*(.071+i*.143);
        locker(f,s,s*w*.441,h*.624,centre,l*.136,h*.327);
        f.box(s*(w*.441+.109),h*.625,centre,.018,h*.27,.026,"dark");
      }
    }
    f.rod([-w*.30,h*.56,l*.35],[w*.30,h*.56,l*.35],.165,"dark");
    for(let i=-3;i<=3;i++) f.rod([i*.13-.022,h*.56,l*.35],[i*.13+.022,h*.56,l*.35],.174,edgeSteel);
  }
}

export function hydremaTrim(f,w,l,h) {
  for(const s of [-1,1]) {
    f.box(s*w*.332,h*.73,-l*.265,.034,h*.22,l*.115,"glass");
    f.rod([s*w*.328,h*.66,-l*.31],[s*w*.39,h*.79,-l*.33],.023,"metal");
    f.box(s*w*.39,h*.80,-l*.33,.13,.204,.083,"dark");
    f.box(s*w*.39,h*.80,-l*.33+.045,.095,.163,.015,"glass");
    f.box(s*w*.26,h*.51,-l*.41,.19,.11,.055,"cream");
    for(const z of [.11,.26,.39]) f.box(s*w*.35,h*.74,l*z,.054,.17,.12,"orange");
    for(let i=0;i<3;i++) f.box(s*w*.384,h*(.31+i*.055),-l*.19,.22,.04,.32,"metal");
    f.rod([s*w*.346,h*.55,-l*.215],[s*w*.346,h*.72,-l*.215],.024,"dark");
  }
  f.rod([0,h*.965,-l*.25],[0,h*.982,-l*.25],.103,"dark");
  f.rod([0,h*.982,-l*.25],[0,h*1.02,-l*.25],.078,"orange");
  for(let i=0;i<7;i++) f.box(w*.205,h*.57,-l*(.16+i*.026),w*.23,.029,.041,"dark");
}
