// Endless scrolling row. Technique from Magic UI's Marquee and React Bits' Logo Loop:
// two identical tracks slide left by their own width, so the join is invisible.
// Hover or keyboard focus pauses it. With reduced motion it becomes a still, wrapped row.
export default function Marquee({ label, repeat = 2, children }) {
  return (
    <div className="marquee" role="group" aria-label={label}>
      {[0, 1].map((t) => (
        <div className="marquee-track" key={t}>
          {Array.from({ length: repeat }, (_, r) => (
            <ul className="marquee-set" role="list" key={r} aria-hidden={t || r ? "true" : undefined}>{children}</ul>
          ))}
        </div>
      ))}
    </div>
  );
}
