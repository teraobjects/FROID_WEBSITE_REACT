import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ended } from "../webinar";
import ScrollProgress from "./ScrollProgress";

const LINKS = [
  ["/solutions", "Froid"],
  ["/mainman", "MainMan"],
  ["/customers", "Customers"],
];

export default function Header() {
  const { key } = useLocation();
  const [openAt, setOpenAt] = useState(null);
  const open = openAt === key; // navigating closes the menu

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpenAt(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="topbar">
      <div className="wrap topbar-in">
        <Link to="/" className="brand">
          <img src="/media/teraobjects.svg" alt="TeraObjects home" width="668" height="457" />
        </Link>
        {!ended && <Link to="/webinar" className="btn btn-gold top-live" aria-label="Live webinar"><span>Live webinar</span><span>Webinar</span></Link>}
        <button className="menu-btn" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpenAt(open ? null : key)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="site-nav" className={open ? "nav is-open" : "nav"} aria-label="Main">
          {LINKS.map(([to, label]) => (
            <NavLink key={to} to={to}>{label}</NavLink>
          ))}
          <Link to="/#about">About</Link>
          <Link to={{ hash: "#contact" }}>Contact</Link>
          <Link to="/demo" className="btn btn-blue">Schedule a demo</Link>
        </nav>
      </div>
      <ScrollProgress />
    </header>
  );
}
