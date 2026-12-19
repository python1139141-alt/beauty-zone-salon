"use client";
import Link from "next/link";
import { useState } from "react";
import { salon, whatsappLink } from "@/data/salon";

const links = [
  ["Home", "/"], ["Services", "/services"], ["About", "/about"],
  ["Book Appointment", "/appointment"], ["FAQ", "/faq"], ["Contact", "/contact"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="header-in">
        <Link href="/" className="brand">
          <span className="brand-mark">BZ</span>
          <span>
            <span className="brand-name">{salon.name}</span>
            <br /><span className="brand-tag">{salon.tagline}</span>
          </span>
        </Link>
        <nav className="nav">
          {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          <a className="btn" href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
        </nav>
        <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>
          <svg className="icon icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
        </button>
      </div>
      <nav className={`mobile-nav${open ? " open" : ""}`}>
        {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp Us — {salon.phoneDisplay}</a>
      </nav>
    </header>
  );
}
