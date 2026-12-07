import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ended } from "../webinar";
import BorderBeam from "./BorderBeam";

const STAGES = [
  { step: "Ticket raised", status: "New", time: "09:12", temp: 31, note: "Customer reports no cooling. The office sees the ticket, the machine and its service terms." },
  { step: "Engineer on site", status: "In progress", time: "09:48", temp: 28, note: "Arrival is stamped with the address. Hours, photos and spares go on the ticket." },
  { step: "Report signed", status: "Completed", time: "10:20", temp: 24, note: "Customer signs on the phone. The PDF report is ready and the cold is back." },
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

  // Scroll depth: the copy and the ticket rise at different speeds over the unit.
  const section = useRef(null);
  useEffect(() => {
    if (reduced) return undefined;
    const el = section.current;
    let frame = 0;
    const update = () => { frame = 0; el.style.setProperty("--p", Math.min(1, Math.max(0, -el.getBoundingClientRect().top / el.offsetHeight)).toFixed(3)); };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(frame); };
  }, [reduced]);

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
    <section className={`hero is-${state}`} ref={section}>
      <canvas ref={canvas} aria-hidden="true" />
      <div className="wrap hero-in">
        <div className="hero-copy" ref={copy}>
          <h1>Run your whole service team from one app.</h1>
          <p>Froid takes every AC service call from first ticket to signed report, with your engineers, contracts and spares in the same place.</p>
          <div className="row">
            <Link to="/demo" className="btn btn-gold">Schedule a demo</Link>
            {!ended && <Link to="/webinar" className="link link-white">Join the live webinar</Link>}
          </div>
        </div>
        <div className="ticket">
          <BorderBeam />
          <div className="ticket-top">
            <div>
              <h2>No cooling, lobby</h2>
              <p className="ticket-meta">Split AC · High priority · AMC</p>
            </div>
            <span className="status" data-stage={stage}>{now.status}</span>
          </div>
          <ol className="track" aria-label="Move the sample ticket along">
            {STAGES.map((s, i) => {
              const state = i < stage ? "done" : i === stage ? "now" : "next";
              const run = auto && !paused && state === "now" && i < LAST;
              return (
                <li key={s.step} data-state={state}>
                  <button type="button" aria-pressed={i === stage} onClick={() => { setAuto(false); setStage(i); }}>
                    <span className="dot" aria-hidden="true">
                      {i < stage || (i === LAST && stage === LAST) ? (
                        <svg viewBox="0 0 16 16" width="16" height="16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      ) : i + 1}
                    </span>
                    <strong>{s.step}</strong>
                    <time>{s.time}</time>
                  </button>
                  {i < LAST && <span className="link-line" aria-hidden="true"><i className={i < stage ? "full" : run ? "run" : ""} /></span>}
                </li>
              );
            })}
          </ol>
          <p className="ticket-note" aria-live={auto ? "off" : "polite"}>{now.note}</p>
          <div className="ticket-foot">
            <span className="temp">Lobby <b>{now.temp}°</b><i>Sample ticket</i></span>
            {state === "live" && (
              <button type="button" onClick={() => setPaused(!paused)}>{paused ? "Start the air" : "Pause the air"}</button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
