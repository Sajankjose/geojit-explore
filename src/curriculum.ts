export type Challenge = {
  prompt: string;
  options: string[];
  answer: number;
  explanation: string;
};
export type Block = {
  type: "read" | "reveal" | "sequence";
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
const first = [
  lesson(
    "1-1",
    "Message from Chairman",
    "When you listen to a leadership welcome, look for a value, a concrete example and a question you want to take to your manager. This practice activity accompanies the space reserved for the approved Chairman’s message.",
    "Which note would help you discuss the welcome with your manager?",
    "A value I heard and a question about how it shows up in my role.",
    "A guess about what the Chairman would say.",
    {
      type: "reveal",
      heading: "A listening prompt",
      body: "What would this value look like in a conversation with a colleague?",
    },
  ),
  lesson(
    "1-2",
    "Message from MD",
    "An introductory address can connect individual work with the organisation’s priorities. Use this listening exercise before the approved MD address is added.",
    "What would make a useful follow-up question?",
    "How does my team contribute to the priority described?",
    "Can I assume that every team has the same targets?",
  ),
  lesson(
    "1-3",
    "Purpose statement and vision",
    "Purpose describes why an organisation exists. Vision describes the future it hopes to create. Practise distinguishing the two before reading the approved Geojit statements.",
    "Which question is about purpose?",
    "Why do we exist?",
    "Where do we want to be in ten years?",
    {
      type: "reveal",
      heading: "Turn the field card",
      body: "Vision asks what future we want to help create.",
    },
  ),
  lesson(
    "1-4",
    "Company history and photographs",
    "An archive photograph needs a verified date, place and source. Imagine preparing a caption for an undated team photograph.",
    "What should you do before publishing your caption?",
    "Check the date and context with the archive owner.",
    "Choose a likely date based on clothing.",
  ),
  lesson(
    "1-5",
    "Major milestones and timeline",
    "Explore this practice sequence for building a timeline. Each stop describes an editorial step. Approved Geojit dates and milestone photographs will be supplied separately.",
    "When is a milestone ready to publish?",
    "After its date, source and significance have been checked.",
    "As soon as a photograph is available.",
    {
      type: "sequence",
      heading: "Build a reliable timeline",
      body: "Explore each step.",
      items: [
        ["Collect", "Gather the original record and its source."],
        ["Verify", "Confirm the date and why the event matters."],
        ["Connect", "Place the verified event in chronological order."],
      ],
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
