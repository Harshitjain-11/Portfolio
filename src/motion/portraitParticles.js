// A single WebGL draw call renders the sampled portrait. The sharp image remains
// underneath as the fallback and the final frame of the sequence.
const vertexSource = `
attribute vec4 aSample;
attribute vec4 aColor;
uniform vec2 uFit;
uniform vec2 uPointer;
uniform float uTime;
uniform float uProgress;
uniform float uScroll;
uniform float uSize;
varying vec4 vColor;
void main() {
  float seed = aSample.w;
  float depth = aSample.z;
  float ease = 1.0 - pow(1.0 - uProgress, 3.0);
  vec2 target = aSample.xy * uFit;
  vec2 scatter = vec2(sin(seed * 71.3), cos(seed * 43.7)) * 1.25;
  vec2 p = mix(scatter, target, ease);
  // Rotate the sampled depth field around the portrait's center.
  float yaw = uPointer.x * 0.12 + uScroll * 0.05;
  float pitch = -uPointer.y * 0.10;
  vec3 q = vec3(p, (depth - 0.5) * 0.38);
  q = vec3(cos(yaw) * q.x + sin(yaw) * q.z, q.y, -sin(yaw) * q.x + cos(yaw) * q.z);
  q = vec3(q.x, cos(pitch) * q.y - sin(pitch) * q.z, sin(pitch) * q.y + cos(pitch) * q.z);
  p = mix(p, q.xy / (1.0 - q.z * (length(uPointer) * 0.06 + uScroll * 0.04)), ease);
  p.x += sin(uTime * 0.7 + seed * 17.0) * 0.004 * uScroll;
  p.y += (depth - 0.45) * uScroll * 0.10;
  gl_Position = vec4(p, 0.0, 1.0);
  gl_PointSize = uSize * mix(1.35, 1.0, ease);
  vColor = aColor;
}
`;
const fragmentSource = `
precision mediump float;
varying vec4 vColor;
void main() {
  float edge = 1.0 - smoothstep(0.34, 0.5, length(gl_PointCoord - vec2(0.5)));
  gl_FragColor = vec4(vColor.rgb, vColor.a * edge);
}
`;

export function mountPortraitParticles(canvas, image, frame) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) return null;
  const shaders = [];
  function shader(type, source) {
    const result = gl.createShader(type);
    gl.shaderSource(result, source);
    gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) {
      gl.deleteShader(result);
      throw new Error("Portrait shader unavailable");
    }
    shaders.push(result);
    return result;
  }
  let program;
  let buffer;
  try {
    program = gl.createProgram();
    gl.attachShader(program, shader(gl.VERTEX_SHADER, vertexSource));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragmentSource));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error("Portrait program unavailable");
    gl.useProgram(program);

    const sample = document.createElement("canvas");
    const columns = 180;
    sample.width = columns;
    sample.height = Math.round(columns * image.naturalHeight / image.naturalWidth);
    const context = sample.getContext("2d", { willReadFrequently: true });
    context.drawImage(image, 0, 0, sample.width, sample.height);
    const pixels = context.getImageData(0, 0, sample.width, sample.height).data;
    const values = [];
    for (let y = 0; y < sample.height; y++) {
      for (let x = 0; x < sample.width; x++) {
        const i = (y * sample.width + x) * 4;
        const alpha = pixels[i + 3] / 255;
        if (alpha < 0.2) continue;
        const depth = (pixels[i] * 0.2126 + pixels[i + 1] * 0.7152 + pixels[i + 2] * 0.0722) / 255;
        const seed = ((x * 73 + y * 137) % 997) / 997;
        values.push((x / sample.width - 0.5) * 2, (0.5 - y / sample.height) * 2, depth, seed,
          pixels[i] / 255, pixels[i + 1] / 255, pixels[i + 2] / 255, alpha);
      }
    }
    buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(values), gl.STATIC_DRAW);
    for (const [name, offset] of [["aSample", 0], ["aColor", 16]]) {
      const location = gl.getAttribLocation(program, name);
      gl.enableVertexAttribArray(location);
      gl.vertexAttribPointer(location, 4, gl.FLOAT, false, 32, offset);
    }
    const uniforms = Object.fromEntries(["uFit", "uPointer", "uTime", "uProgress", "uScroll", "uSize"]
      .map((name) => [name, gl.getUniformLocation(program, name)]));
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    let visible = false;
    let raf = 0;
    let started = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let destroyed = false;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(frame.clientWidth * dpr));
      canvas.height = Math.max(1, Math.round(frame.clientHeight * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
      const imageRatio = image.naturalWidth / image.naturalHeight;
      const frameRatio = canvas.width / canvas.height;
      const fitX = Math.min(1, imageRatio / frameRatio);
      const fitY = Math.min(1, frameRatio / imageRatio);
      gl.uniform2f(uniforms.uFit, fitX, fitY);
      gl.uniform1f(uniforms.uSize, canvas.width * fitX / columns * 1.55);
    };
    const draw = (time) => {
      raf = 0;
      if (!visible || destroyed) return;
      if (!started) started = time;
      const progress = Math.min(1, (time - started) / 1500);
      const bounds = frame.getBoundingClientRect();
      const scroll = Math.min(1, Math.max(0, -bounds.top / bounds.height));
      pointerX += (targetX - pointerX) * 0.08;
      pointerY += (targetY - pointerY) * 0.08;
      const particleOpacity = Math.max(1 - Math.max(0, (progress - 0.55) / 0.45), scroll * 0.25);
      frame.style.setProperty("--particle-opacity", String(particleOpacity));
      frame.style.setProperty("--photo-opacity", String(Math.min(1, progress / 0.8)));
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(uniforms.uPointer, pointerX, pointerY);
      gl.uniform1f(uniforms.uTime, time / 1000);
      gl.uniform1f(uniforms.uProgress, progress);
      gl.uniform1f(uniforms.uScroll, scroll);
      gl.drawArrays(gl.POINTS, 0, values.length / 8);
      if (progress < 1 || Math.abs(targetX - pointerX) + Math.abs(targetY - pointerY) > 0.001) {
        raf = requestAnimationFrame(draw);
      }
    };
    const schedule = () => { if (visible && !raf) raf = requestAnimationFrame(draw); };
    const move = (event) => {
      const bounds = frame.getBoundingClientRect();
      targetX = (event.clientX - bounds.left) / bounds.width * 2 - 1;
      targetY = 1 - (event.clientY - bounds.top) / bounds.height * 2;
      schedule();
    };
    const leave = () => { targetX = 0; targetY = 0; schedule(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
      if (!visible) { cancelAnimationFrame(raf); raf = 0; }
    });
    const resizeObserver = new ResizeObserver(resize);
    resize();
    resizeObserver.observe(frame);
    observer.observe(frame);
    frame.addEventListener("pointermove", move);
    frame.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      destroyed = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      resizeObserver.disconnect();
      frame.removeEventListener("pointermove", move);
      frame.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", schedule);
      frame.style.removeProperty("--particle-opacity");
      frame.style.removeProperty("--photo-opacity");
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      shaders.forEach((item) => gl.deleteShader(item));
    };
  } catch {
    if (buffer) gl.deleteBuffer(buffer);
    if (program) gl.deleteProgram(program);
    shaders.forEach((item) => gl.deleteShader(item));
    return null;
  }
}
