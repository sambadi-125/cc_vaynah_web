import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Calendar from "@/components/Calendar";
import Icon, { type IconName } from "@/components/Icons";
import { Flourish } from "@/components/Ornaments";

export const metadata: Metadata = { title: "Activiteiten" };

const links: [IconName, string, string, string][] = [
  ["calendar", "Evenementen", "Bekijk onze kalender", "#kalender"],
  ["book", "Taal & Cultuur", "Leer meer over onze tradities", "/over-ons"],
  ["people", "Lid worden", "Sluit je aan bij onze gemeenschap", "/word-lid"],
];

export default function Activities() {
  return (
    <>
      <section className="act-hero">
        <Image src="/images/dance-threads.jpg" alt="Abstracte weergave van traditionele dans: wervelende jurken in groen, crème en rood" width={1720} height={1016} sizes="(max-width: 800px) 100vw, 64vw" priority />
        <div className="wrap">
          <Flourish />
          <h1>Activiteiten</h1>
          <p className="tagline">Ontmoeten, leren en vieren</p>
          <p className="lead">Van culturele avonden tot educatieve workshops — bij Vaynah is er voor iedereen iets te beleven.</p>
          <a href="#kalender" className="btn cream">Bekijk alle activiteiten <Icon name="arrow" /></a>
        </div>
      </section>
      <div className="wrap">
        <div className="grid3 quick">
          {links.map(([icon, title, text, href]) => (
            <Link key={title} href={href} className="card"><Icon name={icon} size={36} /><h3>{title}</h3><p>{text}</p></Link>
          ))}
        </div>
        <div className="section-head" id="kalender"><h2><Flourish />Kalender</h2></div>
        <Suspense><Calendar /></Suspense>
      </div>
    </>
  );
}
