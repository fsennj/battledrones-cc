import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const sides=[-1,1],white=0xe1dfd1,grey=0x8c999c,dark=0x56666c;
function platform(f,w,l,h,cy,z,b,d,color){
 f.box(0,h*cy,l*z,w*b,h*.014,l*d,color);
 for(const s of sides){for(let i=0;i<5;i++){const dz=l*d*(i/4-.5);f.rod([s*w*b*.48,h*cy,l*z+dz],[s*w*b*.48,h*cy+.58,l*z+dz],.050,color);}
   f.rod([s*w*b*.48,h*cy+.58,l*(z-d*.5)],[s*w*b*.48,h*cy+.58,l*(z+d*.5)],.051,color);}
}
export function bridgeFinish(f,{id,size:[w,l,h]}){
 if(!["nrp-d-carlos-i","nrp-bartolomeu-dias","viana"].includes(id))return;
 const research=id==="nrp-d-carlos-i",frigate=id==="nrp-bartolomeu-dias",col=research?white:grey,cz=frigate?-.139:research?-.199:-.145,hullH=research?.25:.242;
 for(const [base,level,b,d,shift] of [[hullH,.118,.79,.227,0],[hullH+.118,.098,.743,.155,-.024],[hullH+.216,.088,.733,.118,-.034]]){
   const z=l*(cz+shift);f.box(0,h*(base+level*.5),z,w*b,level*h,d*l,col);
   for(const s of sides){for(let j=0;j<6;j++)f.box(s*w*(b*.50+.003),h*(base+level*.58),z+l*d*(j-2.5)*.149,.086,h*level*.51,l*d*.093,0x495b62);}
   for(let j=-3;j<=3;j++)f.box(j*w*b*.133,h*(base+level*.59),z-l*d*.505,w*b*.108,h*level*.50,.099,0x43555d);
   f.box(0,h*(base+level),z,w*(b+.060),.214,l*(d+.012),col);}
 // Raised, flared stem and visible bow plating, with the wheelhouse set well aft.
 const contours=[[-.495,.012,.309],[-.462,.188,.304],[-.412,.347,.286],[-.332,.448,.263],[-.239,.481,.252]];
 for(const s of sides){for(let i=1;i<contours.length;i++){
   const [z0,b0,y0]=contours[i-1],[z1,b1,y1]=contours[i],a=[s*w*b0,y0*h,l*z0],b=[s*w*b1,y1*h,l*z1];
   panel(f,[a,b,[s*w*b1*.90,h*.15,l*(z1+.007)],[s*w*b0*.83,h*.149,l*(z0+.010)]],col);
   panel(f,[a,b,[0,h*y1,l*z1],[0,h*y0,l*z0]],research?0xb2ada0:0x889493);
   f.rod(a,b,.072,col);}
   for(const j of [-.225,-.172,-.118,-.073,.02,.092,.162,.235]){
     const x=s*w*.484;f.rod([x*.97,h*.221,l*j],[x,h*.221,l*j],.118,0x465459);}
 }
 const start=hullH+.3;
 if(frigate){
   const z=cz*l+.04*l,levels=[[start,.202,.050],[.703,.179,.045],[.821,.107,.032],[.901,.075,.024]];
   const ring=([hy,b,d])=>[[-b*.65,-d],[-b,-d*.43],[-b,d*.48],[-b*.7,d],[b*.7,d],[b,d*.5],[b,-d*.42],[b*.69,-d]].map(([x,p])=>[w*x,h*hy,z+l*p*.63]);
   for(let j=1;j<levels.length;j++){const a=ring(levels[j-1]),b=ring(levels[j]);for(let i=0;i<8;i++){const k=(i+1)%8;panel(f,[a[i],a[k],b[k],b[i]],col);}}
   for(const s of sides){f.egg(s*w*.268,h*.657,z,w*.183,h*.063,w*.183,col);f.box(s*w*.188,h*.618,z,w*.284,.21,l*.035,col);}
   platform(f,w,l,h,.891,cz+.04,.362,.035,dark);f.rod([0,h*.892,z],[0,h*.998,z],.115,col);
 }else{
   const z=(research?.198:.025)*l,zFront=(cz-.020)*l;
   for(const station of [z,zFront]){const base=station===zFront?start:.276,end=station===zFront?h*.832:h*.96;
     for(const s of sides)f.rod([s*w*.067,h*base,station],[s*w*.010,end,station+.25],.079,col);
     for(const t of [.37,.59,.82])f.box(0,h*base+(end-h*base)*t,station,w*.179,.108,.355,grey);}
   if(!research){const z=cz*l;f.rod([0,h*.557,z],[0,h*.853,z+.35],w*.022,col,w*.014);
     for(const height of [.681,.765])f.box(0,h*height,z,w*.271,.146,.337,col);}
   platform(f,w,l,h,start-.012,cz-.023,.886,.157,col);
   if(research)for(const s of sides){f.box(s*w*.348,h*.334,.23*l,w*.142,h*.109,l*.073,col);f.egg(s*w*.314,h*.383,l*.123,w*.213,h*.060,l*.099,0xb18f6e);}
 }
}
export function sagres(f,{size:[rig,l,h]}){
 const beam=12,wood=0x947a54,rope=0x655c4c,cloth=0xe5e2cf,red=0xac4d47;
 const st=[[-.414,.017,.184],[-.365,.32,.159],[-.273,.819,.129],[-.16,.996,.101],[.189,1,.086],[.347,.887,.101],[.441,.703,.119],[.491,.277,.111]];
 const rings=st.map(([z,b,y])=>[[-b*beam/2,h*y,z*l],[b*beam/2,h*y,z*l],[b*beam*.458,.70,z*l],[b*beam*.305,0,z*l],[-b*beam*.305,0,z*l],[-b*beam*.458,.70,z*l]]);
 for(let j=1;j<rings.length;j++){const a=rings[j-1],b=rings[j];for(let k=0;k<6;k++){const n=(k+1)%6;panel(f,[a[k],a[n],b[n],b[k]],k===0?wood:k===3?dark:white);}}
 panel(f,rings.at(-1),white);
 for(const s of sides){const edge=rings.map(r=>r[s<0?0:1]);seam(f,edge,.082,wood);
   for(let j=0;j<33;j++){const z=l*(-.312+j*.022),k=st.findIndex(v=>v[0]*l>=z),a=st[k-1],b=st[k],t=(z/l-a[0])/(b[0]-a[0]),x=s*(a[1]+(b[1]-a[1])*t)*beam*.486,y=h*(a[2]+(b[2]-a[2])*t);
     f.rod([x*.995,y*.638,z],[x*1.009,y*.638,z],.139,dark);f.rod([x,y,z],[x,y+.512,z],.039,white);}}
 const bow=[0,h*.260,-l*.5];f.rod([0,h*.153,-l*.379],bow,.245,wood,.091);
 const stations=[[-.216,.928],[.035,1],[.287,.79]];
 let lead=bow;
 for(const [idx,[pos,up]] of stations.entries()){const z=l*pos,head=h*up;
   f.rod([0,h*.108,z],[0,head,z+.65],.33,wood,.083);f.rod(lead,[0,head,z+.65],.044,rope);
   for(const s of sides)for(const dz of [-1.3,.23,1.65])f.rod([s*beam*.44,h*.113,z+dz],[s*.42,head*.636,z+.39],.046,rope);
   if(idx<2){
     for(const [j,[bot,top,span]] of [[.205,.39,.935],[.402,.530,.864],[.548,.67,.757],[.684,.796,.631],[.811,.901,.525]].entries()){
       const y0=head*bot,y1=head*top,width=rig*span;
       const sail=(u,v,offset=0)=>[u*width*(1-.135*v),y0+(y1-y0)*v+.27*(1-4*u*u),z-u*width*.864-1.15*(1-4*u*u)*Math.sin(Math.PI*v)+offset];
       for(let a=0;a<8;a++)for(let b=0;b<3;b++){const x=-.5+a/8,q=b/3;panel(f,[sail(x,q),sail(x+.125,q),sail(x+.125,q+1/3),sail(x,q+1/3)],cloth);}
       f.rod(sail(-.518,1),sail(.518,1),.093,wood);for(const s of sides)f.rod(sail(s*.5,0),[s*beam*.44,h*.135,z+2.36],.038,rope);
       // Each fore- and main square sail carries the red cross with its pale centre.
       const dy=y1-y0,stroke=(u,v,ink,r,offset)=>{const a=sail(u[0],u[1],offset),b=sail(v[0],v[1],offset);
         f.rod(a,b,r,ink);};
       for(const side of sides){const off=side*.072;
         for(const [vec,sc] of [[[[0,.185],[0,.814]],1],[[[-.116,.5],[.116,.5]],.83]]){
           stroke(...vec,red,dy*.064*sc,off);stroke(...vec,cloth,dy*.018*sc,off+side*.057);}
         for(const [u,v] of [[0,.19],[0,.81],[-.116,.5],[.116,.5]]){
           const dx=u?0:.050,dv=u?.083:0;stroke([u-dx,v-dv],[u+dx,v+dv],red,dy*.034,off);}}
     }
   }else{const a=[0,h*.162,z+.16],b=[0,h*.617,z+.26],c=[0,h*.595,z+l*.141],d=[0,h*.189,z+l*.150];
     for(const face of [[a,b,c],[a,c,d]])panel(f,face,cloth);f.rod(a,d,.118,wood);f.rod(b,c,.091,wood);}
   lead=[0,h*.199,z];}
 for(const [z0,z1,top] of [[-.50,-.233,.656],[-.457,-.221,.741],[-.409,-.218,.787],[.05,.266,.612]]){
   const a=[0,h*.239,l*z0],b=[0,h*top,l*z1],c=[.39,h*.210,l*(z1-.008)],p=[.825,h*(.42*top+.14),l*(z0*.30+z1*.70)];
   for(const face of [[a,b,p],[b,c,p],[c,a,p]])panel(f,face,cloth);}
 f.box(0,h*.114,l*.187,5.2,1.28,7.92,white);
}
