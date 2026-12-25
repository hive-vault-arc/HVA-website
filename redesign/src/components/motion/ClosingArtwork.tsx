"use client";

import { useEffect, useRef } from "react";
import { sceneVertex, sceneFragment, compositeFragment } from "./closingTunnelShaders";

const pictures = [
  "/media/hva-glass-closing-1.webp", "/media/hva-glass-closing-2.webp",
  "/media/hva-glass-closing-3.webp", "/media/hva-glass-closing-4.webp",
  "/media/hva-glass-closing-5.webp"
];
const fullscreenVertex = `#version 300 es
layout(location=0) in vec2 position;
void main(){ gl_Position=vec4(position,0.,1.); }`;

// Geometry and timing follow the archived gallery's one-column, two-plane settings.
export function ClosingArtwork() {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const host = root.current, canvasElement = canvas.current;
    if (!host || !canvasElement) return;
    const surface: HTMLCanvasElement = canvasElement;
    const context = surface.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!context) return;
    const gl: WebGL2RenderingContext = context;
    const programs: WebGLProgram[] = [];
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source); gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Closing gallery shader", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader); return null;
      }
      return shader;
    };
    const program = (vertex: string, fragment: string) => {
      const v = compile(gl.VERTEX_SHADER, vertex), f = compile(gl.FRAGMENT_SHADER, fragment);
      if (!v || !f) { if (v) gl.deleteShader(v); if (f) gl.deleteShader(f); return null; }
      const p = gl.createProgram()!;
      gl.attachShader(p, v); gl.attachShader(p, f); gl.linkProgram(p);
      gl.deleteShader(v); gl.deleteShader(f);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { gl.deleteProgram(p); return null; }
      programs.push(p); return p;
    };
    const scene = program(sceneVertex, sceneFragment), composite = program(fullscreenVertex, compositeFragment);
    if (!scene || !composite) { programs.forEach(p => gl.deleteProgram(p)); return; }
    const sceneNames = ["uF","uAspect","uHalfW","uH1","uDir","uSlot","uPitch","uPeriod","uScroll","uPlanes","uVMin","uVMax","uTex","uRadius"];
    const compositeNames = "uScene uGrad uRes uCss uSceneDpr uPlanes uGap uK uDepth uPW uEdgeN uEdgeP uSideSoft uGapSoft uGapLo uGapHi uGapOff uVoid uIntensity uBg uLight uBand uReadLimit uSmearA uBlur uDisp uWave uRipple uPhase uFringeZone uFringeAmp uFringeDisp uFringeCap uFringeSoft uReady uExt uTau uExtTab[0] uColS".split(" ");
    const locations = (p: WebGLProgram, names: string[]) => Object.fromEntries(names.map(n => [n, gl.getUniformLocation(p, n)]));
    const a = locations(scene, sceneNames), b = locations(composite, compositeNames);
    const buffers = [gl.createBuffer()!, gl.createBuffer()!, gl.createBuffer()!];
    const vaos = [gl.createVertexArray()!, gl.createVertexArray()!];
    const textures = [gl.createTexture()!, gl.createTexture()!, gl.createTexture()!]; // images, scene, gradient
    const target = gl.createFramebuffer()!;
    gl.bindVertexArray(vaos[0]);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[0]);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0,0,1,0,0,1,1,1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffers[1]);
    for (let i=1;i<=2;i++) {
      gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i,4,gl.FLOAT,false,32,(i-1)*16); gl.vertexAttribDivisor(i,1);
    }
    gl.bindVertexArray(vaos[1]); gl.bindBuffer(gl.ARRAY_BUFFER,buffers[2]);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);
    const textureParams = (kind: number, mip = false) => {
      gl.texParameteri(kind,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(kind,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(kind,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(kind,gl.TEXTURE_MIN_FILTER,mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    };
    // The original gallery uses a baked atmosphere gradient with blue refraction at the edges.
    const stops: [number, number[]][] = [
      [0,[224,162,118]],[.295,[224,162,118]],[.313,[234,178,130]],
      [.378,[247,230,178]],[.413,[242,241,209]],[.445,[237,241,235]],
      [.478,[235,241,249]],[.593,[234,241,250]],[.738,[183,211,245]],
      [.837,[110,167,241]],[.951,[59,122,226]],[1,[52,108,212]]
    ];
    const gradient = new Uint8Array(256*4);
    for(let i=0;i<256;i++){
      const x=i/255; let j=1; while(j<stops.length-1 && x>stops[j][0]) j++;
      const [lo,c0]=stops[j-1], [hi,c1]=stops[j], t=(x-lo)/(hi-lo);
      for(let k=0;k<3;k++) gradient[i*4+k]=Math.round(c0[k]+(c1[k]-c0[k])*t);
      gradient[i*4+3]=255;
    }
    gl.bindTexture(gl.TEXTURE_2D,textures[2]);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,256,1,0,gl.RGBA,gl.UNSIGNED_BYTE,gradient);
    textureParams(gl.TEXTURE_2D);
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    let ready=false, visible=false, disposed=false, raf=0, last=0, scroll=0, clock=0, reveal=-1;
    let width=0,height=0, fw=0,fh=0, count=0, period=0, pitch=0;
    const f1=(loc: WebGLUniformLocation | null,v:number)=>gl.uniform1f(loc,v);
    const f2=(loc: WebGLUniformLocation | null,x:number,y:number)=>gl.uniform2f(loc,x,y);
    const f3=(loc: WebGLUniformLocation | null,x:number,y:number,z:number)=>gl.uniform3f(loc,x,y,z);
    const images=pictures.map(src=>{const image=new Image(); image.src=src; return image;});
    const resize=()=>{
      const rect=host.getBoundingClientRect(); width=rect.width; height=rect.height;
      if(!width || !height) return;
      const dpr=Math.min(window.devicePixelRatio || 1,2);
      surface.width=Math.max(1,Math.round(width*dpr)); surface.height=Math.max(1,Math.round(height*dpr));
      const scale=Math.min(dpr,Math.sqrt(2600000/(width*height)));
      fw=Math.max(1,Math.round(width*scale)); fh=Math.max(1,Math.round(height*scale));
      gl.bindTexture(gl.TEXTURE_2D,textures[1]);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,fw,fh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      textureParams(gl.TEXTURE_2D,true);
      gl.bindFramebuffer(gl.FRAMEBUFFER,target);
      gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,textures[1],0);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null);
      const aspect=width/height, f=1/Math.tan(Math.PI/6), depth=3.44, gap=.5;
      const dy=(gap*depth-1)/f, dz=depth-1, length=Math.hypot(dy,dz);
      const half=aspect/f, slotW=2*half/1.02, slotH=slotW/.8;
      pitch=slotH+2*half-slotW;
      let rows=Math.max(Math.ceil(length/pitch)+1,5);
      // Avoid repeating adjacent images at the wrap point.
      while(rows%5===0) rows++;
      period=rows*pitch; count=rows*2;
      const instances=new Float32Array(count*8);
      for(let plane=0;plane<2;plane++) for(let row=0;row<rows;row++){
        const image=(row+(plane?3:0))%5;
        const ratio=images[image].naturalWidth/images[image].naturalHeight || .8;
        const aspectSlot=slotW/slotH;
        const sx=ratio>aspectSlot?aspectSlot/ratio:1, sy=ratio<aspectSlot?ratio/aspectSlot:1;
        const k=(plane*rows+row)*8;
        instances.set([plane,0,row,image,(1-sx)/2,(1-sy)/2,sx,sy],k);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER,buffers[1]); gl.bufferData(gl.ARRAY_BUFFER,instances,gl.STATIC_DRAW);
      gl.useProgram(scene);
      f1(a.uF,f); f1(a.uAspect,aspect); f1(a.uHalfW,half); f1(a.uH1,1/f);
      f2(a.uDir,dy/length,dz/length); f2(a.uSlot,slotW,slotH); f2(a.uPitch,2*half,pitch);
      f1(a.uPeriod,period); f2(a.uPlanes,1,1); f1(a.uVMin,-.85/(dz/length));
      f1(a.uVMax,length+pitch); f1(a.uRadius,12/(height/2*f)); gl.uniform1i(a.uTex,0);
      const k=(gap*depth-1)/(depth-1), edgeX=width/2-width/2/depth, edgeY=height/2-gap*height/2;
      const norm=Math.hypot(edgeX,edgeY)||1;
      gl.useProgram(composite);
      gl.uniform1i(b.uScene,0); gl.uniform1i(b.uGrad,1);
      f2(b.uRes,surface.width,surface.height); f2(b.uCss,width,height); f1(b.uSceneDpr,fw/width);
      f2(b.uPlanes,1,1); f1(b.uGap,gap); f1(b.uK,k); f1(b.uDepth,depth); f1(b.uPW,1);
      f2(b.uEdgeN,-edgeY/norm,edgeX/norm); f2(b.uEdgeP,width/2/depth,gap*height/2);
      const e=width/1440;
      f1(b.uSideSoft,Math.max(25*e,.75)); f1(b.uGapSoft,28.8*e/(height/2));
      f1(b.uGapLo,21*e/(height/2)); f1(b.uGapHi,22*e/(height/2)); f1(b.uGapOff,4.9*e/(height/2));
      f3(b.uVoid,1,1,1); f1(b.uIntensity,1); gl.uniform4f(b.uBg,0,0,0,0); f1(b.uLight,0);
      const band=(1-(1+k*.1*(depth-1))/(1+.1*(depth-1)))*height/2;
      f1(b.uBand,Math.max(band,.001)); const d=1+.5*(depth-1);
      f1(b.uReadLimit,(1+k*(d-1))/d*height/2);
      f1(b.uSmearA,2.5*band); f1(b.uBlur,.1); f1(b.uDisp,.15); f1(b.uWave,.9);
      f3(b.uRipple,Math.max(.018*width,2),Math.max(.01*width,1.5),Math.max(band,1));
      f1(b.uFringeDisp,.15*.137/.22); f1(b.uFringeCap,10*e); f1(b.uFringeSoft,11.5*e);
      f1(b.uFringeZone,Math.max(.04*width*Math.abs(edgeY/norm),.001));
      f1(b.uFringeAmp,1.5*.04*width*.5);
      gl.uniform1fv(b["uExtTab[0]"],new Float32Array([.5,.54375,.60625,.675,.7625,.85,.9375,.975,.99375,1,1]));
      draw();
    };
    const sample=(values:number[],t:number)=>{
      const index=Math.min(Math.max(t*10,0),values.length-1), lo=Math.floor(index);
      return values[lo]+(values[Math.min(lo+1,values.length-1)]-values[lo])*(index-lo);
    };
    function draw(){
      if(!ready || !fw || !fh || !width || !height) return;
      gl.disable(gl.BLEND); gl.bindFramebuffer(gl.FRAMEBUFFER,target); gl.viewport(0,0,fw,fh);
      gl.clearColor(0,0,0,0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(scene); gl.bindVertexArray(vaos[0]); gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D_ARRAY,textures[0]); f1(a.uScroll,scroll);
      gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,count);
      gl.bindTexture(gl.TEXTURE_2D,textures[1]); gl.generateMipmap(gl.TEXTURE_2D);
      gl.bindFramebuffer(gl.FRAMEBUFFER,null); gl.viewport(0,0,surface.width,surface.height);
      gl.useProgram(composite); gl.bindVertexArray(vaos[1]);
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D,textures[2]);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D,textures[1]);
      const t=motion.matches ? 100 : Math.max(0,reveal);
      const extent=sample([.2,.27,.37,.48,.62,.76,.9,.96,.99,1,1],t);
      f1(b.uExt,extent>=1 ? 2 : .5+(extent-.2)*.5/.8);
      f1(b.uTau,t>=2.6 ? 100 : t);
      f1(b.uColS,.55+.45*sample([0,.02,.07,.08,.11,.26,.34,.39,.43,.46,.54,.62,.66,.68,.71,.74,.77,.8,.89,.92,.95,.97,.99,1,1,1,1],t+1.2*Math.min(1,Math.max(0,(1-t)/.6))));
      f1(b.uPhase,.6*clock/1000%(Math.PI*2)); f1(b.uReady,1);
      gl.drawArrays(gl.TRIANGLES,0,3);
    }
    const tick=(now:number)=>{
      raf=0; if(!visible || document.hidden || disposed || !ready){last=0;return;}
      if(reveal<0) reveal=0;
      if(last && !motion.matches){const dt=Math.min(now-last,100); clock+=dt; reveal=Math.min(2.6,reveal+dt/1000); scroll=(scroll+.4*pitch*dt/1000)%period;}
      last=now; draw(); if(!motion.matches) raf=requestAnimationFrame(tick);
    };
    const schedule=()=>{if(visible && ready && !document.hidden && !raf) raf=requestAnimationFrame(tick);};
    const visibility=()=>{cancelAnimationFrame(raf);raf=0;last=0;schedule();};
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;visibility();},{rootMargin:"150px 0px"});
    const size=new ResizeObserver(resize); observer.observe(host); size.observe(host);
    document.addEventListener("visibilitychange",visibility); motion.addEventListener("change",visibility);
    Promise.all(images.map(i=>i.decode())).then(()=>{
      if(disposed) return;
      const dim=1024, scratch=document.createElement("canvas"); scratch.width=dim; scratch.height=dim;
      const ctx=scratch.getContext("2d"); if(!ctx) return;
      gl.bindTexture(gl.TEXTURE_2D_ARRAY,textures[0]);
      gl.texStorage3D(gl.TEXTURE_2D_ARRAY,1,gl.RGBA8,dim,dim,images.length);
      textureParams(gl.TEXTURE_2D_ARRAY);
      images.forEach((image,i)=>{
        ctx.drawImage(image,0,0,dim,dim);
        gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,dim,dim,1,gl.RGBA,gl.UNSIGNED_BYTE,scratch);
      });
      ready=true; resize(); host.classList.add("origin-closing-artwork--ready"); schedule();
    }).catch(()=>{ /* Keep the static artwork if images cannot load. */ });
    return ()=>{
      disposed=true;cancelAnimationFrame(raf);observer.disconnect();size.disconnect();
      document.removeEventListener("visibilitychange",visibility);motion.removeEventListener("change",visibility);
      programs.forEach(p=>gl.deleteProgram(p)); buffers.forEach(p=>gl.deleteBuffer(p)); vaos.forEach(p=>gl.deleteVertexArray(p));
      textures.forEach(p=>gl.deleteTexture(p));gl.deleteFramebuffer(target);
      host.classList.remove("origin-closing-artwork--ready");
    };
  },[]);
  return <div className="origin-closing-artwork" ref={root} aria-hidden="true">
    <div className="origin-closing-artwork__fallback">
      <div className="origin-closing-artwork__row origin-closing-artwork__row--top"><img className="origin-closing-artwork__panel" src={pictures[0]} alt="" /></div>
      <div className="origin-closing-artwork__row origin-closing-artwork__row--bottom"><img className="origin-closing-artwork__panel" src={pictures[3]} alt="" /></div>
    </div>
    <canvas className="origin-closing-artwork__canvas" ref={canvas} />
  </div>;
}
