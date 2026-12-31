import type { Metadata } from "next";
import { PageTitle } from "@/components/Blocks";
import DemoForm from "@/components/DemoForm";
import Icon from "@/components/Icons";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageTitle title="Contact" tagline="Je bent altijd welkom">Een vraag, een idee of gewoon zin om kennis te maken? Laat het ons weten.</PageTitle>
      <div className="wrap split end">
        <div>
          <p className="meta"><Icon name="pin" />Turnhout (adres volgt)</p>
          <p className="meta"><Icon name="mail" />E-mailadres volgt</p>
          <p className="meta"><Icon name="clock" />Openingsuren volgen</p>
        </div>
        <DemoForm submit="Verstuur bericht" fields={[{ name: "naam", label: "Naam" }, { name: "email", label: "E-mail", type: "email" }, { name: "bericht", label: "Bericht", type: "textarea" }]} />
      </div>
    </>
  );
}
