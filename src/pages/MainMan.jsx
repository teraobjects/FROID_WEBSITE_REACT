import { Link } from "react-router-dom";
import Planner from "../components/Planner";
import Film from "../components/Film";
import CTA from "../components/CTA";
import WebinarPromo from "../components/WebinarPromo";
import usePageTitle from "../components/usePageTitle";

const NEEDS = [
  ["Machine breakdowns", "Every work order has a priority and a due date."],
  ["Periodic maintenance", "Templates you define capture each maintenance task."],
  ["External vendors", "Vendor integration brings outside contractors into the same system."],
  ["Proof of work", "Pictures and videos show what was done."],
  ["A variety of machines", "The system is customised to your equipment, on mobile and web."],
];

export default function MainMan() {
  usePageTitle("MainMan | Plant and facility maintenance app");
  return (
    <>
      <section className="mm-head">
        <div className="wrap">
          <img className="mm-logo" src="/media/mainman.webp" alt="MainMan, plant and facility maintenance" width="1080" height="248" />
          <h1>Maintenance that happens before the breakdown.</h1>
          <p className="lead">MainMan keeps plant and facility maintenance on schedule, with your work orders and vendors in one system.</p>
          <Link to="/demo?product=MainMan" className="btn btn-blue">Schedule a demo</Link>
        </div>
        <img className="mm-photo" src="/media/plant-engineer.webp" alt="Engineer in orange workwear using a tablet inside a plant" width="1800" height="1200" />
      </section>

      <section className="band">
        <div className="wrap">
          <h2>What a maintenance team deals with, and what MainMan does about it.</h2>
          <dl className="index">
            {NEEDS.map(([need, answer]) => (
              <div key={need}><dt>{need}</dt><dd>{answer}</dd></div>
            ))}
          </dl>
        </div>
      </section>

      <section className="band planner-band">
        <div className="wrap">
          <h2>Plan a machine’s maintenance.</h2>
          <p className="lead">Pick a machine and how often it needs attention.</p>
          <Planner />
        </div>
      </section>

      <section className="band band-blue">
        <div className="wrap split">
          <div>
            <h2>Why preventive maintenance pays.</h2>
            <p className="lead">It cuts unplanned work and extends the useful life of your equipment. It is a cost-effective way to schedule routine tasks, and it doesn’t need condition monitoring.</p>
          </div>
          <Film id="EwJys1H28_0" title="MainMan introduction" />
        </div>
      </section>

      <WebinarPromo />

      <CTA ink={3} heading="Put your first machine on a schedule." to="/demo?product=MainMan">Tell us what you maintain and we will show you how it looks in MainMan.</CTA>
    </>
  );
}
