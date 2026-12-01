import Link from "next/link";
import { mainNavigation, site } from "../site-content";
import { BrandLink } from "./brand-link";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-layout">
          <div className="footer-brand">
            <BrandLink />
            <p>{site.tagline}</p>
          </div>
          <nav aria-label="Footer navigation">
            {mainNavigation.map(({ label, href }) => (
              <Link href={href} key={label}>{label}</Link>
            ))}
          </nav>
          <address>
            <a href={site.phone.href}>{site.phone.label}</a>
            <a href={"mailto:" + site.email.general}>{site.email.general}</a>
            <a href={"mailto:" + site.email.careers}>{site.email.careers}</a>
          </address>
        </div>
        <p className="footer-legal">© {new Date().getFullYear()} {site.company}</p>
      </div>
    </footer>
  );
}
