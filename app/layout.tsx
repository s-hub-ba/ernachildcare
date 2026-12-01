import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { site } from "./site-content";
import "./globals.css";

const display = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const body = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  display: "swap",
});

const title = "Erna Childcare | New York City Nanny Agency";
const description =
  "Erna Childcare connects New York City families with nannies for full-time, part-time, and occasional care.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | " + site.name },
  description,
  openGraph: { type: "website", siteName: site.name, title, description },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={[display.variable, body.variable].join(" ")}>
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
