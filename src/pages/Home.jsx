import { Link } from "react-router-dom";
import Hero from "../components/Hero";
import TryIt from "../components/TryIt";
import Film from "../components/Film";
import TextReveal from "../components/TextReveal";
import Ticker from "../components/Ticker";
import Clients from "../components/Clients";
import CTA from "../components/CTA";
import WebinarPromo from "../components/WebinarPromo";

const PLACES = [
  ["In the office", "See the whole day before the phone rings.", ["Service tickets by status, engineer and customer", "Live map of engineers and open tickets", "AMC and warranty visits scheduled for you", "Overdue work, payments and parts in one list"]],
  ["On site", "Everything the engineer needs is on the phone.", ["Works offline", "Scan a QR code to create a ticket", "Photos, notes and GPS-stamped addresses", "Work hours, travel hours and spares used"]],
  ["With the customer", "Finish the job while you are still there.", ["Signature captured on the phone", "Detailed PDF service report", "Service and spares quotes", "WhatsApp integration and job ratings"]],
];

export default function Home() {
  return (
    <>
      <Hero />

      <WebinarPromo lead />

      <section className="band">
        <div className="wrap mess">
          <div>
            <TextReveal>A service department can’t run on WhatsApp groups, spreadsheets and paper.</TextReveal>
            <p className="lead">Breakdowns get missed. AMC and warranty dates pass. Nobody knows which spare went where. Froid keeps the record in one place, so the next visit starts where the last one ended.</p>
          </div>
          <img src="/media/paper.webp" alt="A technician holding a thick stack of paper reports" width="475" height="605" loading="lazy" />
        </div>
      </section>

      <TryIt />

      <section className="band">
        <div className="wrap places">
          <div className="places-head">
            <h2>One ticket, three places.</h2>
            <Link to="/solutions" className="btn btn-blue">See all Froid features</Link>
          </div>
          <div>
            {PLACES.map(([where, line, items]) => (
              <div className="place" key={where}>
                <h3>{where}</h3>
                <div>
                  <p>{line}</p>
                  <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band films-band">
        <div className="wrap">
          <h2>Watch Froid at work.</h2>
          <div className="films">
            <Film id="tRRjtDr73FA" title="The complete Froid tour" length="2 min 25 s" poster={(
              <span className="poster">
                <img src="/assets/froid-logo.png" alt="" />
                <span>Every engineer. Every ticket. Every customer.</span>
              </span>
            )} />
            <Film id="jJK7uTJYAzQ" title="Service sells machines" length="1 min 24 s" />
          </div>
        </div>
      </section>

      <Ticker words={["Tickets", "Engineers", "Contracts", "Spares", "Reports"]} />

      <section className="mm-strip">
        <div className="wrap">
          <img src="/media/mainman.webp" alt="MainMan, plant and facility maintenance" width="1080" height="248" loading="lazy" />
          <div>
            <h2>Maintaining your own plant?</h2>
            <p>MainMan is our maintenance app for factories and facilities.</p>
            <Link to="/mainman" className="link">Meet MainMan</Link>
          </div>
        </div>
      </section>

      <div id="about">
      <section className="about">
        <img src="/media/site-team.webp" alt="Two engineers checking a tablet beside outdoor AC units" width="1440" height="720" loading="lazy" />
        <div className="about-copy">
          <h2>Made by TeraObjects in Kerala.</h2>
          <p>We build technology for manufacturing and AI-powered field service apps. The aim is simple: help service and maintenance teams do more of the work and less of the paperwork.</p>
          <p>In Singapore, talk to One Click Solutions.</p>
        </div>
      </section>
      <Clients />
      </div>

      <CTA />
    </>
  );
}
