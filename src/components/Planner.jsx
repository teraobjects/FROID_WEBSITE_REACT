import { useState } from "react";

const EVERY = [["Weekly", 7, 0], ["Monthly", 0, 1], ["Quarterly", 0, 3], ["Yearly", 0, 12]];
const MACHINES = ["Air compressor", "Chiller", "Conveyor", "Generator"];
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function dueDates(start, days, months) {
  const [y, m, d] = start.split("-").map(Number);
  return [0, 1, 2, 3].map((i) => {
    if (days) return new Date(y, m - 1, d + i * days);
    const lastDay = new Date(y, m + i * months, 0).getDate(); // keeps 31 Jan + 1 month in February
    return new Date(y, m - 1 + i * months, Math.min(d, lastDay));
  });
}

export default function Planner() {
  const [machine, setMachine] = useState(MACHINES[0]);
  const [every, setEvery] = useState(1);
  const [start, setStart] = useState(() => iso(new Date()));
  const [, days, months] = EVERY[every];
  const dates = /^[12]\d{3}-/.test(start) ? dueDates(start, days, months) : [];

  return (
    <div className="planner">
      <div className="planner-form">
        <label>Machine
          <select value={machine} onChange={(e) => setMachine(e.target.value)}>{MACHINES.map((m) => <option key={m}>{m}</option>)}</select>
        </label>
        <fieldset>
          <legend>Service it</legend>
          <div className="choices">
            {EVERY.map(([label], i) => (
              <label key={label}><input type="radio" name="every" checked={i === every} onChange={() => setEvery(i)} /><span>{label}</span></label>
            ))}
          </div>
        </fieldset>
        <label>First visit<input type="date" value={start} onChange={(e) => setStart(e.target.value)} /></label>
      </div>
      <div className="planner-out" aria-live="polite">
        <h3>{machine}: next four work orders</h3>
        {dates.length ? (
          <ol>{dates.map((d) => <li key={d.getTime()}><span>Preventive maintenance</span><time dateTime={iso(d)}>{d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}</time></li>)}</ol>
        ) : (
          <p>Choose a date for the first visit.</p>
        )}
        <p className="form-note">An example schedule, worked out on this page.</p>
      </div>
    </div>
  );
}
