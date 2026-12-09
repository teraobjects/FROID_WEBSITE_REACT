import { useEffect } from "react";
import { BrowserRouter, Link, Outlet, Routes, Route, useLocation } from "react-router-dom";
import PageMeta from "./components/PageMeta";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Solutions from "./pages/Solutions";
import MainMan from "./pages/MainMan";
import Customers from "./pages/Customers";
import Demo from "./pages/Demo";
import Privacy from "./pages/Privacy";
import Webinar from "./pages/Webinar";
import NotFound from "./pages/NotFound";
import { WEBINAR, ended } from "./webinar";

function ScrollManager() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key]);
  return null;
}

function Site() {
  return (
    <>
      {!ended && (
        <Link className="notice" to="/webinar"><strong>Live webinar, {WEBINAR.short}.</strong> <span>How much is your business silently losing?</span></Link>
      )}
      <Header />
      <main id="main" tabIndex={-1}><Outlet /></main>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <PageMeta />
      <a className="skip" href="#main">Skip to content</a>
      <Routes>
        <Route path="/webinar" element={<Webinar />} />
        <Route element={<Site />}>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/mainman" element={<MainMan />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
