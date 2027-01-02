import { site } from "@/data/site";
import { asset } from "@/lib/asset";

export function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="wrap">
        <h2>Hiring for a network or machine learning role?</h2>
        <p>Email is the quickest way to reach me. I am based in {site.location}.</p>
        <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
        <ul>
          <li><a href={site.linkedin}>LinkedIn</a></li>
          <li><a href={site.github}>GitHub</a></li>
          <li><a href={asset(site.cv)} download>Download CV</a></li>
          <li><a href="#main">Back to top</a></li>
        </ul>
      </div>
    </footer>
  );
}
