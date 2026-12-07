import { useState } from "react";

export default function FeatureIndex({ groups }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const shown = groups
    .map(([group, items]) => [group, group.toLowerCase().includes(q) ? items : items.filter((i) => i.toLowerCase().includes(q))])
    .filter(([, items]) => items.length);
  const count = shown.reduce((n, [, items]) => n + items.length, 0);

  return (
    <>
      <div className="finder">
        <label>Find a feature<input type="search" value={query} placeholder="Try “spares” or “offline”" onChange={(e) => setQuery(e.target.value)} /></label>
        <p role="status">{q ? `${count} ${count === 1 ? "match" : "matches"}` : `${count} features`}</p>
      </div>
      {shown.length ? (
        <dl className="index">
          {shown.map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="lead none">Nothing listed under “{query.trim()}”. Froid is customisable, so <a href="mailto:sales@teraobjects.com">ask us about it</a>.</p>
      )}
    </>
  );
}
