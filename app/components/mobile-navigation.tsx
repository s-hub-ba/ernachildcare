"use client";

import Link from "next/link";
import { type KeyboardEvent, useRef } from "react";
import { findNannyHref, mainNavigation } from "../site-content";

export function MobileNavigation() {
  const menu = useRef<HTMLDetailsElement>(null);
  const toggle = useRef<HTMLElement>(null);

  function closeMenu() {
    if (menu.current) {
      menu.current.open = false;
    }
  }

  function handleEscape(event: KeyboardEvent<HTMLDetailsElement>) {
    if (event.key === "Escape" && menu.current?.open) {
      event.preventDefault();
      closeMenu();
      toggle.current?.focus();
    }
  }

  return (
    <details className="mobile-menu" ref={menu} onKeyDown={handleEscape}>
      <summary ref={toggle}>
        Menu <span className="menu-icon" aria-hidden="true" />
      </summary>
      <nav aria-label="Main navigation">
        {mainNavigation.map(({ label, href }) => (
          <Link href={href} key={label} onClick={closeMenu}>{label}</Link>
        ))}
        <Link className="button button-primary" href={findNannyHref} onClick={closeMenu}>
          Find a Nanny <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </details>
  );
}
