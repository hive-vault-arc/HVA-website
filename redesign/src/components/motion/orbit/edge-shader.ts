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
