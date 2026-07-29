"use client";
import Link from "next/link";
import { useState } from "react";
const links = [
  ["Home", "/"],
  ["Tobacco Sticks", "/tobacco-sticks"],
  ["Herbal Sticks", "/herbal-sticks"],
  ["Devices", "/devices"],
  ["Custom Branding", "/custom-branding"],
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="shell nav-inner">
        <Link href="/">
          <div className="brand-mark">KOKEN</div>
          <div className="brand-sub">International FZ LLC</div>
        </Link>
        <nav className="nav-links">
          {links.map(([l, h]) => (
            <Link href={h} key={h}>
              {l}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="btn" href="https://wa.me/971565053048">
            WhatsApp
          </a>
          <Link className="btn primary" href="/contact#quote">
            Quote
          </Link>
        </div>
        <button
          className="burger"
          onClick={() => setOpen(!open)}
          aria-label="Open menu"
        >
          ☰
        </button>
      </div>
      {open && (
        <div className="shell mobile-menu">
          {links.map(([l, h]) => (
            <Link href={h} key={h} onClick={() => setOpen(false)}>
              {l}
            </Link>
          ))}
          <a href="https://wa.me/971565053048">WhatsApp</a>
        </div>
      )}
    </header>
  );
}
