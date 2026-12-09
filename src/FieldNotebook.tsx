import React, { useState } from "react";
import { type Employee } from "./store";
export function FieldNotebook({
  p,
  id,
  heading,
  prompt,
}: {
  p: Employee;
  id: string;
  heading: string;
  prompt: string;
}) {
  const key = "geojit.explorer.v1.note." + p.id + "." + id;
  const [value, setValue] = useState(() => {
    try {
      return localStorage.getItem(key) || "";
    } catch {
      return "";
    }
  });
  const [status, setStatus] = useState("");
  function edit(text: string) {
    setValue(text);
    try {
      if (text) localStorage.setItem(key, text);
      else localStorage.removeItem(key);
      setStatus(text ? "Saved on this browser." : "Note cleared.");
    } catch {
      setStatus("Could not save this note on this browser.");
    }
  }
  return (
    <section className="notebook">
      <small>FIELD NOTEBOOK · OPTIONAL</small>
      <h3>{heading}</h3>
      <label htmlFor={"note-" + id}>{prompt}</label>
      <textarea
        id={"note-" + id}
        rows={3}
        maxLength={800}
        value={value}
        placeholder="Write your reflection…"
        onChange={(e) => edit(e.target.value)}
      />
      <small role="status">
        {status || "Your notes stay with this local profile."}
      </small>
    </section>
  );
}
