// Shaders recovered from the archived Origin tunnel gallery.
export const sceneVertex = `#version 300 es
precision highp float;
layout(location = 0) in vec2 aCorner;
layout(location = 1) in vec4 aSlot;
layout(location = 2) in vec4 aUv;
uniform float uF;
uniform float uAspect;
uniform float uHalfW;
uniform float uH1;
uniform vec2 uDir;
uniform vec2 uSlot;
uniform vec2 uPitch;
uniform float uPeriod;
uniform float uScroll;
uniform vec2 uPlanes;
uniform float uVMin;
uniform float uVMax;
out vec2 vLocal;
out vec3 vUv;
void main() {
  float plane = aSlot.x;
  float on = plane < 0.5 ? uPlanes.x : uPlanes.y;
  if (on < 0.5) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float gapV = uPitch.y - uSlot.y;
  float gapX = uPitch.x - uSlot.x;
  float v0 = mod(aSlot.z * uPitch.y + uScroll, uPeriod) - uPitch.y + gapV * 0.5;
  // Rows waiting beyond the far edge (the loop is longer than the plane when
  // there are more images than visible slots) are not drawn.
  if (v0 > uVMax) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }
  float v = max(v0 + aCorner.y * uSlot.y, uVMin);
  float b = (v - v0) / uSlot.y;
  float x = -uHalfW + aSlot.y * uPitch.x + gapX * 0.5 + aCorner.x * uSlot.x;
  float y = uH1 + v * uDir.x;
  float d = 1.0 + v * uDir.y;
  if (plane > 0.5) y = -y;
  gl_Position = vec4(uF * x / uAspect, uF * y, 0.0, d);
  vLocal = vec2(aCorner.x * uSlot.x, b * uSlot.y);
  // Upright: the image top is the near edge on the top plane, the far edge on
  // the bottom plane (screen top in both cases).
  float ty = plane < 0.5 ? b : 1.0 - b;
  vUv = vec3(aUv.x + aCorner.x * aUv.z, aUv.y + ty * aUv.w, aSlot.w);
}
`;

export const sceneFragment = `#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec2 uSlot;
uniform float uRadius;
in vec2 vLocal;
in vec3 vUv;
out vec4 outColor;
void main() {
  vec2 h = uSlot * 0.5;
  vec2 p = vLocal - h;
  float r = min(uRadius, min(h.x, h.y));
  vec2 q = abs(p) - (h - vec2(r));
  float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  float aa = max(fwidth(dist), 1e-6);
  float cov = clamp(0.5 - dist / aa, 0.0, 1.0);
  if (cov <= 0.0) discard;
  vec4 c = texture(uTex, vUv);
  float a = c.a * cov;
  outColor = vec4(c.rgb * a, a);
}
`;

export const compositeFragment = `#version 300 es
precision highp float;
uniform sampler2D uScene;
uniform sampler2D uGrad;
uniform vec2 uRes;
uniform vec2 uCss;
uniform float uSceneDpr;
uniform vec2 uPlanes;
uniform float uGap;
uniform float uK;
uniform float uDepth;
uniform float uPW;
uniform vec2 uEdgeN;
uniform vec2 uEdgeP;
uniform float uSideSoft;
uniform float uGapSoft;
uniform float uGapLo;
uniform float uGapHi;
uniform float uGapOff;
uniform vec3 uVoid;
uniform float uIntensity;
uniform vec4 uBg;
uniform float uLight;
uniform float uBand;
uniform float uReadLimit;
uniform float uSmearA;
uniform float uBlur;
uniform float uDisp;
uniform float uWave;
uniform vec3 uRipple;
uniform float uPhase;
uniform float uFringeZone;
uniform float uFringeAmp;
uniform float uFringeDisp;
uniform float uFringeCap;
uniform float uFringeSoft;
uniform float uReady;
uniform float uExt;
uniform float uTau;
uniform float uExtTab[11];
uniform float uColS;
out vec4 outColor;

vec4 sceneAt(vec2 P, float lod) {
  vec2 uv = P / uCss + 0.5;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec4(0.0);
  return textureLod(uScene, uv, lod);
}

// Fog share over the images by depth (0 = frame edge, 1 = gap): light at the
// near and middle zones, full atmosphere into the gap.
float fogCurve(float s) {
  return s < 0.55 ? mix(0.12, 0.25, smoothstep(0.0, 0.55, s)) : mix(0.25, 1.0, smoothstep(0.55, 0.9, s));
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  vec2 ndc = fc / uRes * 2.0 - 1.0;
  vec2 P = ndc * uCss * 0.5;
  float sy = ndc.y >= 0.0 ? 1.0 : -1.0;
  float on = sy > 0.0 ? uPlanes.x : uPlanes.y;
  float yy = abs(ndc.y);
  float gapLo = uGap - 1.3 * uGapLo;
  if (on < 0.5 || yy < gapLo || yy > uExt + uGapSoft) {
    outColor = uBg;
    return;
  }
  float sx = ndc.x >= 0.0 ? 1.0 : -1.0;
  vec2 q = abs(P);
  float dEdge = dot(uEdgeN, q - uEdgeP);
  if (dEdge < -2.0 * uSideSoft) {
    outColor = uBg;
    return;
  }
  float d = (1.0 - uK) / max(yy - uK, 1e-3);
  float s = clamp((d - 1.0) / (uDepth - 1.0), 0.0, 2.0);
  float t = clamp(abs(ndc.x) * d / uPW, 0.0, 1.0);

  // Entry smear (Dome band lens): m = A (1 - e)^2 over the entry zone, read
  // along the plane's travel line toward its vanishing point.
  // e runs over the band's screen length (as in the Dome). Video 1's channel
  // spread falls almost linearly with distance from the frame edge, so the
  // weight is linear with a soft onset (the Dome's (1 - e)^2 fell too fast).
  float m = 0.0;
  float depthIn = 0.0;
  float edgePx = uCss.y * 0.5 - abs(P.y);
  if (edgePx < uBand) {
    float e = edgePx / uBand;
    depthIn = (1.0 - e) * (1.0 - e);
    m = uSmearA * (1.0 - e) * smoothstep(0.0, 0.25, 1.0 - e);
  }
  vec2 vp = vec2(0.0, sy * uK * uCss.y * 0.5);
  vec2 inward = normalize(vp - P);
  vec3 k = vec3(1.0 + uDisp, 1.0 + 0.5 * uDisp, 1.0 - uDisp);

  // Side fringe (Video 2): content near a plane side bends outward over the
  // fringe zone (smoothstep profile), split per channel (R outermost) with the
  // split capped; the plane's own coverage stays scalar.
  float zf = clamp(dEdge / max(uFringeZone, 1e-3), 0.0, 1.0);
  float bendW = 1.0 - smoothstep(0.0, 1.0, zf);
  float mF = uFringeAmp * bendW;
  float split = min(mF * uFringeDisp, uFringeCap);
  vec3 kF = vec3(mF + split, mF + 0.5 * split, mF - split);
  vec2 nIn = vec2(uEdgeN.x * sx, uEdgeN.y * sy);
  float lodF = mF >= 0.35 ? clamp(log2(1.0 + uFringeSoft * bendW * bendW * uSceneDpr), 0.0, 4.0) : 0.0;

  vec3 col = vec3(0.0);
  vec3 cov = vec3(0.0);
  if (uReady > 0.0) {
    vec2 cR = P + nIn * kF.r;
    vec2 cG = P + nIn * kF.g;
    vec2 cB = P + nIn * kF.b;
    if (m >= 0.35) {
      // Smear weight; at the near corners the side fringe gives way to it, so
      // the two chromatic splits never add.
      float w = min(m / max(uSmearA, 1e-3), 1.0);
      vec3 kFw = kF * (1.0 - w);
      // Each channel moves a fixed screen distance toward the gap and stays on
      // the pixel's own ray through the plane's vanishing point, so rows stay
      // horizontal and columns straight. The read never passes the gap edge.
      // Reads stop at the middle of the plane: deeper, the rows are packed a
      // few px apart and their gutters would show as thin straight lines.
      float maxRead = max(abs(P.y) - max(uReadLimit, (uGap + 2.0 * uGapSoft) * uCss.y * 0.5), 0.0);
      vec3 mc = min(vec3(m) * k, vec3(maxRead));
      float ry = P.y - vp.y;
      float ryInv = abs(ry) > 1e-3 ? 1.0 / ry : 0.0;
      // Contours follow the content: the reflected copies of horizontal edges
      // inside the band are bent by a slow wave across the plane (1.5 cycles
      // over its width) and by the local luminance, both scaled to the local
      // contour spacing and the smear depth (slow in y: no folds).
      float along = m * uBlur;
      float lod0 = clamp(log2(max(along * uSceneDpr / 8.0, 1.0)), 0.0, 2.5);
      float spc = mix(uRipple.x, uRipple.y, clamp(edgePx / uRipple.z, 0.0, 1.0));
      vec4 b0 = sceneAt(vec2(P.x * (P.y - sy * mc.g - vp.y) * ryInv, P.y - sy * mc.g), lod0 + 1.0);
      float lumB = dot(b0.rgb, vec3(0.299, 0.587, 0.114)) / max(b0.a, 1e-3);
      float bendPx = spc * depthIn * (1.00 * sin(6.2831853 * 0.75 * (sx * t + 1.0) + 0.8) + 0.50 * (2.0 * clamp(lumB, 0.0, 1.0) - 1.0));
      vec3 yS = vec3(P.y) - sy * (mc + vec3(bendPx));
      vec2 cR2 = vec2(P.x * (yS.r - vp.y) * ryInv, yS.r) + nIn * kFw.r;
      vec2 cG2 = vec2(P.x * (yS.g - vp.y) * ryInv, yS.g) + nIn * kFw.g;
      vec2 cB2 = vec2(P.x * (yS.b - vp.y) * ryInv, yS.b) + nIn * kFw.b;
      vec2 across = vec2(-inward.y, inward.x);
      // The mip footprint covers at least the gap between neighbouring taps
      // (2 x along over 16 taps), so a hard edge in the read
      // region blurs into a ribbon instead of showing as one thin line per tap.
      float lodTap = log2(max(2.0 * along / 16.0 * uSceneDpr * 1.5, 1.0));
      float lod = max(max(lod0, min(lodTap, 4.0)), lodF * (1.0 - w));
      float ramp = depthIn * depthIn;
      // Colour: 16 taps on the Dome's golden-angle ellipse, rippled
      // when Wave is on. Ripple spacing grows toward the frame edge (Video 1);
      // its amplitude stays under RIPPLE_AMP of the local spacing (no folds),
      // one offset for all three channels, read one mip softer.
      vec3 colM = vec3(0.0);
      vec3 covM = vec3(0.0);
      for (int i = 0; i < 16; i++) {
        // Evenly spaced along the ray (a Vogel disc clusters taps and lets a
        // hard edge step through them), golden-angle jitter across it.
        float fi = float(i) + 0.5;
        vec2 o = vec2(fi / 16.0 * 2.0 - 1.0, sin(fi * 2.39996323) * 0.7);
        vec2 off = -inward * (o.x * along) + across * (o.y * along * 0.15);
        vec2 rip = vec2(0.0);
        float lt = lod;
        if (uWave > 0.0) {
          float x = max(edgePx - o.x * along, 0.0);
          float sp = mix(uRipple.x, uRipple.y, clamp(x / uRipple.z, 0.0, 1.0));
          float ph = x < uRipple.z ? uRipple.z / (uRipple.x - uRipple.y) * log(uRipple.x / sp) : uRipple.z / (uRipple.x - uRipple.y) * log(uRipple.x / uRipple.y) + (x - uRipple.z) / uRipple.y;
          float amp = min(m * 0.35 * uWave * ramp, 0.10 * sp);
          rip = vec2(0.0, -sy * amp * sin(6.2831853 * ph + uPhase));
          lt = lod + 1.0;
        }
        vec4 mr = sceneAt(cR2 + rip + off, lt);
        vec4 mg = sceneAt(cG2 + rip + off, lt);
        vec4 mb = sceneAt(cB2 + rip + off, lt);
        colM += vec3(mr.r, mg.g, mb.b);
        covM += vec3(mr.a, mg.a, mb.a);
      }
      colM /= 16.0;
      covM /= 16.0;
      // Coverage from the same taps. (The Dome takes it from a separate
      // unrippled set; with the ripple capped at RIPPLE_AMP of its spacing
      // the rippled coverage moves by at most that, so the outline stays
      // smooth without the second set of reads.)
      col = colM;
      cov = covM;
    } else if (mF >= 0.35) {
      vec4 sr = sceneAt(cR, lodF);
      vec4 sg = sceneAt(cG, lodF);
      vec4 sb = sceneAt(cB, lodF);
      col = vec3(sr.r, sg.g, sb.b);
      cov = vec3(sr.a, sg.a, sb.a);
    } else {
      vec4 c = sceneAt(P, 0.0);
      col = c.rgb;
      cov = vec3(c.a);
    }
    float a = max(cov.r, max(cov.g, cov.b));
    col += (vec3(a) - cov) * uLight;
    // Images give way to the atmosphere across the plane's soft side edge,
    // so the edge ramp is the atmosphere's (Ref A), not the images'.
    float img = uReady * smoothstep(0.0, 0.6 * uSideSoft, dEdge);
    col *= img;
    cov *= img;
  }

  // Atmosphere: the 4-colour gradient (baked LUT over the screen distance
  // from the centre) as light / fog over the images.
  vec3 g = texture(uGrad, vec2(clamp(yy, 0.0, 1.0), 0.5)).rgb;
  // Corner wedge: the outer part of the plane darkens near the frame edge only.
  float wedge = 1.0 - 0.35 * smoothstep(0.8, 1.0, t) * smoothstep(0.9, 1.0, yy);
  vec3 gEff = mix(uVoid, g, uIntensity) * wedge;
  float fog = uIntensity * fogCurve(s);
  vec3 pc = gEff * (vec3(1.0) - cov * (1.0 - fog)) + col * (1.0 - fog);
  // Gap edge: fades to the void; quicker on the band side (Ref A profile).
  float gx = yy - uGap + uGapOff;
  float gapFade = 0.5 + 0.5 * sin(1.5707963 * clamp(gx / (gx < 0.0 ? uGapLo : uGapHi), -1.0, 1.0));
  // Over a background the plane fades to the void colour; with no background
  // (transparent canvas) it fades out instead, so no dark rim shows.
  pc = mix(uVoid, pc, mix(1.0, gapFade, uBg.a));

  float reach = 1.0;
  if (uTau < 50.0) {
    // Appear (uniform branch, skipped once settled). Lightness by age: each
    // row brightens from the moment the reach passes it, so the band at the
    // gap leads and the outer zone follows (Video 3).
    float revealed = 0.0;
    for (int i = 1; i < 11; i++) {
      float lo = uExtTab[i - 1];
      float hi = uExtTab[i];
      if (yy > lo && hi > lo) revealed = (float(i - 1) + clamp((yy - lo) / (hi - lo), 0.0, 1.0)) * 0.10;
    }
    float age = clamp((uTau - revealed) / 2.10, 0.0, 1.0);
    float lit = 0.15 + 0.85 * (1.0 - pow(1.0 - age, 5.0));
    // Saturation ramps on its own clock; a dim row keeps its chroma (Video 3's
    // dim planes are dark colours, not grey).
    float lum = dot(pc, vec3(0.299, 0.587, 0.114));
    pc = max(mix(vec3(lum), pc, uColS * (1.0 + 0.60 * (1.0 - lit))), 0.0);
    pc = mix(uVoid, pc, lit * step(revealed, uTau));
    reach = 1.0 - smoothstep(uExt - uGapSoft, uExt + uGapSoft, yy);
  }

  // Coverage: scalar soft sides, gap feather, appear reach.
  float side = smoothstep(-uSideSoft, uSideSoft, dEdge);
  float gapA = smoothstep(uGap - uGapLo - 0.25 * uGapLo, uGap - 0.6 * uGapLo, yy);
  float alpha = side * mix(gapFade, gapA, uBg.a) * reach;
  outColor = vec4(pc * alpha + uBg.rgb * (1.0 - alpha), alpha + uBg.a * (1.0 - alpha));
}
`;
