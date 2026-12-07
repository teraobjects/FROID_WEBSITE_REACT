import { useEffect, useRef, useState } from "react";
import SignaturePad from "./SignaturePad";

const TASKS = ["Check for proper cooling", "Clean the filters", "Inspect electrical connections"];
const START = { screen: "ticket", done: [], spares: 0, signature: "", name: "", log: ["Ticket assigned to the engineer"] };

// A sample service call. What happens on the phone shows up in the office.
export default function TryIt() {
  const [job, setJob] = useState(START);
  const heading = useRef(null);
  const moved = useRef(false);
  const set = (patch, entry) => setJob((j) => ({ ...j, ...patch, log: entry ? [entry, ...j.log] : j.log }));
  const go = (screen, entry) => { moved.current = true; set({ screen }, entry); };
  const { screen, done, spares, signature, name, log } = job;

  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [screen]);

  function toggle(task) {
    const on = !done.includes(task);
    set({ done: on ? [...done, task] : done.filter((t) => t !== task) }, on ? `Done: ${task.toLowerCase()}` : `Reopened: ${task.toLowerCase()}`);
  }
  function changeSpares(n) {
    set({ spares: n }, `Spares on ticket: ${n} air ${n === 1 ? "filter" : "filters"}`);
  }

  const signed = Boolean(signature || name.trim());
  const status = { ticket: "Assigned", work: "In progress", sign: "Awaiting signature", report: "Completed" }[screen];

  return (
    <section className="band band-blue" aria-labelledby="try-title">
      <div className="wrap try">
        <div className="try-copy">
          <h2 id="try-title">Run a service call yourself.</h2>
          <p className="lead">You are the engineer. Work through the job on the phone and watch the office keep up.</p>
        </div>

        {/* Phones show the office's latest line above the device. The full log below is the accessible one. */}
        <div className="try-now" aria-hidden="true">
          <span>Office: {log[0]}</span>
          <span className="status" data-stage={screen === "report" ? 2 : 0}>{status}</span>
        </div>

        <div className="device">
          <div className="screen">
            <div className="screen-bar"><h3 ref={heading} tabIndex={-1}>{{ ticket: "Ticket details", work: "Service tasks", sign: "Customer signature", report: "Service report" }[screen]}</h3></div>

            {screen === "ticket" && (
              <>
                <dl className="fields">
                  <div><dt>Job</dt><dd>Preventive maintenance</dd></div>
                  <div><dt>Machine</dt><dd>Split AC, reception</dd></div>
                  <div><dt>Terms</dt><dd>AMC contract</dd></div>
                  <div><dt>Priority</dt><dd>High</dd></div>
                </dl>
                <button type="button" className="btn btn-blue" onClick={() => go("work", "Engineer started work on site")}>Start work</button>
              </>
            )}

            {screen === "work" && (
              <>
                <div className="tasks">
                  {TASKS.map((t) => (
                    <label key={t}><input type="checkbox" checked={done.includes(t)} onChange={() => toggle(t)} />{t}</label>
                  ))}
                </div>
                <div className="stepper" role="group" aria-label="Air filters used">
                  <span>Air filters used</span>
                  <button type="button" aria-label="Remove one" disabled={spares === 0} onClick={() => changeSpares(spares - 1)}><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 10h12" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" /></svg></button>
                  <output>{spares}</output>
                  <button type="button" aria-label="Add one" disabled={spares === 9} onClick={() => changeSpares(spares + 1)}><svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><path d="M4 10h12M10 4v12" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" /></svg></button>
                </div>
                <button type="button" className="btn btn-blue" disabled={done.length < TASKS.length} onClick={() => go("sign", "Work finished, waiting for signature")}>
                  {done.length < TASKS.length ? `${TASKS.length - done.length} ${TASKS.length - done.length === 1 ? "task" : "tasks"} left` : "Get signature"}
                </button>
              </>
            )}

            {screen === "sign" && (
              <>
                <SignaturePad onSign={(img) => set({ signature: img })} />
                <label className="typed">Or type a name<input type="text" maxLength={40} value={name} autoComplete="off" onChange={(e) => set({ name: e.target.value })} /></label>
                <button type="button" className="btn btn-blue" disabled={!signed} onClick={() => go("report", "Signed. Service report ready")}>Complete ticket</button>
              </>
            )}

            {screen === "report" && (
              <>
                <dl className="fields">
                  <div><dt>Tasks</dt><dd>{done.length} of {TASKS.length} done</dd></div>
                  <div><dt>Spares</dt><dd>{spares ? `${spares} air ${spares === 1 ? "filter" : "filters"}` : "None used"}</dd></div>
                  <div><dt>Signed by</dt><dd>{signature ? <img src={signature} alt="The signature you drew" /> : name}</dd></div>
                </dl>
                <button type="button" className="btn btn-blue" onClick={() => { moved.current = true; setJob(START); }}>Run it again</button>
              </>
            )}
          </div>
        </div>

        <div className="office">
          <div className="office-top">
            <h3>What the office sees</h3>
            <span className="status" data-stage={screen === "report" ? 2 : 0}>{status}</span>
          </div>
          <ol aria-live="polite" aria-relevant="additions">
            {log.map((l, i) => <li key={log.length - i}>{l}</li>)}
          </ol>
          <p>Sample job. Nothing you enter leaves this page.</p>
        </div>
      </div>
    </section>
  );
}
