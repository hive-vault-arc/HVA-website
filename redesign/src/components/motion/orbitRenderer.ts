import {
  orbitEdge, orbitGlass, orbitLensUniforms, orbitQuadFragment,
  orbitQuadVertex, orbitVertex,
} from "./orbitTemplate";

type OrbitRenderer = {
  draw: (width: number, height: number, elapsed: number, reduced: boolean) => boolean;
  dispose: () => void;
};

/** Render the archived carousel's glass coins and its final edge-refraction pass. */
export function createOrbitRenderer(canvas: HTMLCanvasElement, images: HTMLImageElement[]): OrbitRenderer | null {
  const gl = canvas.getContext("webgl", {
    alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false,
  });
  if (!gl) return null;
  const programs: WebGLProgram[] = [];
  const textures: WebGLTexture[] = [];
  const buffers: WebGLBuffer[] = [];
  const frames: WebGLFramebuffer[] = [];
  function dispose() {
    programs.forEach((item) => gl!.deleteProgram(item));
    textures.forEach((item) => gl!.deleteTexture(item));
    buffers.forEach((item) => gl!.deleteBuffer(item));
    frames.forEach((item) => gl!.deleteFramebuffer(item));
  }
  function program(vertex: string, fragment: string) {
    const result = gl!.createProgram();
    if (!result) throw new Error("Unable to create orbit program");
    programs.push(result);
    for (const [type, source] of [[gl!.VERTEX_SHADER, vertex], [gl!.FRAGMENT_SHADER, fragment]] as const) {
      const shader = gl!.createShader(type);
      if (!shader) throw new Error("Unable to create orbit shader");
      gl!.shaderSource(shader, source);
      gl!.compileShader(shader);
      const compiled = gl!.getShaderParameter(shader, gl!.COMPILE_STATUS);
      if (compiled) gl!.attachShader(result, shader);
      gl!.deleteShader(shader);
      if (!compiled) throw new Error("Unable to compile orbit shader");
    }
    gl!.linkProgram(result);
    if (!gl!.getProgramParameter(result, gl!.LINK_STATUS)) throw new Error("Unable to link orbit program");
    return result;
  }
  function texture() {
    const item = gl!.createTexture();
    if (!item) throw new Error("Unable to create orbit texture");
    textures.push(item);
    gl!.bindTexture(gl!.TEXTURE_2D, item);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.CLAMP_TO_EDGE);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
    return item;
  }
  function framebuffer() {
    const item = gl!.createFramebuffer();
    if (!item) throw new Error("Unable to create orbit framebuffer");
    frames.push(item);
    return item;
  }
  function buffer() {
    const item = gl!.createBuffer();
    if (!item) throw new Error("Unable to create orbit buffer");
    buffers.push(item);
    return item;
  }
  function location(p: WebGLProgram, name: string) { return gl!.getUniformLocation(p, name); }
  try {
    const glass = program(orbitVertex, orbitGlass);
    const quad = program(orbitQuadVertex, orbitQuadFragment);
    const edge = program(orbitVertex, orbitEdge);
    const triangle = buffer();
    const quads = buffer();
    const bake = framebuffer();
    const scene = framebuffer();
    const sceneTexture = texture();
    const coinResolution = Math.ceil(70 * Math.min(window.devicePixelRatio || 1, 2) * 1.2);
    gl.bindBuffer(gl.ARRAY_BUFFER, triangle);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const baked = images.map((image) => {
      const media = texture();
      gl.bindTexture(gl.TEXTURE_2D, media);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      const coin = texture();
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, coinResolution, coinResolution, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      gl.bindFramebuffer(gl.FRAMEBUFFER, bake);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, coin, 0);
      gl.viewport(0, 0, coinResolution, coinResolution);
      gl.disable(gl.BLEND);
      gl.useProgram(glass);
      gl.bindTexture(gl.TEXTURE_2D, media);
      gl.uniform1i(location(glass, "uMedia"), 0);
      gl.uniform2f(location(glass, "uRes"), coinResolution, coinResolution);
      gl.uniform2f(location(glass, "uMediaRes"), image.naturalWidth, image.naturalHeight);
      for (const [name, value] of Object.entries(orbitLensUniforms)) gl.uniform1f(location(glass, name), value);
      drawTriangle(gl, glass, triangle);
      gl.deleteTexture(media);
      return coin;
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    let sceneWidth = 0;
    let sceneHeight = 0;
    const vertices = new Float32Array(images.length * 24);
    return {
      draw(width, height, elapsed, reduced) {
        if (gl.isContextLost()) return false;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(1, Math.round(width * dpr));
        const h = Math.max(1, Math.round(height * dpr));
        if (sceneWidth !== w || sceneHeight !== h) {
          canvas.width = w;
          canvas.height = h;
          gl.bindTexture(gl.TEXTURE_2D, sceneTexture);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
          gl.bindFramebuffer(gl.FRAMEBUFFER, scene);
          gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTexture, 0);
          if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) return false;
          sceneWidth = w;
          sceneHeight = h;
        }
        // The template rotates clockwise in 55 seconds and expands 4% every 12.5 seconds.
        const angle = reduced ? 0 : (elapsed % 55000) / 55000 * Math.PI * 2;
        const phase = reduced ? 0 : elapsed % 12500;
        const swell = phase < 11300 ? 0 : (phase - 11300) / 600;
        const pulse = 1 + .04 * (swell <= 1 ? ease(swell) : 1 - ease(swell - 1));
        const size = 70 * pulse;
        const radius = Math.max((Math.min(width, height) * .77 - 70) / 2, 0) * pulse;
        const alphas: number[] = [];
        for (let i = 0; i < images.length; i++) {
          const theta = -Math.PI / 2 + i * Math.PI * 2 / images.length + angle;
          const x = width / 2 + radius * Math.cos(theta);
          const y = height / 2 + radius * Math.sin(theta);
          const entry = reduced ? 1 : enterEase(Math.min(1, Math.max(0, (elapsed - i * 50) / 500)));
          alphas.push(entry);
          const half = size / 2 * (.7 + .3 * entry);
          for (const [j, [dx, dy, u, v]] of [[-half, -half, 0, 1], [-half, half, 0, 0], [half, -half, 1, 1], [half, half, 1, 0]].entries()) {
            const offset = i * 24 + j * 6;
            vertices.set([(x + dx) / width * 2 - 1, 1 - (y + dy) / height * 2, 0, 1, u, v], offset);
          }
        }
        gl.bindFramebuffer(gl.FRAMEBUFFER, scene);
        gl.viewport(0, 0, w, h);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(quad);
        gl.bindBuffer(gl.ARRAY_BUFFER, quads);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.DYNAMIC_DRAW);
        const pos = gl.getAttribLocation(quad, "aPos");
        const uv = gl.getAttribLocation(quad, "aUV");
        gl.enableVertexAttribArray(pos);
        gl.enableVertexAttribArray(uv);
        gl.vertexAttribPointer(pos, 4, gl.FLOAT, false, 24, 0);
        gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 24, 16);
        gl.uniform1i(location(quad, "uTex"), 0);
        baked.forEach((coin, i) => {
          gl.bindTexture(gl.TEXTURE_2D, coin);
          gl.uniform1f(location(quad, "uAlpha"), alphas[i]);
          gl.drawArrays(gl.TRIANGLE_STRIP, i * 4, 4);
        });
        gl.disableVertexAttribArray(pos);
        gl.disableVertexAttribArray(uv);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, w, h);
        gl.disable(gl.BLEND);
        gl.useProgram(edge);
        gl.bindTexture(gl.TEXTURE_2D, sceneTexture);
        gl.uniform1i(location(edge, "uScene"), 0);
        gl.uniform2f(location(edge, "uRes"), w, h);
        gl.uniform2f(location(edge, "uSize"), width, height);
        gl.uniform1f(location(edge, "uDpr"), w / width);
        gl.uniform2f(location(edge, "uCentre"), width / 2, height / 2);
        const band = width * .20;
        for (const [name, value] of Object.entries({
          uBand: band, uAmount: band, uPower: 3.5, uFringe: .05,
          uSpread: .25, uAcross: .25, uAll: 1, uLight: .8, uBend: .3, uGreen: .5,
        })) gl.uniform1f(location(edge, name), value);
        drawTriangle(gl, edge, triangle);
        return true;
      },
      dispose,
    };
  } catch {
    dispose();
    return null;
  }
}

// Cubic Bézier (.42, 0, .58, 1), as used by the template's pulse.
function ease(x: number) {
  const curve = (t: number, a: number, b: number) =>
    3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 16; i++) {
    const t = (low + high) / 2;
    if (curve(t, .42, .58) < x) low = t;
    else high = t;
  }
  return curve((low + high) / 2, 0, 1);
}

function enterEase(x: number) {
  const curve = (t: number, a: number, b: number) =>
    3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 16; i++) {
    const t = (low + high) / 2;
    if (curve(t, .2, .2) < x) low = t;
    else high = t;
  }
  return curve((low + high) / 2, .7, 1);
}

function drawTriangle(gl: WebGLRenderingContext, program: WebGLProgram, buffer: WebGLBuffer) {
  const position = gl.getAttribLocation(program, "aPos");
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.disableVertexAttribArray(position);
}
