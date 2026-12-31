"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Icon from "./Icons";

const nav = [
  ["/", "Home"],
  ["/over-ons", "Over ons"],
  ["/activiteiten", "Activiteiten"],
  ["/nieuws", "Nieuws"],
  ["/contact", "Contact"],
] as const;

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  return (
    <header className="header">
      <div className="header-in">
        <Link href="/" className="brand" aria-label="Cultureel Centrum Vaynah Turnhout, home" onClick={() => setOpen(false)}>
          <Image src="/images/logo.png" alt="" width={440} height={408} priority />
          <span><small>Cultureel Centrum</small><b>Vaynah</b><small className="town">Turnhout</small></span>
        </Link>
        <button className="burger" aria-expanded={open} aria-controls="nav" aria-label={open ? "Menu sluiten" : "Menu openen"} onClick={() => setOpen(!open)}>
          <Icon name={open ? "close" : "menu"} size={28} />
        </button>
        <nav id="nav" className={open ? "open" : ""} aria-label="Hoofdmenu">
          {nav.map(([href, label]) => (
            <Link key={href} href={href} aria-current={active(href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/word-lid" className="btn green" onClick={() => setOpen(false)}><Icon name="people" />Word lid</Link>
        </nav>
      </div>
    </header>
  );
}
