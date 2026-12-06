/**
 * Real project 3D: the structural model my CAD-to-BIM engine built from a real building's 2D structural
 * drawings (1,066 members: footings, ground beams, columns, beams, slabs, walls, stairs, two minarets).
 * Geometry only; the project's name, client and location are withheld on purpose.
 */
import * as THREE from "three";

export type Model = { elements: [number, number, number, number, [number, number][], [number, number][][]][] };

export const STAGES = [
  { t: "Foundations", z: "−1.50" },
  { t: "Ground floor", z: "−0.10" },
  { t: "Columns", z: "from the schedule" },
  { t: "First floor", z: "+3.50" },
  { t: "Roof & skylight", z: "+5.30" },
  { t: "Upper roof", z: "+9.35" },
  { t: "Two minarets", z: "to +28.30" },
];

// type index → concrete-like colours (footing, tie beam, column, beam, slab, wall, stair, roof, ablution)
const COLS = [0x8f8b84, 0x7d8790, 0xe7e2d8, 0xb9c3cf, 0xdadcdd, 0xb3a898, 0xc9c0b0, 0x9fb6c9, 0xaaa69e];

export function startMosque(
  canvas: HTMLCanvasElement,
  data: Model,
  opts: { reduced: boolean; small: boolean; onStage: (i: number) => void; onReady: () => void },
): { dispose: () => void; replay: () => void } {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.small ? 1.5 : 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !opts.small;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 900);
  const target = new THREE.Vector3(6, 4, -6);

  scene.add(new THREE.HemisphereLight(0xbcd6ff, 0x0c1420, 0.9));
  const key = new THREE.DirectionalLight(0xffe6c4, 2.4);
  key.position.set(70, 110, 55);
  key.castShadow = !opts.small;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -55, right: 55, top: 55, bottom: -55, near: 10, far: 300 });
  key.shadow.bias = -0.0005;
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x5fc8ff, 1.0);
  rim.position.set(-80, 40, -90);
  scene.add(rim);

  const ground = new THREE.Mesh(new THREE.CircleGeometry(95, 64), new THREE.ShadowMaterial({ opacity: 0.35 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -2.7; ground.receiveShadow = true; scene.add(ground);
  const grid = new THREE.GridHelper(150, 50, 0x1f4a6e, 0x132a40);
  (grid.material as THREE.Material).transparent = true; (grid.material as THREE.Material).opacity = 0.55;
  grid.position.y = -2.68; scene.add(grid);

  const mats = COLS.map((c) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, metalness: 0.03 }));
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x0c1622, transparent: true, opacity: 0.35 });
  type Item = { m: THREE.Mesh; st: number; d: number };
  const items: Item[] = [];
  const perStage: number[] = [0, 0, 0, 0, 0, 0, 0];
  for (const [ty, st, z0, z1, poly, holes] of data.elements) {
    const sh = new THREE.Shape(poly.map(([x, y]) => new THREE.Vector2(x, y)));
    for (const h of holes) if (h.length > 2) sh.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))));
    const h = Math.max(0.05, z1 - z0);
    const g = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: false });
    const m = new THREE.Mesh(g, mats[ty] ?? mats[3]);
    m.rotation.x = -Math.PI / 2;
    m.position.y = z0;
    m.castShadow = m.receiveShadow = !opts.small;
    if (!opts.small) m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), edgeMat));
    m.scale.z = 0.001; m.visible = false;
    scene.add(m);
    items.push({ m, st, d: perStage[st]++ });
  }
  const T0 = 0.5, STEP = 1.05, GROW = 0.55;
  const delay = (it: Item) => T0 + it.st * STEP + (it.d / Math.max(1, perStage[it.st])) * 0.6;
  const END = T0 + STAGES.length * STEP + 1.2;

  // camera orbit, drag to rotate
  let yaw = 0.78, pitch = 0.46, dist = 172, drag = false, lx = 0, ly = 0, lastMove = -10;
  const place = () => {
    camera.position.set(target.x + dist * Math.cos(pitch) * Math.sin(yaw), target.y + dist * Math.sin(pitch), target.z + dist * Math.cos(pitch) * Math.cos(yaw));
    camera.lookAt(target);
  };
  const down = (e: PointerEvent) => { drag = true; lx = e.clientX; ly = e.clientY; canvas.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    yaw -= (e.clientX - lx) * 0.006; pitch = Math.min(1.2, Math.max(0.12, pitch + (e.clientY - ly) * 0.004));
    lx = e.clientX; ly = e.clientY; lastMove = clock;
  };
  const up = () => { drag = false; };
  canvas.addEventListener("pointerdown", down); canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    dist = w / h < 0.9 ? 205 : 172;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  resize();

  let clock = 0, start = performance.now(), stage = -1, raf = 0, visible = true, ready = false;
  const ease = (x: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 3);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(tick); });
  io.observe(canvas);

  function frame(t: number) {
    for (const it of items) {
      const k = opts.reduced ? 1 : ease((t - delay(it)) / GROW);
      it.m.visible = k > 0.001;
      it.m.scale.z = Math.max(0.001, k);
    }
    const s = opts.reduced ? STAGES.length - 1 : Math.min(STAGES.length - 1, Math.floor((t - T0) / STEP));
    if (s !== stage && s >= 0) { stage = s; opts.onStage(s); }
    if (!drag && clock - lastMove > 2.5 && !opts.reduced) yaw += 0.0016;
    place();
    renderer.render(scene, camera);
    if (!ready) { ready = true; opts.onReady(); }
  }
  function tick(now: number) {
    raf = 0;
    if (!visible) return;
    clock = (now - start) / 1000;
    frame(Math.min(clock, END));
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  return {
    replay: () => { start = performance.now(); stage = -1; },
    dispose: () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up); canvas.removeEventListener("pointercancel", up);
      scene.traverse((o) => { const g = (o as THREE.Mesh).geometry; if (g) g.dispose(); });
      mats.forEach((m) => m.dispose()); edgeMat.dispose(); renderer.dispose();
    },
  };
}
