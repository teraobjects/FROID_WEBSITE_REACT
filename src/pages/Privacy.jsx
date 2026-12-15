import PageHead from "../components/PageHead";

// The policy text is as supplied by TeraObjects (document dated 9 Dec 2026).
// A section is a title and its blocks: a string is a paragraph, an array is a list.
const SECTIONS = [
  ["1. Information We Collect", [
    "When you register for our webinars, we may collect the following information:",
    ["Full Name", "Email Address", "Mobile Number / WhatsApp Number", "College / Institution / Organization Name", "Educational Qualification / Profession", "Other information voluntarily provided through the registration form."],
  ]],
  ["2. Purpose of Collecting Information", [
    "The information collected will be used for:",
    ["Processing webinar registrations.", "Sharing webinar links, schedules, reminders, and updates.", "Communicating important webinar-related information.", "Providing participation certificates, where applicable.", "Gathering feedback and improving our programmes.", "Sharing information about relevant courses, workshops, internships, and future events, subject to applicable consent requirements."],
  ]],
  ["3. Online Webinar Recording", [
    "The webinar may be recorded for educational, documentation, or promotional purposes.",
    "Participants will be informed before recording begins. If recordings are intended for public distribution or promotional use, appropriate consent will be obtained.",
  ]],
  ["4. Sharing of Information", [
    "TeraObjects India does not sell or rent participants’ personal information to third parties.",
    "Information may be shared with webinar hosting platforms or service providers only when necessary to conduct the webinar or provide related services.",
  ]],
  ["5. Data Security", ["We take reasonable measures to protect participants’ personal information against unauthorized access, misuse, alteration, or disclosure."]],
  ["6. Communication", [
    "Participants may receive emails, SMS messages, or WhatsApp notifications related to webinar registration, reminders, changes, and follow-ups.",
    "Participants may opt out of non-essential promotional communications at any time.",
  ]],
  ["7. Data Retention", ["Personal information will be retained only for as long as necessary to fulfil the purposes mentioned in this policy or to meet applicable legal and administrative requirements."]],
  ["8. Your Rights", ["Participants may request access to, correction of, or deletion of their personal information, subject to applicable legal requirements."]],
  ["9. Children’s Privacy", ["For webinars involving participants below 18 years of age, registration and participation should be completed with the involvement and consent of a parent or legal guardian, wherever required."]],
];

export default function Privacy() {
  return (
    <>
      <PageHead title="Privacy policy" compact>
        <p>TeraObjects India – Online Webinars<br />Effective Date: 9 Dec 2026</p>
      </PageHead>

      <article className="legal">
        <div className="wrap">
          <div className="legal-text">
            <p className="legal-intro">At TeraObjects India, we respect your privacy and are committed to protecting the personal information you share with us when registering for or participating in our online webinars.</p>

            {SECTIONS.map(([title, blocks]) => (
              <section key={title}>
                <h2>{title}</h2>
                {blocks.map((b, i) => (Array.isArray(b)
                  ? <ul key={i}>{b.map((item) => <li key={item}>{item}</li>)}</ul>
                  : <p key={i}>{b}</p>))}
              </section>
            ))}

            <section>
              <h2>10. Contact Us</h2>
              <p>For any questions, concerns, or requests regarding this Privacy Policy, please contact:</p>
              <address>
                <p>TeraObjects India<br />Nilampathinjimugal, Rajagiri Valley Road,<br />Kakkanad, Kochi, Kerala – 682039.</p>
                <p>Phone: <a href="tel:+918089637009">80896 37009</a><br />Email: <a href="mailto:admin@teraobjects.com">admin@teraobjects.com</a></p>
              </address>
            </section>

            <p className="legal-ack">By registering for our webinar, you acknowledge that you have read and understood this Privacy Policy.</p>
          </div>
        </div>
      </article>
    </>
  );
}
