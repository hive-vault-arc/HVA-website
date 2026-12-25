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
