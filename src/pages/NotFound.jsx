import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";
import usePageTitle from "../components/usePageTitle";

export default function NotFound() {
  usePageTitle("Page not found | Froid");
  return (
    <PageHead title="This page doesn’t exist.">
      <p>The link may be old or mistyped.</p>
      <Link to="/" className="btn btn-gold">Go to the home page</Link>
    </PageHead>
  );
}
