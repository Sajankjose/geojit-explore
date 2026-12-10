import { units } from "./unitContent";
export type Challenge = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};
export type Block = {
  type: "read" | "reveal" | "sequence" | "reflection" | "archive" | "cards";
  heading: string;
  body: string;
  items?: [string, string][];
};
export type Unit = {
  id: string;
  title: string;
  blocks: Block[];
  status: string;
  pending?: string;
  publicReading?: { label: string; url: string; task: string };
  sources?: [string, string][];
  challenge?: Challenge;
};
export type Module = {
  id: string;
  day: number;
  title: string;
  description: string;
  xp: number;
  achievement: { id: string; title: string };
  units: Unit[];
};
export type Journey = {
  id: string;
  title: string;
  modules: Module[];
  departments: string[];
};

const modules: [string, string, number, string][] = [
  [
    "Discover our story",
    "Explore the people, purpose and milestones that shape Geojit.",
    200,
    "Story Seeker",
  ],
  [
    "Explore our world",
    "Find your way around Geojit’s offices, companies and platforms.",
    220,
    "World Explorer",
  ],
  [
    "Grow with us",
    "Explore learning, workplace guidance and employee benefits.",
    220,
    "Growth Guide",
  ],
  [
    "The trust we carry",
    "Practise decisions involving trust and responsibility.",
    180,
    "Trust Keeper",
  ],
  [
    "Your next chapter",
    "Find help, revisit your learning and share your takeaway.",
    180,
    "Trail Navigator",
  ],
];
export const journey: Journey = {
  id: "becoming-a-geojitian",
  title: "Becoming a Geojitian",
  departments: [],
  modules: modules.map(([title, description, xp, badge], i) => ({
    id: "day-" + (i + 1),
    day: i + 1,
    title,
    description,
    xp,
    achievement: { id: "badge-" + (i + 1), title: badge },
    units: units.filter((u) => u.id.startsWith(i + 1 + "-")),
  })),
};
