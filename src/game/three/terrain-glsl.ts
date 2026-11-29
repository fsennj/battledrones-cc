import { POST } from "./post";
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

/** The fog of war past the edge: what's known of the map tile there mirrors. */
const FOG_LOOKUP = "fowAt( fp )";
const FOG_MIRRORED = "fowAt( bdMirror( fp ) )";

/** After everything, fog included: fade into the sky colour toward the skirt's end. */
const FAR_FADE = /* glsl */ `
  {
    float k = smoothstep( 0.0, uSkirt, bdOutside( vFowW.xz ) );
    ${POST ? "gl_FragColor = sRGBTransferOETF( gl_FragColor ); // (post: this mix is display-space)" : ""}
    gl_FragColor.rgb = mix( gl_FragColor.rgb, uFarColor, k );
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
  /** Grain contrast, north-west emboss of the grain, sharpening of the paint. */
  uDetail: { value: THREE.Vector3 };
  /** RGB paint multipliers and desaturation, per biome. */
  uGroundGrade: { value: THREE.Vector4 };
  /** The biome's open ground (linear), which the skirt eases into. */
  uFarGround: { value: THREE.Color };
}

export interface SurfaceUniforms {
  uSurfaceDetail: { value: THREE.Texture };
  uSurfaceMask: { value: THREE.DataTexture };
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
  s: Shader, u: GroundUniforms, rock: RockUniforms | null = null, surface: SurfaceUniforms | null = null
): void {
  Object.assign(s.uniforms, u, rock ?? {}, surface ?? {});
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
      `#include <fog_pars_fragment>\n${EDGE_DECL}\n${rock ? `${ROCK_DECL}\nvarying vec4 vStone;\nvarying float vSteep;` : ""}
      ${surface ? "uniform sampler2D uSurfaceDetail;\nuniform sampler2D uSurfaceMask;" : ""}
      uniform vec3 uDetail;
      uniform vec4 uGroundGrade;
      uniform vec3 uFarGround;
      varying float vContactShade;`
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
        if ( closeDetail > 0.0 && od < 0.45 ) {
          vec2 samplePoint = bdMirror( vFowW.xz );
          vec4 weights = textureLod( uSurfaceMask, samplePoint / ( uFowSize - 2.0 ), 0.0 );
          vec3 detail = textureGrad( uSurfaceDetail, detailUv, detailDx, detailDy ).rgb - 0.5;
          // The apron joints in the painted map line up with the tile grid.
          vec2 grid = abs( fract( samplePoint + 0.5 ) - 0.5 );
          float joint = 1.0 - smoothstep( 0.008, 0.026 + 0.5 * groundPx, min( grid.x, grid.y ) );
          float grain = mix( dot( weights.rgb, detail ) * 1.65, detail.b * 0.55 - 0.17 * joint, weights.a );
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
        diffuseColor.rgb *= 1.0 - vContactShade;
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
  const f = swap(s.fragmentShader, "#include <fog_pars_fragment>", `#include <fog_pars_fragment>\n${ROCK_DECL}`);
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
      }`
  );
}

export interface LiquidUniforms extends EdgeUniforms {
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
    .replace("#include <common>", "#include <common>\nvarying float vDepth;\nvarying vec2 vXZ;")
    .replace("#include <fog_pars_fragment>", `#include <fog_pars_fragment>\n${EDGE_DECL}\nuniform vec3 uShallow; uniform vec3 uDeep; uniform vec3 uAbyss; uniform float uMode; uniform float uWT;`)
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

        float ocean = smoothstep( 0.45, 1.16, vDepth );
        waterTilt *= mix( 1.0, 0.56, ocean );
        wc = mix( mix( uShallow, uDeep, dk ), uAbyss, ocean );
        // a clear turquoise band over the shelf, then the depth takes over
        wc = mix( wc, uShallow * 1.08, ( 1.0 - smoothstep( 0.06, 0.34, vDepth ) ) * 0.45 );
        wc *= 0.84 + 0.26 * n + 0.2 * ( h1 - 0.5 ) + 0.12 * ( h2 - 0.5 ) * close;
        // thin wave crests along the contours of the two drifting fields, in broken patches
        float crestA = 1.0 - smoothstep( 0.0, 0.035, abs( h1 - 0.5 + 0.35 * ( h2 - 0.5 ) ) );
        float crestB = 1.0 - smoothstep( 0.0, 0.05, abs( h2 - 0.56 ) );
        wc += vec3( 0.2, 0.34, 0.4 ) * ( ( crestA * smoothstep( 0.5, 0.85, n2 ) * 0.24 + crestB * smoothstep( 0.55, 0.88, n1 ) * 0.15 * close ) * dk );
        alpha = mix( 0.1, 0.9, dk );
        vec3 view = normalize( cameraPosition - vFowW );
        float reflection = pow( 1.0 - clamp( dot( view, normalize( vec3( waterTilt.x, 1.0, waterTilt.y ) ) ), 0.0, 1.0 ), 4.0 );
        wc = mix( wc, vec3( 0.42, 0.63, 0.76 ), min( 0.48, reflection * 0.65 ) * dk );

        // Foam collects in broken bands near shores and at the edge of a reef.
        float surfaceNoise = texture2D( uTNoise, vXZ * 0.34 + vec2( uWT * 0.013, -uWT * 0.009 ) ).r;
        float lap = 0.040 + 0.020 * sin( swell + uWT * 0.9 );
        float depthPx = min( 0.016, fwidth( vDepth ) );
        float lace = smoothstep( 0.23, 0.70, surfaceNoise );
        float foam = ( 1.0 - smoothstep( 0.0, lap + depthPx, vDepth ) ) * ( 0.26 + lace * 0.60 );
        float backwash = abs( vDepth - lap - 0.033 - 0.018 * sin( crossSwell ) );
        foam = max( foam, ( 1.0 - smoothstep( 0.002, 0.017 + depthPx, backwash ) ) * lace * 0.42 );
        float shelfBreak = abs( vDepth - 0.60 - 0.028 * sin( swell ) );
        float crest = ( 1.0 - smoothstep( 0.01, 0.069, shelfBreak ) ) * smoothstep( 0.37, 0.73, n2 )
          * ( 0.52 + 0.48 * sin( crossSwell ) );
        foam = max( foam, crest * ( 0.32 + lace * 0.35 ) );

        // Two interleaved patterns of light over the submerged bank and shallows.
        vec2 bent = vXZ * 0.26 + waterTilt * 0.26 + vec2( uWT * 0.006, -uWT * 0.004 );
        float c1 = texture2D( uTNoise, bent ).b;
        float c2 = texture2D( uTNoise, bent.yx * 1.35 + vec2( 0.29, 0.64 ) ).b;
        float caustic = ( 1.0 - smoothstep( 0.014, 0.105, min( c1, c2 ) ) ) * ( 0.55 + 0.45 * close );
        float shelf = smoothstep( 0.018, 0.085, vDepth ) * ( 1.0 - smoothstep( 0.16, 0.38, vDepth ) );
        wc += mix( uShallow, vec3( 0.31, 0.60, 0.44 ), 0.24 ) * ( caustic * shelf * 0.50 );
        wc = mix( wc, vec3( 0.84, 0.91, 0.92 ), foam );
        alpha = max( alpha, foam * 0.76 );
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
