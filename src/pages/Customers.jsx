import { useState } from "react";
import Globe from "../components/Globe";
import CTA from "../components/CTA";
import WebinarPromo from "../components/WebinarPromo";
import usePageTitle from "../components/usePageTitle";

const INDIA = { team: "TeraObjects, Kerala", email: "sales@teraobjects.com", phone: "+91 8089 637 009" };
const SINGAPORE = { team: "One Click Solutions, Singapore", email: "sales@oneclicksolutions.com.sg", phone: "+65 9016 5538" };
const PLACES = [
  { name: "Saudi Arabia", at: [24.7, 46.7], contact: INDIA },
  { name: "India", at: [10.0, 76.3], contact: INDIA },
  { name: "Nepal", at: [27.7, 85.3], contact: INDIA },
  { name: "Singapore", at: [1.35, 103.8], contact: SINGAPORE },
];

export default function Customers() {
  usePageTitle("Customers | Froid");
  const [place, setPlace] = useState(1);
  return (
    <>
      <section className="world">
        <div className="wrap">
          <h1>Trusted by businesses in four countries.</h1>
          <p className="lead">Choose a country to see who to talk to.</p>
        </div>
        <div className="wrap globe-area">
          <div className="globe-side">
            <div role="group" aria-label="Countries" className="countries">
              {PLACES.map((p, i) => (
                <button key={p.name} type="button" aria-pressed={i === place} onClick={() => setPlace(i)}>{p.name}</button>
              ))}
            </div>
            <div className="contact-card" aria-live="polite">
              <h2>{PLACES[place].name}</h2>
              <p>{PLACES[place].contact.team}</p>
              <p><a href={`mailto:${PLACES[place].contact.email}`}>{PLACES[place].contact.email}</a></p>
              <p><a href={`tel:${PLACES[place].contact.phone.replaceAll(" ", "")}`}>{PLACES[place].contact.phone}</a></p>
            </div>
          </div>
          <Globe places={PLACES} active={place} hub={PLACES[1]} />
        </div>
      </section>

      <section className="band">
        <div className="wrap split stand">
          <div>
            <h2>Every engineer. Every ticket. Every customer.</h2>
            <p className="lead">When your customers are spread across cities, Froid lets you run every branch from one place, plan routes and see who is nearest to the next job.</p>
          </div>
          <img src="/media/engineers.webp" alt="Two service engineers with a laptop" width="1197" height="1122" loading="lazy" />
        </div>
      </section>

      <WebinarPromo />

      <CTA ink={4} />
    </>
  );
}
