import type { Unit } from "./curriculum";
export const units: Unit[] = [
  {
    id: "1-1",
    title: "Message from Chairman",
    status: "Practice placeholder",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Practice welcome • Think of one way you could help a new investor feel informed during a first conversation. The approved Chairman’s address is pending.",
      },
      {
        type: "reflection",
        heading: "Your field notebook",
        body: "What would that look like in your role?",
      },
    ],
    pending: "Chairman’s approved welcome pending.",
    challenge: {
      prompt: "Which action would help an investor feel informed?",
      options: [
        "Explain the next step and invite questions.",
        "Choose a product for the investor without asking what they need.",
      ],
      answer: 0,
      explanation: "Explain the next step and invite questions.",
    },
  },
  {
    id: "1-2",
    title: "Message from MD",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "The handbook welcome is an archival letter signed by C. J. George in his then role as Managing Director. Geojit’s company overview now lists him as Executive Chairman and Jones George as Managing Director of Geojit Financial Services Limited. The current MD welcome is pending.",
      },
      {
        type: "reflection",
        heading: "Your field notebook",
        body: "How could a colleague help you settle into your role?",
      },
    ],
    pending: "Current MD welcome pending.",
    sources: [["Company overview", "https://beta.geojit.com/company-overview"]],
    challenge: {
      prompt: "How should the older welcome be attributed?",
      options: [
        "Present an archive letter as a newly issued address.",
        "As a historical message signed by C. J. George, then Managing Director.",
      ],
      answer: 1,
      explanation:
        "As a historical message signed by C. J. George, then Managing Director.",
    },
  },
  {
    id: "1-3",
    title: "Purpose statement and vision",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Heritage note • The handbook describes Geojit’s founding mission as enabling ordinary investors to access markets through trust and transparency. Purpose asks why we exist today. Vision describes the future we want to help create.",
      },
      {
        type: "cards",
        heading: "Two different questions",
        body: "Open each card.",
        items: [
          ["Purpose", "Why does an organisation exist today?"],
          ["Vision", "What future does it want to help create?"],
        ],
      },
    ],
    pending: "Official purpose and vision statements pending.",
    challenge: {
      prompt: "Which question belongs on the vision card?",
      options: [
        "What future do we want to help create?",
        "Which products are on offer today?",
      ],
      answer: 0,
      explanation: "What future do we want to help create?",
    },
  },
  {
    id: "1-4",
    title: "Company history and photographs",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "A four-person beginning • In 1987, C. J. George started the business in Kochi with a team of four. Early clients came from Kerala and Tamil Nadu. The firm invested in technology to improve operations and client service, built a wider office network and later expanded overseas. The handbook also records Geojit’s work in education, health and scholarships.",
      },
      {
        type: "archive",
        heading: "From the archive",
        body: "Explore these illustrated chapters.",
        items: [
          ["1987 · Origins", "The business began in Kochi."],
          ["2000 · Online trading", "Internet trading became available."],
          ["2010 · Mobile trading", "FlipMe brought trading to mobile phones."],
        ],
      },
    ],
    pending: "Archive photographs pending clearance.",
    sources: [["Company overview", "https://beta.geojit.com/company-overview"]],
    challenge: {
      prompt: "Where did the early client base develop?",
      options: ["Delhi and Rajasthan.", "Kerala and Tamil Nadu."],
      answer: 1,
      explanation: "Kerala and Tamil Nadu.",
    },
  },
  {
    id: "1-5",
    title: "Major milestones and timeline",
    status: "Sourced draft",
    blocks: [
      {
        type: "sequence",
        heading: "Milestones",
        body: "Select a year to follow the story.",
        items: [
          ["1987", "Business begins in Ravipuram, Kochi."],
          ["1994", "The business becomes a corporate broking house."],
          ["1995", "Initial public offering."],
          ["2000", "Internet trading introduced."],
          [
            "2001",
            "UAE expansion through a memorandum with Barjeel Shares and Bonds.",
          ],
          ["2007", "BNP Paribas takes a stake."],
          ["2010", "FlipMe brings trading to mobile."],
          [
            "2016",
            "The handbook records a mutual fund and SIP distribution initiative.",
          ],
        ],
      },
    ],
    sources: [["Company overview", "https://beta.geojit.com/company-overview"]],
    challenge: {
      prompt:
        "Put the IPO, internet trading launch and UAE expansion in order.",
      options: [
        "IPO (1995), internet trading (2000), UAE expansion (2001).",
        "UAE expansion → IPO → internet trading.",
      ],
      answer: 0,
      explanation: "IPO (1995), internet trading (2000), UAE expansion (2001).",
    },
  },
  {
    id: "2-1",
    title: "PAN India presence",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Start with the official branch locator. Select India, choose the state and then the branch location. Open the listing to find details for that office. The history card shows where Geojit began; the locator is the reference for where to find an office today.",
      },
    ],
    pending: "Regional map data pending confirmation.",
    sources: [
      ["Geojit website", "https://beta.geojit.com/"],
      ["Find a branch", "https://branch.geojit.com/"],
    ],
    challenge: {
      prompt: "Where would you confirm the details of a branch today?",
      options: [
        "Use a saved screenshot without checking its date.",
        "Use the current locator and read the selected listing.",
      ],
      answer: 1,
      explanation: "Use the current locator and read the selected listing.",
    },
  },
  {
    id: "2-2",
    title: "Geojit Group of Companies",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "The website’s Geojit Group directory links to Geojit Financial Services Limited (GFSL), Geojit Investments Limited (GIL), Geojit Technologies, Geojit Credits, Barjeel Geojit, QBG Geojit and Geojit IFSC. GIL is described as a wholly owned subsidiary engaged in securities broking and allied activities.",
      },
    ],
    pending: "Group ownership chart pending confirmation.",
    sources: [
      ["Geojit website", "https://beta.geojit.com/"],
      ["Company overview", "https://beta.geojit.com/company-overview"],
    ],
    challenge: {
      prompt:
        "Which entity is identified with securities broking in the leadership overview?",
      options: ["Geojit Investments Limited.", "Geojit Technologies."],
      answer: 0,
      explanation: "Geojit Investments Limited.",
    },
  },
  {
    id: "2-3",
    title: "Management and department introductions",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Meet the leadership • C. J. George is Executive Chairman. Jones George is Managing Director of GFSL. Satish Ramakrishnan Menon is Managing Director of GIL. The overview also lists Jayakrishnan Sasidharan (Executive Director and CIO), Mini Nair (CFO) and Kamal Mampilly (Chief of Human Resources).",
      },
    ],
    pending: "Department profiles pending review.",
    sources: [["Company overview", "https://beta.geojit.com/company-overview"]],
    challenge: {
      prompt: "Choose the two MD cards and match each to its company.",
      options: [
        "GFSL → Satish Ramakrishnan Menon; GIL → Jones George.",
        "GFSL → Jones George. GIL → Satish Ramakrishnan Menon.",
      ],
      answer: 1,
      explanation: "GFSL → Jones George. GIL → Satish Ramakrishnan Menon.",
    },
  },
  {
    id: "2-4",
    title: "Products and services",
    status: "Sourced draft",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Explore Geojit’s product menu. Equities and IPOs relate to shares; mutual funds pool investments; Smartfolios organises stocks into baskets. Insurance, portfolio management services and financial planning have their own sections. Use the relevant product page to understand its scope before answering a customer question.",
      },
    ],
    sources: [
      ["Geojit website", "https://beta.geojit.com/"],
      [
        "Platform guide",
        "https://support.geojit.com/support/solutions/articles/89000007077-what-are-the-trading-and-investment-platforms-offered-by-geojit",
      ],
    ],
    challenge: {
      prompt:
        "A customer wants to learn about a curated stock basket. Which section would you open?",
      options: ["Smartfolios.", "Insurance."],
      answer: 0,
      explanation: "Smartfolios.",
    },
  },
  {
    id: "2-5",
    title: "Customer and internal digital platforms",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Flip supports trading. FundsGenie helps customers explore and invest in mutual funds. Smartfolios offers curated stock baskets. MyGeojit supports account services and investment information.",
      },
      {
        type: "cards",
        heading: "Find a platform",
        body: "Select the customer’s task.",
        items: [
          ["Trading", "Flip"],
          ["Mutual funds", "FundsGenie"],
          ["Account services", "MyGeojit"],
          ["Stock baskets", "Smartfolios"],
        ],
      },
    ],
    pending: "Employee platform access guide pending.",
    sources: [
      [
        "Platform guide",
        "https://support.geojit.com/support/solutions/articles/89000007077-what-are-the-trading-and-investment-platforms-offered-by-geojit",
      ],
    ],
    challenge: {
      prompt:
        "Which platforms support trading, mutual fund investing and account services respectively?",
      options: [
        "FundsGenie for trading; Flip for mutual funds.",
        "Flip, FundsGenie and MyGeojit.",
      ],
      answer: 1,
      explanation: "Flip, FundsGenie and MyGeojit.",
    },
  },
  {
    id: "2-6",
    title: "Gallery of significant photographs",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Explore the milestones behind three archive images: Geojit’s Kochi origins, its IPO and its internet trading launch. Each gallery caption should identify the event, year and image credit.",
      },
      {
        type: "archive",
        heading: "From the archive",
        body: "Explore these illustrated chapters.",
        items: [
          ["1987 · Origins", "The business began in Kochi."],
          ["2000 · Online trading", "Internet trading became available."],
          ["2010 · Mobile trading", "FlipMe brought trading to mobile phones."],
        ],
      },
    ],
    pending: "Contemporary team and office photographs pending clearance.",
    sources: [["Company overview", "https://beta.geojit.com/company-overview"]],
    challenge: {
      prompt: "What should accompany a historical photograph?",
      options: [
        "A verified event, year and image credit.",
        "A date guessed from the clothing in a photo.",
      ],
      answer: 0,
      explanation: "A verified event, year and image credit.",
    },
  },
  {
    id: "3-1",
    title: "HR regulations and policies",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Before relying on an employee policy, check the document title, owner and effective date in the current employee handbook. Make a note of any point you want to clarify during induction.",
      },
    ],
    pending: "Full employee handbook pending.",
    challenge: {
      prompt: "Where should you verify a role-specific requirement?",
      options: [
        "An informal message forwarding an older policy.",
        "In the current policy issued by its owner.",
      ],
      answer: 1,
      explanation: "In the current policy issued by its owner.",
    },
  },
  {
    id: "3-2",
    title: "Performance-oriented appraisal",
    status: "Practice placeholder",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Practice • Before a development conversation, choose one piece of work, explain your contribution and write one question about the expectations for your role.",
      },
    ],
    pending: "Official appraisal process pending.",
    challenge: {
      prompt: "What would make the conversation more specific?",
      options: [
        "A concrete work example and a question about expectations.",
        "A general impression without a work example.",
      ],
      answer: 0,
      explanation: "A concrete work example and a question about expectations.",
    },
  },
  {
    id: "3-3",
    title: "Learning, growth and certifications",
    status: "Generalised guidance",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Build your learning plan around induction, assigned e-learning, role-specific industry certifications and ongoing refreshers. For each item, record the deadline and whether it starts from joining or assignment. Ask the learning team which certifications apply to your role.",
      },
    ],
    challenge: {
      prompt: "What should you check when an assignment arrives?",
      options: [
        "Every learning assignment has the same deadline.",
        "Its due date and the event that starts the deadline.",
      ],
      answer: 1,
      explanation: "Its due date and the event that starts the deadline.",
    },
  },
  {
    id: "3-4",
    title: "Corporate grooming",
    status: "Generalised guidance",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Professional presentation covers appearance, behaviour and communication. Be ready for the day’s work, arrive on time, listen actively and write clear, respectful messages. Consult the current grooming guide when you are unsure what a work occasion calls for.",
      },
    ],
    challenge: {
      prompt: "Where should you check the dress guidance for your location?",
      options: [
        "In the current employee grooming guide.",
        "Use a colleague’s personal preference as the official standard.",
      ],
      answer: 0,
      explanation: "In the current employee grooming guide.",
    },
  },
  {
    id: "3-5",
    title: "Health, wellbeing and wellness",
    status: "Practice placeholder",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Practice • A colleague asks about wellbeing support. Help them find the current employee benefit guide and let them choose whether to seek support privately.",
      },
    ],
    pending: "Wellbeing resources pending confirmation.",
    challenge: {
      prompt: "What would you look up first?",
      options: [
        "A public customer service number.",
        "The approved wellbeing resource and access route.",
      ],
      answer: 1,
      explanation: "The approved wellbeing resource and access route.",
    },
  },
  {
    id: "3-6",
    title: "Mediclaim benefits",
    status: "Practice placeholder",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Practice • You have a question about enrolment, coverage or an existing claim. Identify which question you need answered and refer to the current employee mediclaim guide.",
      },
    ],
    pending: "Mediclaim guide pending confirmation.",
    challenge: {
      prompt: "Which document can confirm whether a treatment is covered?",
      options: [
        "The applicable current coverage document.",
        "A colleague’s earlier claim outcome.",
      ],
      answer: 0,
      explanation: "The applicable current coverage document.",
    },
  },
  {
    id: "4-1",
    title: "Role and significance of Compliance",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Stay informed by reading regulatory updates, circulars and compliance communications and by completing assigned learning. When a customer communication raises a question, identify the point that needs clarification before using it.",
      },
    ],
    pending: "Internal guidance route pending.",
    challenge: {
      prompt:
        "A colleague is unsure whether a communication may be shared. What is the next step?",
      options: [
        "Send the communication while waiting for clarification.",
        "Seek guidance using the approved internal route.",
      ],
      answer: 1,
      explanation: "Seek guidance using the approved internal route.",
    },
  },
  {
    id: "4-2",
    title: "Code of conduct and professional ethics",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Geojit’s grooming leaflet highlights integrity, accountability, teamwork and respect. Practise these in routine interactions by taking ownership of your work and listening carefully to colleagues.",
      },
    ],
    pending: "Approved Code of Conduct pending.",
    challenge: {
      prompt:
        "A colleague identifies an error in your handover. How do you respond?",
      options: [
        "Acknowledge it, clarify what needs correcting and agree on the follow-up.",
        "Pass the error on without mentioning it.",
      ],
      answer: 0,
      explanation:
        "Acknowledge it, clarify what needs correcting and agree on the follow-up.",
    },
  },
  {
    id: "4-3",
    title: "Customer confidentiality and trust",
    status: "Practice placeholder",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Practice • A colleague asks for customer information in a group conversation. Pause, check who needs the information and consult the approved handling procedure before sharing anything.",
      },
    ],
    pending: "Data-handling policy pending.",
    challenge: {
      prompt: "What needs checking before sharing?",
      options: [
        "Whether a group chat would be quicker.",
        "The recipient, purpose and permitted channel.",
      ],
      answer: 1,
      explanation: "The recipient, purpose and permitted channel.",
    },
  },
  {
    id: "4-4",
    title: "Information security and workplace responsibilities",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Geojit’s investor alert warns about messages impersonating the company and asks investors to use official channels to verify information. Practice: an unexpected message asks you to enter workplace credentials. Verify the request through an independently known official route.",
      },
    ],
    pending: "Employee reporting procedure pending.",
    sources: [["Geojit website", "https://beta.geojit.com/"]],
    challenge: {
      prompt: "Which part of this exercise comes from the public site?",
      options: [
        "The investor impersonation warning. Employee incident reporting follows the internal security procedure.",
        "A verified employee incident-reporting route.",
      ],
      answer: 0,
      explanation:
        "The investor impersonation warning. Employee incident reporting follows the internal security procedure.",
    },
  },
  {
    id: "4-5",
    title: "Escalation and policy acknowledgements",
    status: "Practice placeholder",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Practice • You have read a policy and one instruction is unclear. Record your question and seek clarification before acknowledging the applicable version.",
      },
    ],
    pending: "Escalation matrix and acknowledgement wording pending.",
    challenge: {
      prompt: "What should be visible on the acknowledgement screen?",
      options: [
        "An acknowledgement button with no policy version.",
        "The policy title, version, applicable wording and acknowledgement action.",
      ],
      answer: 1,
      explanation:
        "The policy title, version, applicable wording and acknowledgement action.",
    },
  },
  {
    id: "5-1",
    title: "Key contacts and support websites",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "For public product and account information, use Geojit’s customer support website. To find a branch, use the official branch locator. Employees with certification or benefit questions should use their internal employee directory.",
      },
    ],
    pending: "Employee contact directory pending.",
    sources: [
      ["Geojit website", "https://beta.geojit.com/"],
      ["Customer support", "https://support.geojit.com/support/home"],
      ["Find a branch", "https://branch.geojit.com/"],
    ],
    challenge: {
      prompt:
        "Where should an employee look for help with a certification question?",
      options: [
        "The employee directory or learning team.",
        "A public investor grievance mailbox.",
      ],
      answer: 0,
      explanation: "The employee directory or learning team.",
    },
  },
  {
    id: "5-2",
    title: "Internal support channels",
    status: "Partial content",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Match the request to the team that owns it. For a learning or certification question, start with your learning team. For guidance on workplace attire, consult the current HR guide. Use the approved internal channel for account access issues.",
      },
    ],
    pending: "Approved support routes pending.",
    challenge: {
      prompt:
        "How would you route a learning question and a grooming question?",
      options: [
        "Ask a customer to raise the internal request.",
        "Learning team for certification; HR guidance for grooming.",
      ],
      answer: 1,
      explanation: "Learning team for certification; HR guidance for grooming.",
    },
  },
  {
    id: "5-3",
    title: "Knowledge recap",
    status: "Sourced draft",
    blocks: [
      {
        type: "read",
        heading: "Field notes",
        body: "Geojit began in Kochi in 1987. Its IPO came in 1995. Use the branch locator to find offices, FundsGenie to explore mutual funds and MyGeojit for account information. Confirm employee procedures using the current guide for your role.",
      },
    ],
    sources: [
      ["Geojit website", "https://beta.geojit.com/"],
      ["Company overview", "https://beta.geojit.com/company-overview"],
      [
        "Platform guide",
        "https://support.geojit.com/support/solutions/articles/89000007077-what-are-the-trading-and-investment-platforms-offered-by-geojit",
      ],
    ],
    challenge: {
      prompt: "Which historical milestone and platform pairing is correct?",
      options: [
        "1995 IPO; FundsGenie for mutual funds.",
        "The business started overseas.",
      ],
      answer: 0,
      explanation: "1995 IPO; FundsGenie for mutual funds.",
    },
  },
  {
    id: "5-4",
    title: "Final assessment, feedback and certificate",
    status: "Practice placeholder",
    blocks: [
      {
        type: "cards",
        heading: "Practice assessment",
        body: "Answer each question before revealing the answer. This preview carries no official score.",
        items: [
          ["Where did Geojit begin?", "Ravipuram, Kochi."],
          ["Where can customers explore mutual funds?", "FundsGenie."],
          [
            "How do you check a learning deadline?",
            "Read the assignment and confirm its starting point.",
          ],
          [
            "Where can employees verify grooming guidance?",
            "The current employee grooming guide.",
          ],
        ],
      },
      {
        type: "reflection",
        heading: "Journey feedback",
        body: "Which part will help you in your role? What would you improve?",
      },
      {
        type: "read",
        heading: "Certificate preview",
        body: "[Employee name] completed Becoming a Geojitian on [completion date]. This sample wording is pending approval.",
      },
    ],
    pending: "Assessment and certificate eligibility criteria pending.",
    sources: [
      ["Company overview", "https://beta.geojit.com/company-overview"],
      [
        "Platform guide",
        "https://support.geojit.com/support/solutions/articles/89000007077-what-are-the-trading-and-investment-platforms-offered-by-geojit",
      ],
    ],
  },
];
