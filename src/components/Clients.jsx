import Marquee from "./Marquee";

// [name, file, picture width, picture height]
const CLIENTS = [
  ["Cornier Projects and Technologies", "cornier.webp", 560, 221],
  ["Spark Elevators", "spark-elevators.webp", 121, 130],
  ["Dan Aire", "dan-aire.webp", 560, 69],
  ["Ageless", "ageless.webp", 560, 202],
  ["Falco", "falco.svg", 898, 496],
];
// Wide logos get less height than square ones so that they look the same size.
const height = (w, h) => Math.round(Math.min(72, Math.max(34, Math.sqrt(13000 / (w / h)))));

export default function Clients() {
  return (
    <section className="clients" aria-labelledby="clients-title">
      <div className="wrap clients-head">
        <h2 id="clients-title">Our clients</h2>
        <p className="lead">Companies that run their work on our apps.</p>
      </div>
      <Marquee label="Our clients">
        {CLIENTS.map(([name, file, w, h]) => (
          <li className="client" key={name}>
            <img src={`/media/clients/${file}`} alt={name} width={w} height={h} style={{ "--h": `${height(w, h)}px` }} loading="lazy" />
          </li>
        ))}
      </Marquee>
    </section>
  );
}
