import { useState } from "react";

const TICKETS = [
  ["Installation", "Split AC, meeting room", "Mount the indoor unit", "Warranty"],
  ["Equipment support", "Chiller, plant room", "Find the cause of low cooling", "AMC contract"],
  ["Preventive maintenance", "Split AC, reception", "Clean the filters", "AMC contract"],
  ["Spares replacement", "Cassette AC, lobby", "Replace the fan motor", "Paid service"],
  ["Inspections", "Ducted AC, second floor", "Check electrical connections", "AMC contract"],
  ["Calibration", "Thermostat, server room", "Compare with a reference reading", "Paid service"],
];

// Choosing a kind of job opens a sample ticket of that kind on the phone.
export default function TicketTypes() {
  const [at, setAt] = useState(0);
  const [type, machine, task, terms] = TICKETS[at];
  return (
    <div className="wrap types">
      <div>
        <h2>Every kind of job is a ticket.</h2>
        <ul className="bigs">
          {TICKETS.map(([t], i) => (
            <li key={t}><button type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{t}</button></li>
          ))}
        </ul>
      </div>
      <div className="device device-cut">
        <div className="screen" aria-live="polite">
          <div className="screen-bar"><h3>{type}</h3></div>
          <dl className="fields">
            <div><dt>Machine</dt><dd>{machine}</dd></div>
            <div><dt>Task</dt><dd>{task}</dd></div>
            <div><dt>Terms</dt><dd>{terms}</dd></div>
          </dl>
          <p className="sample">Sample ticket</p>
        </div>
      </div>
    </div>
  );
}
