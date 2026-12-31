import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageTitle } from "@/components/Blocks";
import { news } from "@/lib/data";

export const metadata: Metadata = { title: "Nieuws" };

export default function News() {
  return (
    <>
      <PageTitle title="Nieuws" tagline="Verhalen uit onze gemeenschap" />
      <div className="wrap grid3 end">
        {news.map((n) => (
          <Link key={n.slug} href={`/nieuws/${n.slug}`} className="card event">
            <div className="event-img tall"><Image src={n.image} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" /></div>
            <div className="event-body"><small>{n.date}</small><h3>{n.title}</h3><p>{n.excerpt}</p></div>
          </Link>
        ))}
      </div>
    </>
  );
}
