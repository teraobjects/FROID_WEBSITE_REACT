import { useEffect, useRef } from "react";

// Big words that drift sideways and speed up, or turn round, with the scroll
// (React Bits Scroll Velocity). Decorative: the same words are already on the page.
export default function Ticker({ words }) {
  const track = useRef(null);
  const first = useRef(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, speed = 0, dir = 1, raf = 0, live = false;
    let last = window.scrollY, then = performance.now();
    const tick = (now) => {
      raf = 0;
      if (!live) return;
      const dt = Math.min(0.05, (now - then) / 1000);
      then = now;
      const dy = window.scrollY - last;
      last = window.scrollY;
      speed += (dy / Math.max(dt, 0.001) - speed) * 0.12;
      if (Math.abs(speed) > 8) dir = speed < 0 ? -1 : 1;
      const w = first.current.offsetWidth;
      x -= (60 + Math.min(Math.abs(speed) * 0.35, 900)) * dt * dir;
      x = ((x % w) - w) % w;
      track.current.style.transform = `translate3d(${x}px,0,0)`;
      raf = requestAnimationFrame(tick);
    };
    const watch = new IntersectionObserver(([entry]) => {
      live = entry.isIntersecting;
      if (live) { then = performance.now(); last = window.scrollY; if (!raf) raf = requestAnimationFrame(tick); }
    });
    watch.observe(track.current);
    return () => { watch.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  const set = (key, ref) => (
    <div className="ticker-set" key={key} ref={ref}>
      {words.map((w) => <span key={w}>{w}<i /></span>)}
    </div>
  );
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track" ref={track}>{set(0, first)}{set(1)}{set(2)}</div>
    </div>
  );
}
