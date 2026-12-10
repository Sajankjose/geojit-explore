import { useState } from "react";
import { advanceWelcome, type Employee } from "./store";
import { asset, Label } from "./ui";
export function LeadershipWelcome({
  p,
  onChange,
}: {
  p: Employee;
  onChange: (p: Employee) => void;
}) {
  const first = p.welcomeStep === "chairman";
  const [error, setError] = useState("");
  function next() {
    try {
      const updated = advanceWelcome(p);
      onChange(updated);
      if (updated.welcomeStep === "complete") location.hash = "/module/1";
      window.scrollTo(0, 0);
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>("main")?.focus(),
      );
    } catch {
      setError("Your place could not be saved. Please try again.");
    }
  }
  return (
    <section className="registration">
      <div className="reg-cover">
        <Label>Becoming a Geojitian</Label>
        <h1>
          Welcome,
          <br />
          <em>{p.name.split(/\s+/)[0]}.</em>
        </h1>
        <p>Meet the leadership before you begin your five-day journey.</p>
        <img
          src={asset("art/welcome.webp")}
          alt="Two colleagues greeting each other beside a bicycle"
        />
      </div>
      <article className="regform">
        <Label>Leadership welcome · {first ? "1 of 2" : "2 of 2"}</Label>
        <h2>{first ? "From the Chairman" : "From the Managing Director"}</h2>
        <h3>{first ? "C. J. George" : "Jones George"}</h3>
        <p>
          {first ? "Executive Chairman" : "Managing Director"} · Geojit
          Financial Services Limited
        </p>
        {first ? (
          <p className="read">
            Geojit’s story began in Kochi in 1987. As you start your own journey
            here, consider how you might help an investor feel informed in their
            first conversation with you.
          </p>
        ) : (
          <p className="read">
            In an earlier welcome, C. J. George, then Managing Director,
            encouraged new colleagues to learn from one another and help
            investors access the markets. As you settle in, think of one
            question you would like to ask your team.
          </p>
        )}
        <p className="content-note">
          {first
            ? "Orientation preview. The Chairman’s approved welcome is pending."
            : "Archival context. The current MD’s approved welcome is pending."}
        </p>
        {error && <p role="alert">{error}</p>}
        <button className="primary" onClick={next}>
          {first ? "Continue to the MD welcome" : "Start Day 1"}
        </button>
      </article>
    </section>
  );
}
