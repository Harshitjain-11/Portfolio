// A tiny perspective renderer for the opening mark. One shared chamfered
// mesh, transformed per block. +Z points at the viewer, Y runs down the page.
const mark = [
  "##  ##  ++++++",
  "##  ##  ++++++",
  "##  ##      ++",
  "######      ++",
  "######      ++",
  "##  ##  ++  ++",
  "##  ##  ++++++",
  "##  ##   ++++ ",
];

const blocks = mark.flatMap((row, y) => Array.from(row, (material, x) => ({
  material, x: x - 6.5, y: y - 3.5,
  phase: (x * 23 + y * 31) % 19 / 19,
  delay: (x + (7 - y) * .7) / 18,
}))).filter(cell => cell.material !== " ");

const ring = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
const mesh = [[.455, .94], [.485, .9], [.485, -.94]].flatMap(
  ([size, z]) => ring.map(([x, y]) => [x * size, y * size, z])
);
const faces = [[0, 1, 2, 3], [11, 10, 9, 8]];
for (let i = 0; i < 8; i++) {
  const next = i % 4 === 3 ? i - 3 : i + 1;
  faces.push([i, i + 4, next + 4, next]);
}
const clamp = x => Math.min(1, Math.max(0, x));
const ease = x => 1 - (1 - clamp(x)) ** 3;

function rotation(yaw, pitch, roll) {
  const a = Math.cos(yaw), b = Math.sin(yaw);
  const c = Math.cos(pitch), d = Math.sin(pitch);
  const e = Math.cos(roll), f = Math.sin(roll);
  return (x, y, z) => {
    const u = x * a + z * b, v = z * a - x * b;
    const h = y * c - v * d;
    return [u * e - h * f, u * f + h * e, y * d + v * c];
  };
}

// Palette is sampled once from the theme, including the lit bevels.
function material(hex, light) {
  const rgb = hex.match(/[\da-f]{2}/gi).map(channel => parseInt(channel, 16));
  return [1, .35, 1.28, .76, .45, 1.15, .86, .57, .33, .73].map((value, index) => {
    const rim = index === 2 || index === 5;
    const lift = rim ? (light ? 61 : 30) : light && index === 6 ? 27 : 0;
    return "rgb(" + rgb.map(n => Math.min(255, Math.round(n * value + lift))).join(" ") + ")";
  });
}

function paintBlock(ctx, block, colors, shine) {
  const { points } = block;
  faces.forEach(([a, b, c, d], index) => {
    const [x, y] = points[a], [u, v] = points[b], [w, h] = points[c];
    if ((u - x) * (h - y) <= (v - y) * (w - x)) return;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    ctx.lineTo(w, h);
    ctx.lineTo(...points[d]);
    ctx.closePath();
    ctx.fillStyle = colors[index];
    ctx.fill();
    if (index === 0 && shine > 0) {
      ctx.fillStyle = "rgba(255,255,255," + shine * .21 + ")";
      ctx.fill();
    }
  });
}

export function startSculpture(canvas, duration) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const style = getComputedStyle(canvas);
  const light = document.documentElement.dataset.theme === "light";
  const palette = {
    "#": material(style.getPropertyValue("--text-primary").trim(), light),
    "+": material(style.getPropertyValue("--accent").trim(), light),
  };
  const start = performance.now();
  let frame;
  function resize() {
    const ratio = Math.min(devicePixelRatio, 2, 1440 / Math.max(canvas.clientWidth, 1));
    canvas.width = Math.round(canvas.clientWidth * ratio);
    canvas.height = Math.round(canvas.clientHeight * ratio);
  }
  function draw(now) {
    const t = clamp((now - start) / duration);
    const angle = 1 - ease(t / .65);
    const turn = rotation(-.60 - angle * 1.38 + t * .36, -.38 + angle * .9 + t * .13, -.16 - angle * .55 + t * .1);
    let halfWidth = 8.6, halfHeight = 6.3;
    const settled = mesh.map(vertex => turn(...vertex));
    const scene = blocks.map(({ x, y, material, phase, delay }) => {
      const spread = 1 - ease((t - delay * .14) / .45);
      const spin = spread && rotation(spread * phase * 5, spread * (phase - .5) * 3, spread * 2);
      const center = turn(x * (1 + .55 * spread), y + Math.cos(phase * 17) * spread * 5, (phase - .5) * spread * 18);
      const points = mesh.map((vertex, i) => {
        const [dx, dy, dz] = spin ? turn(...spin(...vertex)) : settled[i];
        const lens = 34 / (34 - center[2] - dz);
        const px = (center[0] + dx) * lens - .38;
        const py = (center[1] + dy) * lens;
        halfWidth = Math.max(halfWidth, Math.abs(px) + .2);
        halfHeight = Math.max(halfHeight, Math.abs(py) + .2);
        return [px, py];
      });
      return { material, points, z: center[2], shine: clamp(1 - Math.abs(x + y * .45 - (t - .59) * 52) / 2.2) };
    });
    // Frame the whole cloud during assembly, then hold the camera still.
    const scale = Math.min(canvas.width / halfWidth, canvas.height / halfHeight) / 2;
    ctx.resetTransform();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(scale, 0, 0, scale, canvas.width / 2, canvas.height / 2);
    scene.sort((a, b) => a.z - b.z);
    for (const block of scene) paintBlock(ctx, block, palette[block.material], block.shine);
    if (t < 1) frame = requestAnimationFrame(draw);
  }
  resize();
  window.addEventListener("resize", resize);
  frame = requestAnimationFrame(draw);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
  };
}
