import { useState } from "react";
import ContactFormBasic from "../sections/ContactFormBasic";
import ContactFormRHF from "../sections/ContactFormRHF";

export default function Contacts() {
  const [mode, setMode] = useState("basic"); // basic | rhf

  return (
    <div className="container">
      <h1>Контакти</h1>

      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem" }}>
        <button type="button" onClick={() => setMode("basic")} disabled={mode === "basic"}>
          React FormData
        </button>

        <button type="button" onClick={() => setMode("rhf")} disabled={mode === "rhf"}>
          RHF JSON
        </button>
      </div>

      {mode === "basic" ? <ContactFormBasic /> : <ContactFormRHF />}
    </div>
  );
}
