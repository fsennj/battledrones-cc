import {modelSpace,sides} from "./irland-aussenformen6.mjs";
import {rotorcraft} from "../italien/luft.mjs";
import {panel,seam} from "../bundesheer/modelloberflaechen.mjs";
const olive=0x747866,dark=0x444a44,steel=0x92958b,pale=0xe4e2d6;
function skin(m,sections,colour){
  const ring=([z,b,w,y,h])=>[[-b,y,z],[b,y,z],[w,h,z],[-w,h,z]];
  for(let i=1;i<sections.length;i++){const a=ring(sections[i-1]),b=ring(sections[i]);for(let j=0;j<4;j++)m.face([a[j],b[j],b[(j+1)%4],a[(j+1)%4]],colour);}
  m.face(ring(sections[0]),colour);m.face(ring(sections.at(-1)),colour);
}
function roadwheel(f,m,w,l,z,r,colour,b=.125){
  for(const s of sides){f.wheel(s*w*(.5-b*.5),r,z*l,r,w*b);
    f.rod([s*w*.486,r,z*l],[s*w*.507,r,z*l],r*.57,colour);
    for(let i=0;i<8;i++){const a=i*Math.PI/4;f.egg(s*w*.51,r+r*.37*Math.sin(a),z*l+r*.37*Math.cos(a),.022,r*.13,r*.13,steel);}}
}
function museum(f,{size:[w,l,h],id}){
  const m=modelSpace(f,[w,l,h]),white=id==="panhard-aml-90",c=white?pale:olive;
  if(white){for(const z of [-.22,.304])roadwheel(f,m,w,l,z,.49,c,.154);
    skin(m,[[-.365,.25,.403,.21,.409],[-.219,.352,.454,.177,.551],[-.059,.37,.453,.215,.632],[.223,.365,.449,.213,.588],[.457,.275,.397,.274,.543]],c);
    for(const s of sides){for(const z of [-.226,.303]){const p=[[s*.367,.541,z-.122],[s*.505,.507,z-.105],[s*.506,.506,z+.105],[s*.383,.545,z+.124]];m.face(p,c);}
      for(let i=0;i<7;i++)m.oval(s*(.054+i*.051),.355,-.36,.025,.025,.015,dark);
      m.oval(s*.329,.459,-.312,.10,.09,.046,0xb2adb0);m.oval(s*.35,.595,.327,.075,.079,.055,c);}}
  else{for(const s of sides){
    const outline=[[-.401,.30],[-.368,.137],[-.272,.036],[.292,.032],[.412,.157],[.436,.32],[.352,.392],[-.313,.39]];
    const poly=outline.map(([z,y])=>[s*.477,y,z]);m.line([...poly,poly[0]],.088,0x474c47);
    for(const x of [.408,.485]){const shape=outline.map(([z,y])=>[s*x,y,z]);m.line([...shape,shape[0]],.046,0x565a51);}
    for(const z of [-.271,-.134,.003,.14,.277]){const r=.269;f.rod([s*w*.355,r+.05,z*l],[s*w*.478,r+.05,z*l],r,dark);f.rod([s*w*.477,r+.05,z*l],[s*w*.491,r+.05,z*l],r*.74,olive);}
    for(const z of [-.371,.39])f.rod([s*w*.35,h*.284,z*l],[s*w*.479,h*.284,z*l],.209,olive);
    m.box(s*.414,.407,.018,.175,.056,.828,olive);}
    skin(m,[[-.405,.304,.343,.232,.331],[-.23,.329,.419,.214,.56],[-.04,.337,.435,.207,.618],[.29,.331,.433,.20,.606],[.414,.302,.40,.235,.56]],c);}
  // A single display outline preserves the museum specimen's upper silhouette.
  skin(m,[[-.109,.186,.166,.58,.736],[-.028,.305,.248,.584,.899],[.154,.302,.217,.586,.914],[.247,.201,.159,.591,.804]],c);
  m.oval(.109,.935,.106,.183,.109,.092,c);m.line([[0,.755,-.057],[0,.792,-.498]],white?.079:.063,c);
}
function piranha(f,{size:[w,l,h]}){
  const m=modelSpace(f,[w,l,h]);
  for(const z of [-.287,-.099,.102,.295])roadwheel(f,m,w,l,z,.588,olive,.128);
  const rows=[[-.5,.246,.354,.272,.414],[-.368,.317,.452,.244,.575],[-.124,.335,.479,.234,.763],[.328,.357,.479,.246,.769],[.488,.347,.432,.291,.713]];
  skin(m,rows,0x79806c);
  for(const s of sides){for(const [a,b,c] of [[-.13,-.02,0x62675f],[.094,.177,0x64675d],[.262,.292,0x756a63]]){
    m.face([[s*.480,.752,a],[s*.480,.756,b],[s*.446,.581,b-.048],[s*.406,.431,a+.002]],c);}
    m.oval(s*.317,.494,-.439,.096,.066,.028,0xc6c7af);}
  for(const s of sides){m.box(s*.224,.511,.485,.359,.369,.035,olive);m.box(s*.214,.598,.505,.174,.11,.015,dark);m.oval(s*.392,.514,.486,.077,.042,.024,0xab6451);m.line([[s*.423,.774,.24],[s*.423,.801,.38],[s*.211,.785,.44]],.028,steel);}
  m.oval(-.078,.783,-.126,.229,.097,.104,dark);skin(m,[[-.078,.13,.103,.753,.838],[-.042,.189,.154,.762,.904],[.052,.178,.136,.765,.927],[.101,.127,.109,.767,.852]],olive);
  m.oval(.079,.947,.023,.113,.085,.068,dark);
}
function rg(f,{size:[w,l,h]}){
  const m=modelSpace(f,[w,l,h]);
  for(const z of [-.311,.301])roadwheel(f,m,w,l,z,.455,0x666b5b,.139);
  skin(m,[[-.476,.274,.375,.251,.47],[-.377,.313,.419,.225,.51],[-.212,.335,.409,.209,.539],[-.111,.344,.430,.224,.878],[.249,.344,.421,.237,.865],[.325,.337,.417,.230,.57],[.466,.309,.395,.254,.55]],0x696e60);
  for(const s of sides){
    m.face([[s*.029,.563,-.213],[s*.365,.562,-.211],[s*.369,.845,-.121],[s*.026,.852,-.117]],0x61757b);
    for(const z of [-.06,.105])m.box(s*.417,.721,z,.023,.197,.118,0x5e7278);
    for(const z of [-.311,.301])m.box(s*.412,.449,z,.156,.044,.268,0x676e61);
    m.oval(s*.382,.429,-.469,.086,.078,.036,pale);m.oval(s*.327,.303,-.492,.065,.067,.031,pale);
    m.box(s*.445,.823,-.112,.072,.134,.033,dark);}
  m.box(0,.395,-.479,.635,.184,.03,dark);
  for(let j=0;j<7;j++)m.box(0,.319+j*.025,-.496,.621,.009,.012,steel);
  m.box(0,.91,.011,.338,.1,.119,olive);m.box(-.064,.961,.016,.154,.073,.064,dark);
}
function aw(f,row){
  rotorcraft(f,{...row,id:"hh139"});
  const h=row.size[2],mid=h*.41;
  // Dark recessed doorway with the overlapping sliding door parked aft.
  const x=1.173;
  f.box(x,mid-.027,-.02,.037,1.55,1.42,0x373d3c);
  for(const z of [-.704,.674])f.box(x+.025,mid-.02,z,.040,1.529,.043,steel);
  f.box(x+.033,mid+.764,-.017,.038,.047,1.43,steel);
  f.box(x+.019,mid-.735,-.01,.211,.082,1.49,0x565e58);
  f.box(x+.056,mid,.98,.070,1.49,.762,0x707a6a);
  f.box(x+.095,mid+.27,.986,.025,.602,.593,0x647a84);
  for(const s of sides){
    const p=[[s*.077,mid+.276,-3.932],[s*.71,mid+.19,-3.606],[s*.850,mid+.857,-2.624],[s*.075,mid+.965,-2.768]];
    panel(f,p,0x617884);seam(f,[...p,p[0]],.032,0x525c53);
    f.egg(s*.893,mid+1.00,.75,.238,.459,.88,0x475049);
    f.box(s*1.13,mid-.21,1.418,.039,.105,.109,0xdbd8bf);}
}
export const irishParade6={"panhard-aml-90":museum,"fv101-scorpion":museum,piranha,rg32:rg,aw139:aw};
