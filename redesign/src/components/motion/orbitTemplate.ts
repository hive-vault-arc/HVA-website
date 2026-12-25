// Shader programs and lens parameters from the archived Orbit Carousel.
export const orbitVertex = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

export { orbitGlass } from "./orbit/glass-shader";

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

export { orbitEdge } from "./orbit/edge-shader";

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
