import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createParticles } from "./particles";
import { createUnit, UNIT_LENGTH } from "./unit";

// Ticket stage -> what comes out of the unit. warm = share of gold dust, the rest is snow.
const STAGES = [
  { warm: 0.9, speed: 1.1, temp: 31, color: "#ffc400" },
  { warm: 0.45, speed: 1.6, temp: 28, color: "#ffc400" },
  { warm: 0, speed: 2.4, temp: 24, color: "#ffffff" },
];

const TILT = -0.1, TURN = -0.3;

export function createAirScene(canvas, { quietEl, stage = 0, still = false }) {
  const host = canvas.parentElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x295bce, 1);
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  pmrem.dispose();
  scene.environment = env.texture;
  scene.environmentIntensity = 0.22;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x295bce, 1.25)); // the blue room lights the underside
  const sun = new THREE.DirectionalLight(0xffffff, 1.15);
  sun.position.set(-3, 5, 6);
  scene.add(sun);
  const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 60);
  camera.position.z = 16;
  camera.updateMatrixWorld(); // the air warms up before the first render

  const small = window.innerWidth < 820;
  const rate = small ? 80 : 125;
  const air = createParticles({ count: Math.round(rate * 6.4) });
  scene.add(air.points);
  const ac = createUnit();
  scene.add(ac.unit);

  const quiet = new THREE.Vector4();
  const tmp = new THREE.Vector3();
  const look = { x: 0, y: 0 };
  const emit = { p0: new THREE.Vector3(), p1: new THREE.Vector3(), dir: new THREE.Vector2(), speed: 1, warm: STAGES[stage].warm, rate, wind: null };
  let warmGoal = emit.warm, speedGoal = STAGES[stage].speed, time = 0, raf = 0, last = 0;
  let slow = 0, ratio = Math.min(window.devicePixelRatio || 1, 1.75);
  let width = 0, height = 0, visible = true, paused = still, prev = null, worldH = 1;
  const base = new THREE.Vector2(), cam = new THREE.Vector2();
  emit.speed = speedGoal;

  function place() {
    const portrait = width < 820;
    const h = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
    const w = h * camera.aspect;
    worldH = h;
    const scale = Math.min(w * (portrait ? 0.86 : 0.74), h * (portrait ? 0.92 : 1.14)) / UNIT_LENGTH;
    const top = 1.62;
    ac.unit.scale.setScalar(scale);
    ac.unit.position.set(0, h / 2 - scale * top - (portrait ? 0 : h * 0.07), 0);
    ac.unit.rotation.set(TILT, TURN, 0);
    // Slide right until the near end lines up with the page content above (the header's right edge).
    const row = quietEl.parentElement, rect = row.getBoundingClientRect(), box = host.getBoundingClientRect();
    const edgePx = rect.right - parseFloat(getComputedStyle(row).paddingRight) - box.left;
    const limit = Math.min(0.955, (edgePx / width) * 2 - 1);
    for (let i = 0; i < 4; i++) {
      ac.unit.updateWorldMatrix(true, false);
      const right = Math.max(...[-0.1, 1.4].map((z) => tmp.set(UNIT_LENGTH / 2, 0, z).applyMatrix4(ac.unit.matrixWorld).project(camera).x));
      ac.unit.position.x += ((limit - right) * w) / 2;
    }
    base.set(ac.unit.position.x, ac.unit.position.y);
  }

  let first = false;
  function resize() {
    width = host.clientWidth; height = host.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    place();
    const box = host.getBoundingClientRect();
    const q = quietEl.getBoundingClientRect();
    quiet.set((q.left - box.left) / width, 1 - (q.bottom - box.top) / height, (q.right - box.left) / width, 1 - (q.top - box.top) / height);
    air.resize(height * ratio, camera.fov, width / height);
    air.quiet(quiet);
    if (!first) { first = true; settle(190); }
    draw();
  }

  // Depth: the camera drifts with the pointer while the unit stays put, so near and far air slide past it.
  // Scrolling lets the unit trail the page.
  function pose(k) {
    cam.x += (look.x * 1.3 - cam.x) * k;
    cam.y += (look.y * 0.8 - cam.y) * k;
    camera.position.x = cam.x; camera.position.y = cam.y;
    const sp = THREE.MathUtils.clamp(-host.getBoundingClientRect().top / Math.max(height, 1), 0, 1);
    ac.unit.position.set(base.x + cam.x, base.y + cam.y - sp * worldH * 0.2, 0);
    camera.updateMatrixWorld();
  }

  function edge(x, out) {
    ac.unit.updateWorldMatrix(true, true);
    out.set(x, -0.04, 0.46).applyMatrix4(ac.louver.matrixWorld);
  }

  function advance(dt) {
    time += dt;
    const k = 1 - Math.exp(-dt * 1.6);
    emit.warm += (warmGoal - emit.warm) * k;
    emit.speed += (speedGoal - emit.speed) * k;
    const swing = Math.sin(time * 0.6);
    ac.louver.rotation.x = 0.62 + swing * 0.24;
    ac.unit.rotation.set(TILT + look.y * 0.03, TURN + look.x * 0.04, 0);
    pose(k);
    edge(-2.65, emit.p0);
    edge(2.65, emit.p1);
    const angle = -2.0 + swing * 0.3;
    emit.dir.set(Math.cos(angle), Math.sin(angle));
    air.step(dt, time, emit);
    emit.wind = null;
  }
  function settle(steps) { for (let i = 0; i < steps; i++) advance(0.033); }
  function draw() {
    renderer.render(scene, camera);
  }
  function frame(now) {
    raf = requestAnimationFrame(frame);
    const took = now - last;
    const dt = Math.min(took / 1000, 0.033);
    // On slower graphics, trade sharpness for smooth movement.
    slow = took > 22 && took < 250 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 45 && ratio > 0.75) { ratio = Math.max(0.75, ratio * 0.75); slow = 0; resize(); }
    last = now;
    advance(dt);
    draw();
  }
  function sync() {
    cancelAnimationFrame(raf);
    raf = 0;
    if (visible && !paused && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  }

  function onMove(e) {
    const r = host.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = 1 - (e.clientY - r.top) / r.height;
    look.x = x - 0.5; look.y = 0.5 - y;
    if (prev) {
      const h = 2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.z;
      const clampW = (n) => THREE.MathUtils.clamp(n * 22, -2.5, 2.5);
      emit.wind = { x: (x - 0.5) * h * camera.aspect, y: (y - 0.5) * h, dx: clampW((x - prev.x) * h * camera.aspect), dy: clampW((y - prev.y) * h) };
    }
    prev = { x, y };
  }
  const onLeave = () => { prev = null; look.x = 0; look.y = 0; };
  const onScroll = () => { if (paused && visible && width) { pose(1); draw(); } };

  ac.setTemp(STAGES[stage].temp, STAGES[stage].color);
  const ro = new ResizeObserver(resize);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); });
  resize();
  ro.observe(host); ro.observe(quietEl); io.observe(host);
  host.addEventListener("pointermove", onMove);
  host.addEventListener("pointerleave", onLeave);
  window.addEventListener("scroll", onScroll, { passive: true });
  document.addEventListener("visibilitychange", sync);
  sync();

  return {
    setStage(i) {
      warmGoal = STAGES[i].warm;
      if (warmGoal < 0.05) air.retire(true); else if (warmGoal > 0.8) air.retire(false);
      speedGoal = STAGES[i].speed;
      ac.setTemp(STAGES[i].temp, STAGES[i].color);
      if (paused) { settle(170); draw(); }
    },
    setPaused(v) { paused = v; sync(); },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", sync);
      air.dispose(); ac.dispose(); env.dispose(); renderer.dispose();
    },
  };
}
