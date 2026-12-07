import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import usePageTitle from "../components/usePageTitle";

const EXPECT = [
  ["A walkthrough of your work", "We tailor the demo to your business and the jobs you handle."],
  ["Live questions and answers", "Ask our product experts anything as we go."],
  ["Help getting started", "Learn what a good setup looks like and how to begin quickly."],
  ["No commitment", "Look around with no pressure or obligation."],
];
const ENDPOINT = "https://api.web3forms.com/submit";

export default function Demo() {
  usePageTitle("Schedule a demo | Froid");
  const [params] = useSearchParams();
  const product = params.get("product") === "MainMan" ? "MainMan" : "Froid";
  const [status, setStatus] = useState("idle");

  async function submit(e) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", headers: { Accept: "application/json" }, body });
      const data = await res.json();
      setStatus(res.ok && data.success ? "sent" : "error");
    } catch {
      setStatus("error");
    }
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
          </div>
        ) : (
          <form className="form" action={ENDPOINT} method="POST" onSubmit={submit}>
            <input type="hidden" name="access_key" value="002ab0c6-8577-43f7-b66f-cf354cb8d35e" />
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
          </form>
        )}

        <dl className="expect">
          {EXPECT.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
