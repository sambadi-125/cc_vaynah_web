import Image from "next/image";
import Link from "next/link";
import type { EventItem } from "@/lib/data";
import Icon, { type IconName } from "./Icons";
import { Drape, Flourish, HornEmblem, Medallion, SideBorder } from "./Ornaments";

export function EventCard({ e }: { e: EventItem }) {
  return (
    <Link href={`/activiteiten/${e.slug}`} className="card event">
      <div className="event-img">
        <Image src={e.image} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" />
        <span className="date"><b>{e.day}</b>{e.month}</span>
      </div>
      <div className="event-body">
        <h3>{e.title}</h3>
        <p><Icon name="pin" />{e.place}</p>
        <p><Icon name="clock" />{e.time}</p>
      </div>
    </Link>
  );
}

const features: [IconName, string, string, string][] = [
  ["people", "Gemeenschap", "& Verbinding", "/word-lid"],
  ["building", "Cultuur &", "Tradities", "/over-ons"],
  ["book", "Taal & Educatie", "", "/activiteiten?categorie=Taal#kalender"],
  ["calendar", "Evenementen", "", "/activiteiten#kalender"],
];

export function Features() {
  return (
    <div className="features">
      {features.map(([icon, a, b, href]) => (
        <Link key={a} href={href}>
          <span className="disc"><Icon name={icon} size={38} /></span>
          <span>{a}{b && <><br />{b}</>}</span>
        </Link>
      ))}
    </div>
  );
}

export function Banner() {
  return (
    <section className="banner">
      <Image className="banner-art" src="/images/hero.webp" alt="" width={1456} height={1632} />
      <Drape />
      <HornEmblem />
      <div>
        <h2>Samen bouwen we aan een sterke en verbonden gemeenschap.</h2>
        <p>Welkom bij Cultureel Centrum Vaynah Turnhout.</p>
      </div>
      <Link href="/contact" className="btn cream">Neem contact op <Icon name="arrow" /></Link>
    </section>
  );
}

export function PageTitle({ title, tagline, children }: { title: string; tagline: string; children?: React.ReactNode }) {
  return (
    <section className="page-title">
      <SideBorder />
      <Medallion className="mark" />
      <div className="wrap">
        <Flourish />
        <h1>{title}</h1>
        <p className="tagline">{tagline}</p>
        {children && <p className="lead">{children}</p>}
      </div>
    </section>
  );
}
