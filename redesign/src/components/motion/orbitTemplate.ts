// Shader programs and lens parameters from the archived Orbit Carousel.
export const orbitVertex = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export const orbitGlass = `
precision highp float;

uniform sampler2D uMedia;
uniform vec2  uRes;
uniform vec2  uMediaRes;

uniform float uSphereDiameter;
uniform float uEdgeAA;
uniform float uMediaZoom;
uniform float uCausticScale;
uniform float uMediaClamp;
uniform float uRefrStrength;
uniform float uRefrPower;
uniform float uRefrAmount;
uniform float uFoldRadius;
uniform float uFoldRate;
uniform float uFoldCurve;
uniform float uFoldSoft;
uniform float uFoldAmount;
uniform float uAberration;
uniform float uAberrPower;
uniform float uAberrStart;
uniform float uAberrCenter;
uniform float uRadialAA;
uniform float uRimGain;
uniform float uGainStart;
uniform float uGainPeak;
uniform float uGainFallStart;
uniform float uGainFall;
uniform float uFrostStart;
uniform float uFrostAmount;
uniform float uFrostMilk;
uniform float uFrostMilkHue;
uniform float uFrostDesat;
uniform float uFrostBlur;
uniform float uFrostBlurStart;
uniform float uRingOpacity;
uniform float uRingWidth;
uniform float uRingFall;
uniform float uVignette;
uniform float uVignetteStart;
uniform float uVignetteEnd;
uniform float uExposure;
uniform float uShine;
uniform float uRimLight;
uniform float uRimLightAngle;
uniform float uRimLightStart;
uniform float uRimLightEnd;

const float PI = 3.14159265359;

vec2 uvFromV(vec2 v, float Rm) {
  vec2 px = uRes * 0.5 + v * Rm;
  float coverScale = max(uRes.x / uMediaRes.x, uRes.y / uMediaRes.y);
  vec2 drawn = uMediaRes * coverScale;
  return (px - (uRes - drawn) * 0.5) / drawn;
}

vec3 sampleMedia(vec2 v, float Rm) {
  float L = length(v);
  if (L > uMediaClamp) v *= uMediaClamp / L;
  vec4 media = texture2D(uMedia, clamp(uvFromV(v, Rm), 0.0, 1.0));
  return mix(vec3(1.0), media.rgb, media.a);
}

float bulgeN(float r) {
  return (r + uRefrStrength * pow(r, uRefrPower)) / (1.0 + uRefrStrength);
}
float bulgeD(float r) {
  return (1.0 + uRefrStrength * uRefrPower * pow(r, uRefrPower - 1.0))
       / (1.0 + uRefrStrength);
}

float foldCoord(float r, out float gp) {
  float u  = r - uFoldRadius;
  float au = abs(u);
  float phi  = uFoldRadius - (uFoldRate * u + uFoldCurve * u * au);
  float dphi = -(uFoldRate + 2.0 * uFoldCurve * au);
  float k = max(uFoldSoft, 1e-4);
  float d = phi - r;
  float h  = clamp(0.5 + 0.5 * d / k, 0.0, 1.0);
  float hp = 0.5 * (dphi - 1.0) / k * (1.0 - step(k, abs(d)));
  float g = r + (phi - r) * (1.0 - h) - k * h * (1.0 - h);
  gp = 1.0 + (dphi - 1.0) * (1.0 - h) + (r - phi) * hp - k * hp * (1.0 - 2.0 * h);
  g  = max(g, 0.0);
  gp = 1.0 + (gp - 1.0) * uFoldAmount;
  return r + (g - r) * uFoldAmount;
}

float shineArc(float th, float r, float thc, float kang, float rc, float rs, float skew) {
  float dth = th - thc;
  float d = (r - rc) / rs;
  return exp(kang * (cos(dth) - 1.0)) * exp(-d * d) * (1.0 + skew * sin(dth));
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  vec2 p  = fc - uRes * 0.5;

  float R  = min(uRes.x, uRes.y) * uSphereDiameter * 0.5;
  float Rm = R / (uMediaZoom * uCausticScale);

  float d = length(p);
  float r = d / R;

  float aa  = uEdgeAA / R;
  float cov = 1.0 - smoothstep(1.0 - aa * 0.5, 1.0 + aa * 0.5, r);
  if (cov <= 0.0) {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 0.0);
    return;
  }

  vec2 dir = (d > 0.0001) ? p / d : vec2(0.0, 0.0);
  float rc = clamp(r, 0.0001, 1.0);

  float gp;
  float gq = foldCoord(rc, gp);
  float m  = mix(rc,  bulgeN(gq), uRefrAmount);
  float mp = mix(1.0, bulgeD(gq) * gp, uRefrAmount);

  float gA = clamp((rc - uAberrStart) / max(1e-4, 1.0 - uAberrStart), 0.0, 1.0);
  float ca = 0.5 * uAberration * pow(gA, uAberrPower) * mp;
  float mR = m + ca * (1.0 + uAberrCenter);
  float mG = m + ca * uAberrCenter;
  float mB = m - ca * (1.0 - uAberrCenter);

  float mp0  = mix(1.0, bulgeD(0.0), uRefrAmount);
  float aaStep = uRadialAA * max(abs(mp) - mp0, 0.0) / R;

  vec3 col = vec3(0.0);
  for (int k = -1; k <= 1; k++) {
    float o = float(k) * aaStep;
    col.r += sampleMedia(dir * max(mR + o, 0.0), Rm).r;
    col.g += sampleMedia(dir * max(mG + o, 0.0), Rm).g;
    col.b += sampleMedia(dir * max(mB + o, 0.0), Rm).b;
  }
  col /= 3.0;

  float gt = smoothstep(uGainStart, uGainPeak, rc)
           * (1.0 - uGainFall * smoothstep(uGainFallStart, 1.0, rc));
  float vg = smoothstep(uVignetteStart, uVignetteEnd, rc)
           * (1.0 - smoothstep(uVignetteEnd, 1.0, rc));
  float env = (1.0 + uRimGain * gt) * (1.0 - uVignette * vg);
  col *= env;

  float fb = smoothstep(uFrostBlurStart, 1.0, rc);
  if (uFrostBlur > 0.0 && fb > 0.0) {
    float br = uFrostBlur * fb;
    float a0 = fract(sin(dot(fc, vec2(12.9898, 78.233))) * 43758.5453) * 2.0 * PI;
    vec3 blur = vec3(0.0);
    bool split = ca != 0.0;
    for (int i = 0; i < 16; i++) {
      float fi = float(i) + 0.5;
      float ang = a0 + fi * 2.39996323;
      vec2 s = vec2(cos(ang), sin(ang)) * (br * sqrt(fi / 16.0));
      if (split) {
        blur.r += sampleMedia(dir * mR + s, Rm).r;
        blur.g += sampleMedia(dir * mG + s, Rm).g;
        blur.b += sampleMedia(dir * mB + s, Rm).b;
      } else {
        blur += sampleMedia(dir * mR + s, Rm);
      }
    }
    col = blur * (env / 16.0);
  }

  float ft = smoothstep(uFrostStart, 1.0, rc);
  if (ft > 0.001) {
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 fcol = mix(col, vec3(lum), uFrostDesat);
    vec3 milkCol = mix(vec3(1.0), vec3(1.22, 0.97, 1.02), uFrostMilkHue);
    fcol = mix(fcol, milkCol, uFrostMilk);
    col = mix(col, fcol, ft * uFrostAmount);
  }

  float ring = smoothstep(1.0 - uRingWidth, 1.0 - uRingWidth * 0.25, rc);
  ring *= 1.0 - uRingFall * smoothstep(1.0 - uRingWidth * 0.30, 1.0, rc);
  col = mix(col, vec3(1.0), ring * uRingOpacity);

  float lightRamp = smoothstep(uRimLightStart, uRimLightEnd, rc);
  if (uRimLight > 0.0 && lightRamp > 0.0) {
    float lightTheta = atan(dir.y, dir.x) + uRimLightAngle;
    col += (uRimLight * lightRamp * cos(2.0 * lightTheta))
         * vec3(1.069, 1.001, 0.817);
  }

  if (uShine > 0.0) {
    float th = atan(dir.y, dir.x);
    const float b1 = 0.80;
    const float b2 = 0.998332977;
    const float b3 = 0.808316171;
    const float th1 = 2.10;
    const float th2 = -1.60;
    const float th3 = 0.35;
    float s = 0.0;
    s += b1 * (2.20 * shineArc(th, rc, th1, 90.0, 0.883, 0.030,  0.00)
             + 1.30 * shineArc(th, rc, th1, 14.0, 0.885, 0.038,  0.55)
             + 0.45 * shineArc(th, rc, th1,  4.0, 0.868, 0.090,  0.30));
    s += b2 * (0.95 * shineArc(th, rc, th2,  8.0, 0.845, 0.042, -0.50)
             + 0.30 * shineArc(th, rc, th2,  2.0, 0.818, 0.135, -0.25));
    s += b3 * (1.50 * shineArc(th, rc, th3, 55.0, 0.935, 0.024,  0.40)
             + 0.26 * shineArc(th, rc, th3,  8.0, 0.913, 0.072,  0.20));
    const vec2 sweepAxis = vec2(0.621609986, 0.783326864);
    float proj = dot(dir * rc, sweepAxis);
    float bx = (proj - 0.05) / 0.42;
    s += 0.13 * exp(-bx * bx) * pow(max(1.0 - rc * rc, 0.0), 0.6);
    s = max(s, 0.0);
    s *= uShine;
    vec3 clamped = clamp(col, 0.0, 1.0);
    float lum = dot(col, vec3(0.299, 0.587, 0.114));
    col = mix(col, vec3(lum), min(s * 0.30, 0.30));
    col += (s * vec3(1.00, 1.00, 1.04)) * (1.0 - clamped);
  }

  col *= uExposure;
  gl_FragColor = vec4(col * cov, cov);
}
`;

export const orbitQuadVertex = `
attribute vec4 aPos;
attribute vec2 aUV;
varying vec2 vUV;
void main() {
  vUV = aUV;
  gl_Position = aPos;
}
`;

export const orbitQuadFragment = `
precision mediump float;
uniform sampler2D uTex;
uniform float uAlpha;
varying vec2 vUV;
void main() {
  gl_FragColor = texture2D(uTex, vUV) * uAlpha;
}
`;

export const orbitEdge = `
precision highp float;
uniform sampler2D uScene;
uniform vec2  uRes;
uniform vec2  uSize;
uniform float uDpr;
uniform vec2  uCentre;
uniform float uBand;
uniform float uAmount;
uniform float uPower;
uniform float uFringe;
uniform float uSpread;
uniform float uAcross;
uniform float uAll;
uniform float uLight;
uniform float uBend;
uniform float uGreen;

vec4 scene(vec2 s) {
  vec2 uv = vec2(s.x, uSize.y - s.y) / uSize;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return vec4(0.0);
  return texture2D(uScene, uv);
}

float edgeWeight(float dist, float facing) {
  float e = dist / uBand;
  if (e >= 1.0) return 0.0;
  return pow(1.0 - max(e, 0.0), uPower) * smoothstep(0.0, 0.35, facing);
}

void main() {
  vec2 fc = gl_FragCoord.xy;
  vec4 base = texture2D(uScene, fc / uRes);
  vec2 p = vec2(fc.x, uRes.y - fc.y) / uDpr;
  vec2 d = p - uCentre;
  float L = length(d);
  if (L < 0.001) {
    gl_FragColor = base;
    return;
  }
  vec2 u = d / L;
  // Weight of each edge. The weighted edge normals give the direction the
  // ray leans toward (tails bend toward the edge instead of fanning
  // radially); blending them keeps corners seamless.
  float wl = edgeWeight(p.x, -u.x);
  float wr = edgeWeight(uSize.x - p.x, u.x);
  float wt = 0.0;
  float wb = 0.0;
  if (uAll > 0.5) {
    wt = edgeWeight(p.y, -u.y);
    wb = edgeWeight(uSize.y - p.y, u.y);
  }
  float w = max(max(wl, wr), max(wt, wb));
  float m = uAmount * w;
  if (m < 0.35) {
    gl_FragColor = base;
    return;
  }
  vec2 n = vec2(wr - wl, wb - wt);
  float nl = length(n);
  if (nl > 1e-4) u = normalize(mix(u, n / nl, uBend));
  vec2 v = vec2(-u.y, u.x);
  float along = m * uSpread;
  float across = m * uAcross;
  float a0 = fract(sin(dot(fc, vec2(12.9898, 78.233))) * 43758.5453) * 6.2831853;
  // Dispersion: red reaches deepest, green close behind, blue least, so a
  // dark coin's tail reads cyan at the neck (red on the coin, green and blue
  // on white light) and blue along its body (red and green on the coin).
  vec2 cR = p - u * (m * (1.0 + uFringe));
  vec2 cG = p - u * (m * (1.0 + uFringe * uGreen));
  vec2 cB = p - u * (m * (1.0 - uFringe));
  vec3 col = vec3(0.0);
  vec3 cov = vec3(0.0);
  for (int i = 0; i < 16; i++) {
    float fi = float(i) + 0.5;
    float ang = a0 + fi * 2.39996323;
    vec2 o = vec2(cos(ang), sin(ang)) * sqrt(fi / 16.0);
    vec2 off = u * (o.x * along) + v * (o.y * across);
    vec4 sr = scene(cR + off);
    vec4 sg = scene(cG + off);
    vec4 sb = scene(cB + off);
    col += vec3(sr.r, sg.g, sb.b);
    cov += vec3(sr.a, sg.a, sb.a);
  }
  col /= 16.0;
  cov /= 16.0;
  // Each channel has its own coverage. A channel that misses the coin sees
  // light, so on a light page the split reads as cyan / magenta fringes.
  float a = max(cov.r, max(cov.g, cov.b));
  gl_FragColor = vec4(col + (vec3(a) - cov) * uLight, a);
}
`;

export const orbitLensUniforms: Record<string, number> = {
  "uSphereDiameter": 1,
  "uEdgeAA": 1.6,
  "uMediaZoom": 1.15,
  "uCausticScale": 0.592154344268065,
  "uMediaClamp": 1.13,
  "uRefrStrength": 0.38,
  "uRefrPower": 10,
  "uRefrAmount": 1,
  "uFoldRadius": 0.822,
  "uFoldRate": 1.532,
  "uFoldCurve": 1.62,
  "uFoldSoft": 0.16,
  "uFoldAmount": 1,
  "uAberration": 0.099,
  "uAberrPower": 1.3,
  "uAberrStart": 0.795,
  "uAberrCenter": 0,
  "uRadialAA": 0.4,
  "uRimGain": 0.7,
  "uGainStart": 0.88,
  "uGainPeak": 1,
  "uGainFallStart": 0.88,
  "uGainFall": 0,
  "uFrostStart": 0.83,
  "uFrostAmount": 1,
  "uFrostMilk": 0.082,
  "uFrostMilkHue": 0.3,
  "uFrostDesat": 0.24,
  "uFrostBlur": 0.009,
  "uFrostBlurStart": 0.7,
  "uRingOpacity": 0.22,
  "uRingWidth": 0.008,
  "uRingFall": 0,
  "uVignette": 0.02,
  "uVignetteStart": 0.62,
  "uVignetteEnd": 0.76,
  "uExposure": 1,
  "uShine": 0.35,
  "uRimLight": 0.145,
  "uRimLightAngle": 0.6841690667817772,
  "uRimLightStart": 0.83,
  "uRimLightEnd": 1.02
};
