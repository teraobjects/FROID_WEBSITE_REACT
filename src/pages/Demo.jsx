import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ACCESS_KEY, ENDPOINT, sendForm } from "../sendForm";
import { WEBINAR, ended } from "../webinar";
import BorderBeam from "../components/BorderBeam";
import Spot from "../components/Spot";

const EXPECT = [
  ["A walkthrough of your work", "We tailor the demo to your business and the jobs you handle."],
  ["Live questions and answers", "Ask our product experts anything as we go."],
  ["Help getting started", "Learn what a good setup looks like and how to begin quickly."],
  ["No commitment", "Look around with no pressure or obligation."],
];

export default function Demo() {
  const [params] = useSearchParams();
  const product = params.get("product") === "MainMan" ? "MainMan" : "Froid";
  const [status, setStatus] = useState("idle");

  async function submit(e) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    setStatus("sending");
    setStatus((await sendForm(body)) ? "sent" : "error");
  }

  return (
    <section className="demo">
      <div className="wrap demo-in">
        <div className="demo-intro">
          <h1>Schedule a demo</h1>
          <p className="lead">Tell us a little about your team and we will get in touch to set a time.</p>
        </div>

        {status === "sent" ? (
          <div className="form" role="status">
            <h2>Request sent.</h2>
            <p>Thank you. We will contact you to arrange your {product} demo.</p>
            {!ended && (
              <>
                <p>Until then, find out how much your business is silently losing. Join our live webinar on {WEBINAR.short}.</p>
                <Link className="btn btn-gold" to="/webinar">Join the live webinar</Link>
              </>
            )}
          </div>
        ) : (
          <Spot as="form" className="form" action={ENDPOINT} method="POST" onSubmit={submit}>
            <BorderBeam />
            <input type="hidden" name="access_key" value={ACCESS_KEY} />
            <input type="hidden" name="subject" value={`New Demo Request - ${product}`} />
            <p className="form-note">All fields are required unless marked optional.</p>
            <label>Name<input type="text" name="First Name" autoComplete="name" required /></label>
            <label>Work email<input type="email" name="Email" autoComplete="email" required /></label>
            <label>Phone number<input type="tel" name="Phone" autoComplete="tel" required /></label>
            <label>Company (optional)<input type="text" name="Company" autoComplete="organization" /></label>
            <label>What do you need? (optional)<textarea name="Message" rows="4" /></label>
            {status === "error" && (
              <p className="form-error" role="alert">Your request wasn’t sent. Check your connection and try again, or email <a href="mailto:sales@teraobjects.com">sales@teraobjects.com</a>.</p>
            )}
            <button type="submit" className="btn btn-blue" disabled={status === "sending"}>{status === "sending" ? "Sending…" : `Request ${product} demo`}</button>
          </Spot>
        )}

        <dl className="expect">
          {EXPECT.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
