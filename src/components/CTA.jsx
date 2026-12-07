import { Link } from "react-router-dom";

export default function CTA({
  heading = "See Froid run one of your own jobs.",
  children = "Bring a typical service call. We will take it from ticket to signed report with you.",
  to = "/demo",
  ink = 1, // which marbled still sits behind it
}) {
  return (
    <section className={`close close-${ink}`}>
      <div className="wrap">
        <h2>{heading}</h2>
        <p>{children}</p>
        <Link to={to} className="btn btn-gold">Schedule a demo</Link>
      </div>
    </section>
  );
}
