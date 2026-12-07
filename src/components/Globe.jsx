import { useEffect, useRef } from "react";
import createGlobe from "cobe";

// Faces a [lat, lon] to the viewer.
const face = ([lat, lon]) => [Math.PI - ((lon * Math.PI) / 180 - Math.PI / 2), (lat * Math.PI) / 180];
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

// A draggable globe. Choosing a place turns it to face that place.
export default function Globe({ places, active, hub }) {
  const canvas = useRef(null);
  const state = useRef({ phi: 0, theta: 0.3, goal: null, drag: null, idle: true });
  const target = useRef(active);

  useEffect(() => {
    target.current = active;
    state.current.goal = face(places[active].at);
    state.current.idle = false;
  }, [active, places]);

  useEffect(() => {
    const el = canvas.current;
    const s = state.current;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let globe, raf = 0, size = 0, visible = true;
    const make = () => {
      size = el.offsetWidth;
      if (!size) return;
      globe?.destroy();
      const first = face(places[target.current].at);
      s.phi = s.goal ? s.phi : first[0];
      s.theta = s.goal ? s.theta : first[1] * 0.6 + 0.12;
      globe = createGlobe(el, {
        devicePixelRatio: Math.min(devicePixelRatio, 2),
        width: size * Math.min(devicePixelRatio, 2),
        height: size * Math.min(devicePixelRatio, 2),
        phi: s.phi, theta: s.theta, dark: 1, diffuse: 1.4, mapSamples: 16000, mapBrightness: 9,
        baseColor: [0.1, 0.18, 0.55], markerColor: [1, 0.769, 0], glowColor: [0.16, 0.36, 0.81],
        markers: places.map((p, i) => ({ location: p.at, size: i === target.current ? 0.1 : 0.06 })),
        arcs: places.filter((p) => p !== hub).map((p) => ({ from: hub.at, to: p.at })),
        arcColor: [1, 0.769, 0], arcWidth: 0.6, arcHeight: 0.25,
      });
      cancelAnimationFrame(raf);
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        if (s.drag) { /* the pointer sets phi and theta directly */ }
        else if (s.goal) {
          const k = calm ? 1 : 0.07;
          s.phi += wrap(s.goal[0] - s.phi) * k;
          s.theta += (s.goal[1] * 0.6 + 0.12 - s.theta) * k;
        } else if (s.idle && !calm) s.phi += 0.003;
        globe.update({ phi: s.phi, theta: s.theta });
      };
      tick();
    };
    make();
    const resize = new ResizeObserver(() => { if (el.offsetWidth !== size) make(); });
    resize.observe(el);
    const watch = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    watch.observe(el);

    const down = (e) => { el.setPointerCapture(e.pointerId); s.drag = { x: e.clientX, y: e.clientY }; s.goal = null; };
    const move = (e) => {
      if (!s.drag) return;
      s.phi += (e.clientX - s.drag.x) / 160;
      s.theta = Math.max(-0.9, Math.min(0.9, s.theta + (e.clientY - s.drag.y) / 160));
      s.drag = { x: e.clientX, y: e.clientY };
    };
    const up = () => { s.drag = null; };
    el.addEventListener("pointerdown", down);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerup", up);
    el.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf); resize.disconnect(); watch.disconnect(); globe?.destroy();
      el.removeEventListener("pointerdown", down); el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerup", up); el.removeEventListener("pointercancel", up);
    };
  }, [places, hub]);

  return <canvas ref={canvas} className="globe" role="img" aria-label="Globe marking Saudi Arabia, India, Nepal and Singapore. Drag to turn it, or choose a country." />;
}
