import { useState } from "react";

const JOBS = [["Split AC, reception", "Clean the filters"], ["Cassette AC, lobby", "Replace the fan motor"], ["Chiller, plant room", "Find the cause of low cooling"]];
const STATUS = ["New", "In progress", "Completed"];
const ACTION = ["Start work", "Complete ticket", "Reopen ticket"];

// The same sample tickets in the office browser and on the engineer's phone.
export default function AnyScreen() {
  const [at, setAt] = useState(0);
  const [stages, setStages] = useState([0, 1, 2]);
  const stage = stages[at];
  return (
    <div className="screens">
      <div className="browser">
        <h3>Office browser</h3>
        <ul>
          {JOBS.map(([machine], i) => (
            <li key={machine}>
              <button type="button" aria-pressed={i === at} onClick={() => setAt(i)}>
                <span>{machine}</span>
                <span className="status" data-stage={stages[i]}>{STATUS[stages[i]]}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="sample">Sample tickets. Choose one, then update it on the phone.</p>
      </div>
      <div className="device">
        <div className="screen">
          <div className="screen-bar"><h3>Engineer’s phone</h3></div>
          <dl className="fields" aria-live="polite">
            <div><dt>Machine</dt><dd>{JOBS[at][0]}</dd></div>
            <div><dt>Task</dt><dd>{JOBS[at][1]}</dd></div>
            <div><dt>Status</dt><dd>{STATUS[stage]}</dd></div>
          </dl>
          <button type="button" className="btn btn-blue" onClick={() => setStages(stages.map((s, i) => (i === at ? (s + 1) % 3 : s)))}>{ACTION[stage]}</button>
        </div>
      </div>
    </div>
  );
}
