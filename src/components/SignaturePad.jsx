import { useRef } from "react";

// Draw with mouse, pen or touch. Calls onSign with an image after each stroke.
export default function SignaturePad({ onSign }) {
  const last = useRef(null);

  function point(e) {
    const c = e.currentTarget, r = c.getBoundingClientRect();
    return [((e.clientX - r.left) * c.width) / r.width, ((e.clientY - r.top) * c.height) / r.height];
  }
  function down(e) {
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = point(e);
  }
  function move(e) {
    if (!last.current) return;
    const g = e.currentTarget.getContext("2d");
    const p = point(e);
    g.lineWidth = 5; g.lineCap = "round"; g.strokeStyle = "#020024";
    g.beginPath(); g.moveTo(...last.current); g.lineTo(...p); g.stroke();
    last.current = p;
  }
  function up(e) {
    if (!last.current) return;
    last.current = null;
    onSign(e.currentTarget.toDataURL());
  }
  return (
    <canvas className="pad" width="560" height="260" aria-label="Signature area. You can type a name below instead." role="img"
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
  );
}
