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

export { compositeFragment } from "./closing-tunnel/composite-shader";
