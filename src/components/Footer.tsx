import Link from "next/link";
import { WovenBand } from "./Ornaments";

export default function Footer() {
  return (
    <footer className="footer">
      <WovenBand />
      <div className="wrap footer-in">
        <span>Cultureel Centrum Vaynakh Turnhout</span>
        <nav aria-label="Voettekst">
          <Link href="/activiteiten">Activiteiten</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/word-lid">Word lid</Link>
        </nav>
      </div>
    </footer>
  );
}
