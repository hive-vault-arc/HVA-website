import { glassFragment, glassVertex } from "./glassShaders";
import { processGlass } from "./glassProcessShader";
import presets from "./glassPresets.json";

type Mode = "Drift" | "Cross" | "Orbit";
type RGB = [number, number, number];
type ProcessStyle = false | "standard" | "soft";
type Item = { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D; mode: Mode; studio: boolean; process: ProcessStyle; start: number; visible: boolean; verified: boolean };
const colors: Record<Mode, { tints: RGB[]; amounts: number[]; scale: number; offset: number; speed: number; drift: number; angle: number; refr: number; bend: number; light: number }> = {
  Drift: { tints: [[24,31,36],[255,241,201],[230,182,9]], amounts: [90,35,100], scale: 229, offset: 19.5, speed: .45, drift: 167, angle: 187, refr: 44, bend: 30, light: 100 },
  Cross: { tints: [[181,184,99],[255,230,8],[254,250,98]], amounts: [90,20,100], scale: 231, offset: 90, speed: 1, drift: 100, angle: 115, refr: 59, bend: 30, light: 50 },
  Orbit: { tints: [[79,112,0],[184,164,51],[228,204,101]], amounts: [100,50,100], scale: 151, offset: -12.5, speed: 1, drift: 100, angle: 180, refr: 100, bend: 52, light: 50 },
};
const orbitSamples = [.211,.269,.391,.598,.79,.925,.989,.988,.97,.959,.932,.864,.823,.746,.672,.579,.515,.464,.391,.338,.308,.273,.234,.219];
function orbit(t: number) {
  const n = ((t % 1 + 1) % 1) * orbitSamples.length, i = Math.floor(n), f = n - i;
  const at = (j: number) => orbitSamples[(j + orbitSamples.length) % orbitSamples.length];
  const a = at(i-1), b = at(i), c = at(i+1), d = at(i+2);
  return .5 * (2*b + (c-a)*f + (2*a-5*b+4*c-d)*f*f + (-a+3*b-3*c+d)*f*f*f);
}
const rgb = (hex: string): RGB => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255) as RGB;
const wave = (base: number, w: number[], phase: number) => base + w[0]*Math.cos(phase+w[1]*Math.PI/180);
let shared: ReturnType<typeof initialize> | null | undefined;
const items = new Set<Item>();
let raf = 0, last = 0, elapsed = 0;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function initialize(existingCanvas?: HTMLCanvasElement) {
  const canvas = existingCanvas ?? document.createElement("canvas");
  // This WebGL canvas is copied into the visible 2D canvas on every frame.
  // Without preserveDrawingBuffer the browser may discard its pixels as soon
  // as the frame is composited, which shows up as a solid black rectangle.
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: true });
  if (!gl) return null;
  if (!existingCanvas) {
    canvas.addEventListener("webglcontextlost", event => {
      event.preventDefault();
      if (shared) shared.ready = false;
      items.forEach(item => {
        item.verified = false;
        item.canvas.parentElement?.classList.remove("glass-painted");
      });
    });
    canvas.addEventListener("webglcontextrestored", () => {
      shared = initialize(canvas);
      schedule();
    });
  }
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Unable to create glass shader");
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || "Glass shader failed");
    return shader;
  };
  try {
    const program = gl.createProgram(), texture = gl.createTexture(), processTexture = gl.createTexture(), vao = gl.createVertexArray();
    if (!program || !texture || !processTexture || !vao) return null;
    // Keep the template's refraction, light and rim calculations for process glass.
    const fragment = glassFragment
      .replace("precision highp float;", "precision highp float;\nuniform float uProcess;\nuniform float uProcessTime;\nuniform vec3 uProcessCenter;")
      .replace("  vec3 S = vec3(0.0);", processGlass + "\n  vec3 S = vec3(0.0);")
      .replace("o = vec4(col, alpha);", `
        if (uProcess > 0.5) {
          // The dark interior lets the template's luminous letters read on white.
          o = vec4(clamp(col + vec3(0.035, 0.045, 0.045) * under, 0.0, 1.0),
            max(alpha, under * 0.97));
        } else { o = vec4(col, alpha); }
      `);
    const vs = compile(gl.VERTEX_SHADER, glassVertex), fs = compile(gl.FRAGMENT_SHADER, fragment);
    gl.attachShader(program, vs); gl.attachShader(program, fs); gl.linkProgram(program);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || "Glass program failed");
    const names = "uRes uSrc uHasSrc uSrcMat uSrcPivot uSrcOrigin uSrcSize uTexMap uTexPerDev uMaxLod uLight uCount uC uR uAsp uAx uDisp uTint uSolo uAmt uEdgeW uWash uBlur uSheen uRimCol uBevel uMag uLoupe uDrift uUnit uEdgePx uRimK uAng uAber uGlow uBend uRimShape uHaze uBendDir uTintPow uBg uProcess uProcessTime uProcessCenter".split(" ");
    const uniforms = Object.fromEntries(names.map(n => [n, gl.getUniformLocation(program, n)]));
    const image = new Image();
    const state = { canvas, gl, program, texture, processTexture, vao, uniforms, ready: false, failed: false };
    image.onload = () => {
      const src = document.createElement("canvas");
      const width = 1024, height = Math.round(width * 12 / 42), pad = Math.round(width * .05);
      src.width = width + 2 * pad; src.height = height + 2 * pad;
      src.getContext("2d")?.drawImage(image, pad, pad, width, height);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.generateMipmap(gl.TEXTURE_2D);
      const processImage = new Image();
      processImage.onload = () => {
        const processSrc = document.createElement("canvas");
        processSrc.width = src.width; processSrc.height = src.height;
        processSrc.getContext("2d")?.drawImage(processImage, pad, pad, width, height);
        gl.bindTexture(gl.TEXTURE_2D, processTexture);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, processSrc);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.generateMipmap(gl.TEXTURE_2D);
        state.ready = true; schedule();
      };
      processImage.onerror = () => { state.failed = true; };
      processImage.src = "/media/hva-wordmark-process-stacked.svg";
    };
    image.onerror = () => { state.failed = true; };
    image.src = "/media/hive-process-mark.svg";
    return state;
  } catch (error) { console.warn("Glass rendering unavailable", error); return null; }
}

function paint(item: Item, time: number) {
  if (!shared?.ready) return;
  const { gl, canvas, program, texture, processTexture, vao, uniforms: u } = shared;
  const w = item.canvas.width, h = item.canvas.height, unit = Math.min(w,h)/720;
  if (gl.isContextLost()) {
    item.canvas.parentElement?.classList.remove("glass-painted");
    item.verified = false;
    return;
  }
  if (!w || !h || !unit) return;
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  const preset = presets[item.mode];
  const config = item.studio ? {
    ...colors[item.mode], tints: [[255,255,255],[255,241,201],[230,182,9]] as RGB[],
    amounts: [90,35,100], scale: item.mode === "Orbit" ? 152 : item.mode === "Cross" ? 243 : 233,
    offset: item.mode === "Orbit" ? -6.5 : item.mode === "Cross" ? 85 : -1,
    speed: .45, drift: 167, angle: 187, refr: 44, bend: 30, light: 100,
  } : colors[item.mode];
  const t = time * config.speed;
  const phase = 2*Math.PI*t/preset.period, ox = (w-720*unit)/2, oy = (h-720*unit)/2;
  const center: number[] = [], radii: number[] = [], asp: number[] = [], axes: number[] = [], disp: number[] = [];
  const tint: number[] = [], solo: number[] = [], amt: number[] = [], edge: number[] = [], wash: number[] = [];
  const blur: number[] = [], sheen: number[] = [], rim: number[] = [], bevel: number[] = [], mag: number[] = [], loupe = Array(12).fill(0);
  const coins = preset.coins.slice(0,preset.count).map((coin, i) => {
    const orbitSpec = "orbit" in coin ? coin.orbit : undefined;
    const angle = orbitSpec ? (orbitSpec.start+orbitSpec.speed*t+orbitSpec.half*360)*Math.PI/180 : 0;
    const size = orbitSpec ? coin.size*720*orbit(t/preset.period+orbitSpec.half) : coin.size*720;
    const x = orbitSpec ? coin.pos[0]+orbitSpec.r*Math.cos(angle) : wave(coin.pos[0],coin.wx,phase);
    const y = orbitSpec ? coin.pos[1]+orbitSpec.r*Math.sin(angle) : wave(coin.pos[1],coin.wy,phase);
    const baseX = orbitSpec ? x : wave(coin.pos[0],coin.wx,0), baseY = orbitSpec ? y : wave(coin.pos[1],coin.wy,0);
    const depth = orbitSpec ? (((angle*180/Math.PI%360+360)%360)>60 && ((angle*180/Math.PI%360+360)%360)<130 ? -1 : 1+i) : coin.depth;
    return { coin, i, x, y, baseX, baseY, size, depth, orbitSpec };
  }).sort((a,b) => a.depth-b.depth);
  coins.forEach(({coin,i,x,y,baseX,baseY,size,orbitSpec}, slot) => {
    const tintColor = config.tints[i].map(v => v/255) as RGB;
  const angle = coin.angle*Math.PI/180, refraction = -config.refr/100*preset.refract;
    const lens = ("lens" in coin ? coin.lens : undefined) ?? [0,0];
    center.push(ox+x*unit, oy+y*unit); radii.push(Math.max(.001,size*unit/2));
    const aspectWave = "aspectWave" in coin ? coin.aspectWave : undefined;
    asp.push(aspectWave ? wave(coin.aspect, aspectWave, phase) : coin.aspect);
    axes.push(Math.cos(angle),Math.sin(angle));
    disp.push((refraction*(x-baseX)*(coin.refract || 1)+lens[0])*unit, (refraction*(y-baseY)*(coin.refract || 1)+lens[1])*unit);
    tint.push(...tintColor); solo.push(...tintColor);
    const orbitAmount = orbitSpec ? Math.max(0,Math.min(1,(size/(coin.size*720)-.35)/.5)) : 1;
    amt.push(config.amounts[i]/100*orbitAmount); edge.push(coin.rimTint);
    const washAngle = (coin.washDeg+coin.washSpin*t/preset.period)*Math.PI/180;
    wash.push(Math.cos(washAngle),Math.sin(washAngle),coin.wash);
    // Soften only the refracted process mark; the glass rim stays sharp.
    let softness = item.mode === "Cross" && i === 1 ? 5 : coin.blur;
    if (item.mode === "Orbit" && i === 0) {
      const second = preset.coins[1];
      if ("orbit" in second && second.orbit) {
        const secondSize = second.size * 720 * orbit(t / preset.period + second.orbit.half);
        softness *= (6.26 - .0329 * secondSize) / 5.4;
      }
    }
    blur.push(item.process ? softness * 1.25 : softness); sheen.push(coin.sheen); bevel.push(coin.bevel); mag.push(("mag" in coin ? coin.mag : undefined) ?? 1);
    const rimMix = coin.rimMix;
    rim.push(...tintColor.map(v => 1-rimMix*(1-v)));
    if ("loupe" in coin && coin.loupe) {
      const l = coin.loupe, a = (l.phase+l.spin*t/preset.period)*Math.PI/180;
      loupe.splice(slot*4,4,(x+l.d*Math.cos(a))*unit*(1-1/l.mag), (y+l.d*Math.sin(a))*unit*(1-1/l.mag),0,1/l.mag);
    }
  });
  const count = coins.length;
  while (center.length<6) center.push(0,0);
  while (radii.length<3) { radii.push(0); asp.push(1); amt.push(0); edge.push(0); blur.push(0); sheen.push(0); bevel.push(0); mag.push(1); axes.push(1,0); disp.push(0,0); tint.push(0,0,0); solo.push(0,0,0); rim.push(1,1,1); wash.push(1,0,0); }
  const primary = coins.find(coin => coin.i === 0)!;
  const srcSize = item.process ? primary.size * unit * 5.4 : config.scale*preset.srcMag/100*720*unit;
  const srcHeight = srcSize*(item.process ? 380/790 : 12/42);
  const anchor = preset.anchor;
  const processOffset = item.mode === "Drift" ? .36 : item.mode === "Cross" ? .49 : .62;
  const origin = item.process
    ? [ox + primary.x * unit - srcSize * processOffset, oy + primary.y * unit - srcHeight / 2]
    : [(-anchor[0]*srcSize/unit+config.offset/100*720)*unit, -anchor[1]*srcHeight+(item.mode === "Drift" ? unit*7.2 : 0)];
  const plane = "plane" in preset ? preset.plane : null;
  const pa = (plane?.[1] || 0)*Math.PI/180, inv = plane ? 1/plane[0] : 1, co = Math.cos(pa), si = Math.sin(pa);
  gl.useProgram(program); gl.bindVertexArray(vao); gl.disable(gl.BLEND);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, item.process ? processTexture : texture);
  gl.uniform2f(u.uRes,w,h); gl.uniform1i(u.uSrc,0); gl.uniform1f(u.uHasSrc,1);
  gl.uniformMatrix2fv(u.uSrcMat,false,item.process ? [1,0,0,1] : [co*co+si*si*inv,co*si*(1-inv),co*si*(1-inv),si*si+co*co*inv]);
  gl.uniform2f(u.uSrcPivot,item.process ? 0 : ox+360*unit,item.process ? 0 : oy+360*unit);
  gl.uniform2f(u.uSrcOrigin,origin[0],origin[1]);
  gl.uniform2f(u.uSrcSize,srcSize,srcHeight);
  const pad = 51, texW = 1024 + 2*pad, texH = Math.round(1024*12/42) + 2*pad;
  gl.uniform4f(u.uTexMap,pad/texW,pad/texH,1024/texW,Math.round(1024*12/42)/texH);
  gl.uniform1f(u.uTexPerDev,1024/srcSize); gl.uniform1f(u.uMaxLod,10);
  gl.uniform3fv(u.uLight,rgb(preset.lightHex)); gl.uniform1i(u.uCount,count);
  gl.uniform2fv(u.uC,center); gl.uniform1fv(u.uR,radii); gl.uniform1fv(u.uAsp,asp);
  gl.uniform2fv(u.uAx,axes); gl.uniform2fv(u.uDisp,disp); gl.uniform3fv(u.uTint,tint);
  gl.uniform3fv(u.uSolo,solo); gl.uniform1fv(u.uAmt,amt); gl.uniform1fv(u.uEdgeW,edge);
  gl.uniform3fv(u.uWash,wash); gl.uniform1fv(u.uBlur,blur); gl.uniform1fv(u.uSheen,sheen);
  gl.uniform3fv(u.uRimCol,rim); gl.uniform1fv(u.uBevel,bevel); gl.uniform1fv(u.uMag,mag); gl.uniform4fv(u.uLoupe,loupe);
  let dx = 0, dy = 0;
  if (item.mode === "Drift") { dx = 50.29*(Math.cos(phase)-1); dy = 16.23*(Math.cos(phase+20.3*Math.PI/180)-Math.cos(20.3*Math.PI/180)); }
  if (item.mode === "Orbit") dx = 9*(orbit(t/preset.period)-orbit(0))/(.989-orbit(0));
  gl.uniform2f(u.uDrift,dx*config.drift/100*unit,dy*config.drift/100*unit);
  gl.uniform1f(u.uUnit,unit); gl.uniform1f(u.uEdgePx,preset.edge); gl.uniform1f(u.uRimK,config.light/100);
  gl.uniform1f(u.uProcess, item.process === "soft" ? 2 : Number(Boolean(item.process)));
  gl.uniform1f(u.uProcessTime,time);
  gl.uniform3f(u.uProcessCenter, ox + primary.x * unit, oy + primary.y * unit, primary.size * unit / 2);
  gl.uniform1f(u.uAng,(config.angle+preset.angleOffset+preset.angleSpin*t/preset.period)*Math.PI/180);
  gl.uniform1f(u.uAber,item.process ? .9 : 3.5); gl.uniform1f(u.uGlow,1); gl.uniform1f(u.uBend,config.bend*preset.bend/100);
  gl.uniform2f(u.uRimShape,preset.rimFloor,preset.rimLobes); gl.uniform1f(u.uHaze,preset.haze);
  gl.uniform1f(u.uBendDir,.5); gl.uniform1f(u.uTintPow,3*(item.mode==="Orbit"?1:.7)); gl.uniform4f(u.uBg,0,0,0,0);
  gl.viewport(0,0,w,h); gl.drawArrays(gl.TRIANGLES,0,3);
  if (!item.verified) {
    // Some graphics drivers accept the shader but return an empty or black frame.
    // Keep the CSS artwork visible until the rendered frame contains light.
    const pixels = new Uint8Array(4);
    for (let y = 1; y < 8 && !item.verified; y++) {
      for (let x = 1; x < 8 && !item.verified; x++) {
        gl.readPixels(Math.floor(w*x/8), Math.floor(h*y/8), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        item.verified = pixels[3] > 0 && Math.max(pixels[0], pixels[1], pixels[2]) > 12;
      }
    }
    if (!item.verified) return;
  }
  item.ctx.clearRect(0,0,w,h); item.ctx.drawImage(canvas,0,0); item.canvas.parentElement?.classList.add("glass-painted");
}
function tick(now: number) {
  raf = 0;
  if (document.hidden || !shared?.ready) { last = 0; return; }
  const animate = !reduced();
  if (last && animate) elapsed += Math.min(.1,(now-last)/1000);
  last = now;
  let active = false;
  items.forEach(item => { if (item.visible) { paint(item, animate ? elapsed-item.start : 0); active = true; } });
  if (active && animate) raf = requestAnimationFrame(tick); else last = 0;
}
function schedule() { if (!raf) raf = requestAnimationFrame(tick); }
export function attachGlass(canvas: HTMLCanvasElement, mode: Mode, studio = false, process: ProcessStyle = false) {
  if (shared === undefined) shared = initialize();
  const ctx = canvas.getContext("2d");
  if (!shared || !ctx) return () => {};
  const item: Item = { canvas, ctx, mode, studio, process, start: elapsed, visible: false, verified: false };
  items.add(item);
  const resize = new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    // Resizing clears a canvas. Show the vector until the next verified frame.
    canvas.parentElement?.classList.remove("glass-painted");
    canvas.width = Math.max(1,Math.round(canvas.clientWidth*dpr)); canvas.height = Math.max(1,Math.round(canvas.clientHeight*dpr)); item.verified = false; schedule();
  });
  resize.observe(canvas);
  const observer = new IntersectionObserver(([entry]) => { item.visible = entry.isIntersecting; if (item.visible) schedule(); }, { rootMargin: "150px" });
  observer.observe(canvas); document.addEventListener("visibilitychange",schedule); schedule();
  return () => { items.delete(item); canvas.parentElement?.classList.remove("glass-painted"); resize.disconnect(); observer.disconnect(); document.removeEventListener("visibilitychange",schedule); if (!items.size) { cancelAnimationFrame(raf); raf = 0; last = 0; } };
}
