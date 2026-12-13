import {panelBody} from "../bundesheer/land-aussendetails.mjs";
import {running} from "../bundesheer/kettenfahrwerk.mjs";
import {tyre} from "../bundesheer/pandur.mjs";
import {panel,seam,parkedWiper} from "../bundesheer/modelloberflaechen.mjs";

const sides=[-1,1],olive=0x626a54,green=0x68725a,shade=0x455042,brown=0x726351;

function body(f,stations,ink){
  const rings=stations.map(([z,low,wide,top,base,belt,roof])=>[
    [-low,base,z],[low,base,z],[wide,belt,z],[top,roof,z],[-top,roof,z],[-wide,belt,z]]);
  for(let i=1;i<rings.length;i++)for(let j=0;j<6;j++){
    const k=(j+1)%6;
    panel(f,[rings[i-1][j],rings[i-1][k],rings[i][k],rings[i][j]],j===0?shade:ink);
  }
  panel(f,rings[0],ink);panel(f,rings.at(-1),ink);
}

export function pasi188(f,{size:[w,l]}){
  const r=.647,fore=-l*.489,roofStart=-l*.352,rear=l*.479;
  for(const z of [-l*.294,l*.007,l*.319]){
    f.rod([-w*.37,r,z],[w*.37,r,z],.117,shade);
    for(const s of sides)tyre(f,s,s*w*.390,z,r,.399);
  }
  body(f,[[fore,.76,1.25,1.16,.867,1.421,1.68],[fore+.39,.91,1.43,1.18,.807,1.564,2.08],
    [roofStart,.89,1.43,1.098,.72,1.628,2.41],[-l*.088,.88,1.45,1.12,.72,1.666,2.44],
    [l*.085,.89,1.46,1.15,.744,1.68,2.49],[rear-.15,.91,1.42,1.09,.743,1.70,2.475],
    [rear,.89,1.36,1.07,.83,1.66,2.438]],green);
  const glassBase=fore+.44,glassTop=roofStart-.035;
  const face=y=>glassBase+(y-2.081)*(glassTop-glassBase)/.332;
  for(const s of sides){
    const a=[s*.045,2.083,glassBase-.035],b=[s*1.092,2.083,glassBase-.035],
      c=[s*1.030,2.414,glassTop-.035],d=[s*.055,2.414,glassTop-.035];
    panel(f,[a,b,c,d],0x42575b);seam(f,[a,b,c,d,a],.023,shade);
    parkedWiper(f,s*.56,.73,2.09,y=>face(y)-.046);
    f.box(s*.55,2.447,(roofStart+glassTop)/2,1.06,.065,.26,olive,.040);
    const xAt=y=>s*(1.43-(y-1.63)*.42)+s*.019;
    const door=[[1.73,roofStart+.11],[1.77,-.92],[2.32,-1.07],[2.32,roofStart+.16]];
    const points=door.map(([y,z])=>[xAt(y),y,z]);
    panel(f,points,olive);seam(f,[...points,points[0]],.021,shade);
    panel(f,[[xAt(2.01)+s*.014,2.01,roofStart+.23],[xAt(2.01)+s*.014,2.01,-1.20],
      [xAt(2.25)+s*.014,2.25,-1.27],[xAt(2.25)+s*.014,2.25,roofStart+.26]],"glass");
    f.rod([s*1.21,2.16,roofStart+.02],[s*1.53,2.29,roofStart-.31],.023,shade);
    f.box(s*1.53,2.32,roofStart-.31,.119,.33,.077,shade);
    f.box(s*1.53,2.32,roofStart-.257,.092,.268,.022,0x8b9895);
    f.box(s*1.102,1.297,fore-.034,.33,.237,.091,shade);
    f.rod([s*1.103,1.291,fore-.076],[s*1.103,1.291,fore-.107],.083,"cream");
    for(const z of [-.79,.91,2.48]){
      const sw=y=>s*(1.483-(y-1.675)*.404);
      panel(f,[[sw(1.69),1.69,z-.36],[sw(1.69),1.69,z+.23],[sw(2.266),2.266,z+.51],[sw(2.357),2.357,z+.12]],z===.91?brown:shade);
    }
    panelBody(f,.42,-1.08,2.54,2.421,2.647,2.61,.12,.12,olive);
    f.parts.at(-1).translate(s*.75,0,0);
  }
  panelBody(f,1.29,-.84,2.48,2.47,2.744,2.69,.20,.17,olive);
  f.egg(.18,2.77,.74,.790,.154,.841,shade);
  f.box(0,1.526,fore-.044,.427,.111,.019,0xbcbfb0);
  f.rod([.73,2.44,roofStart+.14],[.73,2.49,roofStart+.14],.082,shade);
  f.rod([.73,2.49,roofStart+.14],[.73,2.655,roofStart+.14],.070,0xcd8840);
}

export function cv9035(f,{size:[w,l,h]}){
  const z=.08,r=.470;
  running(f,w*.953,l*.868,z,r,7);
  body(f,[[-l*.484,.36*w,.424*w,.421*w,.75,.98,1.27],[-l*.397,.37*w,.476*w,.452*w,.54,1.26,1.43],
    [-l*.173,.375*w,.492*w,.472*w,.53,1.452,1.736],[l*.352,.365*w,.493*w,.473*w,.55,1.48,1.75],
    [l*.466,.356*w,.475*w,.459*w,.75,1.466,1.724]],olive);
  for(const s of sides){
    const x=s*w*.493;
    for(let i=0;i<6;i++){
      const far=(i/6*.738-.30)*l,near=far+l*.122;
      const bottom=.818+(i===0?.13:0);
      panel(f,[[x,bottom,far],[x,bottom-.012,near-.018],[x,1.604,near-.018],[x,1.602,far]],i%3===0?green:olive);
      f.box(x+s*.012,bottom+.018,(near+far)*.5,.046,.043,near-far-.033,0x595e50);
    }
    for(const [zz,colour] of [[-.20,shade],[.043,brown],[.269,shade]]){
      const zz0=l*zz;
      panel(f,[[x+s*.012,1.02,zz0-.24],[x+s*.012,1.02,zz0+.25],[x+s*.012,1.596,zz0+.52],[x+s*.012,1.596,zz0+.08]],colour);
    }
  }
  // Low, broad angular roof silhouette as photographed, with fixed exterior shapes.
  const tz=l*.016;
  body(f,[[tz-1.52,.51,.64,.42,1.771,1.97,2.22],[tz-.89,.76,.91,.72,1.751,2.20,2.44],
    [tz+.63,.77,.92,.73,1.747,2.19,2.45],[tz+1.11,.64,.78,.62,1.779,2.17,2.38]],0x58614f);
  for(const s of sides){
    const cx=s*.738;
    panelBody(f,.39,tz-.46,tz+1.10,1.926,2.298,2.34,.22,.11,olive);
    f.parts.at(-1).translate(cx,0,0);
    f.box(s*w*.348,1.27,-l*.481,.188,.111,.099,shade);
  }
  f.rod([0,2.105,tz-.99],[0,2.14,-l*.479],.060,0x5b625a);
  panelBody(f,.70,tz-.36,tz+.366,2.39,h*.965,h*.962,.119,.080,0x535c4e);
  f.box(.055,h*.96,tz-.106,.335,.193,.263,shade);
  f.box(.055,h*.965,tz-.243,.219,.103,.025,0x455b61);
}

