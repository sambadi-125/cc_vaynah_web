// Placeholder content for the design phase. Replace with a real source later.
export type Category = "Cultuur" | "Taal" | "Gemeenschap";

export type EventItem = {
  slug: string;
  day: string;
  month: string;
  title: string;
  place: string;
  time: string;
  category: Category;
  image: string;
  intro: string;
};

export const events: EventItem[] = [
  { slug: "vaynah-culturele-avond", day: "15", month: "FEB", title: "Vaynah Culturele Avond", place: "CC De Djoelen, Turnhout", time: "19:00 – 22:00", category: "Cultuur", image: "/images/evening-threads.jpg", intro: "Een avond vol dans, muziek en ontmoeting. Maak kennis met de Vaynah tradities en geniet samen van optredens in klederdracht." },
  { slug: "taalworkshop-chechens", day: "22", month: "MRT", title: "Taalworkshop Chechens", place: "Cultureel Centrum Vaynah", time: "14:00 – 16:00", category: "Taal", image: "/images/ev2.jpg", intro: "Leer de basis van de Tsjetsjeense taal in een kleine groep. Voor beginners van alle leeftijden, voorkennis is niet nodig." },
  { slug: "traditionele-keuken", day: "05", month: "APR", title: "Traditionele Keuken", place: "CC De Djoelen, Turnhout", time: "18:00 – 21:00", category: "Gemeenschap", image: "/images/ev3.jpg", intro: "Samen koken en samen aan tafel. Ontdek de smaken van de Kaukasus en de verhalen achter elk gerecht." },
];

export type NewsItem = { slug: string; date: string; title: string; excerpt: string; image: string };

export const news: NewsItem[] = [
  { slug: "nieuw-seizoen", date: "Voorbeeldbericht", title: "Een nieuw seizoen vol ontmoetingen", excerpt: "Dans, taal en keuken: een blik op wat we de komende maanden samen gaan beleven.", image: "/images/dance-threads.jpg" },
  { slug: "torens-van-de-kaukasus", date: "Voorbeeldbericht", title: "Het verhaal achter de torens", excerpt: "De stenen torens zijn het bekendste symbool van de Vaynah cultuur. Wat vertellen ze ons?", image: "/images/about.jpg" },
  { slug: "taal-doorgeven", date: "Voorbeeldbericht", title: "Taal doorgeven aan de volgende generatie", excerpt: "Waarom de moedertaal thuis en in de klas zo belangrijk blijft.", image: "/images/ev2.jpg" },
];
