import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PAGES, SITE } from "../seo";

function setTag(tag, key, value, attr, content) {
  let el = document.head.querySelector(`${tag}[${key}="${value}"]`);
  if (content === null) return el?.remove();
  if (!el) {
    el = document.head.appendChild(document.createElement(tag));
    el.setAttribute(key, value);
  }
  el.setAttribute(attr, content);
}

// Keeps the title and search tags right as the visitor moves between pages.
export default function PageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, "") || "/";
    const page = PAGES[path];
    document.title = page ? page[0] : "Page not found | TeraObjects";
    setTag("meta", "name", "description", "content", page ? page[1] : "");
    setTag("link", "rel", "canonical", "href", page ? SITE + path : null);
    setTag("meta", "name", "robots", "content", page ? null : "noindex");
  }, [pathname]);
  return null;
}
