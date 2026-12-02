"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Public pages keep the portfolio shell. Routes under /prototypes are
 * standalone usability prototypes, so the nav, era switcher, pixel cursor,
 * guide, and footer stay off them. Every other route renders the same shell
 * as before.
 */
export default function ChromeGate({
  navbar,
  rail,
  eraSwitch,
  cursor,
  guide,
  footer,
  children,
}: {
  navbar: ReactNode;
  rail: ReactNode;
  eraSwitch: ReactNode;
  cursor: ReactNode;
  guide: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname() ?? "";
  if (pathname.startsWith("/prototypes")) {
    return (
      <main id="main" className="relative z-10 min-h-screen flex-grow">
        {children}
      </main>
    );
  }

  return (
    <>
      {navbar}
      {rail}
      {eraSwitch}
      {cursor}
      {guide}
      <main id="main" className="relative z-10 flex-grow pt-96 md:pt-128">
        {children}
      </main>
      {footer}
    </>
  );
}
