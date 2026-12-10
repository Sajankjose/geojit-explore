import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { journey, type Module } from "./curriculum";
import {
  moduleXP,
  current,
  logout,
  available,
  finished,
  type Employee,
} from "./store";
import { LeadershipWelcome } from "./LeadershipWelcome";
import { Registration } from "./Registration";
import { ModulePage, Lesson, lockReason } from "./Learning";
import { asset, art, badge, Icon, Label, Link } from "./ui";
import "./style.css";
const mods = journey.modules;
function route() {
  return location.hash.replace(/^#\/?/, "") || "home";
}
function Cards({ p }: { p: Employee | null }) {
  return (
    <div className="cards">
      {mods.map((m) => (
        <Link key={m.id} to={"module/" + m.day} style="card">
          <div className="cardart">
            <img src={art(m)} alt="" />
            <span>DAY 0{m.day}</span>
          </div>
          <div className="cardbody">
            <h3>{m.title}</h3>
            <div className="cardmeta">
              <span>
                <Icon name="book" size={15} />
                {m.units.length} units
              </span>
              <span>
                <Icon name="bolt" size={15} />
                {m.xp} XP
              </span>
            </div>
            {p && (
              <small>
                {finished(p, m)
                  ? "Completed"
                  : available(p, m)
                    ? "Available now"
                    : lockReason(p, m)}
              </small>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
function Stats() {
  return (
    <div className="stats">
      {[
        ["trail", "5", "days"],
        ["book", "26", "learning units"],
        ["bolt", "1,000", "XP"],
        ["award", "5", "badges"],
      ].map(([icon, n, unit]) => (
        <div key={icon}>
          <i>
            <Icon name={icon} size={22} />
          </i>
          <span>
            <b>{n}</b> {unit}
          </span>
        </div>
      ))}
    </div>
  );
}
function Home({ p }: { p: Employee | null }) {
  const active = (p && mods.find((m) => !finished(p, m))) || mods[0];
  return (
    <>
      <section className="hero">
        <div className="hero-copy">
          <Label>
            <i /> Employee learning journey
          </Label>
          {p ? (
            <>
              <h1>
                Welcome,
                <br />
                <em>{p.name.split(/\s+/)[0]}.</em>
              </h1>
              <p>
                Your next stop on <strong>Becoming a Geojitian</strong> is Day{" "}
                {active.day}, {active.title.toLowerCase()}.
              </p>
            </>
          ) : (
            <>
              <h1>
                Becoming a<br />
                <em>Geojitian.</em>
              </h1>
              <p>
                Discover the people, purpose and possibilities
                <br className="wide" /> that shape your first five days at
                Geojit.
              </p>
            </>
          )}
          <div className="actions">
            <Link style="primary" to={p ? "module/" + active.day : "register"}>
              <Icon name="compass" />
              {p ? "Continue my journey" : "Start my journey"}
            </Link>
            <Link style="quiet" to={p ? "profile" : "return"}>
              {p ? "My progress" : "Returning employee"}
              <Icon name="right" size={14} />
            </Link>
          </div>
        </div>
        <img
          className="heroart"
          src={asset("art/welcome.webp")}
          alt="Two colleagues greeting each other beside a bicycle"
        />
      </section>
      <Stats />
      <section className="trailsection">
        <Label>
          <i /> Your learning path
        </Label>
        <div className="sectionhead">
          <h2>The five-day trail</h2>
          <Link to="journey">
            Journey overview <Icon name="right" size={15} />
          </Link>
        </div>
        <Cards p={p} />
      </section>
    </>
  );
}
function JourneyPage({ p }: { p: Employee | null }) {
  return (
    <>
      <Label>
        <i /> Learning journey
      </Label>
      <h1 className="pageheading">{journey.title}</h1>
      <p className="intro">
        Explore each day’s outline. Learning opens one day at a time as you
        complete the preceding module.
      </p>
      <Stats />
      <div className="journeyrows">
        {mods.map((m) => (
          <Link key={m.id} style="journeyrow" to={"module/" + m.day}>
            <img src={art(m)} alt="" />
            <div>
              <Label>
                Day 0{m.day} · {m.units.length} units
              </Label>
              <h3>{m.title}</h3>
              <p>{m.description}</p>
            </div>
            <strong>{m.xp} XP</strong>
            <Icon name="right" />
          </Link>
        ))}
      </div>
    </>
  );
}
function Profile({ p, signout }: { p: Employee; signout: () => void }) {
  const earned = mods.filter((m) => finished(p, m));
  return (
    <>
      <Label>
        <i /> Employee profile
      </Label>
      <h1 className="pageheading">{p.name}</h1>
      <p className="intro">
        {p.department} · {p.location}
      </p>
      <div className="panel">
        <Label>Journey progress</Label>
        <h2>{p.done.length} of 26 units complete</h2>
        <progress max={26} value={p.done.length} />
        <p>
          {mods.reduce((n, m) => n + moduleXP(p, m), 0)} XP earned ·{" "}
          {earned.length} of 5 badges
        </p>
      </div>
      <h2 className="spacetop">Your badges</h2>
      <div className="badgegrid">
        {mods.map((m) => (
          <Link to={"module/" + m.day} key={m.id}>
            <img src={badge(m)} alt="" />
            <b>{m.achievement.title}</b>
            <small>
              {finished(p, m) ? "Earned" : "Day " + m.day + " · To earn"}
            </small>
          </Link>
        ))}
      </div>
      <p>
        <button className="secondary" onClick={signout}>
          Leave this profile
        </button>
      </p>
    </>
  );
}
function App() {
  const [path, setPath] = useState(route);
  const [p, setP] = useState<Employee | null>(() => {
    try {
      return current();
    } catch {
      return null;
    }
  });
  const [page, day, unit] = path.split("/");
  useEffect(() => {
    function nav() {
      setPath(route());
      window.scrollTo(0, 0);
      requestAnimationFrame(() =>
        document.querySelector<HTMLElement>("main")?.focus(),
      );
    }
    function sync() {
      try {
        setP(current());
      } catch {
        setP(null);
      }
    }
    window.addEventListener("hashchange", nav);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("hashchange", nav);
      window.removeEventListener("storage", sync);
    };
  }, []);
  const access = (person: Employee) => {
    setP(person);
    location.hash = "/home";
  };
  const m = mods.find((x) => x.day === Number(day));
  let view: React.ReactNode;
  if (p && (p.welcomeStep === "chairman" || p.welcomeStep === "md"))
    view = <LeadershipWelcome p={p} onChange={setP} />;
  else if (
    page === "register" ||
    page === "return" ||
    (page === "profile" && !p)
  )
    view = (
      <Registration
        key={page}
        returning={page !== "register"}
        onAccess={access}
      />
    );
  else if (page === "journey") view = <JourneyPage p={p} />;
  else if (page === "module" && m) view = <ModulePage m={m} p={p} />;
  else if (page === "unit" && m)
    view = p ? (
      <Lesson key={path} m={m} i={Number(unit) - 1} p={p} onChange={setP} />
    ) : (
      <ModulePage m={m} p={null} />
    );
  else if (page === "profile" && p)
    view = (
      <Profile
        p={p}
        signout={() => {
          logout();
          setP(null);
          location.hash = "/home";
        }}
      />
    );
  else view = <Home p={p} />;
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector<HTMLElement>("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <header>
        <div className="bar">
          <Link style="brand" to="home">
            <img src={asset("geojit.webp")} alt="Geojit" />
            <span>Explorer</span>
          </Link>
          <nav aria-label="Main navigation">
            <Link to="home" style={page === "home" ? "active" : ""}>
              Home
            </Link>
            <Link
              to="journey"
              style={
                ["journey", "module", "unit"].includes(page) ? "active" : ""
              }
            >
              Learning journey
            </Link>
          </nav>
          <Link to={p ? "profile" : "return"} style="account">
            <Icon name="user" size={17} />
            {p ? "My profile" : "Employee access"}
          </Link>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        {view}
      </main>
      <footer>
        <span>Geojit Explorer</span>
        <em>Discover. Learn. Grow.</em>
        <small>Employee learning · Local demo</small>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
