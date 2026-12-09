import { useState } from "react";
import { Link } from "react-router-dom";
import Drips from "../components/Drips";
import ScrollProgress from "../components/ScrollProgress";
import LeakCheck from "../components/LeakCheck";
import { sendForm } from "../sendForm";
import { WEBINAR, ended, source } from "../webinar";

const LEARN = ["Where revenue leaks, and why", "Proven strategies to fix it", "How to boost profitability and revenue", "A live Froid product demo"];
const JOIN = ended ? "Follow us on LinkedIn" : "Register on LinkedIn";

function Register({ engineers }) {
  const [status, setStatus] = useState("idle");
  async function submit(e) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    setStatus("sending");
    setStatus((await sendForm(body)) ? "sent" : "error");
  }
  if (status === "sent") {
    return <div role="status"><h3>{ended ? "We have your details." : "You are on the list."}</h3><p>{ended ? "We will tell you about the next webinar." : "We will send the joining link to your phone."}</p></div>;
  }
  return (
    <form onSubmit={submit}>
      <h3>Not on LinkedIn?</h3>
      <input type="hidden" name="subject" value={ended ? "Next webinar enquiry" : "Webinar Registration - 22 Dec 2026"} />
      {source && <input type="hidden" name="Source" value={source} />}
      {engineers && <input type="hidden" name="Service engineers" value={engineers} />}
      <label>Name<input type="text" name="Name" autoComplete="name" required /></label>
      <label>Mobile number<input type="tel" name="Phone" autoComplete="tel" pattern="[0-9+\s\-]{10,18}" title="A mobile number with at least 10 digits" required /></label>
      {status === "error" && <p className="form-error" role="alert">That didn’t go through. Try again, or call <a href="tel:+918089637009">+91 8089 637 009</a>.</p>}
      <button type="submit" className="btn btn-blue" disabled={status === "sending"}>{status === "sending" ? "Sending…" : ended ? "Send my details" : "Register me"}</button>
      <p className="web-privacy">By registering you acknowledge our <Link to="/privacy">Privacy Policy</Link>.</p>
    </form>
  );
}

export default function Webinar() {
  const [team, setTeam] = useState(null);
  const join = { href: WEBINAR.linkedin, target: "_blank", rel: "noreferrer" };

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-in">
          <Link to="/" className="brand"><img src="/media/teraobjects.svg" alt="Tera Objects home" width="668" height="457" /></Link>
          <a className="btn btn-blue" href="#register">{ended ? "Next webinar" : "Register now"}</a>
        </div>
        <ScrollProgress />
      </header>

      <main id="main" tabIndex={-1} className="webinar">
        <section className="web-hero">
          <div className="wrap web-hero-in">
            <div className="web-copy">
              <h1><span>Your business is making money.</span> But how much is it silently losing?</h1>
              <p className="lead">If your service team runs on WhatsApp groups, paper reports and spreadsheets, money slips out between the job and the bill.</p>
              <div className="web-go">
                <a className="btn btn-navy" {...join}>{JOIN}</a>
                <p>{ended ? "This live webinar has ended." : <><strong>Live webinar, {WEBINAR.day}</strong><br />{WEBINAR.time}</>}</p>
              </div>
            </div>
            <figure className="web-host">
              <img src="/media/hema-kumar.webp" alt="" width="880" height="1289" />
              <figcaption>Hosted by <strong>Dr. Hema Kumar</strong>CEO, Tera Objects India<br />IIMA / IIT / NIT</figcaption>
            </figure>
          </div>
        </section>

        <section className="web-leak">
          <Drips />
          <div className="wrap">
            <h2>Did any of this happen last year?</h2>
            <LeakCheck engineers={team ?? 15} onEngineers={setTeam} />
            <p className="web-note">These are estimates, not an audit. They are based on an Indian service company with 15 engineers and ₹3 to 4.5 crore in yearly service revenue, working on WhatsApp, paper and spreadsheets. Other team sizes are scaled from that.</p>
          </div>
        </section>

        <section className="band" id="register">
          <div className="wrap web-end">
            <div>
              <h2>Find the leaks in 30 minutes.</h2>
              <ul className="web-learn">{LEARN.map((l) => <li key={l}>{l}</li>)}</ul>
              <p>For HVAC, elevator, diesel generator and industrial service companies.</p>
            </div>
            <div className="web-join">
              <p className="web-when">{ended ? "This webinar has ended." : <>{WEBINAR.day}<br />{WEBINAR.time}</>}</p>
              <a className="btn btn-gold" {...join}>{JOIN}</a>
              {!ended && <a className="link link-white" href={WEBINAR.calendar} target="_blank" rel="noreferrer">Add to Google Calendar</a>}
              <div className="web-form"><Register engineers={team} /></div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
