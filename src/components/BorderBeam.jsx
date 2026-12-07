// A short beam of light that travels round the edge of its card (Magic UI Border Beam).
// The parent needs a position and a border radius; the beam copies the radius.
export default function BorderBeam({ duration = 7, size = 110 }) {
  return <span className="beam" aria-hidden="true" style={{ "--beam-time": `${duration}s`, "--beam-size": `${size}px` }} />;
}
