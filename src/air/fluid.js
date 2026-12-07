import * as THREE from "three";

// Stable-fluids solver. Velocity is in hero-heights per second.
// Ink channels: r = cold (white), g = navy, b = warm (yellow).
const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const HEAD = `precision highp float; varying vec2 vUv; uniform sampler2D uA; uniform sampler2D uB; uniform vec2 uTexel; uniform float uAspect; uniform float uDt;`;

const SHADERS = {
  advect: `uniform float uFade;
    void main(){ vec2 v = texture2D(uB, vUv).xy;
      vec2 from = vUv - uDt * v / vec2(uAspect, 1.0);
      vec2 inside = step(vec2(0.0), from) * step(from, vec2(1.0)); // nothing drifts in from outside
      gl_FragColor = texture2D(uA, from) * inside.x * inside.y * exp(-uFade * uDt); }`,
  // Air leaving the louver: a strip from uP0 to uP1, broken into drifting fingers.
  emit: `uniform vec2 uP0; uniform vec2 uP1; uniform vec2 uDir; uniform vec3 uInk; uniform float uTime; uniform float uDye;
    void main(){ vec4 c = texture2D(uA, vUv);
      vec2 k = vec2(uAspect, 1.0); vec2 p = vUv * k, a = uP0 * k, b = uP1 * k; vec2 ab = b - a;
      float s = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
      float d = length(p - a - ab * s);
      float m = exp(-d * d / 0.00045);
      float f = sin(s * 23.0 + uTime * 0.9 + sin(uTime * 0.37) * 2.0) + sin(s * 41.0 - uTime * 1.3) * 0.7;
      if (uDye > 0.5) {
        vec3 ink = vec3(uInk.r * smoothstep(0.0, 0.7, f), uInk.g * smoothstep(0.1, 0.8, -f), uInk.b * smoothstep(-0.1, 0.6, f));
        c.rgb = mix(c.rgb, max(c.rgb, ink), m * min(1.0, uDt * 14.0));
      } else {
        vec2 v = uDir * (0.85 + 0.5 * f) + vec2(sin(s * 11.0 + uTime * 1.1), 0.0) * 0.4 * length(uDir);
        c.xy = mix(c.xy, v, m * min(1.0, uDt * 12.0));
      }
      gl_FragColor = c; }`,
  stir: `uniform vec2 uP0; uniform vec3 uInk; uniform float uDye;
    void main(){ vec4 c = texture2D(uA, vUv); vec2 d = (vUv - uP0) * vec2(uAspect, 1.0);
      float m = exp(-dot(d, d) / (uDye > 0.5 ? 0.0010 : 0.0028));
      if (uDye > 0.5) c.rgb = max(c.rgb, uInk * m); else c.xy += uInk.xy * m;
      gl_FragColor = c; }`,
  curl: `void main(){
      float l = texture2D(uA, vUv - vec2(uTexel.x, 0.0)).y, r = texture2D(uA, vUv + vec2(uTexel.x, 0.0)).y;
      float b = texture2D(uA, vUv - vec2(0.0, uTexel.y)).x, t = texture2D(uA, vUv + vec2(0.0, uTexel.y)).x;
      gl_FragColor = vec4(0.5 * (r - l - t + b), 0.0, 0.0, 1.0); }`,
  swirl: `void main(){
      float l = abs(texture2D(uB, vUv - vec2(uTexel.x, 0.0)).x), r = abs(texture2D(uB, vUv + vec2(uTexel.x, 0.0)).x);
      float b = abs(texture2D(uB, vUv - vec2(0.0, uTexel.y)).x), t = abs(texture2D(uB, vUv + vec2(0.0, uTexel.y)).x);
      vec2 g = vec2(r - l, t - b); g /= length(g) + 1e-4;
      float c = texture2D(uB, vUv).x; vec4 v = texture2D(uA, vUv);
      v.xy += vec2(g.y, -g.x) * c * 13.0 * uDt;
      gl_FragColor = vec4(clamp(v.xy, -3.0, 3.0), 0.0, 1.0); }`,
  // Cold air is heavy, so it sinks.
  sink: `void main(){ vec4 v = texture2D(uA, vUv); vec3 d = texture2D(uB, vUv).rgb;
      v.y -= uDt * (d.r * 0.42 + d.g * 0.3 + d.b * 0.16); gl_FragColor = v; }`,
  divergence: `void main(){
      float l = texture2D(uA, vUv - vec2(uTexel.x, 0.0)).x, r = texture2D(uA, vUv + vec2(uTexel.x, 0.0)).x;
      float b = texture2D(uA, vUv - vec2(0.0, uTexel.y)).y, t = texture2D(uA, vUv + vec2(0.0, uTexel.y)).y;
      gl_FragColor = vec4(0.5 * (r - l + t - b), 0.0, 0.0, 1.0); }`,
  pressure: `void main(){
      float l = texture2D(uA, vUv - vec2(uTexel.x, 0.0)).x, r = texture2D(uA, vUv + vec2(uTexel.x, 0.0)).x;
      float b = texture2D(uA, vUv - vec2(0.0, uTexel.y)).x, t = texture2D(uA, vUv + vec2(0.0, uTexel.y)).x;
      gl_FragColor = vec4((l + r + b + t - texture2D(uB, vUv).x) * 0.25, 0.0, 0.0, 1.0); }`,
  project: `void main(){
      float l = texture2D(uB, vUv - vec2(uTexel.x, 0.0)).x, r = texture2D(uB, vUv + vec2(uTexel.x, 0.0)).x;
      float b = texture2D(uB, vUv - vec2(0.0, uTexel.y)).x, t = texture2D(uB, vUv + vec2(0.0, uTexel.y)).x;
      gl_FragColor = vec4(texture2D(uA, vUv).xy - 0.5 * vec2(r - l, t - b), 0.0, 1.0); }`,
  // uQuiet = the headline's box in uv. Light ink thins out towards it so white text stays readable.
  // Edges are kept tight so ink never mixes into colours outside the palette.
  show: `uniform vec4 uQuiet; uniform float uFeather; uniform vec3 uGround; uniform vec3 uDeep;
    float cover(float ink, float at){ float w = max(0.025, fwidth(ink)); return smoothstep(at - w, at + w, ink); }
    void main(){ vec3 d = texture2D(uA, vUv).rgb;
      vec2 e = max(uQuiet.xy - vUv, vUv - uQuiet.zw) * vec2(uAspect, 1.0);
      float open = smoothstep(0.0, uFeather, length(max(e, 0.0)));
      float at = mix(1.15, 0.24, open);
      vec3 gold = vec3(1.0, 0.769, 0.0);
      // Contour lines fade out where they would be finer than a pixel.
      float phase = (d.r + d.b - d.g) * 38.0;
      float line = (0.5 + 0.5 * sin(phase)) * (1.0 - smoothstep(0.5, 1.4, fwidth(phase)));
      vec3 c = mix(uGround, uDeep, cover(d.g, 0.30));
      c = mix(c, mix(gold, vec3(1.0), smoothstep(0.86, 0.98, line) * 0.8), cover(d.b, at + 0.04));
      c = mix(c, mix(vec3(1.0), vec3(0.161, 0.357, 0.808), smoothstep(0.6, 1.0, line) * 0.4), cover(d.r, at));
      gl_FragColor = vec4(c, 1.0); }`,
};

export function createFluid(renderer, { ground = [0.161, 0.357, 0.808], deep = [0.008, 0, 0.141], detail = 1100 } = {}) {
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  scene.add(quad);

  const mats = {};
  for (const [name, body] of Object.entries(SHADERS)) {
    mats[name] = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: HEAD + body,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uA: { value: null }, uB: { value: null }, uTexel: { value: new THREE.Vector2() },
        uAspect: { value: 1 }, uDt: { value: 0 }, uFade: { value: 0 }, uTime: { value: 0 }, uDye: { value: 0 }, uFeather: { value: 0.1 },
        uGround: { value: new THREE.Vector3(...ground) }, uDeep: { value: new THREE.Vector3(...deep) },
        uP0: { value: new THREE.Vector2() }, uP1: { value: new THREE.Vector2() }, uDir: { value: new THREE.Vector2() },
        uInk: { value: new THREE.Vector3() }, uQuiet: { value: new THREE.Vector4(2, 2, 3, 3) },
      },
    });
  }

  let aspect = 1, live = 1, vel, ink, prs, curl, div;
  const target = (w, h) => new THREE.WebGLRenderTarget(w, h, {
    type: THREE.HalfFloatType, format: THREE.RGBAFormat, depthBuffer: false,
    minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
  });
  const pair = (w, h) => ({ a: target(w, h), b: target(w, h), swap() { [this.a, this.b] = [this.b, this.a]; } });
  const free = () => {
    [vel, ink, prs].forEach((p) => { p?.a.dispose(); p?.b.dispose(); });
    curl?.dispose(); div?.dispose();
  };

  function resize(nextAspect) {
    live = nextAspect;
    // Small size changes keep the air that is already there.
    if (vel && Math.abs(nextAspect - aspect) / aspect < 0.25) return false;
    free();
    aspect = nextAspect;
    const inkSize = Math.round(Math.min(detail * 0.65, detail / Math.max(aspect, 1 / aspect)));
    const dims = (n) => (aspect >= 1 ? [Math.round(n * aspect), n] : [n, Math.round(n / aspect)]);
    vel = pair(...dims(112)); prs = pair(...dims(112)); ink = pair(...dims(inkSize));
    curl = target(...dims(112)); div = target(...dims(112));
    return true;
  }

  function run(name, out, A, B, set) {
    const u = mats[name].uniforms;
    u.uA.value = A.texture; u.uB.value = B ? B.texture : null;
    u.uTexel.value.set(1 / vel.a.width, 1 / vel.a.height);
    u.uAspect.value = live;
    set?.(u);
    quad.material = mats[name];
    renderer.setRenderTarget(out);
    renderer.render(scene, camera);
  }
  const into = (name, p, B, set) => { run(name, p.b, p.a, B, set); p.swap(); };

  return {
    resize,
    step(dt, time, src, pointer) {
      const emit = (dye) => (u) => {
        u.uDt.value = dt; u.uTime.value = time; u.uDye.value = dye;
        u.uP0.value.copy(src.p0); u.uP1.value.copy(src.p1); u.uDir.value.copy(src.dir); u.uInk.value.copy(src.ink);
      };
      into("emit", vel, null, emit(0));
      into("emit", ink, null, emit(1));
      if (pointer) {
        into("stir", vel, null, (u) => { u.uDye.value = 0; u.uP0.value.copy(pointer.at); u.uInk.value.set(pointer.dx, pointer.dy, 0); });
        into("stir", ink, null, (u) => { u.uDye.value = 1; u.uP0.value.copy(pointer.at); u.uInk.value.copy(src.ink).multiplyScalar(pointer.ink); });
      }
      into("sink", vel, ink.a, (u) => { u.uDt.value = dt; });
      run("curl", curl, vel.a);
      into("swirl", vel, curl, (u) => { u.uDt.value = dt; });
      run("divergence", div, vel.a);
      for (let i = 0; i < 18; i++) into("pressure", prs, div);
      into("project", vel, prs.a);
      into("advect", vel, vel.a, (u) => { u.uDt.value = dt; u.uFade.value = 0.35; });
      into("advect", ink, vel.a, (u) => { u.uDt.value = dt; u.uFade.value = 0.24; });
    },
    show(quiet, feather) { run("show", null, ink.a, null, (u) => { u.uQuiet.value.copy(quiet); u.uFeather.value = feather; }); },
    dispose() { free(); Object.values(mats).forEach((m) => m.dispose()); quad.geometry.dispose(); },
  };
}
