import { Link } from "react-router-dom";
import { ended } from "../webinar";
import StoreBadges from "./StoreBadges";

const SOCIAL = [
  ["LinkedIn", "https://www.linkedin.com/company/teraobjects-india/?viewAsMember=true"],
  ["Instagram", "https://www.instagram.com/terarobots_india?igsh=MWtsOXg3aGd4aDNpZQ%3D%3D&utm_source=qr"],
  ["YouTube", "https://www.youtube.com/@TerarobotsIndia"],
];

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="wrap footer-grid">
        <div>
          <img className="footer-logo" src="/media/teraobjects.svg" alt="TeraObjects" width="668" height="457" loading="lazy" />
          <address>
            <p>Nilampathinjamugal, Rajagiri Valley Rd, Kakkanad, Kerala 682039</p>
            <p><a href="mailto:sales@teraobjects.com">sales@teraobjects.com</a></p>
            <p><a href="tel:+918089637009">+91 8089 637 009</a></p>
          </address>
        </div>
        <div>
          <h2>One Click Solutions, Singapore</h2>
          <address>
            <p>57 Genting Lane, #04-00 Gani Building, Singapore 349564</p>
            <p><a href="mailto:sales@oneclicksolutions.com.sg">sales@oneclicksolutions.com.sg</a></p>
            <p><a href="tel:+6590165538">+65 9016 5538</a></p>
          </address>
        </div>
        <div>
          <h2>Products</h2>
          <ul>
            <li><Link to="/solutions">Froid, field service</Link></li>
            <li><Link to="/mainman">MainMan, facility maintenance</Link></li>
            <li><Link to="/demo">Schedule a demo</Link></li>
            {!ended && <li><Link to="/webinar">Live webinar</Link></li>}
          </ul>
        </div>
        <div>
          <h2>Follow us</h2>
          <ul>
            {SOCIAL.map(([name, href]) => (
              <li key={name}><a href={href} target="_blank" rel="noreferrer">{name}</a></li>
            ))}
          </ul>
        </div>
        <StoreBadges />
        <p className="footer-legal"><Link to="/privacy">Privacy policy</Link></p>
      </div>
    </footer>
  );
}
