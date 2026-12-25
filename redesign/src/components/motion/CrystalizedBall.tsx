"use client";

import { useEffect, useRef } from "react";
import { crystalField } from "./crystalShaders";

const vertex = `#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

// The supplied shader outputs its rim intensity in alpha for a separate
// compositor. Here the field is composited directly over the navy surface.
const fragment = crystalField.replace(
  "fragColor = vec4(col, hot) * uEncode;",
  "col = min(col, vec3(1.0)); fragColor = vec4(col, max(max(col.r, col.g), col.b));"
);

const yellow = [1, 0.78, 0.23];
const navy = [0.055, 0.15, 0.27];

/** Navy and amber adaptation of the supplied CrystalizedBall field. */
export function CrystalizedBall({ compact = false, launcher = false }: { compact?: boolean; launcher?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLCanvasElement>(null);
  const dust = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Compact artwork is static. The launcher uses the full animated field.
    if (compact) return;
    const box = root.current, canvas = field.current, dustCanvas = dust.current;
    if (!box || !canvas || !dustCanvas) return;
    const ctx = dustCanvas.getContext("2d");
    if (!ctx) return;
    const gl = canvas.getContext("webgl2", {
      alpha: true, premultipliedAlpha: true, antialias: false, depth: false
    });
    let program: WebGLProgram | null = null;
    const shaders: WebGLShader[] = [];
    if (gl) {
      try {
        const compile = (type: number, source: string) => {
          const shader = gl.createShader(type);
          if (!shader) throw new Error("Shader unavailable");
          shaders.push(shader);
          gl.shaderSource(shader, source);
          gl.compileShader(shader);
          if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || "Shader failed");
          return shader;
        };
        const p = gl.createProgram();
        if (!p) throw new Error("Program unavailable");
        program = p;
        gl.attachShader(p, compile(gl.VERTEX_SHADER, vertex));
        gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fragment));
        gl.linkProgram(p);
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) || "Link failed");
      } catch {
        if (program) gl.deleteProgram(program);
        program = null;
      }
    }
    const uniforms = gl && program
      ? Object.fromEntries(["uCenter","uRadius","uDpr","uLine","uTime","uFrame","uBins","uStrands","uCrackle","uFlares","uGlow","uHaze","uFill","uPresence","uUnfold","uBloom","uInside","uEncode","uRim","uRimHot","uRimMid","uRimDeep","uSpark","uSparkGlow","uHazeColor","uEdgeColor","uHeat","uHarmonics","uRates","uPhases","uFlareHarmonics","uFlareRates","uFlarePhases","uArcs"].map(n => [n, gl.getUniformLocation(program!, n)]))
      : {};
    let seed = 1337;
    const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    const particles = Array.from({ length: 3400 }, () => {
      const angle = random() * Math.PI * 2, r = Math.sqrt(random());
      const y = Math.sin(angle) * r;
      return { x: Math.cos(angle) * r, y, z: (random() * 2 - 1) * Math.sqrt(1-r*r), phase: random()*6.28, size: .35 + random()*.75 };
    }).filter(p => p.y < -.05 || random() < .12);
    // Concentrate extra amber dust along both sides of the sphere.
    const sideParticles = Array.from({ length: 2600 }, (_, i) => {
      const side = i % 2 ? 1 : -1;
      const angle = (random() - .5) * 1.65;
      const radius = .76 + Math.pow(random(), .55) * .23;
      return {
        x: side * Math.cos(angle) * radius,
        y: Math.sin(angle) * radius,
        phase: random() * Math.PI * 2,
        size: .4 + random() * .95
      };
    });
    const harmonics: number[] = [], rates: number[] = [], phases: number[] = [];
    const fh: number[] = [], fr: number[] = [], fp: number[] = [];
    for (let i = 0; i < 8; i++) {
      for (const [lo, hi] of [[6,12],[18,34],[40,70],[80,130]]) {
        harmonics.push(Math.round(lo + random()*(hi-lo)));
        rates.push((.6 + random()*4) * (random() < .5 ? -1 : 1));
        phases.push(random()*6.28);
      }
      fh.push(4,6,8,.75); fr.push(.7,1,1.3,1.15); fp.push(0,1,2,.8);
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 1, height = 1, dpr = 1, raf = 0, visible = false, start = 0, hover = 0;
    let fieldReady = false;
    let pointerX = 0, pointerY = 0, targetHover = 0;
    const resize = () => {
      width = Math.max(1, box.clientWidth); height = Math.max(1, box.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, launcher ? 1.25 : 1.5);
      canvas.width = dustCanvas.width = Math.round(width*dpr);
      canvas.height = dustCanvas.height = Math.round(height*dpr);
      draw(performance.now());
    };
    function draw(now: number) {
      if (!gl || !program) return;
      const t = reduced.matches ? 2 : (now-start)/1000;
      const r = Math.min(width,height)*(launcher ? .46 : .40);
      gl.viewport(0,0,canvas!.width,canvas!.height);
      gl.useProgram(program);
      const u = (n: string) => uniforms[n] ?? uniforms[n.replace(/\[0\]$/, "")] ?? null;
      const f = (n: string, v: number) => gl.uniform1f(u(n),v);
      const v = (n: string, a: number[]) => gl.uniform3fv(u(n),a);
      gl.uniform2f(u("uCenter"),width/2,height/2);
      f("uRadius",r); f("uDpr",dpr); f("uLine",launcher ? .35 : Math.max(.45,r*.0035));
      f("uTime",t*1.4); f("uFrame",Math.floor(t*18)%100000);
      f("uBins",360); f("uStrands",5); f("uCrackle",.62); f("uFlares",.65);
      f("uGlow",launcher ? .4 : 1.25); f("uHaze",launcher ? .35 : .9); f("uFill",.5);
      f("uPresence",1); f("uUnfold",1); f("uBloom",1); f("uInside",1); f("uEncode",1);
      v("uRim",yellow); v("uRimHot",[1,.92,.64]);
      v("uRimMid",[.67,.43,.10]);
      v("uRimDeep",navy); v("uSpark",[1,.86,.4]); v("uSparkGlow",yellow);
      v("uHazeColor",navy); v("uEdgeColor",navy);
      gl.uniform4f(u("uHeat"),Math.atan2(-pointerY,pointerX),hover,hover*.7,0);
      for (const [n,a] of [["uHarmonics",harmonics],["uRates",rates],["uPhases",phases],["uFlareHarmonics",fh],["uFlareRates",fr],["uFlarePhases",fp]] as const)
        gl.uniform4fv(u(n+"[0]"),a);
      const arcs = new Float32Array(16);
      for (let i = 0; i < 4; i++) {
        const age = ((t * .7 + i * .27) % 1 + 1) % 1;
        arcs.set([i * 2.1 + Math.floor(t * .7 + i * .27) * 1.7, .09, .035,
          Math.sin(age * Math.PI) ** 8 * .8], i * 4);
      }
      gl.uniform4fv(u("uArcs[0]"),arcs);
      gl.drawArrays(gl.TRIANGLES,0,3);
      // Only expose the WebGL layer after it has rendered successfully.
      // The CSS sphere and 2D dust remain available if WebGL is unavailable.
      if (!fieldReady && !gl.isContextLost() && gl.getError() === gl.NO_ERROR) {
        fieldReady = true;
        canvas!.classList.add("is-rendered");
      }
    }
    function frame(now: number) {
      raf = 0;
      if (!visible || document.hidden) return;
      hover += (targetHover-hover)*.08;
      draw(now);
      const t = reduced.matches ? 2 : (now-start)/1000;
      const r = Math.min(width,height)*(launcher ? .46 : .40);
      ctx!.setTransform(dpr,0,0,dpr,0,0);
      ctx!.clearRect(0,0,width,height);
      ctx!.save();
      ctx!.beginPath();
      ctx!.arc(width/2,height/2,r,0,Math.PI*2);
      ctx!.clip();
      for (const side of [-1, 1]) {
        const x = width/2 + side*r*.83, y = height/2;
        const glow = ctx!.createRadialGradient(x,y,0,x,y,r*.62);
        glow.addColorStop(0,"rgba(255,192,55,.30)");
        glow.addColorStop(.4,"rgba(232,168,56,.13)");
        glow.addColorStop(1,"rgba(232,168,56,0)");
        ctx!.fillStyle = glow;
        ctx!.fillRect(x-r*.62,y-r*.62,r*1.24,r*1.24);
      }
      const cos = Math.cos(t*.22), sin = Math.sin(t*.22);
      const dustPaths = Array.from({ length: 4 }, () => new Path2D());
      for (const p of particles) {
        const x = p.x*cos+p.z*sin;
        const y = p.y + .018*Math.sin(t*1.2+p.phase);
        const level = Math.min(3, Math.floor((.5+.5*Math.sin(t*2+p.phase))*4));
        dustPaths[level].rect(width/2+x*r,height/2-y*r,p.size,p.size);
      }
      for (const p of sideParticles) {
        const x = width/2 + (p.x + .012*Math.sin(t*.9+p.phase))*r;
        const y = height/2 - (p.y + .018*Math.cos(t*.8+p.phase))*r;
        const level = Math.min(3, Math.floor((.5+.5*Math.sin(t*2.4+p.phase))*4));
        dustPaths[level].rect(x,y,p.size,p.size);
      }
      dustPaths.forEach((path, i) => {
        ctx!.fillStyle = `rgba(255,202,73,${.35+i*.2})`;
        ctx!.fill(path);
      });
      ctx!.restore();
      if (!reduced.matches) raf = requestAnimationFrame(frame);
    }
    const wake = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
    const move = (e: PointerEvent) => {
      const rect = box.getBoundingClientRect();
      pointerX = e.clientX-rect.left-width/2; pointerY = e.clientY-rect.top-height/2;
      targetHover = Math.max(0,1-Math.abs(Math.hypot(pointerX,pointerY)-Math.min(width,height)*.4)/(Math.min(width,height)*.2));
      wake();
    };
    const leave = () => { targetHover = 0; wake(); };
    const contextLost = () => {
      fieldReady = false;
      canvas.classList.remove("is-rendered");
    };
    const observer = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { if (!start) start = performance.now(); wake(); }
      else { cancelAnimationFrame(raf); raf = 0; }
    });
    const sizes = new ResizeObserver(resize);
    sizes.observe(box); observer.observe(box);
    if (!launcher) {
      box.addEventListener("pointermove",move);
      box.addEventListener("pointerleave",leave);
    }
    canvas.addEventListener("webglcontextlost",contextLost);
    document.addEventListener("visibilitychange",wake);
    reduced.addEventListener("change",wake);
    resize();
    return () => {
      cancelAnimationFrame(raf); observer.disconnect(); sizes.disconnect();
      box.removeEventListener("pointermove",move);
      box.removeEventListener("pointerleave",leave);
      canvas.removeEventListener("webglcontextlost",contextLost);
      canvas.classList.remove("is-rendered");
      document.removeEventListener("visibilitychange",wake); reduced.removeEventListener("change",wake);
      if (gl) { if (program) gl.deleteProgram(program); shaders.forEach(s => gl.deleteShader(s)); }
    };
  }, [compact, launcher]);

  if (compact) return <div className="crystal-ball crystal-ball--compact" aria-hidden="true"><div className="crystal-ball__body" /></div>;
  return <div ref={root} className={`crystal-ball${launcher ? " crystal-ball--launcher" : ""}`} aria-hidden="true">
    <div className="crystal-ball__body" />
    <canvas ref={field} className="crystal-ball__field" />
    <canvas ref={dust} className="crystal-ball__dust" />
  </div>;
}
