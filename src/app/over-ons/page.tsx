import type { Metadata } from "next";
import Image from "next/image";
import { Banner, Features } from "@/components/Blocks";
import Icon from "@/components/Icons";
import { Flourish, Medallion, SideBorder } from "@/components/Ornaments";

export const metadata: Metadata = { title: "Over ons" };

export default function About() {
  return (
    <>
      <section className="about">
        <SideBorder />
        <div className="wrap about-in">
          <div>
            <h1>Over Ons</h1>
            <p className="tagline gold">Onze wortels, onze kracht</p>
            <p className="lead">Het Cultureel Centrum Vaynah Turnhout is een plek waar cultuur, tradities en gemeenschap samenkomen. Wij willen de Vaynah cultuur levend houden en tegelijkertijd bijdragen aan een warme en inclusieve samenleving in Turnhout.</p>
            <a href="#meer" className="btn green">Lees meer over ons <Icon name="arrow" /></a>
          </div>
          <Image src="/images/about.jpg" alt="Twee Vaynah torens op een rots in de bergen" width={1100} height={1132} sizes="(max-width: 800px) 100vw, 42vw" priority />
        </div>
      </section>
      <div className="wrap" id="meer">
        <Features />
        <div className="prose with-mark">
          <Medallion className="mark" />
          <h2><Flourish />Waar we voor staan</h2>
          <p>Voorbeeldtekst. Hier komt het verhaal van het centrum: wie jullie zijn, hoe het begon en wat jullie samen willen bereiken in Turnhout.</p>
        </div>
        <Banner />
      </div>
    </>
  );
}
