// Facts for the live webinar, shared by its page and the site-wide notice.
export const WEBINAR = {
  // Company page for now. Swap in the LinkedIn event's own link once it is posted.
  linkedin: "https://in.linkedin.com/company/teraobjects-india",
  day: "Tuesday, 22 December 2026",
  short: "22 December, 4:00 PM IST",
  time: "4:00 PM IST, 30 minutes",
  calendar: "https://calendar.google.com/calendar/render?" + new URLSearchParams({
    action: "TEMPLATE",
    text: "Live webinar: how much is your business silently losing?",
    dates: "20261222T103000Z/20261222T110000Z",
    details: "Hosted by Dr. Hema Kumar, CEO, Tera Objects India.",
  }),
};
export const ended = Date.now() > Date.parse("2026-12-22T16:30:00+05:30");

// Whole calendar days left, counted in India.
const today = Math.floor((Date.now() + 5.5 * 36e5) / 864e5);
const days = Date.UTC(2026, 11, 22) / 864e5 - today;
export const countdown = days > 1 ? `${days} days to go.` : days === 1 ? "It’s tomorrow." : "It’s today.";

// Where the visitor came from, so registrations can be matched to a post or ad.
const params = new URLSearchParams(window.location.search);
export const source = ["utm_source", "utm_campaign"].map((k) => params.get(k)?.trim().slice(0, 60)).filter(Boolean).join(" / ");
