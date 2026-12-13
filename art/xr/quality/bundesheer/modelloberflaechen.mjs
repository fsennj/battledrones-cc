import {BufferGeometry, Float32BufferAttribute} from "three";

// Surfaces are traced along the local skin instead of using free-floating decals.
export function panel(form, points, colour) {
  const triangles = [];
  for (let i = 1; i < points.length - 1; i++) {
    triangles.push(...points[0], ...points[i], ...points[i + 1],
      ...points[0], ...points[i + 1], ...points[i]);
  }
  const mesh = new BufferGeometry();
  mesh.setAttribute("position", new Float32BufferAttribute(triangles, 3));
  form.part(mesh, colour);
}

export function seam(form, points, radius, colour) {
  for (let i = 1; i < points.length; i++) form.rod(points[i - 1], points[i], radius, colour);
}

// The arm pivots on the frame, with the blade resting just inside the glass.
// edgeY and faceZ describe the actual outer face of the individual pane.
export function parkedWiper(f,cx,span,edgeY,faceZ,upper=false) {
  const inward=upper?-1:1;
  const point=(x,offset,stand)=>[cx+x,edgeY+inward*offset,faceZ(edgeY+inward*offset)-stand];
  const pivot=point(span*.32,-.018,.011), elbow=point(.012,.028,.012);
  f.rod(point(span*.32,-.018,-.018),pivot,.021,"dark");
  f.rod(pivot,elbow,.010,"metal");
  f.rod(point(-span*.43,.035,.010),point(span*.41,.022,.010),.012,"rubber");
}

export function navLight(form, x, y, z, radius) {
  form.egg(x, y, z, radius * 2, radius, radius * 2.6, "frame");
  form.egg(x, y + radius * .33, z, radius * 1.55, radius, radius * 2,
    x < 0 ? 0xbb493e : 0x5ba57c);
}

