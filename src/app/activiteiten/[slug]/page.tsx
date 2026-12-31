import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DemoForm from "@/components/DemoForm";
import Icon from "@/components/Icons";
import { events } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return events.find((e) => e.slug === slug);
};

export const generateStaticParams = () => events.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => ({ title: (await find(params))?.title });

export default async function EventPage({ params }: Props) {
  const e = await find(params);
  if (!e) notFound();
  return (
    <div className="wrap detail">
      <Link href="/activiteiten" className="more">Alle activiteiten</Link>
      <div className="detail-img"><Image src={e.image} alt="" fill sizes="100vw" priority /><span className="date"><b>{e.day}</b>{e.month}</span></div>
      <div className="split">
        <div>
          <h1>{e.title}</h1>
          <p className="meta"><Icon name="pin" />{e.place}</p>
          <p className="meta"><Icon name="clock" />{e.time}</p>
          <p className="lead">{e.intro}</p>
        </div>
        <DemoForm submit="Inschrijven" fields={[{ name: "naam", label: "Naam" }, { name: "email", label: "E-mail", type: "email" }]} />
      </div>
    </div>
  );
}
