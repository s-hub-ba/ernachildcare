import Link from "next/link";
import { findNannyHref, mainNavigation } from "../site-content";
import { BrandLink } from "./brand-link";
import { MobileNavigation } from "./mobile-navigation";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-layout">
        <BrandLink />
        <nav className="desktop-nav" aria-label="Main navigation">
          {mainNavigation.map(({ label, href }) => (
            <Link href={href} key={label}>{label}</Link>
          ))}
        </nav>
        <Link className="button button-primary header-cta" href={findNannyHref}>
          Find a Nanny <span aria-hidden="true">→</span>
        </Link>
        <MobileNavigation />
      </div>
    </header>
  );
}
