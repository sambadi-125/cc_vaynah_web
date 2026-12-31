"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { events } from "@/lib/data";
import { EventCard } from "./Blocks";

const filters = ["Alles", "Cultuur", "Taal", "Gemeenschap"];

export default function Calendar() {
  const router = useRouter();
  const current = useSearchParams().get("categorie") ?? "Alles";
  const pick = (f: string) => router.replace(f === "Alles" ? "/activiteiten" : `/activiteiten?categorie=${f}`, { scroll: false });
  return (
    <>
      <div className="chips" role="group" aria-label="Filter activiteiten">
        {filters.map((f) => <button key={f} aria-pressed={f === current} onClick={() => pick(f)}>{f}</button>)}
      </div>
      <div className="grid3">
        {events.filter((e) => current === "Alles" || e.category === current).map((e) => <EventCard key={e.slug} e={e} />)}
      </div>
    </>
  );
}
