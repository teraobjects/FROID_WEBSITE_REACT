import * as THREE from "three";

// Warm air is gold dust that hangs and drifts. Cold air is white and pale-blue snowflakes that fall.
const VERT = `attribute vec4 aData; // size, rotation, kind (0 warm, 1 cold), alpha
  uniform float uScale; uniform vec4 uQuiet; uniform float uAspect;
  varying vec3 vInfo; varying vec2 vDepth;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aData.x * uScale / max(-mv.z, 0.1);
    vec2 uv = gl_Position.xy / gl_Position.w * 0.5 + 0.5;
    vec2 e = max(uQuiet.xy - uv, uv - uQuiet.zw) * vec2(uAspect, 1.0);
    float away = smoothstep(0.0, 0.14, length(max(e, 0.0))); // dims behind the headline so it stays readable
    float dist = -mv.z;
    vDepth = vec2(smoothstep(14.5, 11.0, dist), smoothstep(17.0, 21.0, dist)); // near air is out of focus, far air hazy
    vInfo = vec3(aData.y, aData.z, aData.w * mix(0.12, 1.0, away));
  }`;
const FRAG = `uniform vec3 uGold; uniform vec3 uWhite; uniform vec3 uTint; varying vec3 vInfo; varying vec2 vDepth;
  float seg(vec2 p, vec2 a, vec2 b, float w){ vec2 pa = p - a, ba = b - a; float t = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return 1.0 - smoothstep(w * 0.6, w, length(pa - ba * t)); }
  void main(){
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0 || vInfo.z < 0.01) discard;
    if (vInfo.y < 0.5) {
      float core = 1.0 - smoothstep(0.0, 1.0, r);
      float edge = 1.0 - smoothstep(mix(0.72, 0.15, vDepth.x), 1.0, r); // crisp gold, no muddy fringe
      gl_FragColor = vec4(mix(uGold, vec3(1.0, 0.92, 0.55), core * core * 0.7), vInfo.z * edge * (1.0 - 0.45 * vDepth.x) * (1.0 - 0.35 * vDepth.y));
    } else {
      float c = cos(vInfo.x), s = sin(vInfo.x);
      p = mat2(c, -s, s, c) * p;
      float a = atan(p.y, p.x);
      a = abs(mod(a, 1.0471976) - 0.5235988);
      vec2 q = r * vec2(cos(a), sin(a));
      float f = seg(q, vec2(0.0), vec2(0.92, 0.0), 0.11);
      f = max(f, seg(q, vec2(0.5, 0.0), vec2(0.78, 0.3), 0.1));
      f = max(f, seg(q, vec2(0.74, 0.0), vec2(0.92, 0.17), 0.09));
      f = max(f, 1.0 - smoothstep(0.1, 0.2, r));
      f = mix(f, (1.0 - smoothstep(0.2, 1.0, r)) * 0.8, vDepth.x * 0.85);
      gl_FragColor = vec4(mix(uTint, uWhite, 0.55 + 0.45 * f), f * vInfo.z * (1.0 - 0.4 * vDepth.x) * (1.0 - 0.35 * vDepth.y));
    }
    #include <colorspace_fragment>
  }`;

const SNOW = 0.45; // share of cold spawns that are kept

export function createParticles({ count }) {
  const geometry = new THREE.BufferGeometry();
  const pos = new Float32Array(count * 3);
  const data = new Float32Array(count * 4);
  geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3).setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute("aData", new THREE.BufferAttribute(data, 4).setUsage(THREE.DynamicDrawUsage));
  geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e5);
  const material = new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false,
    uniforms: {
      uScale: { value: 100 }, uAspect: { value: 1 }, uQuiet: { value: new THREE.Vector4(2, 2, 3, 3) },
      uGold: { value: new THREE.Color("#ffc400") }, uWhite: { value: new THREE.Color("#ffffff") }, uTint: { value: new THREE.Color("#cdd8f2") },
    },
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;

  // Per-particle state
  const v = new Float32Array(count * 3), age = new Float32Array(count), life = new Float32Array(count);
  const kind = new Float32Array(count), size = new Float32Array(count), seed = new Float32Array(count), spin = new Float32Array(count);
  age.fill(1); life.fill(1);
  let cursor = 0, owed = 0;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function spawn(p0, p1, dir, speed, warm) {
    for (let n = 0; n < count; n++) {
      const i = (cursor + n) % count;
      if (age[i] < life[i]) continue;
      cursor = (i + 1) % count;
      const s = Math.random(), cold = Math.random() >= warm;
      if (cold && Math.random() > SNOW) return; // snow is thinned out
      const k = i * 3;
      pos[k] = p0.x + (p1.x - p0.x) * s + rnd(-0.1, 0.1);
      pos[k + 1] = p0.y + (p1.y - p0.y) * s + rnd(-0.06, 0.04);
      const layer = Math.random(); // far behind the unit, level with it, or in front of it
      pos[k + 2] = layer < 0.28 ? rnd(-3.4, -1.2) : layer < 0.78 ? rnd(0.2, 0.9) : rnd(2.6, 5.2);
      const m = speed * rnd(0.55, 1.3);
      v[k] = dir.x * m + rnd(-0.35, 0.35); v[k + 1] = dir.y * m + rnd(-0.25, 0.25); v[k + 2] = rnd(-0.1, 0.2);
      age[i] = 0; life[i] = cold ? rnd(4.2, 6.2) : rnd(3.2, 4.8);
      kind[i] = cold ? 1 : 0; size[i] = cold ? rnd(0.13, 0.3) : rnd(0.09, 0.24);
      seed[i] = Math.random() * 6.28; spin[i] = rnd(-0.9, 0.9);
      return;
    }
  }

  return {
    points, material,
    resize(pxHeight, fov, aspect) { material.uniforms.uScale.value = pxHeight / (2 * Math.tan((fov * Math.PI) / 360)); material.uniforms.uAspect.value = aspect; },
    quiet(q) { material.uniforms.uQuiet.value.copy(q); },
    step(dt, time, { p0, p1, dir, speed, warm, rate, wind }) {
      owed += rate * dt;
      while (owed >= 1) { owed -= 1; spawn(p0, p1, dir, speed, warm); }
      for (let i = 0; i < count; i++) {
        const k = i * 3, d = i * 4;
        age[i] += dt;
        if (age[i] >= life[i]) { data[d + 3] = 0; continue; }
        const cold = kind[i] > 0.5;
        const drag = Math.exp(-(cold ? 0.8 : 1.15) * dt);
        v[k] = v[k] * drag + Math.sin(time * 1.3 + seed[i]) * (cold ? 0.55 : 0.25) * dt;
        v[k + 1] = v[k + 1] * drag + (cold ? -0.85 : 0.14) * dt;
        v[k + 2] *= drag;
        if (wind) {
          const dx = pos[k] - wind.x, dy = pos[k + 1] - wind.y, f = Math.exp(-(dx * dx + dy * dy) / 0.9);
          v[k] += wind.dx * f; v[k + 1] += wind.dy * f;
        }
        pos[k] += v[k] * dt; pos[k + 1] += v[k + 1] * dt; pos[k + 2] += v[k + 2] * dt;
        const t = age[i] / life[i];
        data[d] = size[i]; data[d + 1] = seed[i] + age[i] * spin[i]; data[d + 2] = kind[i];
        data[d + 3] = Math.min(1, age[i] / 0.35) * (1 - t * t) * (cold ? 0.8 : 0.85);
      }
      geometry.attributes.position.needsUpdate = true;
      geometry.attributes.aData.needsUpdate = true;
    },
    // When the air changes character, the old kind finishes quickly instead of lingering.
    retire(warmKind, within = 1.1) { for (let i = 0; i < count; i++) if ((kind[i] < 0.5) === warmKind) life[i] = Math.min(life[i], age[i] + within); },
    dispose() { geometry.dispose(); material.dispose(); },
  };
}
