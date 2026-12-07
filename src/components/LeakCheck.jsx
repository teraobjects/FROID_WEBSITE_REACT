import { useEffect, useRef, useState } from "react";

// Yearly loss in lakh rupees for a 15-engineer company: [what happens, low, high].
// From the revenue leakage research note of 4 December 2026.
const LEAKS = [
  ["A part was fitted but never billed", 6, 10],
  ["We serviced a machine after its AMC or warranty ran out", 5, 9],
  ["A quote or a bill went out late", 3, 6.5],
  ["We forgot to charge for travel or an emergency visit", 2.5, 5],
  ["We paid a travel claim nobody checked", 1.5, 4.5],
];
const TEAM = 15;

const tidy = (n) => (n >= 10 ? Math.round(n) : Math.round(n * 10) / 10);
function rupees(low, high) {
  if (high < 99.5) return `₹${tidy(low)} to ${tidy(high)} lakh`;
  return `₹${tidy(low / 100)} to ${tidy(high / 100)} crore`;
}
const perDay = (lakh) => (Math.round((lakh * 1e5) / 365 / 100) * 100).toLocaleString("en-IN");

// Runs the figure to its new value instead of jumping.
function useRolling(value) {
  const [shown, setShown] = useState(value);
  const from = useRef(value);
  useEffect(() => {
    const start = from.current, t0 = performance.now();
    const time = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 450;
    let raf = requestAnimationFrame(function tick(now) {
      const t = Math.min(1, Math.max(0, (now - t0) / time));
      from.current = start + (value - start) * (1 - (1 - t) ** 4);
      setShown(from.current);
      if (t < 1) raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return shown;
}

export default function LeakCheck({ engineers, onEngineers }) {
  const [off, setOff] = useState([]);
  const scale = engineers / TEAM;
  const on = LEAKS.filter(([name]) => !off.includes(name));
  const low = on.reduce((sum, l) => sum + l[1], 0) * scale;
  const high = on.reduce((sum, l) => sum + l[2], 0) * scale;
  const rollLow = useRolling(low), rollHigh = useRolling(high);

  return (
    <div className="leak">
      <div>
        <label className="leak-team">
          <span>Service engineers on your team</span>
          <output>{engineers}</output>
          <input type="range" min="5" max="50" value={engineers} style={{ "--at": `${((engineers - 5) / 45) * 100}%` }} onChange={(e) => onEngineers(Number(e.target.value))} />
        </label>
        <fieldset>
          <legend>Untick anything that never happens in your company.</legend>
          {LEAKS.map(([name, a, b]) => (
            <label key={name} className="leak-row">
              <input type="checkbox" checked={!off.includes(name)} onChange={(e) => setOff(e.target.checked ? off.filter((n) => n !== name) : [...off, name])} />
              <span>{name}</span>
              <b>{rupees(a * scale, b * scale)}</b>
            </label>
          ))}
        </fieldset>
      </div>
      <div className="leak-total">
        <p>You could be losing</p>
        <p className="leak-sum" aria-hidden="true">{on.length ? rupees(rollLow, rollHigh) : "₹0"}</p>
        <p aria-hidden="true">{on.length ? <>every year. That is ₹{perDay(low)} to ₹{perDay(high)} <strong>every single day.</strong></> : "Either every leak is closed, or nobody is checking."}</p>
        <p className="sr" role="status">{on.length ? `${rupees(low, high)} every year` : "Nothing"}</p>
      </div>
    </div>
  );
}
