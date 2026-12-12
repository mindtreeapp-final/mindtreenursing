"use client";

import { useEffect, useRef, useState } from "react";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./christmas-popup.css";

// Same fonts as the /christmas page. Not preloaded: they are only needed
// when the pop-up actually shows.
const headingFont = Fraunces({ subsets: ["latin"], variable: "--xmp-head", preload: false });
const bodyFont = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--xmp-body", preload: false });

/* ── Settings ───────────────────────────────────────────── */
const OFFER_PAGE = "/christmas";
const SEEN_KEY = "christmasPopupShown";
const DELAY_MS = 1000;
const ENDS_AT = new Date(2027, 0, 1); // stops showing after 31 December 2026

// sessionStorage can be blocked by browser privacy settings
function alreadySeen() {
  try {
    return Boolean(sessionStorage.getItem(SEEN_KEY));
  } catch {
    return false;
  }
}

function markSeen() {
  try {
    sessionStorage.setItem(SEEN_KEY, "1");
  } catch {}
}

// Christmas offer pop-up: shown once per visit, on whichever page is opened
// first. It lives in the root layout, which stays mounted between pages.
export default function ChristmasPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const dialogRef = useRef(null);

  // moving to another page closes it
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (new Date() >= ENDS_AT || alreadySeen()) return;

    // landed straight on the offer page: they are already seeing it
    if (window.location.pathname === OFFER_PAGE) {
      markSeen();
      return;
    }

    const timer = setTimeout(() => {
      markSeen();
      if (window.location.pathname !== OFFER_PAGE) setOpen(true);
    }, DELAY_MS);

    return () => clearTimeout(timer);
  }, []);

  // showModal() puts it above everything, traps focus and handles Esc
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;

    if (!dialog.open) dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const close = () => setOpen(false);

  return (
    <dialog
      ref={dialogRef}
      className={`xmp ${headingFont.variable} ${bodyFont.variable}`}
      aria-labelledby="xmp-title"
      onClose={close}
      // a click on the dark area around the card lands on the dialog itself
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="xmp__card">
        <button type="button" className="xmp__close" onClick={close} aria-label="Close">
          ✕
        </button>

        <Image
          src="/christmas/christmas.jpeg"
          alt="Santa Claus holding out a gift box"
          fill
          sizes="420px"
          loading="eager"
          className="xmp__image"
        />

        <div className="xmp__text">
          <span className="xmp__eyebrow">Christmas Special · December Batches</span>
          <h2 id="xmp-title" className="xmp__title">
            <span>NZD 800</span>2-Week Intensive OSCE Training in New Zealand
          </h2>
          <Link href={OFFER_PAGE} className="xmp__button" onClick={close}>
            Register Now
          </Link>
        </div>
      </div>
    </dialog>
  );
}
