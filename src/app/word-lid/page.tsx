import type { Metadata } from "next";
import { PageTitle } from "@/components/Blocks";
import DemoForm from "@/components/DemoForm";
import Icon from "@/components/Icons";

export const metadata: Metadata = { title: "Word lid" };

export default function Join() {
  return (
    <>
      <PageTitle title="Word lid" tagline="Sluit je aan bij onze gemeenschap">Als lid help je mee om de Vaynakh cultuur levend te houden in Turnhout.</PageTitle>
      <div className="wrap split end">
        <div>
          <p className="meta"><Icon name="calendar" />Blijf op de hoogte van activiteiten</p>
          <p className="meta"><Icon name="book" />Doe mee aan taal- en cultuurworkshops</p>
          <p className="meta"><Icon name="people" />Leer andere leden kennen</p>
        </div>
        <DemoForm submit="Word lid" fields={[{ name: "voornaam", label: "Voornaam" }, { name: "naam", label: "Naam" }, { name: "email", label: "E-mail", type: "email" }]} />
      </div>
    </>
  );
}
