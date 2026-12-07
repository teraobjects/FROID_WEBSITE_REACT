import { useLayoutEffect, useRef } from "react";

// Words light up one by one as the heading scrolls into the middle of the screen
// (Magic UI Text Reveal). Pass the sentence as a plain string. The text stays whole
// in the page, so screen readers and search engines read it normally.
export default function TextReveal({ as = "h2", children }) {
  const Tag = as;
  const ref = useRef(null);
  const words = children.split(" ");
  useLayoutEffect(() => {
    const el = ref.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const top = el.getBoundingClientRect().top, vh = window.innerHeight;
      el.style.setProperty("--p", Math.min(1, Math.max(0, (vh * 0.92 - top) / (vh * 0.5))).toFixed(3));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); cancelAnimationFrame(raf); };
  }, []);
  return (
    <Tag className="reveal" ref={ref} style={{ "--n": words.length }}>
      {words.map((w, i) => <span key={i} style={{ "--i": i }}>{w}{" "}</span>)}
    </Tag>
  );
}
