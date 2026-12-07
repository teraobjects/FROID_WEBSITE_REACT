import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

const STAGES = [
  { step: "Ticket raised", status: "New", note: "Customer reports no cooling. The office sees the ticket, the machine and its service terms." },
  { step: "Engineer on site", status: "In progress", note: "Arrival is stamped with the address. Hours, photos and spares go on the ticket." },
  { step: "Report signed", status: "Completed", note: "Customer signs on the phone. The PDF report is ready and the cold is back." },
];
const LAST = STAGES.length - 1;

export default function Hero() {
  const canvas = useRef(null);
  const copy = useRef(null);
  const air = useRef(null);
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [stage, setStage] = useState(reduced ? LAST : 0);
  const [auto, setAuto] = useState(!reduced);
  const [paused, setPaused] = useState(reduced);
  const [state, setState] = useState("loading");
  const initial = useRef({ stage, still: paused });

  useEffect(() => {
    let cancelled = false;
    Promise.all([import("../air/scene"), document.fonts.load("600 92px 'Mona Sans Variable'")])
      .then(([{ createAirScene }]) => {
        if (cancelled) return;
        air.current = createAirScene(canvas.current, { quietEl: copy.current, ...initial.current });
        setState("live");
      })
      .catch(() => !cancelled && setState("static"));
    return () => {
      cancelled = true;
      air.current?.dispose();
      air.current = null;
    };
  }, []);

  useEffect(() => { air.current?.setStage(stage); }, [stage, state]);
  useEffect(() => { air.current?.setPaused(paused); }, [paused, state]);

  // Plays the job through once, then leaves the control to the visitor.
  useEffect(() => {
    if (!auto || paused || state === "loading" || stage === LAST) return;
    const t = setTimeout(() => setStage(stage + 1), 3200);
    return () => clearTimeout(t);
  }, [auto, paused, stage, state]);

  const now = STAGES[stage];
  return (
    <section className={`hero is-${state}`}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-copy" ref={copy}>
          <h1>Run your whole service team from one app.</h1>
          <p>Froid takes every AC service call from first ticket to signed report, with your engineers, contracts and spares in the same place.</p>
          <Link to="/demo" className="btn btn-gold">Schedule a demo</Link>
        </div>
        <div className="ticket">
          <div className="ticket-top">
            <h2>No cooling, lobby</h2>
            <span className="status" data-stage={stage}>{now.status}</span>
          </div>
          <p className="ticket-note" aria-live={auto ? "off" : "polite"}>{now.note}</p>
          <div className="steps" role="group" aria-label="Move the sample ticket along">
            {STAGES.map((s, i) => (
              <button key={s.step} type="button" aria-pressed={i === stage} data-done={i <= stage} onClick={() => { setAuto(false); setStage(i); }}>
                {s.step}
              </button>
            ))}
          </div>
          <div className="ticket-foot">
            <span>Sample ticket</span>
            {state === "live" && (
              <button type="button" onClick={() => setPaused(!paused)}>{paused ? "Start the air" : "Pause the air"}</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
