import { ribbonVertex, ribbonFragment } from "./ribbonShaders";
import { ribbonGallery as gallery } from "./ribbonGallery";

const curveProfile = [.06966,.08263,.09279,.09922,.10171,.1003,.09541,.08755,.07784,.06771,.05813,.04937,.04138,.03419,.02764,.02176,.01668,.01224,.0085,.00547,.00307,.00144,.00042,0];
const widthProfile = [1.0535,1.1052,1.1721,1.218,1.2161,1.174,1.109,1.0421,.9962,.9809,.9771,.9732,.9732,.9732,.9751,.9771,.9809,.9866,.9943,.9962,.9981,1,1.0019,1];
const cardLength = .4238, period = cardLength + .08, zone = .215265;

function profile(values: number[], position: number) {
  const t = Math.min(position, 1 - position);
  if (t < .04) return values === widthProfile ? values[0] : values[0] + (t - .04) * (values[1] - values[0]) / .02;
  const x = (t - .04) / .02;
  const i = Math.min(values.length - 2, Math.floor(x)), f = x - i;
  const b = values[i], c = values[i + 1], a = i ? values[i - 1] : 2 * b - c;
  const d = i + 2 < values.length ? values[i + 2] : values[values.length - 2];
  return .5 * (2*b + (c-a)*f + (2*a-5*b+4*c-d)*f*f + (3*b-a-3*c+d)*f*f*f);
}

export const ribbonPoster = (side: "left" | "right") => "/media/" + gallery[side][0];

export function createRibbon(canvas: HTMLCanvasElement, side: "left" | "right") {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false });
  if (!gl) return null;
  const compile = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) throw new Error("Unable to create ribbon shader");
    gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(shader); gl.deleteShader(shader); throw new Error(message || "Ribbon shader failed");
    }
    return shader;
  };
  let vertex: WebGLShader, fragment: WebGLShader;
  try { vertex = compile(gl.VERTEX_SHADER, ribbonVertex); fragment = compile(gl.FRAGMENT_SHADER, ribbonFragment); }
  catch (error) { console.warn("Ribbon rendering unavailable", error); return null; }
  const program = gl.createProgram(), buffer = gl.createBuffer(), texture = gl.createTexture(), vao = gl.createVertexArray();
  if (!program || !buffer || !texture || !vao) return null;
  gl.attachShader(program, vertex); gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, "aPos"); gl.bindAttribLocation(program, 1, "aData"); gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn("Ribbon program unavailable", gl.getProgramInfoLog(program));
    gl.deleteProgram(program); gl.deleteShader(vertex); gl.deleteShader(fragment); return null;
  }
  gl.useProgram(program);
  const uniforms = Object.fromEntries(["uBox", "uTex", "uFlow", "uAppearT", "uEnds", "uCard", "uOpt", "uAp", "uMisc", "uMisc2", "uReady[0]"].map(name => [name, gl.getUniformLocation(program, name)]));
  gl.uniform1i(uniforms.uTex, 0);
  gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 20, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 20, 8);
  gl.bindVertexArray(null);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY, 11, gl.RGBA8, 1024, 256, gallery[side].length);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0);

  let width = 0, height = 0, dpr = 1, sigma = 0, top = 0, bottom = 1, lead = 0, rankCap = 1, frame = 0, zoneScale = 1;
  let visible = false, disposed = false, elapsed = 0, last = 0, loaded = 0, appearStart: number | null = null;
  const ready = new Float32Array(12).fill(1e9);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sign = side === "left" ? 1 : -1;
  const images: HTMLImageElement[] = [];

  function geometry() {
    if (!width || !height) return;
    const samples = 1400, points: number[] = [], lengths: number[] = [0];
    const aspect = width / (.16 * height);
    const curve = (window.innerWidth < 810 ? 1.1 : window.innerWidth < 1200 ? .9 : 1) * Math.min(1.15, Math.max(.85, (1.681 / aspect) ** 1.4));
    const center = (y: number) => .233125 * width + curve * profile(curveProfile, y / height) * height;
    const ys: number[] = [];
    for (let i = 0; i <= samples; i++) {
      const y = (-.06 + 1.12 * i / samples) * height, x = center(y);
      ys.push(y); points.push(x);
      if (i) lengths.push(lengths[i-1] + Math.hypot(x - points[i-1], y - ys[i-1]));
    }
    const distanceAt = (y: number) => {
      const p = Math.max(0, Math.min(samples - 1, (y / height + .06) / 1.12 * samples));
      const i = Math.floor(p); return lengths[i] + (lengths[i+1] - lengths[i]) * (p-i);
    };
    const positionAt = (distance: number) => {
      let lo = 0, hi = samples;
      while (hi - lo > 1) { const m = (lo + hi) >> 1; if (lengths[m] < distance) lo = m; else hi = m; }
      return ys[lo] + (ys[hi] - ys[lo]) * (distance - lengths[lo]) / Math.max(1e-8, lengths[hi] - lengths[lo]);
    };
    top = distanceAt(0) / height; bottom = distanceAt(height) / height; sigma = distanceAt(.035 * height) / height - .01176;
    const vertices = new Float32Array(240 * 2 * 5);
    zoneScale = window.innerWidth < 810 ? .075 / .185 : 1;
    const endZone = zone * zoneScale;
    const cardWidth = width * (window.innerWidth < 810 ? .46 : window.innerWidth < 1200 ? .345 : .376) / 2;
    const rows: { x: number; y: number; angle: number; half: number; extent: number; s: number }[] = [];
    for (let i = 0; i < 240; i++) {
      const distance = lengths[samples] * i / 239, y = positionAt(distance), x = center(y);
      const angle = Math.atan2(center(y + .5) - center(y - .5), 1);
      const half = cardWidth * profile(widthProfile, y / height) * Math.max(.12, Math.abs(Math.cos(Math.PI * .7 * (y / height - .5))));
      const zoneFactor = Math.min(1, Math.max(0, 1 - Math.max(0, Math.min(distance / height - top, bottom - distance / height)) / endZone));
      const extent = half + (1.8 * 8 * zoneFactor ** 1.8 * height / 1123 + .6 + (height / 978) * 7 * zoneFactor ** 1.2 * 1.6) * 1.1 + 1.5 * (.48 + 16 * zoneFactor ** 1.5) * height / 978 * .5 + 2;
      rows.push({ x, y, angle, half, extent, s: distance / height });
    }
    // Smooth the ribbon normals only as much as needed to avoid folded mesh rows.
    let angles = rows.map(row => row.angle);
    for (const spread of [0, 1, 1.5, 2, 3, 4, 6, 8, 11, 16, 22, 32, 45]) {
      if (spread) angles = rows.map((_, i) => {
        let sum = 0, weight = 0;
        for (let j = -Math.ceil(3 * spread); j <= Math.ceil(3 * spread); j++) {
          const w = Math.exp(-.5 * j * j / (spread * spread));
          sum += w * rows[Math.max(0, Math.min(239, i + j))].angle; weight += w;
        }
        return sum / weight;
      });
      let folded = false;
      for (let i = 0; i < 239 && !folded; i++) {
        const a = rows[i], b = rows[i+1], dx = b.x - a.x, dy = b.y - a.y;
        for (const direction of [-1, 1]) {
          const ax = a.x + Math.cos(angles[i]) * a.extent * direction;
          const ay = a.y - Math.sin(angles[i]) * a.extent * direction;
          const bx = b.x + Math.cos(angles[i+1]) * b.extent * direction;
          const by = b.y - Math.sin(angles[i+1]) * b.extent * direction;
          if ((bx-ax)*dx + (by-ay)*dy < .2*(dx*dx+dy*dy)) { folded = true; break; }
        }
      }
      if (!folded) break;
    }
    for (let i = 0; i < 240; i++) {
      const { x, y, half, extent, s } = rows[i], angle = angles[i];
      for (let j = 0; j < 2; j++) {
        const q = (j ? 1 : -1) * extent;
        let px = x + Math.cos(angle) * q, py = y - Math.sin(angle) * q;
        if (sign < 0) { px = width - px; py = height - py; }
        vertices.set([px, py, s, q, half], (i * 2 + j) * 5);
      }
    }
    gl!.bindBuffer(gl!.ARRAY_BUFFER, buffer); gl!.bufferData(gl!.ARRAY_BUFFER, vertices, gl!.STATIC_DRAW);
    const low = Math.floor((top - sigma - cardLength / 2) / period) + 1;
    const high = Math.ceil((bottom - sigma + cardLength / 2) / period) - 1;
    lead = low; rankCap = Math.max(1, high - low + 1);
  }

  function render() {
    frame = 0;
    if (disposed || !width || !height || !loaded || gl!.isContextLost()) return;
    const now = performance.now();
    if (visible && appearStart === null) appearStart = elapsed;
    if (visible && !document.hidden && !reduced.matches) { if (last) elapsed += Math.min(now - last, 1000) / 1000; last = now; } else last = 0;
    const flow = .0828 * (reduced.matches ? 0 : elapsed);
    const cycle = gallery[side].length * period * Math.max(1, Math.ceil(8 / gallery[side].length));
    const cycles = Math.floor(flow / cycle);
    gl!.useProgram(program); gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(uniforms.uBox, width, height);
    gl!.uniform1f(uniforms.uFlow, flow - cycles * cycle);
    gl!.uniform1f(uniforms.uAppearT, reduced.matches ? 1e4 : appearStart === null ? -1 : elapsed - appearStart);
    gl!.uniform4f(uniforms.uEnds, top, bottom, zoneScale, 0);
    gl!.uniform4f(uniforms.uCard, sigma, period, cardLength / 2, 5);
    gl!.uniform4f(uniforms.uOpt, 1, 1.8, 1.5, 1);
    const compact = window.innerWidth < 810, tablet = window.innerWidth < 1200;
    gl!.uniform4f(uniforms.uAp, side === "left" ? (compact ? .1 : tablet ? .15 : .8) : .05, side === "left" ? .075 : .16, compact ? .5 : tablet ? .6 : .85, lead - cycles * Math.round(cycle / period));
    gl!.uniform4f(uniforms.uMisc, height, dpr, gallery[side].length, 1);
    const cardWidth = width * (compact ? .46 : tablet ? .345 : .376);
    gl!.uniform2f(uniforms.uMisc2, rankCap, Math.max(0, Math.log2(Math.max(1024 / Math.max(1, cardLength * height * dpr), 256 / Math.max(1, cardWidth * dpr))) - .5));
    gl!.uniform1fv(uniforms["uReady[0]"], ready);
    gl!.clear(gl!.COLOR_BUFFER_BIT); gl!.bindVertexArray(vao); gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 480); gl!.bindVertexArray(null);
    canvas.classList.add("is-painted");
    if (visible && !document.hidden && !reduced.matches) frame = requestAnimationFrame(render);
  }
  function schedule() { if (!disposed && !frame) frame = requestAnimationFrame(render); }
  function resize() {
    width = canvas.clientWidth; height = canvas.clientHeight; dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * dpr)); canvas.height = Math.max(1, Math.round(height * dpr));
    geometry(); schedule();
  }
  gallery[side].forEach((file, index) => {
    const image = new Image(); images.push(image);
    image.onload = () => {
      if (disposed) return;
      const ratio = image.naturalWidth / image.naturalHeight;
      // Hero artwork is already prepared in the texture array's 4:1 format.
      if (image.naturalWidth === 1024 && image.naturalHeight === 256) {
        gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, index, 1024, 256, 1, gl.RGBA, gl.UNSIGNED_BYTE, image);
        gl.generateMipmap(gl.TEXTURE_2D_ARRAY); ready[index] = -1000; loaded++; schedule();
        return;
      }
      const sw = ratio > 1.2 ? image.naturalHeight * 1.2 : image.naturalWidth;
      const sh = ratio > 1.2 ? image.naturalHeight : image.naturalWidth / 1.2;
      const scratch = document.createElement("canvas"); scratch.width = 1024; scratch.height = 256;
      const ctx = scratch.getContext("2d"); if (!ctx) return;
      ctx.drawImage(image, (image.naturalWidth-sw)/2, (image.naturalHeight-sh)/2, sw, sh, 0, 0, 1024, 256);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY, texture);
      gl.texSubImage3D(gl.TEXTURE_2D_ARRAY, 0, 0, 0, index, 1024, 256, 1, gl.RGBA, gl.UNSIGNED_BYTE, scratch);
      gl.generateMipmap(gl.TEXTURE_2D_ARRAY); ready[index] = -1000; loaded++; schedule();
    };
    image.src = "/media/" + file;
  });
  const size = new ResizeObserver(resize); size.observe(canvas);
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; last = 0; schedule(); });
  intersection.observe(canvas);
  document.addEventListener("visibilitychange", schedule); reduced.addEventListener("change", schedule);
  resize();
  return () => {
    disposed = true; cancelAnimationFrame(frame); size.disconnect(); intersection.disconnect();
    document.removeEventListener("visibilitychange", schedule); reduced.removeEventListener("change", schedule);
    images.forEach(image => { image.onload = null; });
    gl!.deleteTexture(texture); gl!.deleteBuffer(buffer); gl!.deleteVertexArray(vao); gl!.deleteProgram(program); gl!.deleteShader(vertex); gl!.deleteShader(fragment);
  };
}
