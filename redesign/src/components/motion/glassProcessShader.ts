/** Refracted lettering and translucent rims for the light process section. */
export const processGlass = `
  if (uProcess > 0.5) {
    float soft = step(1.5, uProcess);
    vec3 result = vec3(0.0);
    float opacity = 0.0;
    vec2 samplePoint = p - shift;
    samplePoint += uR[0] * vec2(0.42 * sin(uProcessTime * 0.72), 0.16 * cos(uProcessTime * 0.53));
    float lod = clamp(log2(max(uUnit * uTexPerDev * mix(1.5, 2.15, soft), 1.0)), 0.0, uMaxLod);
    float glowLod = clamp(lod + 1.5, 0.0, uMaxLod);
    float ink = src(samplePoint, lod).a;
    float glow = src(samplePoint, glowLod).a;
    float fringe = src(samplePoint + dir[max(front, 0)] * uUnit * 2.0, lod).a;
    float phase = uProcessTime * 0.65;
    for (int i = 0; i < 3; i++) {
      if (i >= uCount || cov[i] <= 0.0) continue;
      vec2 q = (p - uC[i]) / max(uR[i], 1.0);
      vec2 ax = uAx[i], ay = vec2(-ax.y, ax.x);
      q = vec2(dot(q, ax), dot(q, ay) / uAsp[i]);
      float r = clamp(length(q), 0.0, 1.0);
      float sweep = dot(q, vec2(cos(phase + float(i)), sin(phase + float(i))));
      float band = exp(-square((sweep + 0.22 + 0.35 * r * r) / 0.27));
      float rim = exp(-square((r - 0.985) / 0.014));
      vec3 glass = mix(vec3(0.96, 0.91, 0.66), vec3(1.0, 0.99, 0.91), 1.0 - r);
      float bodyAlpha = 0.15 + 0.19 * r * r;
      float metalPosition = sweep + 0.35 * r * r;
      float glint = exp(-square((metalPosition + 0.12) / 0.045));
      float edgeShadow = smoothstep(0.36, 0.86, sweep) * (0.35 + 0.65 * r * r);
      vec3 reflection = mix(vec3(0.12, 0.32, 0.62), vec3(0.68, 0.47, 0.13), soft);
      vec3 gold = mix(vec3(1.0, 0.72, 0.015), vec3(1.0, 0.74, 0.035), soft);
      vec3 yellow = mix(vec3(1.0, 0.96, 0.16), vec3(1.0, 0.94, 0.25), soft);
      vec3 inkColor = mix(gold, yellow, band);
      inkColor = mix(inkColor, reflection, edgeShadow * mix(0.48, 0.28, soft));
      inkColor = mix(inkColor, vec3(1.0, 1.0, mix(0.72, 0.79, soft)), glint * mix(0.95, 0.85, soft));
      float markAlpha = clamp(ink * mix(0.98, 0.71, soft) + glow * mix(0.08, 0.13, soft), 0.0, 1.0);
      glass = mix(glass, vec3(1.0, 0.96, 0.32), fringe * mix(0.18, 0.12, soft));
      glass = mix(glass, inkColor, markAlpha);
      glass = mix(glass, mix(vec3(0.92, 0.70, 0.08), vec3(1.0, 0.96, 0.30), band), rim * 0.78);
      glass = mix(glass, reflection, edgeShadow * mix(0.12 + rim * 0.32, 0.07 + rim * 0.16, soft));
      float alpha = cov[i] * mix(bodyAlpha, 0.96, max(markAlpha, rim * 0.8));
      result = glass * alpha + result * (1.0 - alpha);
      opacity = alpha + opacity * (1.0 - alpha);
    }
    o = vec4(result, opacity);
    return;
  }
`;
