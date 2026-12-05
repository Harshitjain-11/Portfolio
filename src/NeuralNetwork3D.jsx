import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* ── helpers ───────────────────────────────────────────────────────── */
const lerp = (a, b, t) => a + (b - a) * t;

function seeded(seed) {
  const v = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
}

/* ── network topology ──────────────────────────────────────────────── */
const LAYER_COUNTS = [3, 6, 8, 6, 3]; // input → hidden × 3 → output
const LAYER_SPACING = 3.2;
const LAYER_SPREAD_Y = 2.6;
const LAYER_SPREAD_Z = 1.6;

function buildNodes() {
  const nodes = [];
  const halfLayers = (LAYER_COUNTS.length - 1) / 2;
  LAYER_COUNTS.forEach((n, li) => {
    const x = (li - halfLayers) * LAYER_SPACING;
    for (let ni = 0; ni < n; ni++) {
      const frac = n === 1 ? 0 : (ni / (n - 1)) * 2 - 1;
      const y = frac * LAYER_SPREAD_Y;
      const z = (seeded(li * 100 + ni) - 0.5) * LAYER_SPREAD_Z;
      nodes.push({ x, y, z, layer: li });
    }
  });
  return nodes;
}

function buildEdges(nodes) {
  const edges = [];
  const byLayer = {};
  nodes.forEach((n, i) => {
    (byLayer[n.layer] ||= []).push(i);
  });
  const layerKeys = Object.keys(byLayer).map(Number).sort((a, b) => a - b);
  for (let k = 0; k < layerKeys.length - 1; k++) {
    const srcIndices = byLayer[layerKeys[k]];
    const dstIndices = byLayer[layerKeys[k + 1]];
    srcIndices.forEach((si) => {
      dstIndices.forEach((di) => {
        edges.push([si, di]);
      });
    });
  }
  return edges;
}

/* ── palette ───────────────────────────────────────────────────────── */
function nodeColor(layer, palette) {
  return palette[layer % palette.length];
}

/* ── component ─────────────────────────────────────────────────────── */
export default function NeuralNetwork3D({
  active = true,
  className = "",
  style,
  interactive = true,
}) {
  const hostRef = useRef(null);
  const [themeRevision, setThemeRevision] = useState(0);
  const activeRef = useRef(active);
  const interactiveRef = useRef(interactive);

  useEffect(() => { activeRef.current = active; }, [active]);
  useEffect(() => { interactiveRef.current = interactive; }, [interactive]);
  useEffect(() => {
    const onThemeChange = () => setThemeRevision((revision) => revision + 1);
    document.addEventListener("portfolio-theme-change", onThemeChange);
    return () => document.removeEventListener("portfolio-theme-change", onThemeChange);
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    /* ── preflight ─────────────────────────────────────────────────── */
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const css = getComputedStyle(document.documentElement);
    const tokenColor = (name) => new THREE.Color(css.getPropertyValue(name).trim());
    const backgroundColor = tokenColor("--bg-primary");
    const accentColor = tokenColor("--accent");
    const secondaryColor = tokenColor("--text-secondary");
    const textColor = tokenColor("--text-primary");
    const palette = [accentColor, secondaryColor, textColor];
    let disposed = false;
    let animFrame = 0;
    let visible = true;

    /* webgl check */
    const canvas = document.createElement("canvas");
    const testCtx = canvas.getContext("webgl2") || canvas.getContext("webgl");
    if (!testCtx) {
      host.dataset.fallback = "true";
      return undefined;
    }

    /* ── renderer ──────────────────────────────────────────────────── */
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      host.dataset.fallback = "true";
      return undefined;
    }

    const w = Math.max(1, host.clientWidth || 800);
    const h = Math.max(1, host.clientHeight || 600);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h);
    renderer.setClearColor(backgroundColor, 1);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.setAttribute("role", "img");
    renderer.domElement.setAttribute("aria-label", "3D neural network visualization");
    host.appendChild(renderer.domElement);

    /* ── scene / camera / lights ────────────────────────────────────── */
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(backgroundColor, 0.045);

    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
    camera.position.set(0, 0, 14);

    const ambient = new THREE.AmbientLight(textColor, 0.65);
    scene.add(ambient);

    const pointLight1 = new THREE.PointLight(accentColor, 2.4, 30);
    pointLight1.position.set(5, 4, 6);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(accentColor, 1.8, 30);
    pointLight2.position.set(-5, -3, 5);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(textColor, 1.2, 25);
    pointLight3.position.set(0, 0, 8);
    scene.add(pointLight3);

    /* ── root group (for parallax) ─────────────────────────────────── */
    const root = new THREE.Group();
    scene.add(root);

    /* ── build neural network ──────────────────────────────────────── */
    const nodes = buildNodes();
    const edges = buildEdges(nodes);
    const disposables = [];

    // --- nodes (instanced icosahedrons) ---
    const nodeGeo = new THREE.IcosahedronGeometry(0.18, 1);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: textColor,
      emissive: accentColor,
      emissiveIntensity: 0.5,
      roughness: 0.3,
      metalness: 0.7,
    });
    disposables.push(nodeGeo, nodeMat);

    const nodeMeshes = [];
    const nodeGlows = [];
    const glowGeo = new THREE.SphereGeometry(0.35, 12, 12);
    const glowMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(glowGeo, glowMat);

    nodes.forEach((node) => {
      const color = nodeColor(node.layer, palette);

      const m = new THREE.Mesh(nodeGeo, nodeMat.clone());
      m.material.emissive.copy(color);
      m.material.color.copy(color).multiplyScalar(0.5).addScalar(0.5);
      m.position.set(node.x, node.y, node.z);
      disposables.push(m.material);
      root.add(m);
      nodeMeshes.push(m);

      const g = new THREE.Mesh(glowGeo, glowMat.clone());
      g.material.color.copy(color);
      g.position.copy(m.position);
      disposables.push(g.material);
      root.add(g);
      nodeGlows.push(g);
    });

    // --- connections (line segments) ---
    const edgePositions = new Float32Array(edges.length * 6);
    edges.forEach(([si, di], ei) => {
      const s = nodes[si];
      const d = nodes[di];
      const o = ei * 6;
      edgePositions[o] = s.x; edgePositions[o + 1] = s.y; edgePositions[o + 2] = s.z;
      edgePositions[o + 3] = d.x; edgePositions[o + 4] = d.y; edgePositions[o + 5] = d.z;
    });
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute("position", new THREE.BufferAttribute(edgePositions, 3));
    const edgeColors = new Float32Array(edges.length * 6);
    edges.forEach(([si], ei) => {
      const c = nodeColor(nodes[si].layer, palette);
      const o = ei * 6;
      edgeColors[o] = c.r; edgeColors[o + 1] = c.g; edgeColors[o + 2] = c.b;
      edgeColors[o + 3] = c.r; edgeColors[o + 4] = c.g; edgeColors[o + 5] = c.b;
    });
    edgeGeo.setAttribute("color", new THREE.BufferAttribute(edgeColors, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
    disposables.push(edgeGeo, edgeMat);
    root.add(edgeLines);

    // --- energy pulses (small spheres traveling along edges) ---
    const PULSE_COUNT = Math.min(edges.length, 60);
    const pulseGeo = new THREE.SphereGeometry(0.06, 6, 6);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    disposables.push(pulseGeo, pulseMat);

    const pulses = [];
    for (let i = 0; i < PULSE_COUNT; i++) {
      const edgeIdx = i % edges.length;
      const pm = new THREE.Mesh(pulseGeo, pulseMat.clone());
      pm.material.color.copy(palette[i % 3]);
      disposables.push(pm.material);
      root.add(pm);
      pulses.push({
        mesh: pm,
        edge: edgeIdx,
        t: seeded(i * 37),
        speed: 0.2 + seeded(i * 73) * 0.4,
        dir: seeded(i * 11) > 0.5 ? 1 : -1,
      });
    }

    // --- central icosahedron wireframe (glass) ---
    const coreGeo = new THREE.IcosahedronGeometry(1.2, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 0.3,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.85,
      thickness: 0.5,
      transparent: true,
      opacity: 0.35,
      wireframe: true,
      depthWrite: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    disposables.push(coreGeo, coreMat);
    root.add(coreMesh);

    // inner glow sphere for the core
    const coreGlowGeo = new THREE.SphereGeometry(0.8, 16, 16);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      color: accentColor,
      transparent: true,
      opacity: 0.08,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const coreGlow = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    disposables.push(coreGlowGeo, coreGlowMat);
    root.add(coreGlow);

    // --- volumetric light beams from center ---
    const beamCount = 6;
    const beamGeo = new THREE.CylinderGeometry(0.015, 0.06, 10, 4, 1, true);
    const beamMat = new THREE.MeshBasicMaterial({
      color: textColor,
      transparent: true,
      opacity: 0.06,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    disposables.push(beamGeo, beamMat);
    const beams = [];
    for (let i = 0; i < beamCount; i++) {
      const bm = new THREE.Mesh(beamGeo, beamMat.clone());
      bm.material.color.copy(palette[i % 3]);
      disposables.push(bm.material);
      const angle = (i / beamCount) * Math.PI * 2;
      bm.rotation.z = angle + Math.PI / 2;
      bm.rotation.x = (seeded(i * 51) - 0.5) * 0.6;
      root.add(bm);
      beams.push(bm);
    }

    // --- ambient particles (sparse) ---
    const ambientCount = 40;
    const ambParticleGeo = new THREE.BufferGeometry();
    const ambPos = new Float32Array(ambientCount * 3);
    for (let i = 0; i < ambientCount; i++) {
      ambPos[i * 3] = (seeded(i * 3.1) - 0.5) * 20;
      ambPos[i * 3 + 1] = (seeded(i * 5.3) - 0.5) * 14;
      ambPos[i * 3 + 2] = (seeded(i * 7.7) - 0.5) * 10;
    }
    ambParticleGeo.setAttribute("position", new THREE.BufferAttribute(ambPos, 3));
    const ambParticleMat = new THREE.PointsMaterial({
      color: secondaryColor,
      size: 0.04,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const ambParticles = new THREE.Points(ambParticleGeo, ambParticleMat);
    disposables.push(ambParticleGeo, ambParticleMat);
    root.add(ambParticles);

    /* ── mouse tracking ────────────────────────────────────────────── */
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

    const onPointerMove = (e) => {
      if (!interactiveRef.current || reducedMotion) return;
      const rect = host.getBoundingClientRect();
      pointer.tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.ty = -((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    const onPointerLeave = () => { pointer.tx = 0; pointer.ty = 0; };
    host.addEventListener("pointermove", onPointerMove, { passive: true });
    host.addEventListener("pointerleave", onPointerLeave);

    /* ── intersection observer (lazy pause) ────────────────────────── */
    const observer = new IntersectionObserver(
      ([entry]) => { visible = entry.isIntersecting; },
      { threshold: 0.05 }
    );
    observer.observe(host);

    /* ── resize ────────────────────────────────────────────────────── */
    const onResize = () => {
      const nw = Math.max(1, host.clientWidth);
      const nh = Math.max(1, host.clientHeight);
      renderer.setSize(nw, nh);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
    };
    const resizeObs = new ResizeObserver(onResize);
    resizeObs.observe(host);

    /* ── animation loop ────────────────────────────────────────────── */
    const tmpColor = new THREE.Color();

    const animate = (now) => {
      if (disposed) return;
      animFrame = requestAnimationFrame(animate);
      if (!visible || !activeRef.current) return;

      const t = now * 0.001;
      const speed = reducedMotion ? 0.05 : 1;

      /* parallax */
      pointer.x += (pointer.tx - pointer.x) * 0.04;
      pointer.y += (pointer.ty - pointer.y) * 0.04;
      root.rotation.y = pointer.x * 0.15 + t * 0.06 * speed;
      root.rotation.x = pointer.y * 0.1 + Math.sin(t * 0.03 * speed) * 0.05;

      /* node breathing */
      nodeMeshes.forEach((m, i) => {
        const breath = 1 + Math.sin(t * 1.2 * speed + i * 0.9) * 0.08;
        m.scale.setScalar(breath);
      });
      nodeGlows.forEach((g, i) => {
        const pulse = 0.08 + Math.sin(t * 1.5 * speed + i * 1.1) * 0.05;
        g.material.opacity = pulse;
        const s = 1 + Math.sin(t * 0.9 * speed + i) * 0.15;
        g.scale.setScalar(s);
      });

      /* edge opacity pulsing */
      const colorAttr = edgeGeo.attributes.color;
      const colorArr = colorAttr.array;
      edges.forEach(([si], ei) => {
        const c = nodeColor(nodes[si].layer, palette);
        const brightness = 0.5 + Math.sin(t * 0.8 * speed + ei * 0.3) * 0.5;
        tmpColor.copy(c).multiplyScalar(brightness);
        const o = ei * 6;
        colorArr[o] = tmpColor.r; colorArr[o + 1] = tmpColor.g; colorArr[o + 2] = tmpColor.b;
        colorArr[o + 3] = tmpColor.r; colorArr[o + 4] = tmpColor.g; colorArr[o + 5] = tmpColor.b;
      });
      colorAttr.needsUpdate = true;
      edgeMat.opacity = 0.15 + Math.sin(t * 0.4 * speed) * 0.05;

      /* energy pulses */
      pulses.forEach((p) => {
        p.t += p.speed * p.dir * 0.008 * speed;
        if (p.t > 1 || p.t < 0) {
          p.dir *= -1;
          p.t = Math.max(0, Math.min(1, p.t));
        }
        const [si, di] = edges[p.edge];
        const s = nodes[si];
        const d = nodes[di];
        p.mesh.position.set(
          lerp(s.x, d.x, p.t),
          lerp(s.y, d.y, p.t),
          lerp(s.z, d.z, p.t)
        );
        p.mesh.material.opacity = 0.4 + Math.sin(p.t * Math.PI) * 0.5;
        const pScale = 0.6 + Math.sin(p.t * Math.PI) * 0.5;
        p.mesh.scale.setScalar(pScale);
      });

      /* core rotation */
      coreMesh.rotation.x = t * 0.15 * speed;
      coreMesh.rotation.y = t * 0.22 * speed;
      coreMesh.rotation.z = t * 0.08 * speed;
      coreMat.opacity = 0.25 + Math.sin(t * 0.5 * speed) * 0.1;
      coreGlowMat.opacity = 0.06 + Math.sin(t * 0.7 * speed) * 0.03;
      const coreScale = 1 + Math.sin(t * 0.3 * speed) * 0.05;
      coreGlow.scale.setScalar(coreScale);

      /* beams */
      beams.forEach((bm, i) => {
        bm.material.opacity = 0.03 + Math.sin(t * 0.5 * speed + i * 1.4) * 0.02;
        bm.rotation.z += 0.001 * speed;
      });

      /* ambient particles drift */
      ambParticles.rotation.y = t * 0.015 * speed;
      ambParticles.rotation.x = Math.sin(t * 0.02 * speed) * 0.03;

      /* lights subtle movement */
      pointLight1.intensity = 2.0 + Math.sin(t * 0.6 * speed) * 0.4;
      pointLight2.intensity = 1.5 + Math.sin(t * 0.8 * speed + 1.0) * 0.3;
      pointLight3.intensity = 1.0 + Math.sin(t * 0.4 * speed + 2.0) * 0.2;

      renderer.render(scene, camera);
    };

    animFrame = requestAnimationFrame(animate);

    /* ── cleanup ────────────────────────────────────────────────────── */
    return () => {
      disposed = true;
      cancelAnimationFrame(animFrame);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerleave", onPointerLeave);
      observer.disconnect();
      resizeObs.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [themeRevision]);

  return (
    <div
      ref={hostRef}
      className={className}
      style={{ position: "relative", overflow: "hidden", background: "var(--bg-primary)", ...style }}
      aria-hidden="true"
      data-fallback="false"
    />
  );
}
