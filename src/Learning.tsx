import React, { useState } from "react";
import { FieldNotebook } from "./FieldNotebook";
import { journey, type Module, type Block } from "./curriculum";
import {
  available,
  finished,
  nextIndex,
  opening,
  submitAnswer,
  unitXP,
  moduleXP,
  type Employee,
} from "./store";
import { art, badge, Icon, Label, Link } from "./ui";
export function lockReason(p: Employee, m: Module) {
  const date = opening(p, m);
  return date > new Date()
    ? "Opens " +
        date.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) +
        " after Day " +
        (m.day - 1)
    : "Complete Day " + (m.day - 1) + " to unlock";
}
export function ModulePage({ m, p }: { m: Module; p: Employee | null }) {
  const unlocked = p && available(p, m);
  const next = p ? nextIndex(p, m) : 0;
  return (
    <>
      <div className="crumb">
        <Link to="journey">Learning journey</Link> / Day {m.day}
      </div>
      <div className="module-banner">
        <img src={art(m)} alt="" />
        <div>
          <Label>Day 0{m.day} · Learning module</Label>
          <h1>{m.title}</h1>
          <p>{m.description}</p>
          <div className="facts">
            <span>
              <Icon name="book" />
              {m.units.length} units
            </span>
            <span>
              <Icon name="bolt" />
              {m.xp} XP
            </span>
          </div>
        </div>
      </div>
      <div className="cols">
        <section>
          <Label>Module outline</Label>
          <h2>Learning units</h2>
          <div className="unitlist">
            {m.units.map((u, i) => {
              const done = p?.done.includes(u.id);
              const enabled = unlocked && (done || i === next);
              return (
                <div className="unitrow" key={u.id}>
                  <b className={"step " + (done ? "done" : "")}>
                    {done ? <Icon name="check" /> : i + 1}
                  </b>
                  <div>
                    <strong>{u.title}</strong>
                    <small>
                      {done
                        ? "Completed"
                        : u.challenge
                          ? u.status
                          : "Assessment overview"}
                    </small>
                  </div>
                  {enabled ? (
                    <Link style="unitopen" to={"unit/" + m.day + "/" + (i + 1)}>
                      {done ? "Review" : "Open"} <Icon name="right" size={14} />
                    </Link>
                  ) : (
                    <Icon name="lock" size={16} />
                  )}
                </div>
              );
            })}
          </div>
        </section>
        <aside className="panel badgepanel">
          <img src={badge(m)} alt="" />
          <Label>Module badge</Label>
          <h3>{m.achievement.title}</h3>
          <p>
            {p && finished(p, m)
              ? "You earned this sample badge."
              : "Complete this module to earn its badge."}
          </p>
          {p && m.day === 1 && finished(p, m) && (
            <div className="day-recap">
              <strong>
                Day 1 complete · {moduleXP(p, m)} / {m.xp} XP earned
              </strong>
              <p>
                {available(p, journey.modules[1])
                  ? "Day 2 is ready."
                  : lockReason(p, journey.modules[1]).split(" after Day")[0] +
                    " · Day 2"}
              </p>
              <Link to="module/2">Explore Day 2</Link>
              <FieldNotebook
                p={p}
                id="day1-takeaway"
                heading="Your Day 1 takeaway"
                prompt="What did you learn about Geojit that you could explain to another new joiner?"
              />
            </div>
          )}
          {!p ? (
            <Link to="register" style="primary">
              Start your journey
            </Link>
          ) : !unlocked ? (
            <small>{lockReason(p, m)}</small>
          ) : (
            <Link to={"unit/" + m.day + "/" + (next + 1)} style="primary">
              {finished(p, m) ? "Review module" : "Continue learning"}
            </Link>
          )}
        </aside>
      </div>
    </>
  );
}
function Content({ block, p, id }: { block: Block; p: Employee; id: string }) {
  const [step, setStep] = useState(0);
  if (block.type === "reflection")
    return (
      <FieldNotebook
        p={p}
        id={id}
        heading={block.heading}
        prompt={block.body}
      />
    );
  if (block.type === "cards")
    return (
      <section className="sequence">
        <h3>{block.heading}</h3>
        <p>{block.body}</p>
        <div className="fieldcards">
          {block.items?.map(([title, answer]) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    );
  if (block.type === "read")
    return (
      <section>
        <Label>{block.heading}</Label>
        <p className="read">{block.body}</p>
      </section>
    );
  if (block.type === "reveal")
    return (
      <details>
        <summary>{block.heading}</summary>
        <p>{block.body}</p>
      </details>
    );
  return (
    <section className="sequence">
      <h3>{block.heading}</h3>
      <p>{block.body}</p>
      {block.type === "archive" && (
        <div className="archive-plate">
          <svg
            viewBox="0 0 200 90"
            width="200"
            height="90"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinejoin="round"
          >
            {
              [
                <g>
                  <path
                    d="M55 73V37l42-22 42 22v36Z"
                    fill="#7de8e3"
                    stroke="none"
                  />
                  <path d="M43 76h114M55 73V37l42-22 42 22v36M50 38h95M66 47h12v14H66zM116 47h12v14h-12zM89 73V47h15v26" />
                </g>,
                <g>
                  <rect
                    fill="#81e8db"
                    x="51"
                    y="10"
                    width="98"
                    height="58"
                    rx="5"
                  />
                  <path d="M60 19h80v38H60zM87 69l-4 8h33l-4-8M70 48l13-10 11 4 18-15 12 4" />
                </g>,
                <g>
                  <rect
                    fill="#a1ec85"
                    x="78"
                    y="5"
                    width="46"
                    height="80"
                    rx="7"
                  />
                  <path d="M83 19h36v49H83zM91 53l8-10 5 6 8-14M96 76h10" />
                </g>,
              ][step]
            }
          </svg>
          <small>Illustration · Archive photograph pending</small>
        </div>
      )}
      <div className="tabs">
        {block.items?.map(([t], i) => (
          <button key={t} aria-pressed={step === i} onClick={() => setStep(i)}>
            {i + 1}. {t}
          </button>
        ))}
      </div>
      <p aria-live="polite">{block.items?.[step][1]}</p>
    </section>
  );
}
export function Lesson({
  m,
  i,
  p,
  onChange,
}: {
  m: Module;
  i: number;
  p: Employee;
  onChange: (v: Employee) => void;
}) {
  const unit = m.units[i];
  const [pick, setPick] = useState<number | null>(null);
  const [note, setNote] = useState("");
  if (
    !unit ||
    !available(p, m) ||
    (!p.done.includes(unit.id) && nextIndex(p, m) !== i)
  )
    return <ModulePage m={m} p={p} />;
  const done = p.done.includes(unit.id);
  const q = unit.challenge;
  async function check() {
    if (!q || pick === null) return;
    try {
      const updated = await submitAnswer(p, m, i, pick);
      onChange(updated);
      setNote(
        updated.done.includes(unit.id)
          ? "Progress saved on this browser."
          : "Incorrect. Review the field notes and try again to complete the unit.",
      );
    } catch {
      setNote(
        "Progress could not be saved. Please reopen your local profile and retry.",
      );
    }
  }
  return (
    <>
      <div className="crumb">
        <Link to={"module/" + m.day}>{m.title}</Link> / Unit {i + 1}
      </div>
      <div className="lessonlayout">
        <article className="panel lesson">
          <Label>
            {unit.status} · Day 0{m.day} / Unit {i + 1}
          </Label>
          <h1>{unit.title}</h1>
          {unit.publicReading && (
            <section className="notebook">
              <Label>Read on the website</Label>
              <p>{unit.publicReading.task}</p>
              <a
                className="secondary"
                href={unit.publicReading.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {unit.publicReading.label} ↗
              </a>
              <small>
                Opens in a new tab. Return here to answer the knowledge check.
              </small>
            </section>
          )}
          {unit.blocks.map((b, k) => (
            <Content key={k} block={b} p={p} id={unit.id} />
          ))}
          {unit.pending && <p className="content-note">{unit.pending}</p>}
          {unit.sources && (
            <div className="references">
              {unit.sources.map(([name, url]) => (
                <a key={url} href={url} target="_blank" rel="noreferrer">
                  {name} ↗
                </a>
              ))}
            </div>
          )}
          {q && (
            <section className="question">
              <Label>Knowledge check</Label>
              <h3>{q.prompt}</h3>
              <p>
                {done
                  ? `Question score: ${p.firstAnswerCorrect?.[unit.id] === false ? 0 : unitXP(m, i)} / ${unitXP(m, i)} XP.`
                  : p.firstAnswerCorrect?.[unit.id] === false
                    ? "Score recorded: 0 XP. You can retry to complete this unit."
                    : `First submitted answer counts for ${unitXP(m, i)} XP. A wrong answer earns 0 XP, including after a retry.`}
              </p>
              {done ? (
                <p className="success">
                  <Icon name="check" /> {q.explanation}
                </p>
              ) : (
                <>
                  <fieldset>
                    <legend className="sr">Choose one answer</legend>
                    {q.options.map((o, k) => (
                      <label className="choice" key={o}>
                        <input
                          type="radio"
                          name="answer"
                          checked={pick === k}
                          onChange={() => {
                            setPick(k);
                            setNote("");
                          }}
                        />
                        {o}
                      </label>
                    ))}
                  </fieldset>
                  <button
                    disabled={pick === null}
                    className="primary"
                    onClick={check}
                  >
                    Check answer
                  </button>
                </>
              )}
            </section>
          )}
          <div role="status">{note}</div>
          {done && (
            <Link
              style="primary"
              to={
                i + 1 < m.units.length
                  ? "unit/" + m.day + "/" + (i + 2)
                  : "module/" + m.day
              }
            >
              {i + 1 < m.units.length ? "Next unit" : "View completed module"}
            </Link>
          )}
          {!q && (
            <Link to="journey" style="secondary">
              Back to journey
            </Link>
          )}
        </article>
        <aside className="panel">
          <Label>In this module</Label>
          <h3>{m.title}</h3>
          <ol className="sideunits">
            {m.units.map((u, j) => (
              <li key={u.id}>
                {p.done.includes(u.id) || j === nextIndex(p, m) ? (
                  <Link to={"unit/" + m.day + "/" + (j + 1)}>{u.title}</Link>
                ) : (
                  u.title
                )}
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </>
  );
}
