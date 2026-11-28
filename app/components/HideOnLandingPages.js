"use client";

import { usePathname } from "next/navigation";

// Landing pages that show without the site's nav and footer.
const LANDING_PAGES = ["/christmas"];

export default function HideOnLandingPages({ children }) {
  const pathname = usePathname();
  return LANDING_PAGES.includes(pathname) ? null : children;
}
