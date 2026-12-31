"use client";
import { useState } from "react";

type Field = { name: string; label: string; type?: "text" | "email" | "textarea" };

/** Visual only: nothing is sent or stored. */
export default function DemoForm({ fields, submit }: { fields: Field[]; submit: string }) {
  const [done, setDone] = useState(false);
  if (done)
    return (
      <div className="card form" role="status">
        <h2>Bedankt!</h2>
        <p>Dit is een ontwerpversie. Er is niets verzonden.</p>
        <button className="btn outline" onClick={() => setDone(false)}>Terug naar het formulier</button>
      </div>
    );
  return (
    <form className="card form" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
      {fields.map(({ name, label, type = "text" }) => (
        <label key={name}>{label}
          {type === "textarea" ? <textarea name={name} rows={5} /> : <input name={name} type={type} />}
        </label>
      ))}
      <button className="btn green">{submit}</button>
    </form>
  );
}
