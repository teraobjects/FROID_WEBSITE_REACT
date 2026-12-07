import { useEffect, useRef } from "react";

// A thin bar along the header that fills as the page is read (Magic UI Scroll Progress).
export default function ScrollProgress() {
  const bar = useRef(null);
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    const watch = new ResizeObserver(queue);
    watch.observe(document.body);
    return () => { window.removeEventListener("scroll", queue); watch.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return <div className="scroll-progress" ref={bar} aria-hidden="true" />;
}
