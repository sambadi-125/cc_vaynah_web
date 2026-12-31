import Image from "next/image";
import Link from "next/link";
import { Banner, EventCard, Features } from "@/components/Blocks";
import Icon from "@/components/Icons";
import { CloverRow, Flourish, HeroRibbon, SideBorder } from "@/components/Ornaments";
import { events } from "@/lib/data";

export default function Home() {
  return (
    <>
      <section className="hero">
        <SideBorder />
        <Image className="hero-photo" src="/images/hero.webp" alt="Stenen Vaynah torens voor een besneeuwde berg" width={1456} height={1632} sizes="(max-width: 800px) 100vw, 50vw" priority />
        <HeroRibbon />
        <div className="hero-text">
          <h1>Cultureel Centrum <br />Vaynah Turnhout</h1>
          <p className="tagline">Onze cultuur. Onze gemeenschap. Samen.</p>
          <p className="lead">Een ontmoetingsplek waar de Vaynah cultuur, tradities en taal centraal staan, in het hart van Turnhout.</p>
          <div className="actions">
            <Link href="/activiteiten" className="btn green"><Icon name="calendar" />Bekijk activiteiten <Icon name="arrow" /></Link>
            <Link href="/over-ons" className="btn outline">Over ons</Link>
          </div>
        </div>
      </section>
      <div className="wrap">
        <Features />
        <CloverRow />
        <div className="section-head">
          <h2><Flourish />Aankomende Evenementen</h2>
          <Link href="/activiteiten#kalender" className="more">Alle evenementen <Icon name="arrow" size={18} /></Link>
        </div>
        <div className="grid3">{events.map((e) => <EventCard key={e.slug} e={e} />)}</div>
        <Banner />
      </div>
    </>
  );
}
