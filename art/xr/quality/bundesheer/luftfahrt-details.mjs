import {panel, seam, navLight} from "./modelloberflaechen.mjs";

// Two-piece runner with a bent toe, two transverse tubes and separate wear shoes.
export function runner(form, side, width, mid, deep, nose, cabin, family) {
  const x = side * width * (family === "lion" ? 1.31 : 1.24);
  const front = nose * .79, back = cabin * 1.09;
  const profile = [[x,.30,front], [x,.14,front+.15], [x,.085,front+.38],
    [x,.085,back-.18], [x,.13,back]];
  seam(form, profile, .067, "metal");
  for (const z of [nose*.33, cabin*.58]) {
    seam(form, [[side*width*.63,mid-deep*.52,z], [x*.89,.30,z+.13],[x,.096,z+.16]], .055,"dark");
    form.rod([x,.065,z-.18],[x,.065,z+.27],.046,"rubber");
    form.rod([x,.09,z+.11],[x,.09,z+.21],.078,"metal");
  }
}

export function canopyFrame(form, {y, z, width, height, depth}, fractions, colour) {
  // The glazed canopy is an ellipsoid. Each bow follows that surface at its own station.
  for (const t of fractions) {
    const section = Math.sqrt(1 - t*t);
    const arch = [];
    for (let i = 0; i <= 8; i++) {
      const angle = Math.PI * (.055 + i*.89 / 8);
      arch.push([width*.507*section*Math.cos(angle),y+height*.507*section*Math.sin(angle),z+t*depth*.5]);
    }
    seam(form, arch, Math.max(.014,width*.014), colour);
  }
}

export function wingDetail(form, {family, side, span, length, y, zOutside, width, finish}) {
  const straight = family === "fourprop" || family === "highprop";
  const delta = family === "delta";
  const elev = y+.006;
  const at = (fraction,z) => [side*span*fraction,elev,z*length];
  const hinge = straight ? [.070,.064,.031] : [delta?.237:.097,zOutside*.78+.056,zOutside+.052];
  const points = [[.16,hinge[0]],[.33,hinge[1]],[.466,hinge[2]]];
  // Narrow, tapered hinge reveal and a contrasting outer aileron.
  panel(form, [at(.16,hinge[0]),at(.33,hinge[1]),at(.466,hinge[2]),at(.466,hinge[2]+.0035),
    at(.33,hinge[1]+.0035),at(.16,hinge[0]+.0035)],0x50595a);
  const endTrailing = straight ? .047 : zOutside+.070;
  panel(form, [at(.342,hinge[1]+.005),at(.466,hinge[2]+.005),
    at(.466,endTrailing),at(.342,(straight?.091:zOutside*.8+.072))],finish);
  for (const [fraction,z] of points.slice(0,2)) {
    const d = straight ? .022 : .016;
    seam(form,[at(fraction,z+.007),at(fraction,z+d)],width*.009,"frame");
  }
  const tipZ=straight ? -.012 : zOutside+.031;
  navLight(form,side*span*.491,elev+span*.0014,length*tipZ,span*.0042);
}

export function propDetails(form,x,y,z,r,n,axis,angle) {
  for (let i=0; i<n; i++) {
    const a=i*2*Math.PI/n+angle;
    // Original blade lies along +X with rotation about Y. Match the existing prop/rotor geometry exactly.
    const point=(reach,c,yOffset=0) => {
      const xx=reach*Math.cos(a)+c*Math.sin(a), zz=-reach*Math.sin(a)+c*Math.cos(a);
      if(axis==="prop")return [x+xx,y-zz,z+yOffset];
      if(axis==="tail")return [x-yOffset,y+xx,z+zz];
      return [x+xx,y+yOffset,z+zz];
    };
    const strip=at=>[point(r*at,-r*.027,r*.0135),point(r*(at+.028),-r*.026,r*.0135),
      point(r*(at+.028),r*.020,r*.0135),point(r*at,r*.022,r*.0135)];
    panel(form,strip(.925),axis==="main"?0xb09d72:0xcfc6a7);
    if (r>.50) {
      const p1=point(r*.045,0,r*.006),p2=point(r*.157,0,r*.006);
      form.rod(p1,p2,r*.018,"metal",r*.013);
    }
  }
}

export function aircraftGear(form,side,x,y,z,r,anchor) {
  const end=[x,y,z];
  const upper=[side*anchor[0],anchor[1],anchor[2]];
  form.rod(end,upper,Math.max(.025,r*.16),"metal");
  form.rod([side*anchor[0]*.95,anchor[1]-.02,anchor[2]+r*1.45],
    [x,y+r*.38,z+r*.08],Math.max(.018,r*.087),"dark");
  form.rod([x,y,z],[x+side*r*.34,y,z],r*.21,"grey");
}

export function planeDetails(form,{family:k,w,l,h,bw,mid,deep,wy,outerZ,body,engineStations,customGlazing=false}) {
  const cargo=k==="fourprop"||k==="fan", jet=k==="delta"||k==="twinjet";
  const high=k==="highprop",trainer=k==="trainer",diamond=k==="diamond";
  const cz=-l*(cargo?.33:.215);
  if(!high&&!customGlazing) canopyFrame(form,{y:mid+deep*.62,z:cz,width:bw*(cargo?1.7:1.4),height:deep*(cargo?.92:1.58),
    depth:l*(cargo?.11:.28)},cargo?[-.66,.03,.58]:[-.46,.28],cargo?"dark":body);
  if(cargo) {
    const y=mid+deep*.77;
    seam(form,[[0,y,cz-l*.052],[0,mid+deep*1.10,cz-.01*l],[0,mid+deep*1.07,cz+.026*l]],bw*.023,"frame");
  }
  for(const side of [-1,1]){
    const finish=trainer?0x647363:jet?0x9fa7a7:diamond?0xd0cbbb:0x64705b;
    wingDetail(form,{family:k,side,span:w,length:l,y:wy+Math.max(.055,w*.009),zOutside:outerZ,width:bw,finish});
    const legZ=l*(high?-.115:.075),legX=w*(customGlazing?.062:cargo?.126:jet?.13:.11);
    aircraftGear(form,side,side*legX,h*.064,legZ,h*.064,[cargo?bw:.66*bw,mid-deep*.48,legZ-.025*l]);
    if(cargo){
      form.rod([side*legX,h*.075,legZ],[side*legX,h*.075,l*.12],h*.017,"dark");
      const ramp=[[-.07,.92,.50],[.09,.91,.50],[.17,.84,.38]];
      seam(form,ramp.map(([z,ww,yy])=>[side*bw*ww,mid+deep*yy,l*z]),bw*.011,"dark");
      const zs=[-.18,-.131],y0=mid-deep*.33,y1=mid+deep*.44;
      const outline=[[side*bw*.975,y0,l*zs[0]],[side*bw*.976,y0,l*zs[1]],
        [side*bw*.955,y1,l*zs[1]],[side*bw*.954,y1,l*zs[0]],[side*bw*.975,y0,l*zs[0]]];
      seam(form,outline,bw*.016,"dark");
      panel(form,[[side*bw*.984,mid+deep*.03,l*(-.164)],[side*bw*.984,mid+deep*.03,l*(-.147)],
        [side*bw*.969,mid+deep*.28,l*(-.147)],[side*bw*.969,mid+deep*.28,l*(-.164)]],"glass");
      form.box(side*bw*.985,mid-deep*.05,-l*.165,.05,.07,.19,"cream");
      for(const ratio of engineStations){
        const x=side*w*ratio, z=l*(ratio*.25-.07), cy=wy-h*.088;
        if(k==="fourprop"){
          form.rod([x,cy,z-l*.080],[x,cy,z-l*.104],w*.011,"metal",w*.002);
          form.rod([x,cy,z-l*.064],[x,cy,z-l*.080],w*.019,"dark",w*.015);
        }else{
          form.rod([x,cy,z-l*.066],[x,cy,z-l*.082],w*.025,"metal");
          form.rod([x,cy,z-l*.083],[x,cy,z-l*.086],w*.020,"rubber");
          form.rod([x,cy,z-l*.091],[x,cy,z-l*.095],w*.0055,"grey",w*.0023);
          for(let i=0;i<12;i++){
            const a=2*Math.PI*i/12, near=l*.091;
            seam(form,[[x+Math.cos(a)*w*.006,cy+Math.sin(a)*w*.006,z-near],
              [x+Math.cos(a+.27)*w*.023,cy+Math.sin(a+.27)*w*.023,z-near]],w*.00095,"metal");
          }
        }
      }
    }else if(jet){
      const xx=side*bw*.62;
      form.rod([xx,mid-deep*.49,l*.291],[xx,mid-deep*.44,l*.377],bw*.372,"metal",bw*.335);
      form.rod([xx,mid-deep*.44,l*.378],[xx,mid-deep*.44,l*.384],bw*.282,"rubber");
      const z=k==="delta"?-.205:-.168;
      panel(form,[[side*bw*.43,mid-deep*.79,l*z],[side*bw*1.04,mid-deep*.48,l*(z+.011)],
        [side*bw*.94,mid-deep*.11,l*(z+.004)],[side*bw*.45,mid-deep*.26,l*(z-.01)]],"frame");
      if(k==="twinjet"){
        // Prominent side intake shoulders and curved leading-edge extensions.
        form.hull([[-l*.174,bw*.072,mid-deep*.04,deep*.15],[-l*.092,bw*.27,mid,deep*.43],
          [l*.137,bw*.31,mid-deep*.02,deep*.54],[l*.34,bw*.20,mid-deep*.18,deep*.34]],body,10);
        form.parts.at(-1).translate(side*bw*.81,0,0);
        form.slab([[side*bw*.66,-l*.25],[side*bw*1.16,-l*.154],[side*w*.222,-l*.032],
          [side*w*.20,l*.036],[side*bw*.80,l*.03]],wy+.005,w*.015,body);
      }
    }else{
      if(high) {
        // Porter cargo door and cabin glazing, below the overhead wing.
        for (const [i,z] of [-.160,-.064,.031,.125].entries()) {
          const x=side*bw*(i===3?.916:.98);
          form.box(x,mid+deep*.22,l*z,.036,deep*.80,l*.077,"frame");
          form.box(x+side*.020,mid+deep*.25,l*z,.020,deep*.61,l*.060,"glass");
        }
        form.box(side*bw*.99,mid-deep*.30,-l*.055,.039,.035,l*.025,"cream");
        form.rod([side*bw*.96,mid-deep*.64,-l*.10],[side*bw*1.28,mid-deep*.89,-l*.10],.033,"dark");
        form.rod([side*bw*1.28,mid-deep*.89,-l*.10],[side*bw*1.28,mid-deep*.89,l*.03],.038,"metal");
      }
      if(trainer||high){
        const yy=wy+Math.max(.055,w*.009)+.002;
        const corners=high?[[.20,-.109],[.26,-.109],[.31,-.039],[.28,.10],[.22,.108],[.25,.024]]:
          [[.18,-.042],[.23,-.003],[.28,.037],[.33,.107],[.27,.121],[.23,.060]];
        panel(form,corners.map(([x,z])=>[side*w*x,yy,z*l]),trainer?0x535a45:0x62654c);
      }else if(diamond){
        form.egg(side*legX,h*.090,legZ,.19,h*.145,.49,0xd6d6c8);
        // The thin curved stripe follows the side of the aft fuselage.
        panel(form,[[side*bw*.995,mid+.01,l*.0],[side*bw*.844,mid+deep*.2,l*.22],
          [side*bw*.463,mid+deep*.51,l*.37],[side*bw*.843,mid+deep*.08,l*.22]],0x42657a);
      }
    }
  }
  if(!cargo&&!jet)form.rod([0,mid,-l*.46],[0,mid,-l*.502],bw*.37,diamond?"white":"metal",bw*.04);
  const wheelZ=(high?.391:-.31)*l, wheelR=h*.049;
  const yRoot=high?mid+deep*.10:mid-deep*.77;
  const zRoot=wheelZ-l*(high?.048:.007);
  form.rod([0,yRoot,zRoot],[0,wheelR*1.52,wheelZ],wheelR*.24,"grey",wheelR*.17);
  for(const s of [-1,1]) {
    form.rod([0,wheelR*1.63,wheelZ],[s*wheelR*.29,wheelR,wheelZ],wheelR*.095,"metal");
  }
  if(diamond)form.egg(0,h*.071,-l*.31,.14,h*.108,.41,0xd6d6c8);
  const tailPlaneX=-.012;
  for(const side of [-1,1]){
    const x=side<0?-.091:.002;
    const y=mid+(h-mid)*.61,z=l*.375;
    if(!diamond)panel(form,[[x+tailPlaneX*.1,y,z],[x+tailPlaneX*.1,y+(h-mid)*.115,z+l*.014],
      [x+tailPlaneX*.1,y,z+l*.035]],0xc0bab0);
  }
}

export function cabinDetails(form,{k,w,mid,deep,nose,cabin,tail,h,colour,customGlazing=false}) {
  const bubble=k==="alouette", kiwi=k==="kiowa", hawk=k==="hawk";
  if(!customGlazing)canopyFrame(form,{y:mid+deep*.29,z:nose*.69,width:w*1.74,height:deep*1.34,depth:Math.abs(nose)*.67},
    bubble?[-.44,.18,.64]:[-.38,.54],colour);
  const noseY=mid+deep*.55;
  if(!customGlazing)seam(form,[[0,mid+deep*.06,nose*.990],[0,noseY,nose*.925],[0,mid+deep*.92,nose*.73],
    [0,mid+deep*.91,nose*.58]],.026,colour);
  for(const side of [-1,1]) {
    const dx=side*w;
    navLight(form,dx*1.03,mid+deep*.1,cabin*.48,w*.056);
    if(!bubble)for(let j=0;j<(kiwi?1:3);j++) {
      const z=nose*.39+j*(cabin*.80-nose*.39)/3;
      const paneWidth= (hawk&&side===1&&j===1)?1.1:Math.abs(cabin-nose)*.112;
      const sliding=hawk&&side===1&&j===1;
      if(sliding)form.joint="sideDoor";
      const x=dx*(sliding?1.118:1.018),cy=mid+deep*.31;
      for (const end of [-1,1]) {
        form.box(x,cy,z+end*paneWidth*.49,.037,deep*.81,.039,colour);
        form.box(x,cy+end*deep*.389,z,.037,.041,paneWidth,colour);
      }
      form.joint="hull";
    }
    if(!kiwi&&!bubble) {
      const z=cabin*.07;
      // Rails above and below the sliding door remain on the fixed body.
      form.rod([dx*.995,mid+deep*.74,nose*.10],[dx*.995,mid+deep*.74,cabin*.60],.033,"dark");
      form.rod([dx*.995,mid-deep*.54,nose*.08],[dx*.995,mid-deep*.54,cabin*.59],.025,colour);
      for(let i=0;i<6;i++) {
        const zz=z+i*.082;
        form.box(side*w*.782,mid+deep*1.14,zz,.085,deep*.29,.033,"frame",-.14,0,side*.22);
      }
    }
    if(bubble){
      // Exposed single turbine, its mounting cradle and the exceptionally visible canopy bows.
      seam(form,[[dx*.72,mid-deep*.38,cabin*.14],[dx*.72,mid+deep*.9,cabin*.44],
        [dx*.37,mid+deep*.58,cabin*1.18]],.041,"metal");
      if(!customGlazing)seam(form,[[dx*.93,mid+deep*.12,nose*.46],[dx*.68,mid+deep*.97,nose*.41],
        [dx*.21,mid+deep*1.04,nose*.48]],.035,"metal");
    }
    form.rod([dx*.39,mid-deep*.79,nose*.65],[dx*.40,mid-deep*.79,nose*.69],.073,"frame");
    form.rod([dx*.39,mid-deep*.79,nose*.69],[dx*.39,mid-deep*.79,nose*.70],.054,"cream");
    seam(form,[[dx*.45,mid+deep*.83,cabin*.97],[dx*.23,mid+deep*.91,tail*.59],
      [dx*.12,mid+deep*1.05,tail*.87]],.021,"metal");
  }
  if(bubble){
    const y=mid+deep*1.09, z=cabin*.69;
    form.rod([0,y,z-cabin*.41],[0,y+.13,z+cabin*.22],w*.27,"metal",w*.18);
    for(const t of [-.28,-.1,.12]){
      const zz=z+t*cabin;
      form.rod([0,y+.05,zz],[0,y+.05,zz+.045],w*.255,"dark");
    }
    form.rod([0,y+.13,z+cabin*.22],[0,y+.22,z+cabin*.45],w*.18,"metal",w*.19);
    form.rod([0,y+.22,z+cabin*.451],[0,y+.22,z+cabin*.46],w*.16,"rubber");
  }else{
    form.egg(0,mid+deep*1.26,cabin*.47,.20,.15,.20,"red");
  }
  if(hawk||bubble){
    const zz=hawk?tail*.60:nose*.54;
    const upperY=hawk?mid+deep*.51:mid-deep*.74;
    const upperZ=zz-(hawk?.48:.06);
    form.rod([0,upperY,upperZ],[0,.28,zz],hawk?.059:.044,"metal");
    for(const s of [-1,1]){
      form.rod([0,.32,zz],[s*.050,.155,zz],.029,"dark");
      if(bubble)form.rod([s*w*.66,mid-deep*.49,cabin*.1],[s*w*1.09,.20,cabin*.44],.043,"metal");
    }
  }
  form.rod([0,mid-deep*.64,cabin*.64],[0,mid-deep*.95,cabin*.75],.019,"dark",.011);
}
