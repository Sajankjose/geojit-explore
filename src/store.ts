import { journey, type Module } from "./curriculum";
import type { LearningEvent } from "./integration";
export type Details = {
  name: string;
  email: string;
  mobile: string;
  location: string;
  department: string;
};
export type Employee = Details & {
  id: string;
  joined: string;
  welcomeStep?: "chairman" | "md" | "complete";
  done: string[];
  events: LearningEvent[];
  firstAnswerCorrect?: Record<string, boolean>;
};
const prefix = "geojit.explorer.v1.";
const key = (email: string) =>
  prefix + "employee." + email.trim().toLowerCase();
export function find(email: string): Employee | null {
  const raw = localStorage.getItem(key(email));
  return raw ? JSON.parse(raw) : null;
}
export function current() {
  const email = sessionStorage.getItem(prefix + "active");
  return email ? find(email) : null;
}
export function activate(p: Employee) {
  sessionStorage.setItem(prefix + "active", p.email);
}
export function logout() {
  sessionStorage.removeItem(prefix + "active");
}
function event(
  p: Employee,
  type: LearningEvent["type"],
  moduleId?: string,
  unitId?: string,
): LearningEvent {
  return {
    version: 1,
    id: [p.id, type, moduleId, unitId].filter(Boolean).join("/"),
    type,
    employeeId: p.id,
    journeyId: journey.id,
    occurredAt: new Date().toISOString(),
    moduleId,
    unitId,
  };
}
export function register(v: Details) {
  if (find(v.email))
    throw Error(
      "This email already has a profile on this browser. Use returning employee access.",
    );
  const p: Employee = {
    ...v,
    email: v.email.trim().toLowerCase(),
    id: crypto.randomUUID(),
    joined: new Date().toISOString(),
    welcomeStep: "chairman",
    done: [],
    events: [],
  };
  p.events.push(event(p, "employee.registered"));
  localStorage.setItem(key(p.email), JSON.stringify(p));
  activate(p);
  return p;
}
export function advanceWelcome(p: Employee) {
  const fresh = find(p.email);
  if (!fresh) throw Error("Profile unavailable.");
  if (
    fresh.welcomeStep === p.welcomeStep &&
    (p.welcomeStep === "chairman" || p.welcomeStep === "md")
  ) {
    fresh.welcomeStep = p.welcomeStep === "chairman" ? "md" : "complete";
    localStorage.setItem(key(p.email), JSON.stringify(fresh));
  }
  return fresh;
}
export const finished = (p: Employee, m: Module) =>
  m.units.every((u) => p.done.includes(u.id));
export function opening(p: Employee, m: Module) {
  const d = new Date(p.joined);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + m.day - 1);
  return d;
}
export const available = (p: Employee, m: Module) =>
  new Date() >= opening(p, m) &&
  journey.modules.slice(0, m.day - 1).every((prior) => finished(p, prior));
export function nextIndex(p: Employee, m: Module) {
  const n = m.units.findIndex((u) => !p.done.includes(u.id));
  return n < 0 ? 0 : n;
}
// Divide the advertised module total into whole points, including its final assessment slot.
export function unitXP(m: Module, index: number) {
  return (
    Math.floor(m.xp / m.units.length) + Number(index < m.xp % m.units.length)
  );
}
export function moduleXP(p: Employee, m: Module) {
  return m.units.reduce(
    (total, unit, i) =>
      total +
      (p.done.includes(unit.id) && p.firstAnswerCorrect?.[unit.id] !== false
        ? unitXP(m, i)
        : 0),
    0,
  );
}
export async function submitAnswer(
  p: Employee,
  m: Module,
  index: number,
  choice: number,
) {
  function save() {
    const fresh = find(p.email);
    if (!fresh) throw Error("Profile unavailable.");
    const u = m.units[index];
    if (
      !u?.challenge ||
      !Number.isInteger(choice) ||
      choice < 0 ||
      choice >= u.challenge.options.length
    )
      throw Error("Choose an available answer.");
    if (fresh.done.includes(u.id)) return fresh;
    if (!available(fresh, m) || index !== nextIndex(fresh, m))
      throw Error("Complete the preceding unit first.");
    const correct = choice === u.challenge.answer;
    fresh.firstAnswerCorrect ??= {};
    fresh.firstAnswerCorrect[u.id] ??= correct;
    if (correct) {
      fresh.done.push(u.id);
      fresh.events.push(event(fresh, "unit.completed", m.id, u.id));
      if (finished(fresh, m))
        fresh.events.push(event(fresh, "module.completed", m.id));
    }
    localStorage.setItem(key(p.email), JSON.stringify(fresh));
    return fresh;
  }
  return navigator.locks ? navigator.locks.request(key(p.email), save) : save();
}
