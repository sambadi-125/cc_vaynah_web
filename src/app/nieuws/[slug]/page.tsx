import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { news } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return news.find((n) => n.slug === slug);
};

export const generateStaticParams = () => news.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => ({ title: (await find(params))?.title });

export default async function Article({ params }: Props) {
  const n = await find(params);
  if (!n) notFound();
  return (
    <article className="wrap detail">
      <Link href="/nieuws" className="more">Al het nieuws</Link>
      <div className="detail-img"><Image src={n.image} alt="" fill sizes="100vw" priority /></div>
      <div className="prose">
        <small>{n.date}</small>
        <h1>{n.title}</h1>
        <p className="lead">{n.excerpt}</p>
        <p>Voorbeeldtekst. Hier komt later het volledige artikel.</p>
      </div>
    </article>
  );
}
