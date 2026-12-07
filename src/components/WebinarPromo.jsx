import { Link } from "react-router-dom";
import { WEBINAR, countdown, ended } from "../webinar";
import Drips from "./Drips";

// Advertises the live webinar until it ends. `lead` is the large home page version.
export default function WebinarPromo({ lead = false }) {
  if (ended) return null;
  return (
    <section className={lead ? "promo promo-lead" : "promo"}>
      <div className="wrap promo-in">
        <div className="promo-copy">
          {lead ? (
            <>
              <h2>A 15-engineer service company can lose <span>₹18 to 35 lakh</span> a year without noticing.</h2>
              <p className="lead">That is our estimate for a team run on WhatsApp, paper and spreadsheets. Find your own leaks in a 30-minute live webinar with Dr. Hema Kumar, CEO, Tera Objects India.</p>
            </>
          ) : <h2>How much is your business silently losing?</h2>}
          <div className="web-go">
            <Link className="btn btn-navy" to="/webinar">Join the live webinar</Link>
            <p><strong>{WEBINAR.day}</strong><br />{WEBINAR.time}. {countdown}</p>
          </div>
        </div>
        <img src="/media/hema-kumar.webp" alt="Dr. Hema Kumar, webinar host" width="880" height="1289" loading="lazy" />
      </div>
      {lead && <Drips />}
    </section>
  );
}
