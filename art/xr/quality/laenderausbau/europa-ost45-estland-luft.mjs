import {panel} from "../bundesheer/modelloberflaechen.mjs";
import {blades,fin,wheel} from "../bundesheer/luftfahrt.mjs";
import {aircraft} from "./europa-ost45-verkehr.mjs";
import {paint} from "./europa-ost45-wasser.mjs";
const sides=[-1,1], blue=0x3969a9,azure=0x71aadc,cream=0xe0e2db,dark=0x394750;

export function estonian170(f,row){
  aircraft(f,row,"regional");paint(f,{[0xc97645]:azure});
  const [w,l,h]=row.size,b=w*.052,r=b*1.02,y=h*.39;
  const outer=(s,z,a)=>[s*(b+.017)*Math.cos(a),y+(r+.017)*Math.sin(a),z*l];
  for(const s of sides)for(let j=0;j<7;j++){
    const a=.35+j*.116,t=a+.116;
    panel(f,[outer(s,-.30,a),outer(s,.21,a),outer(s,.21,t),outer(s,-.30,t)],j<2?blue:azure);
  }
  for(const s of sides)panel(f,[[s*.09,y+r*.26,l*.307],[s*.09,h*.827,l*.394],[s*.09,h*.752,l*.413],[s*.09,y+r*.36,l*.369]],blue);
}
export function saab340(f,{size:[w,l,h]}){
  const y=h*.382,b=1.13,r=1.16,wing=y-r*.57;
  f.hull([[-.50,.046,-.21,.052],[-.462,.46,-.10,.48],[-.410,.83,0,.875],[-.328,.979,.006,.966],[-.215,1,0,1],[.19,1,0,1],[.298,.837,.096,.83],[.403,.407,.30,.45],[.496,.057,.48,.085]].map(([z,ww,cy,rr])=>[l*z,b*ww,y+cy*r,r*rr]),cream,18);
  for(const s of sides){
    const x=s*w*.197;
    f.slab([[0,-l*.13],[s*w*.455,-l*.059],[s*w*.5,-l*.023],[s*w*.491,l*.025],[s*w*.217,l*.072],[0,l*.123]],wing,.148,cream);
    f.egg(x,wing+.146,-l*.044,1.34,1.31,l*.222,blue);blades(f,x,wing+.160,-l*.146,1.618,4,"prop",dark);
    for(let i=0;i<10;i++)f.egg(s*b*.987,y+.139,l*(-.30+i*.05),.064,.328,.252,"glass");
    panel(f,[[s*.05,y+.33,-l*.458],[s*.69,y+.31,-l*.437],[s*.904,y+.53,-l*.400],[s*.08,y+.78,-l*.423]],"glass");
    for(const [pos,z] of [[-.234,-.166],[-.167,-.033],[-.033,.16]])panel(f,[[s*b*.929,y+.414,l*pos],[s*b*.929,y+.414,l*z],[s*b*.807,y+.673,l*z],[s*b*.807,y+.673,l*pos]],azure);
    f.slab([[0,l*.292],[s*w*.18,l*.383],[s*w*.175,l*.432],[0,l*.397]],y+r*.42,.096,cream);
    f.rod([x,wing,l*.036],[x,.38,l*.052],.105,dark);wheel(f,x,.36,l*.052,.36);
  }
  fin(f,0,y+.37,l*.245,l*.239,h-y-.37,azure,.509);
  for(const s of sides)panel(f,[[s*.07,y+.49,l*.30],[s*.07,h*.849,l*.363],[s*.07,h*.786,l*.382],[s*.07,y+.53,l*.34]],blue);
  wheel(f,0,.291,-l*.285,.291);
}
export function wilga(f,{size:[w,l,h]}){
  const y=h*.504,wy=h*.808,red=0xb34843;
  f.hull([[-.422,.53,y,.53],[-.266,.54,y,.55],[-.136,.592,y,.55],[.119,.58,y,.52],[.303,.303,y+.092,.277],[.474,.064,y+.203,.083]].map(([z,b,cy,r])=>[l*z,b,cy,r]),cream,16);
  f.rod([0,y,-l*.422],[0,y,-l*.434],.49,dark);blades(f,0,y,-l*.444,1.14,2,"prop",dark);
  f.egg(0,y,-l*.452,.283,.283,.29,cream);
  for(const s of sides){
    const a=[s*.603,y+.071,-l*.15],b=[s*.50,wy-.10,-l*.086],c=[s*.517,wy-.116,l*.116],d=[s*.588,y+.031,l*.131];
    panel(f,[a,b,c,d],"glass");panel(f,[a,b,[0,wy-.092,-l*.095],[0,y+.114,-l*.181]],"glass");
    for(const [p,q] of [[a,b],[b,c],[c,d],[[s*.594,y+.047,-.005],[s*.511,wy-.101,.018]]])f.rod(p,q,.033,cream);
    f.slab([[0,-l*.171],[s*w*.479,-l*.162],[s*w*.5,-l*.122],[s*w*.498,l*.026],[s*w*.30,l*.078],[0,l*.087]],wy,.118,cream);
    f.egg(s*w*.488,wy+.057,-l*.053,.151,.152,l*.162,red);
    f.rod([s*.483,y-.27,-l*.08],[s*1.236,.319,-l*.169],.092,cream);wheel(f,s*1.236,.306,-l*.169,.306);
    f.slab([[0,l*.299],[s*w*.168,l*.344],[s*w*.156,l*.432],[0,l*.437]],y+.11,.086,red);
    f.box(s*.583,y-.161,-l*.013,.036,.093,l*.437,red);
  }
  fin(f,0,y+.141,l*.267,l*.209,h-y-.141,red,.399);wheel(f,0,.134,l*.379,.134);
}
