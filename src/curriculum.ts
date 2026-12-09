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
const lesson = (
  id: string,
  title: string,
  body: string,
  prompt: string,
  correct: string,
  alternative: string,
  extra?: Block,
): Unit => {
  const answer = Number(id.split("-")[1]) % 2;
  return {
    id,
    title,
    blocks: [
      { type: "read", heading: "Field notes", body },
      ...(extra ? [extra] : []),
    ],
    challenge: {
      prompt,
      options: answer ? [alternative, correct] : [correct, alternative],
      answer,
      explanation: correct,
    },
  };
};
export const historySource =
  "https://www.geojit.com/StaticPdf/Geojit%20investor%20ppt%2002.08.22.pdf#page=4";
const milestones: [string, string][] = [
  [
    "1987 · Kochi",
    "C. J. George founded the business in Ravipuram, Kochi. This is the starting point of Geojit’s story.",
  ],
  [
    "2000 · Internet trading",
    "Geojit introduced internet trading. Customers could place trades online.",
  ],
  [
    "2010 · Mobile trading",
    "Geojit launched FlipMe, bringing trading to mobile phones.",
  ],
];
const first = [
  lesson(
    "1-1",
    "Message from Chairman",
    "Imagine a new customer pauses over an unfamiliar term. You could finish the form for them, or pause and explain the term so they can decide. Think about what each response communicates. The approved Chairman’s welcome will appear here when provided.",
    "Which action helps the customer make their own decision?",
    "Explain the term in everyday language and invite questions.",
    "Complete the form on their behalf to avoid a delay.",
    {
      type: "reflection",
      heading: "A question for your manager",
      body: "How would you like your team to demonstrate trust in an everyday customer interaction?",
    },
  ),
  lesson(
    "1-2",
    "Message from MD",
    "Picture a customer asking for an update after two teams handled a request. They have already explained the issue twice. What could your role contribute to a smoother handover? This is a practice scenario while the approved MD address is pending.",
    "Which handover would spare the customer another explanation?",
    "Give the next colleague the relevant context through the approved channel and agree who will follow up.",
    "Ask the customer to start a new request with the next team.",
    {
      type: "reflection",
      heading: "Connect the scenario to your role",
      body: "What is one handover you want to understand during your first week? Who could walk you through it?",
    },
  ),
  lesson(
    "1-3",
    "Purpose statement and vision",
    "Purpose explains why an organisation exists today. Vision describes a future it is working towards. Open both cards and compare the questions. These are learning examples pending the approved Geojit statements.",
    "A teammate asks why the organisation exists today. Which statement would you look for?",
    "Its purpose statement.",
    "Its vision statement.",
    {
      type: "cards",
      heading: "Purpose or vision?",
      body: "Select a card to reveal a practice example.",
      items: [
        [
          "Purpose",
          "Why do we exist? Example for a fictional library: Give our community access to knowledge.",
        ],
        [
          "Vision",
          "What future are we working towards? Example for the same library: A town where everyone can learn throughout life.",
        ],
      ],
    },
  ),
  lesson(
    "1-4",
    "Company history and photographs",
    "Follow Geojit’s story from its Kochi origins to internet and mobile trading. These illustrated archive cards stand in for photographs pending approval.",
    "Which caption belongs with the FlipMe chapter?",
    "Mobile trading, 2010.",
    "Internet trading, 2000.",
    {
      type: "archive",
      heading: "Three chapters from the archive",
      body: "Choose a chapter to explore its caption.",
      items: milestones,
    },
  ),
  lesson(
    "1-5",
    "Major milestones and timeline",
    "Think about the customer in each chapter. How did the ways of reaching Geojit change as internet and mobile trading became available?",
    "Which sequence would you use to tell a new colleague the story?",
    "Kochi origins → internet trading → FlipMe mobile trading.",
    "Kochi origins → FlipMe mobile trading → internet trading.",
    {
      type: "sequence",
      heading: "Explore the milestone timeline",
      body: "Select a year to read what changed.",
      items: milestones,
    },
  ),
];
type Row = [string, string, string, string];
function activities(day: number, rows: Row[]): Unit[] {
  return rows.map(([title, body, correct, alternative], i) =>
    lesson(
      day + "-" + (i + 1),
      title,
      body,
      "Which action fits this practice situation?",
      correct,
      alternative,
    ),
  );
}
const data: [string, string, number, string, Unit[]][] = [
  [
    "Discover our story",
    "Meet our leaders and explore the purpose, history and milestones that shape Geojit.",
    200,
    "Story Seeker",
    first,
  ],
  [
    "Explore our world",
    "Get to know the people, places and platforms behind the business.",
    220,
    "World Explorer",
    activities(2, [
      [
        "PAN India presence",
        "A colleague needs a branch near a customer. Consider how to verify the location.",
        "Consult the current approved branch directory.",
        "Rely on an old screenshot.",
      ],
      [
        "Geojit Group of Companies",
        "Practise reading a group chart before referring a customer to an entity.",
        "Check the entity name and relationship on the current chart.",
        "Assume similar names mean the same entity.",
      ],
      [
        "Management and departments",
        "A new project needs input from another department.",
        "Confirm the team’s responsibility with its current owner.",
        "Guess the owner from a job title.",
      ],
      [
        "Products and services",
        "A new joiner is building a product reference card.",
        "Use the approved product description and its revision date.",
        "Copy a description from a discussion thread.",
      ],
      [
        "Digital platforms",
        "Consider how to distinguish employee tools from customer-facing platforms.",
        "Check the intended audience and approved access route.",
        "Share your employee login with a customer.",
      ],
      [
        "Photograph gallery",
        "Prepare an internal gallery for an induction session.",
        "Confirm image permissions and caption details.",
        "Use any photo found in a shared chat.",
      ],
    ]),
  ],
  [
    "Grow with us",
    "Find your bearings around learning, wellbeing and employee benefits.",
    220,
    "Growth Guide",
    activities(3, [
      [
        "HR regulations and policies",
        "Practise finding the authoritative version of a policy.",
        "Check its owner and effective date.",
        "Use the oldest saved copy.",
      ],
      [
        "Performance-oriented appraisal",
        "Prepare for a development conversation.",
        "Bring specific examples and questions about expectations.",
        "Rely on memory alone.",
      ],
      [
        "Learning and growth",
        "Plan a learning goal for your first month.",
        "Agree a skill to practise and a way to review progress.",
        "Choose training only by its duration.",
      ],
      [
        "Corporate grooming",
        "A colleague has a question about workplace dress.",
        "Refer them to the current HR guidance.",
        "Present a personal preference as a rule.",
      ],
      [
        "Health, wellbeing and wellness",
        "A teammate asks where to find wellbeing resources.",
        "Help them locate the approved employee resource.",
        "Ask them to share private medical details with the team.",
      ],
      [
        "Mediclaim benefits",
        "An employee asks whether a particular expense is covered.",
        "Refer to the current coverage document and authorised support.",
        "Promise reimbursement based on another claim.",
      ],
    ]),
  ],
  [
    "The trust we carry",
    "Practise everyday decisions involving trust and responsibility.",
    180,
    "Trust Keeper",
    activities(4, [
      [
        "The role of Compliance",
        "A process question has implications for a customer communication.",
        "Seek guidance through an approved internal route.",
        "Infer approval from silence.",
      ],
      [
        "Code of conduct and ethics",
        "Consider how to handle an uncertain workplace decision.",
        "Consult the applicable code and seek clarification.",
        "Copy a colleague’s informal shortcut.",
      ],
      [
        "Customer confidentiality",
        "A customer record appears in a group conversation.",
        "Use the approved restricted channel for customer data.",
        "Forward the record to more colleagues for advice.",
      ],
      [
        "Information security",
        "An unexpected message requests access to a workplace account.",
        "Verify the request independently through an approved channel.",
        "Enter credentials using the link immediately.",
      ],
      [
        "Escalation and acknowledgements",
        "Practise finding the current policy before acknowledging it. This exercise records sample learning progress only.",
        "Read the current document and clarify questions before acknowledging.",
        "Acknowledge an unread document.",
      ],
    ]),
  ],
  [
    "Your next chapter",
    "Find support, revisit your learning and prepare for your next steps.",
    180,
    "Trail Navigator",
    [
      ...activities(5, [
        [
          "Key contacts and support websites",
          "A directory entry appears out of date.",
          "Confirm the current contact with the directory owner.",
          "Publish a guessed address.",
        ],
        [
          "Internal support channels",
          "You need help with an access request.",
          "Identify the approved support route for the type of issue.",
          "Share your password to speed up troubleshooting.",
        ],
        [
          "Knowledge recap",
          "Reflect on your first week.",
          "Identify one practical takeaway and a question for your manager.",
          "Treat recall of titles as the only learning goal.",
        ],
      ]),
      {
        id: "5-4",
        title: "Final assessment",
        blocks: [
          {
            type: "read",
            heading: "Assessment overview",
            body: "The final assessment, feedback and certificate are planned for a later stage. This overview carries no assessment result.",
          },
        ],
      },
    ],
  ],
];
export const journey: Journey = {
  id: "becoming-a-geojitian",
  title: "Becoming a Geojitian",
  departments: [],
  modules: data.map(([title, description, xp, badge, units], i) => ({
    id: "day-" + (i + 1),
    day: i + 1,
    title,
    description,
    xp,
    achievement: { id: "badge-" + (i + 1), title: badge },
    units,
  })),
};
