import { POST } from "./post";
import { SKY_FAR, SUN_DIR } from "./stage";
import { terrainDetail, whiteTexel } from "./terrain-tex";
import type * as THREE from "three";

/**
 * Shader patches for the terrain's own materials (on top of the fog-of-war
 * patch every lit material gets, see materials.ts):
 *
 * - **Ground**: high-resolution surface grain over the painted terrain; and the
 *   world past the map's edge (the skirt) dims and greys, so the
 *   battlefield's bounds read at a glance, its mirrored paint blurring into
 *   the biome's open ground within a few tiles and fading into the sky.
 *   Where the outcrops' heightfield turns steep the draped paint would smear
 *   into streaks, so their cliff walls (on the rock tiles only: the slope's
 *   foot on the ground beyond keeps its paint) fade to the biome's rock
 *   material itself (the texture the painter used for the outcrops),
 *   projected sideways in world space: real stone, strata running level, in
 *   the colour of the painted rock around it.
 * - **Crags**: the same rock material projected in world space onto every
 *   facet along the axis it faces most, over the crag's own colour.
 * - **Liquids**: water with lapping shore foam and sun glints; an icy sea
 *   of drifting floes; lava with a cooled crust cracking over glowing flows.
 *   Past the edge the water and ice thin away within a few tiles.
 *
 * Under the fog of war the skirt shows exactly what's known of the map
 * tile it mirrors (its fog lookup is mirrored too), so it reveals nothing.
 *
 * All variation comes from uniforms, so every map shares the programs.
 */

type Shader = THREE.WebGLProgramParametersWithUniforms;

/** Declarations after the fog-of-war ones (they need its uniforms). */
const EDGE_DECL = /* glsl */ `
uniform sampler2D uTNoise;
uniform vec3 uFarColor;
uniform float uSkirt;
uniform float uNear;
/** How far outside the map (tiles) a world point is; 0 inside. */
float bdOutside( vec2 p ) {
  vec2 o = max( -p, p - ( uFowSize - 2.0 ) );
  return length( max( o, 0.0 ) );
}
/** The map point a point past the edge mirrors (the skirt is the map reflected across its edges). */
vec2 bdMirror( vec2 p ) {
  vec2 L = uFowSize - 2.0;
  return clamp( L - abs( abs( p ) - L ), vec2( 0.0 ), L );
}
/** Out of bounds: a little darker and greyer right from the edge. */
vec3 bdDim( vec3 c, float od ) {
  float k = smoothstep( 0.0, 0.55, od );
  float l = dot( c, vec3( 0.3, 0.55, 0.15 ) );
  return mix( c, vec3( l ), k * 0.6 ) * ( 1.0 - k * 0.5 );
}
`;

/**
 * The paint as a graded print: a vibrance lift and a gentle contrast curve, done in gamma
 * space — where the artist painted and where the eye reads colour. The painted maps are
 * mid-tone and the light on the battlefield is cool and dim, so at gameplay zoom the ground
 * flattens toward grey; this puts the colour and the separation back without inventing hues.
 * (Its own block: the ground's declarations need the fog-of-war uniforms, the crags' don't.)
 */
const GRADE_DECL = /* glsl */ `
vec3 bdGrade( vec3 c ) {
  vec3 g = pow( max( c, vec3( 0.0 ) ), vec3( 0.4545 ) );
  float l = dot( g, vec3( 0.2126, 0.7152, 0.0722 ) );
  g = mix( vec3( l ), g, 1.10 );
  g = clamp( ( g - 0.5 ) * 1.06 + 0.495, 0.0, 1.0 );
  return pow( g, vec3( 2.2 ) );
}
`;

/** The fog of war past the edge: what's known of the map tile there mirrors. */
const FOG_LOOKUP = "fowAt( fp )";
const FOG_MIRRORED = "fowAt( bdMirror( fp ) )";

/**
 * The sky's horizon layers, shared by reference with stage.ts SKY_FAR: the fade colour gains
 * the same lighter horizon band and sun-side glow the dome shows on the fade's own ray, so
 * the land dissolves into the sky's colour, not a flat haze. Declared by both ground and liquid.
 */
const FAR_FADE_DECL = /* glsl */ `
uniform vec3 uFarLift;
uniform vec3 uFarGlow;
uniform vec3 uFarSun;
`;

/** After everything, fog included: fade into the sky colour toward the skirt's end. */
const FAR_FADE = /* glsl */ `
  {
    float k = smoothstep( 0.0, uSkirt, bdOutside( vFowW.xz ) );
    ${POST ? "gl_FragColor = sRGBTransferOETF( gl_FragColor ); // (post: this mix is display-space)" : ""}
    // the fade colour is the sky's own colour on this ray: haze, plus the horizon lift and the
    // sun's side glow (SKY_FAR, matched to stage.ts Sky) so sky and land meet with no seam
    vec3 ray = normalize( vFowW - cameraPosition );
    vec3 far = uFarColor
      + uFarLift * exp( - abs( ray.y ) * 14.0 )
      + uFarGlow * pow( max( 0.0, dot( normalize( ray.xz ), normalize( uFarSun.xz ) ) ), 3.0 )
        * exp( - max( 0.0, - ray.y ) * 2.4 );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, far, k );
    ${POST ? "gl_FragColor = sRGBTransferEOTF( gl_FragColor );" : ""}
  }
  #include <premultiplied_alpha_fragment>
`;

/** The rock material (declared after the fog-of-war ones). */
const ROCK_DECL = /* glsl */ `
uniform sampler2D uRock;
uniform vec3 uRockNorm;
uniform vec4 uRockK;
/**
 * The rock material's mip level for a footprint whose screen derivatives (in texture repeats) are dx, dy:
 * one level for every fetch (explicit, so the fetches can sit in branches and skip gradient sampling).
 */
float bdRockLod( vec3 dx, vec3 dy ) {
  return 0.5 * log2( max( max( dot( dx, dx ), dot( dy, dy ) ), 1e-12 ) ) + uRockK.w;
}
/**
 * The rock material's colour t as detail around 1: the texture's own average divided out, its contrast set
 * (on its brightness: its hues stay its own, so a grey pebble in red sandstone doesn't turn blue).
 */
vec3 bdRockDetail( vec3 t ) {
  vec3 d = t * uRockNorm;
  return d * max( 1.0 + ( dot( d, vec3( 0.3, 0.59, 0.11 ) ) - 1.0 ) * ( uRockK.y - 1.0 ), 0.0 );
}
`;

export interface RockUniforms {
  /** The biome's tileable rock material (sRGB). */
  uRock: { value: THREE.Texture | null };
  /** 1 / the texture's average colour (linear), per channel. */
  uRockNorm: { value: THREE.Color };
  /**
   * x: texture repeats per tile, y: detail contrast (1 = the texture's own), z: how much darker the cliff
   * walls' foot is, w: mip offset (log2 of the texture's size, plus a bias).
   */
  uRockK: { value: THREE.Vector4 };
}

export interface EdgeUniforms {
  uTNoise: { value: THREE.Texture | null };
  /** The sky (clear) colour, sRGB-encoded like the final fragment. */
  uFarColor: { value: THREE.Color };
  /** Skirt width (tiles): fully faded there. */
  uSkirt: { value: number };
  /** How far out (tiles) the mirrored paint has given way to open ground. */
  uNear: { value: number };
}

export interface GroundUniforms extends EdgeUniforms {
  /** Coastal grass grows inland, leaving a continuous beach. */
  uMeadow: { value: number };
  /** Grain contrast, north-west emboss of the grain, sharpening of the paint. */
  uDetail: { value: THREE.Vector3 };
  /** RGB paint multipliers and desaturation, per biome. */
  uGroundGrade: { value: THREE.Vector4 };
  /** The biome's open ground (linear), which the skirt eases into. */
  uFarGround: { value: THREE.Color };
}

export interface SurfaceUniforms {
  uSurfaceDetail: { value: THREE.Texture | null };
  uSoil: { value: THREE.Texture | null };
  uSubsoil: { value: THREE.Texture | null };
  uGravel: { value: THREE.Texture | null };
  uRoad: { value: THREE.Texture | null };
  uSurfaceMask: { value: THREE.DataTexture };
  /**
   * Shore distance per tile, 0 at the water and 1 a tile inland (terrain-tex.ts: shoreMask).
   * Optional: without it the ground simply has no wet band, so nothing needs wiring.
   */
  uShore?: { value: THREE.Texture | null };
}

/**
 * The cliff walls (ground shader, after the paint): where the land is steep and on the rock itself, fade to
 * the rock material projected onto the wall (so it never shows stretched down the slope like the paint does),
 * in the colour of the painted rock around it. The colour, the rock share and whether a vertex is steep at all
 * come per vertex (vStone, vSteep: see Terrain3D.stoneAt), so flat ground and flat rock tops skip it all; the
 * rest takes the two side projections, v up the wall (so strata lie level and line up where the two meet),
 * blended by the horizontal normal sharpened hard, so most of a wall fetches once.
 */
const CLIFF_WALLS = /* glsl */ `
      {
        // (the world position's screen derivatives, for the mip level: taken while control flow is uniform)
        vec3 rdx = dFdx( vFowW );
        vec3 rdy = dFdy( vFowW );
        if ( vStone.a > 0.45 && vSteep > 0.0 ) {
          vec3 wn = normalize( ( vec4( vNormal, 0.0 ) * viewMatrix ).xyz );
          vec2 w = wn.xz * wn.xz;
          w *= w;
          w *= w;
          w = max( w / max( w.x + w.y, 1e-6 ) - 0.1, 0.0 );
          w /= w.x + w.y;
          // steep enough that the projections aren't stretched much (on a slope that also faces between
          // them, the stone would smear along it like the paint): their foreshortening, 1 on a sheer face;
          // and on the rock (1 inside a rock tile, 1/2 on its edge)
          float wall = smoothstep( 0.45, 0.65, dot( w, abs( wn.xz ) ) ) * smoothstep( 0.45, 0.7, vStone.a );
          if ( wall > 0.004 ) {
            vec3 p = vFowW * uRockK.x;
            float lod = bdRockLod( rdx * uRockK.x, rdy * uRockK.x );
            vec3 t = vec3( 0.0 );
            if ( w.x > 0.0 ) t += textureLod( uRock, p.zy, lod ).rgb * w.x;
            if ( w.y > 0.0 ) t += textureLod( uRock, p.xy + vec2( 0.37, 0.0 ), lod ).rgb * w.y;
            // (darker toward the foot, where the wall is in its own and the ground's shade)
            float foot = 1.0 - uRockK.z * ( 1.0 - smoothstep( 0.3, 0.8, vFowW.y ) );
            diffuseColor.rgb = mix( diffuseColor.rgb, bdRockDetail( t ) * vStone.rgb * foot, wall );
          }
        }
        // the talus at a cliff's foot: its own stone, spread over the slope in a top-down projection
        // and broken up by the grit, so the wall's foot blends into the ground instead of ending on a crease
        float talus =
          smoothstep( 0.16, 0.5, vSteep ) * ( 1.0 - smoothstep( 0.55, 0.86, vSteep ) ) * smoothstep( 0.25, 0.6, vStone.a );
        if ( talus > 0.004 ) {
          vec3 rp = vFowW * uRockK.x;
          vec3 stone = bdRockDetail(
            textureLod( uRock, rp.xz + vec2( 0.19, 0.53 ), bdRockLod( rdx * uRockK.x, rdy * uRockK.x ) ).rgb
          );
          // explicit gradients: inside the talus branch the implicit derivatives are undefined
          float rubble = textureGrad(
            uDetail2, vFowW.xz * 0.5 + vec2( 0.13, 0.41 ),
            0.5 * vec2( dFdx( vFowW.x ), dFdx( vFowW.z ) ),
            0.5 * vec2( dFdy( vFowW.x ), dFdy( vFowW.z ) )
          ).r;
          diffuseColor.rgb = mix(
            diffuseColor.rgb,
            stone * vStone.rgb * ( 0.7 + 0.38 * rubble ) * ( 0.76 + 0.28 * vFowW.y ),
            talus * ( 0.4 + 0.32 * rubble )
          );
        }
      }`;

// Keep the painted light and shadow, including the dark tracks under the road texture.
// Coarse mip luminance separates broad changes in exposure from local surface relief.
const LAYER_DECL = /* glsl */ `
uniform sampler2D uSurfaceDetail, uSurfaceMask;
uniform sampler2D uSoil, uSubsoil, uGravel, uRoad;
vec3 bdLayer(sampler2D layer, vec2 uv, vec3 base, float weight) {
  vec2 dx = dFdx(uv), dy = dFdy(uv);
  if (weight < 0.003 || textureSize(layer, 0).x <= 1) return base;
  const vec3 luma = vec3(0.28, 0.59, 0.13);
  vec3 pigment = textureGrad(layer, uv, dx, dy).rgb;
  float light = dot(textureLod(layer, uv, 6.0).rgb, luma);
  float value = dot(base, luma);
  vec3 balanced = (pigment + 0.025) * ((value + 0.015) / (light + 0.025));
  return min(mix(balanced, pigment, 0.24), vec3(value * 2.3 + 0.06));
}
`;

/**
 * Roads (ground shader, with the surface mask): the painted road ends on a hard tile edge, so its rim
 * becomes gravel, its asphalt scuffs along the wear streaks, and the aggregate polishes where traffic runs.
 * `mdt` is the material detail, `dClose` how much close-up detail this pixel carries.
 */
const ROAD_WEAR = /* glsl */ `
        {
          vec4 sw = texture2D( uSurfaceMask, bdMirror( wp ) / ( uFowSize - 2.0 ) );
          float road = sw.b;
          vec2 field = texture2D( uTNoise, wp * 0.031 + vec2(0.39, 0.07) ).rg;
          vec2 broken = texture2D( uTNoise, wp * 0.137 ).rg;
          float fleck = ( mdt.r - 0.5 ) * 0.5 + ( g0 - 0.5 ) * 0.42;
          float track = smoothstep(0.28,0.75,road+fleck*0.62+(broken.r-0.5)*0.22);
          if ( uMeadow > 0.0 ) {
            // Mix dry grass, damp moss and exposed soil at different scales. The
            // painted tracks survive even where they extend past a road tile.
            float scatter = field.r * 0.57 + broken.g * 0.31 + mdt.a * 0.12 + fleck * 0.45;
            vec3 clay = diffuseColor.rgb;
            float base = dot( clay, vec3( 0.28, 0.59, 0.13 ) );
            float fertile = smoothstep(0.28,0.78,sdd+0.12*(broken.r-0.5)) * (1.0-sw.a);
            float soil = smoothstep(0.56,0.78,scatter);
            vec3 turf = mix(vec3(0.054,0.106,0.047),vec3(0.159,0.196,0.078),
              smoothstep(0.2,0.78,field.g*0.68+broken.r*0.32+fleck*0.68));
            turf = mix(turf,vec3(0.172,0.125,0.073),soil);
            // Keep painted highlights and cavities visible at every mip level.
            float grain = textureSize(uSurfaceDetail,0).x > 1 ? texture2D(uSurfaceDetail,wp*0.21).r-0.5 : 0.0;
            turf *= (0.84 + 0.63 * clamp(base,0.02,0.55)) *
              clamp(0.93+(scatter-0.5)*0.55+fleck*0.65+(grain*1.2+gritLit*2.7)*dClose,0.50,1.54);
            vec3 path = mix(vec3(0.265,0.183,0.113)*(0.98+fleck+gritLit*1.8),clay*vec3(0.97,0.89,0.78),0.36);
            path *= 1.0 - 0.28 * smoothstep(0.24,0.48,road) * (1.0 - smoothstep(0.53,0.85,road));
            vec3 meadow = mix(turf,path,track);
            float land = smoothstep(0.23,0.83,sw.r+sw.b+0.4*fleck);
            // Cooler shadowed grass along the treeline, sunlit straw on open ground.
            vec3 grassTint = mix(vec3(0.70,0.87,0.91), vec3(1.06,1.15,0.96), smoothstep(0.24,0.70,field.g));
            meadow *= mix(grassTint, vec3(1.0), max(track,soil));
            diffuseColor.rgb = mix(clay,meadow,land * fertile * uMeadow);
          }
          // Two independently rotated fields break up mirrored repeats across chunk seams.
          vec2 warped = wp + 0.56 * (field - 0.5) + 0.10 * (broken - 0.5);
          vec2 uv = mat2(0.132,0.058,-0.058,0.132) * warped;
          vec2 uv2 = mat2(-0.081,0.17,0.17,0.081) * warped + vec2(0.25,0.43);
          float patches = smoothstep(0.32,0.71,field.g*0.58+broken.r*0.35+mdt.a*0.07+fleck*0.40);
          vec3 paint = diffuseColor.rgb;
          float rough = smoothstep(0.22,0.77,sw.g+fleck*0.58+(broken.g-0.5)*0.33);
          float landMask = smoothstep(0.12,0.85,sw.r+sw.g+sw.b) * (1.0-sw.a);
          float blend = landMask * (0.28+0.52*dClose) * (1.0-smoothstep(0.0,0.6,od))
            * (1.0-smoothstep(0.09,0.23,groundPx));
          float soilWeight = blend * (1.0-track) * (1.0-rough);
          vec3 earth = mix(bdLayer(uSoil,uv,paint,soilWeight*(1.0-patches)),
                           bdLayer(uSubsoil,uv2,paint,soilWeight*patches),patches);
          vec3 rubble = bdLayer(uGravel,uv2*1.14,paint,rough*(1.0-track)*blend);
          vec3 paving = bdLayer(uRoad,wp*0.19,paint,track*blend);
          vec3 surface = mix(mix(earth,rubble,rough),paving,track);
          diffuseColor.rgb = mix(paint,surface,blend);
          // Only bare scree has stone joints. The snow, soil and roads keep their own grain.
          diffuseColor.rgb *= 1.0 - seam * 0.23 * rough * dClose;
          // the painted road ends on a hard tile edge; a thin shoulder of its own gravel, patchily
          // laid, breaks that edge up without drawing the road's outline in
          float rim = smoothstep( 0.22, 0.5, road ) * ( 1.0 - smoothstep( 0.5, 0.78, road ) );
          vec3 gravel = mix( diffuseColor.rgb, vec3( 0.38, 0.36, 0.33 ), 0.55 ) * ( 0.8 + 0.5 * mdt.r );
          diffuseColor.rgb = mix( diffuseColor.rgb, gravel, rim * ( 0.2 + 0.24 * mdt.g ) * dClose * (1.0-uMeadow) );
          // worn pale scuffs along the wear streaks (the paint is gone there), the road's tone flattened
          float scuff = smoothstep( 0.6, 0.92, mdt.g );
          float rl = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
          diffuseColor.rgb = mix( diffuseColor.rgb, mix( diffuseColor.rgb, vec3( rl * 1.12 ), 0.38 ), scuff * road * dClose );
          // the road's own sheen: fine streaks of crushed, polished aggregate
          diffuseColor.rgb *= 1.0 + ( mdt.g - 0.5 ) * 0.1 * road;
        }`;

/** Replace a shader chunk, or throw if it's gone (a three.js update renamed it): the patch would silently do nothing. */
function swap(src: string, anchor: string, by: string): string {
  if (!src.includes(anchor)) throw new Error(`terrain: ${anchor} not found`);
  return src.replace(anchor, by);
}

/**
 * Patch the painted ground material (call from `fogged`'s `also`); with `rock`, its cliff walls show the rock
 * material (the geometry then carries `aStone` and `aSteep`, see Terrain3D.stoneAt).
 */
export function patchGround(
  s: Shader,
  u: GroundUniforms,
  rock: RockUniforms | null = null,
  surface: SurfaceUniforms | null = null,
  extra: Partial<SurfaceUniforms> = {}
): void {
  Object.assign(s.uniforms, u, rock ?? {}, surface ?? {}, extra);
  // the ground's own material detail (terrain-tex.ts): the patch carries it, so no uniform list grows
  s.uniforms.uDetail2 ??= { value: terrainDetail() };
  // …and the shore's wet band, which stays off (a full white mask) on a map that isn't given one
  s.uniforms.uShore ??= { value: whiteTexel() };
  if (!s.uniforms.uShore.value) s.uniforms.uShore.value = whiteTexel();
  // the sky's horizon layers for the far fade, shared by reference (stage.ts SKY_FAR)
  s.uniforms.uFarLift ??= { value: SKY_FAR.lift };
  s.uniforms.uFarGlow ??= { value: SKY_FAR.glow };
  s.uniforms.uFarSun ??= { value: SUN_DIR.clone() };
  let attributes = "attribute float aContactShade;\nvarying float vContactShade;";
  let varyings = "vContactShade = aContactShade;";
  if (rock) {
    attributes += "\nattribute vec4 aStone;\nattribute float aSteep;\nvarying vec4 vStone;\nvarying float vSteep;";
    varyings += "\nvStone = aStone;\nvSteep = aSteep;";
  }
  s.vertexShader = swap(s.vertexShader, "#include <common>", `#include <common>\n${attributes}`);
  s.vertexShader = swap(s.vertexShader, "#include <begin_vertex>", `#include <begin_vertex>\n${varyings}`);
  if (!s.fragmentShader.includes(FOG_LOOKUP)) throw new Error("terrain: fog lookup not found");
  s.fragmentShader = s.fragmentShader
    .replace(FOG_LOOKUP, FOG_MIRRORED)
    .replace(
      "#include <fog_pars_fragment>",
      `#include <fog_pars_fragment>\n${EDGE_DECL}\n${FAR_FADE_DECL}\n${rock ? `${ROCK_DECL}\nvarying vec4 vStone;\nvarying float vSteep;` : ""}
      ${surface ? LAYER_DECL : ""}
      uniform sampler2D uShore;
      uniform sampler2D uDetail2;
      uniform vec3 uDetail;
      uniform vec4 uGroundGrade;
      uniform float uMeadow;
      uniform vec3 uFarGround;
      varying float vContactShade;
      ${GRADE_DECL}`
    )
    .replace(
      "#include <map_fragment>",
      /* glsl */ `float od = bdOutside( vFowW.xz );
      // At overview zoom or reduced resolution, a pixel spans more ground. Keep the painted
      // mipmaps in charge there so the close-up emboss and sharpen don't turn to noise.
      float groundPx = max( length( dFdx( vFowW.xz ) ), length( dFdy( vFowW.xz ) ) );
      float closeDetail = 1.0 - smoothstep( 0.035, 0.12, groundPx );
      #ifdef USE_MAP
      {
        // past the edge the mirrored paint blurs (a coarser mip), so it never reads as a copy of the map
        float blur = min( od * 1.3, 5.0 );
        diffuseColor *= texture2D( map, vMapUv, blur );
        // At magnification a mip bias can still sample level zero twice. Use an actual coarser mip.
        float sharp = mix( uDetail.z, -0.35, smoothstep( 0.35, 0.8, vFowW.y ) ) * closeDetail
          * ( 1.0 - smoothstep( 0.0, 1.0, od ) );
        vec2 paintSize = vec2( textureSize( map, 0 ) );
        vec2 paintDx = dFdx( vMapUv ) * paintSize;
        vec2 paintDy = dFdy( vMapUv ) * paintSize;
        if ( abs( sharp ) > 0.001 ) {
          float paintLod = 0.5 * log2( max( 1.0, max( dot( paintDx, paintDx ), dot( paintDy, paintDy ) ) ) );
          vec3 soft = textureLod( map, vMapUv, paintLod + 1.35 + blur ).rgb;
          const vec3 luminance = vec3( 0.2126, 0.7152, 0.0722 );
          float contrast = dot( diffuseColor.rgb - soft, luminance ) / max( 0.03, dot( diffuseColor.rgb, luminance ) );
          diffuseColor.rgb *= 1.0 + clamp( contrast * sharp, -0.22, 0.22 );
        }
        ${surface ? /* glsl */ `
        // 512 texels over four tiles, in world space so paint chunk boundaries do not break the detail.
        vec2 detailUv = mat2( 0.238, 0.077, -0.077, 0.238 ) * vFowW.xz;
        vec2 detailDx = dFdx( detailUv );
        vec2 detailDy = dFdy( detailUv );
        if ( closeDetail > 0.0 && od < 0.45 && textureSize(uSurfaceDetail,0).x > 1 ) {
          vec2 samplePoint = bdMirror( vFowW.xz );
          vec4 weights = textureLod( uSurfaceMask, samplePoint / ( uFowSize - 2.0 ), 0.0 );
          vec3 detail = textureGrad( uSurfaceDetail, detailUv, detailDx, detailDy ).rgb - 0.5;
          // The apron joints in the painted map line up with the tile grid.
          vec2 grid = abs( fract( samplePoint + 0.5 ) - 0.5 );
          float joint = 1.0 - smoothstep( 0.008, 0.026 + 0.5 * groundPx, min( grid.x, grid.y ) );
          float grain = mix( dot( weights.rgb, detail ) * 0.8, detail.b * 0.55 - 0.17 * joint, weights.a );
          diffuseColor.rgb *= 1.0 + grain * closeDetail * ( 1.0 - smoothstep( 0.0, 0.45, od ) );
        }` : ""}
      }
      #endif`
    )
    .replace(
      "#include <color_fragment>",
      /* glsl */ `#include <color_fragment>
      float luma = dot( diffuseColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) );
      diffuseColor.rgb = mix( diffuseColor.rgb, vec3( luma ), uGroundGrade.w ) * uGroundGrade.rgb;
      ${rock ? CLIFF_WALLS : ""}
      {
        vec2 wp = vFowW.xz;
        if ( od > 0.0 ) {
          // past the edge the land gives way to the biome's open ground, rolling in tone
          float roll = texture2D( uTNoise, wp * 0.045 ).r;
          diffuseColor.rgb = mix( diffuseColor.rgb, uFarGround * ( 0.78 + 0.44 * roll ), smoothstep( 1.0, uNear, od ) );
        }
        // fine grain (on a grid turned off the tile axes, so its repeat never lines up), and the same
        // grain a hair to the south-east: their difference lights it from the north-west like the paint
        vec2 gp = mat2( 0.66, 0.29, -0.29, 0.66 ) * wp;
        float g0 = texture2D( uTNoise, gp ).r;
        float g1 = texture2D( uTNoise, gp + vec2( 0.0045, 0.0035 ) ).r;
        diffuseColor.rgb *= 1.0 + ( g0 - 0.5 ) * uDetail.x + ( g1 - g0 ) * uDetail.y * closeDetail;
        {
          // The ground's own material, two tiles a repeat: grit that catches the light, stone joints
          // between the slabs, a broad tonal blotch — so the paint reads as a surface, not a print.
          vec4 mdt = texture2D( uDetail2, wp * 0.5 + vec2( 0.13, 0.41 ) );
          float dClose = closeDetail * ( 1.0 - smoothstep( 0.0, 0.6, od ) );
          // broad tonal blotch: the ground is not one flat colour anywhere
          diffuseColor.rgb *= 0.88 + 0.24 * mdt.a;
          // grit, embossed the same way as the paint, so it has a lit and a shaded side
          float gritLit = texture2D( uDetail2, wp * 0.5 + vec2( 0.1316, 0.4112 ) ).r - mdt.r;
          diffuseColor.rgb *= 1.0 + ( ( mdt.r - 0.5 ) * 0.17 + gritLit * 3.2 ) * dClose;
          // pebbles, dry seed and chaff at four times the density: what the ground is actually made of,
          // and what a close camera sees. Lit on the north-west, shadowed to the south-east.
          float peb = texture2D( uDetail2, wp * 2.0 + vec2( 0.71, 0.29 ) ).r;
          float pebLit = texture2D( uDetail2, wp * 2.0 + vec2( 0.7116, 0.2912 ) ).r - peb;
          float speck = smoothstep( 0.74, 0.96, peb );
          diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 1.34, 1.24, 1.04 ), speck * 0.6 * dClose );
          diffuseColor.rgb *= 1.0 + pebLit * 2.6 * dClose;
          // the joints between the slabs of rock the ground is broken into
          float seam = 1.0 - smoothstep( 0.0, 0.03, mdt.b );
          // wet ground at the water line: darker and denser where the water has been, and a line of
          // flotsam — pale grit and shells — at the last wave's reach. (uShore defaults to a white
          // texel where no shore mask is wired, and then this is simply nothing.)
          float sdd = texture2D( uShore, bdMirror( wp ) / ( uFowSize - 2.0 ) ).r;
          float dry = smoothstep( -0.02, 0.03, vFowW.y );
          float wet = ( 1.0 - smoothstep( 0.02, 0.24, sdd ) ) * dry;
          diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * vec3( 0.66, 0.64, 0.6 ), wet * 0.7 );
          float drift = smoothstep( 0.05, 0.11, sdd ) * ( 1.0 - smoothstep( 0.13, 0.22, sdd ) )
            * smoothstep( 0.3, 0.7, mdt.b ) * dry;
          diffuseColor.rgb = mix( diffuseColor.rgb, vec3( 0.46, 0.44, 0.4 ) * ( 0.75 + 0.5 * mdt.r ), drift * 0.6 );
          ${surface ? ROAD_WEAR : ""}
        }
        diffuseColor.rgb *= 1.0 - vContactShade;
        // the graded print (the skirt's mirrored paint is already the map's own, dimmed by bdDim)
        diffuseColor.rgb = mix( diffuseColor.rgb, bdGrade( diffuseColor.rgb ), 1.0 - smoothstep( 1.0, uNear, od ) );
        diffuseColor.rgb = bdDim( diffuseColor.rgb, od );
      }`
    )
    .replace("#include <premultiplied_alpha_fragment>", FAR_FADE);
}

/**
 * Patch the crags' material (call from `fogged`'s `also`): the rock material projected in world space onto
 * each flat facet along the axis it faces most (one fetch; where two facets meet, the stone breaks with the
 * light), as detail over the crag's own vertex colour.
 */
export function patchCrag(s: Shader, rock: RockUniforms): void {
  Object.assign(s.uniforms, rock);
  const f = swap(s.fragmentShader, "#include <fog_pars_fragment>", `#include <fog_pars_fragment>\n${GRADE_DECL}${ROCK_DECL}`);
  s.fragmentShader = swap(
    f,
    "#include <color_fragment>",
    /* glsl */ `#include <color_fragment>
      {
        // (flat facets: the face normal straight from the world position's screen derivatives)
        vec3 rdx = dFdx( vFowW ) * uRockK.x;
        vec3 rdy = dFdy( vFowW ) * uRockK.x;
        vec3 a = abs( cross( rdx, rdy ) );
        vec3 p = vFowW * uRockK.x;
        vec2 uv = a.x > max( a.y, a.z ) ? p.zy : a.z > a.y ? p.xy + vec2( 0.37, 0.0 ) : p.xz + vec2( 0.19, 0.53 );
        diffuseColor.rgb *= bdRockDetail( textureLod( uRock, uv, bdRockLod( rdx, rdy ) ).rgb );
        // graded like the ground it stands on, so the two stay one image
        diffuseColor.rgb = bdGrade( diffuseColor.rgb );
      }`
  );
}

export interface LiquidUniforms extends EdgeUniforms {
  uLiquid: { value: THREE.Texture | null };
  uShallow: { value: THREE.Color };
  uDeep: { value: THREE.Color };
  /** The open sea's colour, far past the coastal shelf (only Terrain.Deep is that deep). */
  uAbyss: { value: THREE.Color };
  /** 0 water, 1 lava, 2 icy sea. */
  uMode: { value: number };
  uWT: { value: number };
}

/** Patch the water / lava / ice surface material (call from `fogged`'s `also`). */
export function patchLiquid(s: Shader, u: LiquidUniforms): void {
  Object.assign(s.uniforms, u);
  // the sun in WORLD space: directionalLights[0].direction is view space, and the glint's
  // normal and view vectors here are world space — same constant as the stage's SUN_DIR
  s.uniforms.uSunWorld ??= { value: SUN_DIR.clone() };
  // the sky's horizon layers for the far fade, shared by reference (stage.ts SKY_FAR)
  s.uniforms.uFarLift ??= { value: SKY_FAR.lift };
  s.uniforms.uFarGlow ??= { value: SKY_FAR.glow };
  s.uniforms.uFarSun ??= { value: SUN_DIR.clone() };
  s.vertexShader = s.vertexShader
    .replace("#include <common>", "#include <common>\nattribute float aDepth;\nvarying float vDepth;\nvarying vec2 vXZ;\nuniform float uWT;")
    .replace(
      "#include <begin_vertex>",
      /* glsl */ `#include <begin_vertex>
      vDepth = aDepth;
      vXZ = position.xz;
      transformed.y += sin( position.x * 1.7 + uWT * 1.3 ) * 0.008 + cos( position.z * 1.3 + uWT * 1.1 ) * 0.008;`
    );
  if (!s.fragmentShader.includes(FOG_LOOKUP)) throw new Error("terrain: fog lookup not found");
  s.fragmentShader = s.fragmentShader
    .replace(FOG_LOOKUP, FOG_MIRRORED)
    .replace("#include <common>", "#include <common>\nvarying float vDepth;\nvarying vec2 vXZ;\nuniform sampler2D uLiquid;")
    .replace("#include <fog_pars_fragment>", `#include <fog_pars_fragment>\n${EDGE_DECL}\n${FAR_FADE_DECL}\nuniform vec3 uShallow; uniform vec3 uDeep; uniform vec3 uAbyss; uniform float uMode; uniform float uWT; uniform vec3 uSunWorld;`)
    .replace(
      "#include <color_fragment>",
      /* glsl */ `#include <color_fragment>
      float od = bdOutside( vXZ );
      float dk = smoothstep( 0.0, uMode < 0.5 ? 0.42 : 0.32, vDepth );
      vec3 lavaGlow = vec3( 0.0 );
      vec2 waterTilt = vec2( 0.0 );
      vec3 wc;
      float alpha;
      if ( uMode < 0.5 ) {
        float n1 = texture2D( uTNoise, vXZ * 0.06 + vec2( uWT * 0.009, uWT * 0.005 ) ).r;
        float n2 = texture2D( uTNoise, vXZ * 0.11 - vec2( uWT * 0.007, -uWT * 0.011 ) ).g;
        float n = ( n1 + n2 ) * 0.5;
        // Ripples are the slopes of two drifting noise fields (sine trains read as painted
        // stripes). The short set fades once it is smaller than a pixel in the overview.
        float footprint = max( length( dFdx( vXZ ) ), length( dFdy( vXZ ) ) );
        float close = 1.0 - smoothstep( 0.07, 0.32, footprint );
        // (both are turned off the grid and bent by the broad noise, so the tiling never shows)
        vec2 w1 = mat2( 0.8, 0.6, -0.6, 0.8 ) * vXZ * 0.12 + vec2( n2, n1 ) * 0.3 + vec2( uWT * 0.011, uWT * 0.006 );
        vec2 w2 = mat2( 0.29, -0.96, 0.96, 0.29 ) * vXZ * 0.23 + vec2( n1, -n2 ) * 0.55 - vec2( uWT * 0.017, -uWT * 0.013 );
        vec2 e = vec2( 0.012, 0.0 );
        float h1 = texture2D( uTNoise, w1 ).r;
        float h2 = texture2D( uTNoise, w2 ).g;
        vec2 slope1 = vec2( texture2D( uTNoise, w1 + e.xy ).r - h1, texture2D( uTNoise, w1 + e.yx ).r - h1 );
        vec2 slope2 = vec2( texture2D( uTNoise, w2 + e.xy ).g - h2, texture2D( uTNoise, w2 + e.yx ).g - h2 );
        waterTilt = clamp( slope1 * 1.8 + slope2.yx * ( 1.3 * close ), -0.22, 0.22 );
        // (the foam and reef bands below still pulse on these)
        float swell = dot( vXZ, vec2( 1.62, 0.7 ) ) - uWT * 0.88 + n1 * 7.0 + n2 * 2.3;
        float crossSwell = dot( vXZ, vec2( -0.91, 2.07 ) ) + uWT * 0.65 + n2 * 5.6 - n1 * 1.4;

        // Wake rings travelling outward from the shore: phase grows with depth and
        // falls with time, bent by the broad fields so they break up instead of
        // reading as concentric painted rings. Lower frequency at strategic zoom,
        // where the short ripples have faded, so the wake stays readable.
        float rippleK = mix( 24.0, 44.0, close );
        float shoreRipple = 0.5 + 0.5 * sin( vDepth * rippleK - uWT * 2.4 + swell * 0.30 + n1 * 5.0 + n2 * 3.0 );
        float rippleCore = smoothstep( 0.78, 0.97, shoreRipple );
        float rippleMask = ( 1.0 - smoothstep( 0.03, 0.26, vDepth ) ) * ( 0.45 + 0.55 * close );
        waterTilt += normalize( vec2( 1.62, 0.7 ) ) * ( shoreRipple - 0.5 ) * 0.10 * rippleMask;

        float ocean = smoothstep( 0.45, 1.16, vDepth );
        waterTilt *= mix( 1.0, 0.56, ocean );
        wc = mix( mix( uShallow, uDeep, dk ), uAbyss, ocean );
        // a clear turquoise band over the shelf, then the depth takes over; the shelf
        // edge wiggles with the broad wave fields (not a straight depth contour), and
        // the pale skim over the bank stays readable when the short ripples fade
        float shelfEdge = vDepth + ( n1 - 0.5 ) * 0.09 + ( h1 - 0.5 ) * 0.06 + ( h2 - 0.5 ) * 0.045 * close;
        wc = mix( wc, uShallow * 1.10, ( 1.0 - smoothstep( 0.045, 0.34, shelfEdge ) ) * 0.5 );
        float skim = ( 1.0 - smoothstep( 0.0, 0.075, shelfEdge ) ) * ( 0.65 + 0.35 * n2 );
        wc = mix( wc, uShallow * 1.18 + vec3( 0.03, 0.05, 0.02 ), skim * 0.35 );
        wc *= 0.84 + 0.26 * n + 0.2 * ( h1 - 0.5 ) + 0.12 * ( h2 - 0.5 ) * close;
        // thin wave crests along the contours of the two drifting fields, in broken patches
        float crestA = 1.0 - smoothstep( 0.0, 0.035, abs( h1 - 0.5 + 0.35 * ( h2 - 0.5 ) ) );
        float crestB = 1.0 - smoothstep( 0.0, 0.05, abs( h2 - 0.56 ) );
        wc += vec3( 0.2, 0.34, 0.4 ) * ( ( crestA * smoothstep( 0.5, 0.85, n2 ) * 0.24 + crestB * smoothstep( 0.55, 0.88, n1 ) * 0.15 * close ) * dk );
        alpha = mix( 0.1, 0.9, dk );
        vec3 view = normalize( cameraPosition - vFowW );
        float reflection = pow( 1.0 - clamp( dot( view, normalize( vec3( waterTilt.x, 1.0, waterTilt.y ) ) ), 0.0, 1.0 ), 4.0 );
        wc = mix( wc, vec3( 0.42, 0.63, 0.76 ), min( 0.48, reflection * 0.65 ) * dk );
        #if NUM_DIR_LIGHTS > 0
        {
          // the sun's path: where the ripples face the sun, the water throws it back as points of
          // light, not a sheet — a sparkle mask breaks the glint into individual crests
          vec3 sun = normalize( uSunWorld );
          vec3 nrm = normalize( vec3( waterTilt.x * 3.2, 1.0, waterTilt.y * 3.2 ) );
          float halfDot = max( dot( nrm, normalize( sun + view ) ), 0.0 );
          float glint = pow( halfDot, 88.0 );
          float sparkle = smoothstep( 0.5, 0.92, texture2D( uTNoise, vXZ * 0.9 + vec2( uWT * 0.05, -uWT * 0.04 ) ).r );
          // Capillary glints: up close the fine sparkle field breaks the glint into
          // points; at strategic zoom it mips flat, so break it instead by the broad
          // crest contours and shoreline-ripple crests that still resolve there, and
          // keep a broad low-power term so the sun's path does not vanish with close.
          float capMask = max( crestA * smoothstep( 0.45, 0.82, n2 ),
            max( crestB * smoothstep( 0.5, 0.85, n1 ), rippleCore * rippleMask ) );
          float spark = mix( capMask, sparkle, close );
          wc += vec3( 1.0, 0.93, 0.76 ) * glint * ( 0.3 + 1.6 * spark ) * dk;
          wc += vec3( 1.0, 0.93, 0.76 ) * pow( halfDot, 22.0 ) * ( 1.0 - close ) * capMask * 0.18 * dk;
        }
        #endif
        // sand under the clear water: the shallows warm over the bank, the deep stays cold
        wc *= 1.0 + vec3( 0.24, 0.1, -0.14 ) * ( 1.0 - smoothstep( 0.0, 0.13, vDepth ) ) * 0.7;

        // Foam collects in broken bands near shores and at the edge of a reef.
        float surfaceNoise = texture2D( uTNoise, vXZ * 0.34 + vec2( uWT * 0.013, -uWT * 0.009 ) ).r;
        float lap = 0.057 + 0.021 * sin( swell + uWT * 0.9 );
        float depthPx = min( 0.016, fwidth( vDepth ) );
        // The fine surface field mips flat at strategic zoom; break the foam there
        // with the broad wave fields instead, so the lap line stays ragged.
        float lace = mix( smoothstep( 0.35, 0.75, n1 * 0.6 + n2 * 0.4 + 0.12 * ( h1 - 0.5 ) ),
          smoothstep( 0.23, 0.70, surfaceNoise ), close );
        float lapLocal = lap + ( lace - 0.5 ) * 0.018 + rippleCore * 0.012;
        float foam = ( 1.0 - smoothstep( 0.0, lapLocal + depthPx, vDepth ) ) * ( 0.22 + 0.62 * lace );
        // Wake rings just behind the lap, in broken lace.
        foam = max( foam, rippleCore * rippleMask * lace * 0.34 );
        float backwash = abs( vDepth - lapLocal - 0.033 - 0.018 * sin( crossSwell ) - 0.008 * ( n2 - 0.5 ) );
        foam = max( foam, ( 1.0 - smoothstep( 0.002, 0.017 + depthPx + 0.010 * ( 1.0 - close ), backwash ) )
          * lace * ( 0.30 + 0.30 * rippleCore ) );
        float shelfBreak = abs( vDepth - 0.60 - 0.028 * sin( swell ) );
        float crest = ( 1.0 - smoothstep( 0.01, 0.069 + 0.020 * ( 1.0 - close ), shelfBreak ) )
          * smoothstep( 0.37, 0.73, n2 ) * ( 0.52 + 0.48 * sin( crossSwell ) );
        foam = max( foam, crest * ( 0.32 + lace * 0.35 ) );

        // Two interleaved patterns of light over the submerged bank and shallows: a net of ribs,
        // each with a bright core and a soft halo, the way ripples focus the sun on the sand.
        vec2 bent = vXZ * 0.26 + waterTilt * 0.26 + vec2( uWT * 0.006, -uWT * 0.004 );
        float c1 = texture2D( uTNoise, bent ).b;
        float c2 = texture2D( uTNoise, bent.yx * 1.35 + vec2( 0.29, 0.64 ) ).b;
        float web = min( c1, c2 );
        float core = 1.0 - smoothstep( 0.008, 0.05, web );
        float caustic = ( core + ( 1.0 - smoothstep( 0.014, 0.105, web ) ) * 0.55 ) * ( 0.55 + 0.45 * close );
        float shelf = smoothstep( 0.018, 0.085, vDepth ) * ( 1.0 - smoothstep( 0.16, 0.38, vDepth ) );
        wc += ( mix( uShallow, vec3( 0.31, 0.6, 0.44 ), 0.24 ) + vec3( 0.2, 0.16, 0.05 ) * core ) * ( caustic * shelf * 0.5 );
        // Shoreline ripples light the shallow water itself, so the wake reads even
        // where it sits below the foam line.
        wc += vec3( 0.10, 0.16, 0.15 ) * rippleCore * rippleMask;
        // the sun's mirror: a faint warm band on the water along the sun's world azimuth (the same
        // uSunWorld pattern as the glint), widening with distance from the camera, lit unevenly by
        // the broad ripple noise — the sun's path on the sea, world-space, no extra passes
        {
          vec2 toF = vXZ - cameraPosition.xz;
          float dist = length( toF );
          float az = dot( toF / max( dist, 1e-3 ), normalize( uSunWorld.xz ) );
          float mirror = smoothstep( 0.7, 0.985, az ) * smoothstep( 4.0, 18.0, dist );
          wc += vec3( 1.0, 0.88, 0.66 ) * mirror * ( 0.55 + 0.45 * n ) * dk * 0.055;
        }
        wc *= mix(vec3(1.0), vec3(0.63,0.79,1.13), smoothstep(0.12,0.56,vDepth));
        foam = min(1.0,foam * 1.25);
        wc = mix( wc, vec3( 0.87, 0.94, 0.97 ), foam );
        alpha = max( alpha, foam * 0.76 );
        // shimmer skittering along the foam's edge: small sun sparkles, in broken light
        float shim = smoothstep( 0.6, 0.93, texture2D( uTNoise, vXZ * 1.7 - vec2( uWT * 0.07, uWT * 0.05 ) ).g );
        wc += vec3( 1.0, 0.97, 0.88 ) * foam * shim * 0.3 * close;
        alpha = max( alpha, foam * shim * 0.18 );
      } else if ( uMode > 1.5 ) {
        // icy sea: a solid shelf over the shallows breaking up into drifting floes over the deep
        vec2 wq = texture2D( uTNoise, vXZ * 0.031 + 0.5 ).rg - 0.5;
        vec2 jag = ( texture2D( uTNoise, vXZ * 0.47 ).rg - 0.5 ) * 0.016;
        vec4 c = texture2D( uTNoise, vXZ * 0.074 + wq * 0.12 + jag + vec2( uWT * 0.0016, uWT * 0.0009 ) );
        float n = texture2D( uTNoise, vXZ * 0.21 ).r;
        float deep = smoothstep( 0.1, 0.34, vDepth );
        // further out the leads between floes widen and more of the floes are gone
        float gap = mix( 0.012, 0.1, deep ) + ( n - 0.5 ) * 0.05;
        // (over the shallows the shelf is whole: only out over the deep do floes go missing)
        float has = 1.0 - smoothstep( 0.695, 0.705, ( c.a + 0.24 ) * deep );
        float plate = smoothstep( gap, gap + 0.025, c.b ) * has;
        float sunk = smoothstep( gap - 0.06, gap, c.b ) * has * ( 1.0 - plate );
        // the same a little toward the sun (north-west): a floe there shades this water
        vec4 c2 = texture2D( uTNoise, vXZ * 0.074 + wq * 0.12 + vec2( uWT * 0.0016, uWT * 0.0009 ) - vec2( 0.0055, 0.005 ) );
        float plate2 = smoothstep( gap, gap + 0.025, c2.b ) * ( 1.0 - smoothstep( 0.695, 0.705, ( c2.a + 0.24 ) * deep ) );
        float shade = plate2 * ( 1.0 - plate );
        // each floe: snow-dusted in its middle, glassy blue toward its broken edge, hairline cracks
        float inner = smoothstep( gap, gap + 0.32, c.b );
        vec4 scratches = texture2D( uTNoise, vXZ * 0.29 + wq * 0.31 );
        float crack = 1.0 - smoothstep( 0.008, 0.042, scratches.b );
        vec3 water = mix( uShallow * 0.5, uDeep, dk ) * ( 0.8 + 0.4 * n ) * ( 1.0 - shade * 0.4 );
        vec3 ice = mix( vec3( 0.31, 0.52, 0.69 ), vec3( 0.89, 0.94, 0.98 ), smoothstep( 0.06, 0.68, inner * 0.70 + ( n - 0.5 ) * 0.5 ) );
        ice *= ( 0.91 + 0.16 * scratches.r ) * ( 1.0 - crack * 0.27 * inner );
        // wind-packed snow in patches, bare grey-blue ice between, and fine grain over both
        float cover = smoothstep( 0.45, 0.6, texture2D( uTNoise, vXZ * 0.115 + wq * 0.4 ).g );
        float grain = texture2D( uTNoise, vXZ * 0.83 ).r;
        ice = mix( ice * vec3( 0.56, 0.72, 0.84 ), ice * 1.05, cover ) * ( 0.78 + 0.44 * grain );
        // (and its sunward, north-west rim catches the light)
        ice = mix( ice, vec3( 1.0 ), ( 1.0 - plate2 ) * 0.5 );
        // (submerged ice shows pale cyan just under the surface at each floe's edge)
        wc = mix( mix( water, vec3( 0.42, 0.66, 0.78 ), sunk * 0.6 ), ice, plate );
        // (the shelf over the shallows lets the painted ford show through a little)
        alpha = mix( mix( 0.45, 0.93, dk ), mix( 0.82, 0.97, deep ), max( plate, sunk * 0.5 ) );
      } else {
        // lava: molten rock streaked yellow-hot along the flow, under drifting crust — torn,
        // uneven plates (a warped cell pattern), fewer and smaller where it runs hot
        vec2 flow = vec2( uWT * 0.012, uWT * 0.007 );
        float h1 = texture2D( uTNoise, vXZ * 0.045 - flow * 0.6 ).r;
        vec2 h2 = texture2D( uTNoise, vXZ * 0.17 + flow * 1.7 ).rg;
        float heat = clamp( h1 * 0.85 + h2.x * 0.4 - 0.2, 0.0, 1.0 );
        // (it cools toward the banks: more crust there)
        float cool = 1.0 - smoothstep( 0.04, 0.3, vDepth );
        vec4 c = texture2D( uTNoise, vXZ * 0.095 + flow + ( h2 - 0.5 ) * 0.07 );
        vec4 clinker = texture2D( uTNoise, vXZ * 0.70 + flow );
        float rag = clinker.r - 0.5;
        float has = 1.0 - smoothstep( 0.56, 0.66, c.a * 0.55 + heat * 0.75 - cool * 0.35 );
        float crust = smoothstep( 0.1, 0.13, c.b + ( h2.y - 0.5 ) * 0.08 + rag * 0.07 ) * has;
        // yellow-hot veins wind along the flow (contours of the churn), in the hottest runs
        float vein = ( 1.0 - smoothstep( 0.0, 0.07, abs( h2.y - 0.5 ) ) ) * smoothstep( 0.35, 0.7, heat );
        vec3 open = mix( uDeep * ( 0.6 + 0.35 * heat ), uShallow, max( vein * 0.65, smoothstep( 0.7, 1.0, heat ) * 0.5 ) );
        // the open melt churns: dull red skin torn by bright seams at two scales
        float churn = texture2D( uTNoise, vXZ * 0.31 + flow * 2.1 + ( h2 - 0.5 ) * 0.3 ).g;
        float skin = texture2D( uTNoise, vXZ * 0.74 - flow * 1.4 ).r;
        float seam = 1.0 - smoothstep( 0.0, 0.06, abs( churn - 0.5 ) );
        open *= 0.34 + 0.55 * churn + 0.3 * skin;
        open = mix( open, uShallow * 1.15, seam * ( 0.35 + 0.65 * heat ) );
        // the crust glows where it's thin — round its rim and along the cracks splitting it
        float edge = 1.0 - smoothstep( 0.1, 0.26, c.b + rag * 0.07 );
        float split = 1.0 - smoothstep( 0.0, 0.05, texture2D( uTNoise, vXZ * 0.26 - flow * 0.5 + ( h2 - 0.5 ) * 0.1 ).b );
        vec3 seep = uDeep * ( 0.02 + 0.85 * edge * edge + 0.6 * split );
        lavaGlow = mix( open, seep, crust );
        lavaGlow *= smoothstep( 0.0, 0.08, vDepth ) * 0.7 + 0.3;
        vec3 solid = mix( vec3( 0.011, 0.009, 0.008 ), vec3( 0.075, 0.045, 0.03 ), clinker.g * ( 0.65 + 0.35 * h2.x ) ) * ( 0.6 + 0.8 * texture2D( uTNoise, vXZ * 1.5 + flow ).g );
        wc = mix( vec3( 0.008, 0.005, 0.004 ), solid, crust );
        alpha = 1.0;
      }
      // Drift the biome artwork with the waves. Ice floes and lava keep their procedural silhouettes.
      if (textureSize(uLiquid, 0).x > 1) {
        vec2 uv = mat2(0.118,0.061,-0.061,0.118) * vXZ + waterTilt*0.023 + vec2(0.004,-0.003)*uWT;
        vec3 layer = texture2D(uLiquid,uv).rgb;
        float contrast = dot(layer-textureLod(uLiquid,uv,5.0).rgb,vec3(0.28,0.59,0.13));
        wc *= 1.0 + clamp(contrast*1.25,-0.25,0.32);
        if (uMode == 1.0) lavaGlow += layer * vec3(0.48,0.20,0.06) * smoothstep(0.0,0.12,vDepth);
      }
      // (past the edge the water and ice thin away within a few tiles, so lakes don't double)
      if ( uMode < 0.5 || uMode > 1.5 ) alpha *= 1.0 - smoothstep( 0.5, 2.5, od );
      diffuseColor = vec4( wc, alpha );`
    )
    .replace(
      "#include <normal_fragment_maps>",
      /* glsl */ `#include <normal_fragment_maps>
      if ( uMode < 0.5 ) {
        normal = normalize( normal + ( viewMatrix * vec4( waterTilt.x, 0.0, waterTilt.y, 0.0 ) ).xyz );
      }`
    )
    .replace(
      "#include <emissivemap_fragment>",
      "#include <emissivemap_fragment>\n      if ( uMode > 0.5 && uMode < 1.5 ) totalEmissiveRadiance = lavaGlow;"
    )
    // reflections: kept to a sheen, or the sun's glint off the ripples and the scene's studio environment
    // would wash whole stretches of water white; and past the edge, next to none (they'd outshine the dimmed water)
    .replace(
      "#include <lights_fragment_end>",
      /* glsl */ `#include <lights_fragment_end>
      {
        float rk = 0.5 * ( 1.0 - smoothstep( 0.0, 1.5, od ) * 0.9 );
        reflectedLight.directSpecular *= rk;
        reflectedLight.indirectSpecular *= rk;
      }`
    )
    // out of bounds dims everything it sends out, reflections and glow included, like the ground
    // (lava only darkens: greyed, its glow would turn salmon-pink)
    .replace(
      "#include <opaque_fragment>",
      /* glsl */ `#include <opaque_fragment>
      if ( uMode > 0.5 && uMode < 1.5 ) gl_FragColor.rgb *= 1.0 - smoothstep( 0.0, 0.9, od ) * 0.3;
      else gl_FragColor.rgb = bdDim( gl_FragColor.rgb, od );`
    )
    .replace("#include <premultiplied_alpha_fragment>", FAR_FADE);
}
