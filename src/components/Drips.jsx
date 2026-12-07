// Yellow running out of the section above: [centre, half width, length]
const DRIPS = [[70, 15, 74], [152, 9, 38], [318, 20, 118], [402, 10, 52], [560, 13, 66], [716, 22, 96], [790, 9, 42], [952, 16, 128], [1086, 11, 54], [1170, 19, 88], [1322, 13, 112], [1392, 8, 40]];
const PATH = `M0 0${DRIPS.map(([c, w, l]) => `L${c - 2 * w} 0Q${c - w} 0 ${c - w} ${w}V${l - w}A${w} ${w} 0 0 0 ${c + w} ${l - w}V${w}Q${c + w} 0 ${c + 2 * w} 0`).join("")}L1440 0Z`;

export default function Drips() {
  return (
    <svg className="drips" viewBox="0 0 1440 260" width="1440" height="260" aria-hidden="true">
      <path d={PATH} />
      {[[318, 118, 0], [952, 128, 1.7], [1322, 112, 3.1]].map(([x, y, wait]) => <circle key={x} cx={x} cy={y - 12} r="9" style={{ animationDelay: `${wait}s` }} />)}
    </svg>
  );
}
