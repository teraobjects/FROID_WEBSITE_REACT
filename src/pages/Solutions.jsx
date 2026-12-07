import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";
import FeatureIndex from "../components/FeatureIndex";
import TicketTypes from "../components/TicketTypes";
import AnyScreen from "../components/AnyScreen";
import StoreBadges from "../components/StoreBadges";
import CTA from "../components/CTA";
import WebinarPromo from "../components/WebinarPromo";
import usePageTitle from "../components/usePageTitle";

const FEATURES = [
  ["Tickets", ["Work orders", "Automatic ticket creation", "QR codes that create a ticket", "Alerts and notifications", "Custom templates and checklists"]],
  ["Engineers", ["Service, work and travel hours", "Live map and route planning", "Offline mode", "Photos and GPS-stamped addresses", "Signature capture"]],
  ["Customers and contracts", ["Up-to-date customer information", "AMC and warranty schedules", "Contract renewals", "Job ratings", "WhatsApp integration"]],
  ["Machines and spares", ["Machine history", "Machine models and parts", "Spares usage tracking", "Service and spares quotes"]],
  ["Management", ["Executive dashboard", "Business intelligence", "Response and resolution times", "Sales pipeline and sales calls", "Detailed PDF reports"]],
];

export default function Solutions() {
  usePageTitle("Froid features | Field service app");
  return (
    <>
      <PageHead title="AI-powered care for every AC you service.">
        <p>Run your entire service organisation from one app, on the web, iOS and Android.</p>
        <div className="row">
          <Link to="/demo" className="btn btn-gold">Schedule a demo</Link>
          <a className="link link-white" href="https://youtu.be/9ZVLgxYIzEg?si=KI7Wr4nXBjOsVUHM" target="_blank" rel="noreferrer">Watch the video brochure</a>
        </div>
      </PageHead>

      <section className="band">
        <div className="wrap split">
          <img className="photo" src="/media/ac-service.webp" alt="Technician opening a wall-mounted AC unit" width="1600" height="1067" />
          <div>
            <h2>Service sells machines.</h2>
            <p className="lead">A customer whose machine keeps running stays longer and is more likely to recommend you. That depends on a service team that keeps track of every ticket, contract date and spare part.</p>
          </div>
        </div>
      </section>

      <section className="band band-gold">
        <TicketTypes />
      </section>

      <section className="band">
        <div className="wrap">
          <h2>What’s in Froid.</h2>
          <FeatureIndex groups={FEATURES} />
        </div>
      </section>

      <section className="band band-blue get">
        <div className="wrap split">
          <div>
            <h2>Same job, any screen.</h2>
            <p className="lead">The office works in the browser. Engineers use the iOS or Android app. Froid can be customised to the way your team works.</p>
            <StoreBadges />
          </div>
          <AnyScreen />
        </div>
      </section>

      <WebinarPromo />

      <CTA ink={2} />
    </>
  );
}
