import * as T from "three";
import {mergeGeometries,mergeVertices} from "three/addons/utils/BufferGeometryUtils.js";

// Y up, nose towards -Z. All parts are baked before metric calibration.
export const paint={olive:0x586049,light:0x778168,dark:0x3d483e,rubber:0x282b2c,metal:0x596162,glass:0x4d727d,
  frame:0x32454b,red:0xb8483c,white:0xe2ddc8,canvas:0x818368,ochre:0xc0ac83,orange:0xd07936,
  grey:0x8f9798,cream:0xd3c6ac,roof:0x985e45,stone:0x968f81,wood:0x896e54,skin:0xbb8e70};
const glazing=new Set(["glass",0x678089,0x5c727b,0x6c8793,0x637b82,0x536f74,0x52727e,0x5b7880,0x607e80,0x475b62]);
export class Form {
  parts=[];
  joint="hull";
  part(g,ink,x=0,y=0,z=0,rx=0,ry=0,rz=0){
    const geo=g.index?g.toNonIndexed():g;
    geo.deleteAttribute("uv"); geo.computeVertexNormals();
    geo.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,ry,rz)));geo.translate(x,y,z);
    const c=new T.Color(paint[ink]??ink),data=new Float32Array(geo.attributes.position.count*3);
    if(glazing.has(ink)){
      // Baked sky tint reads on a miniature without a transparent draw pass.
      geo.computeBoundingBox();
      const {min,max}=geo.boundingBox, pos=geo.getAttribute("position");
      for(let i=0;i<pos.count;i++){
        const sky=(pos.getY(i)-min.y)/Math.max(.001,max.y-min.y);
        data[i*3]=c.r*(.66+sky*.54);
        data[i*3+1]=c.g*(.70+sky*.58);
        data[i*3+2]=c.b*(.76+sky*.66);
      }
    }else for(let i=0;i<data.length;i+=3)c.toArray(data,i);
    geo.setAttribute("color",new T.BufferAttribute(data,3));geo.userData.joint=this.joint;this.parts.push(geo);
  }
  box(x,y,z,w,h,d,c,rx=0,ry=0,rz=0){this.part(new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz);}
  egg(x,y,z,w,h,d,c){this.part(new T.SphereGeometry(1,14,9).scale(w/2,h/2,d/2),c,x,y,z);}
  rod(a,b,r,c,r2=r){
    const start=new T.Vector3(...a),end=new T.Vector3(...b),v=end.clone().sub(start);
    const g=new T.CylinderGeometry(r2,r,v.length(),10);
    g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));
    this.part(g,c,...start.lerp(end,.5).toArray());
  }
  // Transverse elliptical sections. Vary widths, belly and shoulder heights longitudinally.
  hull(sections,c,segments=10){
    const ring=([z,w,y,h])=>Array.from({length:segments},(_,i)=>{
      const a=(i+.5)*2*Math.PI/segments;return [Math.sin(a)*w,y+Math.cos(a)*h,z];
    });
    const rings=sections.map(ring), v=[];
    for(let j=0;j<rings.length-1;j++)for(let i=0;i<segments;i++){
      const k=(i+1)%segments,a=rings[j],b=rings[j+1];
      v.push(...a[i],...b[i],...a[k],...a[k],...b[i],...b[k]);
    }
    for(const [n,rev] of [[0,false],[rings.length-1,true]])for(let i=1;i<segments-1;i++){
      const ring=rings[n];v.push(...ring[0],...ring[rev?i+1:i],...ring[rev?i:i+1]);
    }
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(v,3));this.part(g,c);
  }
  // Closed wing or roof slab, triangulated in its horizontal plane.
  slab(outline,y,t,c){
    const shape=new T.Shape(outline.map(([x,z])=>new T.Vector2(x,-z)));
    this.part(new T.ExtrudeGeometry(shape,{depth:t,bevelEnabled:false}).rotateX(-Math.PI/2),c,0,y,0);
  }
  wheel(x,y,z,r,t){
    const side=Math.sign(x)||1;
    this.rod([x-t/2,y,z],[x+t/2,y,z],r,"rubber");
    this.rod([x,y,z],[x+side*(t/2+.007),y,z],r*.64,"olive");
    this.rod([x,y,z],[x+side*(t/2+.014),y,z],r*.25,"metal");
  }
  cross(x,y,z,s){
    this.box(x,y,z,s*.05,s,s,"white");
    this.box(x+s*.032,y,z,s*.025,s*.68,s*.21,"red");
    this.box(x+s*.032,y,z,s*.025,s*.21,s*.68,"red");
  }
  finish(row){
    const g=mergeGeometries(this.parts);g.computeBoundingBox();
    const b=g.boundingBox,center=b.getCenter(new T.Vector3()),size=b.getSize(new T.Vector3());
    const [w,l,h]=row.size;g.translate(-center.x,-b.min.y,-center.z);
    // Rotor envelopes depend on blade azimuth; figure equipment keeps its physical width.
    if(row.category==="Hubschrauber")g.scale(1,h/size.y,1);
    // The raised engineering arm extends beyond the transport envelope.
    else if(row.family==="blade")g.scale(w/size.x,w/size.x,w/size.x);
    else if(row.category==="Figuren")g.scale(h/size.y,h/size.y,h/size.y);
    else g.scale(w/size.x,h/size.y,l/size.z);
    const indexed=mergeVertices(g);
    const colors=indexed.getAttribute("color");
    const packed=Uint8Array.from(colors.array,channel=>Math.round(255*channel));
    indexed.setAttribute("color",new T.Uint8BufferAttribute(packed,3,true));
    indexed.computeBoundingBox(); const mesh=new T.Mesh(indexed,new T.MeshStandardMaterial({vertexColors:true,roughness:.82}));
    mesh.name=row.name;return mesh;
  }
}
