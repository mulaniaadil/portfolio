/* =========================================================
   ALL PORTFOLIO CONTENT LIVES HERE.
   Anything marked  TODO  is a placeholder waiting for your link.
   ========================================================= */

const PROFILE = {
  name: "Aadil Mulani",
  taglines: [
    "I build products — and the AI inside them.",
    "From messy data to shipped decisions.",
    "Engineer by degree. Product thinker by obsession."
  ],
  resume: "assets/resume/Aadil_Mulani_Resume.pdf",
  email: "aadilmulanihere@gmail.com",
  formspreeId: "mpprwwbp"
};

const STATS = [
  { n: 6, label: "startup internships" },
  { n: 15, suffix: "+", label: "projects & case studies" },
  { n: 1, prefix: "#", label: "National winner, Airothon '25" },
  { n: 4, prefix: "₹", suffix: "L+", label: "raised for TEDxIITKharagpur" }
];

const ABOUT = {
  heading: "A builder who cares about the why before the how",
  paras: [
    "I'm a 4th-year dual-degree student at IIT Kharagpur, studying Manufacturing Science & Engineering with an M.Tech in Industrial Engineering & Management.",
    "I've spent the last two years inside early-stage startups, doing product discovery, GTM and growth. Alongside that, I build the things I think about: analytics products, AI agents, computer-vision tools. For me, understanding users and shipping software are the same job.",
    "When I'm not buried in books or code, I'm sketching, painting, writing or performing rap. I like blending creativity with tech."
  ],
  quote: "Engineering taught me systems. Startups taught me people. Arts taught me truth.",
  traits: [
    { icon: "bolt", t: "Ships fast", s: "Prototype first, polish later" },
    { icon: "chart", t: "Data over opinions", s: "Every claim has a number" },
    { icon: "brush", t: "Art × tech", s: "Painter, rapper, writer" }
  ],
  education: "B.Tech (Hons.) Manufacturing Science & Engg + M.Tech Industrial Engg & Management · IIT Kharagpur · 2023 – 2028"
};

/* ---------------- PROJECTS ----------------
   featured: true  -> big card at the top
   study: {...}    -> adds a "Read case study" pop-up            */
const PROJECTS = [
  {
    id: "campusfest",
    featured: true,
    title: "CampusFest Growth OS",
    kind: "Growth analytics product · Risa Labs APM assignment",
    when: "Nov 2026",
    headline: "Where did the fest lose its crowd?",
    blurb:
      "An analytics dashboard, campaign manager and data-grounded growth chatbot for a college fest's attendee-acquisition team. Every number is computed live from the raw workbook. The base-case plan adds 18.7% more verified attendees on the same budget.",
    tags: ["React", "TypeScript", "Recharts", "Supabase", "Gemini", "Vercel"],
    links: [
      { label: "Live product", href: "https://campus-fest-growth-os.vercel.app" },
      { label: "GitHub", href: "https://github.com/mulaniaadil/CampusFest-Growth-OS" }
    ],
    study: {
      Problem:
        "Maximise the number of people who actually attend the festival on a fixed ₹3,00,000 budget. The fest hit 93.2% of its verified-visitor target, and nobody knew where people were being lost.",
      "What I did": [
        "Rebuilt every metric from raw records: de-duplicated by stable IDs, excluded internal and test users, and handled time zones and status history correctly.",
        "Mapped the funnel from identified → registered → confirmed → verified attendee. The biggest leak was after registration: 875 registrants (31%) never showed up.",
        "Judged the 7 campaigns on cost per verified attendee. Costs ranged from ₹69 (referrals) to ₹337 (creators). Paid Social and Creators took 55% of spend but delivered 27% of attendees.",
        "Sized 5 interventions with explicit, testable assumptions and ranked them by impact × confidence ÷ effort ÷ time-to-signal, with scale / change / stop rules for each.",
        "Shipped it as a product: a growth overview, analytics tabs, a campaign manager, and a rule-based analyst chatbot whose answers all come from the same calculation code. Gemini only rewrites the wording, and its numbers are checked."
      ],
      Outcome: [
        "Base-case plan: 2,050 → 2,433 verified visitors (+18.7%), clearing the 2,200 target within the same budget.",
        "KPIs cross-checked against an independent pandas script, with exact match.",
        "26 reference questions routed correctly by the chatbot, including follow-ups and unanswerable ones."
      ],
      "What I'd do next":
        "Validate the modelled uplifts with the holdout tests built into the plan. Every uplift is modelled from one synthetic edition, and the README is explicit about that."
    }
  },
  {
    id: "forgeflow",
    featured: true,
    title: "ForgeFlow — Factory Layout Studio",
    kind: "Computer vision + optimisation",
    when: "Nov 2026",
    headline: "A floor plan in, a better factory out",
    blurb:
      "Give it a picture of a factory floor plan. It detects every machine, measures the floor from the scale bar, models material flow, and searches thousands of arrangements for the one with the least travel, while keeping 1 m aisles open. On the sample factory it cut material travel by 54%.",
    tags: ["PyTorch", "OpenCV", "Simulated annealing", "Streamlit"],
    links: [{ label: "GitHub", href: "https://github.com/mulaniaadil/ForgeFlow" }],
    study: {
      Problem:
        "Factory layouts are usually drawn once and rarely revisited, so material can travel far more than it needs to between machines. Re-planning by hand is slow.",
      "What I did": [
        "Generated 800 synthetic floor plans and trained a detector to find machines, loading docks and pillars.",
        "Converted pixels to metres using the drawing's scale bar.",
        "Built a material-flow model (loads per product per shift) and an optimiser based on simulated annealing, with clearance constraints.",
        "Wrapped it in a 4-step Streamlit app: import → edit detections → set flows → optimise and export (CSV, PNG, JSON)."
      ],
      Outcome: [
        "14,155 → 6,453 load-metres per shift on the sample factory (−54%).",
        "95% mAP@0.5 on test plans; 0.7% scale-measurement error.",
        "Automated tests plus end-to-end evaluation scripts."
      ],
      "Honest limits":
        "Trained on computer-generated plans and not yet tested on real factory drawings. Only one machine of each type per plan. The 1 m clearance is not a full fire-code check."
    }
  },
  {
    id: "zomato",
    title: "Zomato Mood Order",
    kind: "Conversational GenAI food discovery",
    when: "May–Jun 2026",
    headline: "From \"no idea\" to a full cart",
    blurb:
      "A conversational discovery layer that turns \"I don't know what I want\" into a filled cart, using mood, occasion and past preferences. Designed to lift order conversion (+23%) and AOV (+18%) and cut cart abandonment (−31%).",
    tags: ["GPT-4o", "RAG", "NLP"],
    links: []
  },
  {
    id: "inventory",
    title: "Inventory Optimisation",
    kind: "Consulting & Analytics Club, IIT Guwahati",
    when: "Apr–Jun 2025",
    headline: "Finding money in the warehouse",
    blurb: "Analysed two years of inventory data for 30+ inefficiencies and flagged 500 low-performing SKUs, with dashboards tracking stockouts and turnover. Identified $50K in annual savings.",
    tags: ["SQL", "Dashboards", "Forecasting"],
    links: []
  },
  {
    id: "voltlink",
    title: "VoltLink Systems",
    kind: "EV battery intelligence · Business plan",
    when: "Mar–Apr 2026",
    headline: "Smarter batteries for retrofitted EVs",
    blurb: "Sized the market for an IoT battery-management system for EV retrofits, with a B2B strategy and a 3-year roadmap toward SaaS and OTA monetisation. Serviceable market: 100K units.",
    tags: ["Market sizing", "B2B", "Roadmap"],
    links: []
  },
  {
    id: "speedo",
    title: "Arduino Bicycle Speedometer",
    kind: "Embedded course project",
    when: "Jan–Mar 2024",
    headline: "Speed, sensed and calibrated",
    blurb: "A low-cost real-time speedometer using an Arduino Nano and a Hall-effect sensor. Over 90% speed accuracy, and calibration cut signal noise by 40%.",
    tags: ["Arduino", "Sensors", "Embedded C"],
    links: []
  }
];

/* ---------------- PRODUCT TEARDOWNS ---------------- */
const TEARDOWNS = [
  {
    id: "subspace",
    title: "Subspace.money",
    kind: "Fintech · subscription sharing",
    when: "May 2026",
    blurb:
      "Why a product that saves Gen Z ~75% on OTT has a 3.5★ rating, and what I'd build to fix trust.",
    facts: [
      { v: "A huge unpaid market", l: "482M Indian OTT viewers don't pay" },
      { v: "Sharing is already normal", l: "54% of 18–24s share subscriptions" },
      { v: "Trust is the leak", l: "30% of reviews are 1★, mostly 'money stuck'" }
    ],
    covers: ["Competitors", "ICP scoring", "SWOT", "Porter's 5", "Feature prioritisation"],
    links: [{ label: "Read the teardown", href: "https://github.com/mulaniaadil/subspace" }],
    study: {
      "The product":
        "Subspace lets groups share OTT subscriptions, rentals and gift cards. It has 100K+ installs and a 3.5★ rating: 55% of reviews are 5★ and 30% are 1★.",
      "What I found": [
        "Only about 20% of India's 601M OTT viewers pay, which leaves roughly 482M non-payers as the addressable market.",
        "54% of 18–24-year-olds already share subscriptions informally. The core market already shares; it just doesn't do it through Subspace.",
        "The #1 cause of 1★ reviews is trust: money stuck in the wallet and unresponsive group admins."
      ],
      "What I'd build": [
        "High priority: an escrow-enabled wallet, verified admin ratings (KYC-lite) and UPI auto-pay.",
        "Medium priority: AI deal alerts, a savings dashboard and social savings goals.",
        "Each feature is mapped to the metric it should move (trust score, group conversion, D30/D90 retention)."
      ]
    }
  }
  // Add more teardowns here — copy the block above.
];

/* ---------------- INTERNSHIPS ---------------- */
const INTERNSHIPS = [
  {
    org: "Nutpa Labs",
    role: "Product Management Intern",
    when: "Jun – Aug 2026",
    points: [
      "Led product discovery across 15+ competitors and 100+ feature workflows, identifying learning-outcome gaps by segment.",
      "Prioritised an 8-feature MVP roadmap from market research and user-behaviour analysis.",
      "Built market-sizing, revenue and growth models to support roadmap and business decisions."
    ]
  },
  {
    org: "Uniquirk",
    role: "Community Manager",
    when: "Dec 2025 – Jan 2026",
    points: [
      "Ran LinkedIn for 2 US-based startup founders: 15+ founder-led posts, 10K+ impressions.",
      "Refined the content strategy from engagement data, lifting monthly interactions by 30%."
    ]
  },
  {
    org: "Express Browser",
    role: "Founder's Office Intern",
    when: "Jun – Sep 2025",
    points: [
      "Shaped and executed the GTM strategy with the founding team, reaching 200+ active users in 2 months.",
      "Led community growth campaigns: +140% month-over-month adoption, validating early product-market fit.",
      "Evaluated premium features and user behaviour, contributing to a 30% retention rate."
    ]
  },
  {
    org: "BorderPlus",
    role: "Product Development Intern",
    when: "Jul – Aug 2025",
    points: [
      "Worked with senior leadership on product strategy.",
      "Benchmarked competitor features, identified gaps and recommended enhancements for growth and UX."
    ]
  },
  {
    org: "DevLaunch",
    role: "Product & Growth Intern",
    when: "Apr – Jul 2025",
    points: [
      "+35% engagement through UX research, an onboarding redesign and 3+ features built from 100+ user insights.",
      "10+ LinkedIn pieces (25K+ impressions); hosted 3 webinars and mentored 400+ students, driving +20% week-over-week sign-ups."
    ]
  },
  {
    org: "Heltar",
    role: "Business Growth Intern",
    when: "Dec 2024 – Jan 2025",
    points: [
      "Documented 6+ WhatsApp-automation use cases that fed the product roadmap and B2B targeting.",
      "Built chatbot flows and WhatsApp Forms integrations through APIs (Postman, cURL) for 3+ client demos."
    ]
  }
];

/* ---------------- EXPERIENCES (leadership, community, mentoring) ---------------- */
const EXPERIENCES = [
  {
    org: "TEDxIITKharagpur",
    role: "Coordinator · Co-organiser · Sponsorship & Finance Head",
    when: "2024 – present",
    headline: "Putting ideas on the TEDx stage",
    text: "Co-organised the 10th edition end to end: sponsorships, speaker curation, logistics and design. As Sponsorship & Finance Head I brought in AIGF, Nippon India and Cavin's (₹4L+) and worked with 7+ speakers."
  },
  {
    org: "Institute Wellness Group",
    role: "Student Member",
    when: "2024 – 25",
    headline: "Wellness at campus scale",
    text: "Planned and ran 10+ campus-wide events on a ₹124K budget, reaching 5,000+ students. These included KHAT, a letter-writing drive with 2,000+ letters, and Dinner With Chefs across 21 halls. One of our reels crossed 13K views."
  },
  {
    org: "LBS Hall of Residence",
    role: "Secretary, Social & Cultural",
    when: "Jan – Jun 2024",
    headline: "Running culture in Asia's largest hall",
    text: "Led the hall's social and cultural calendar for 1,800+ residents, organising intra-hall events with 1,000+ participants."
  },
  {
    org: "Think India IIT KGP",
    role: "Core Team Member",
    when: "2024 – 25",
    headline: "Taking engineering beyond campus",
    text: "Led 8+ national and community events, took engineering outreach to rural schools for 100+ students, and organised a self-defence workshop for 100+ women."
  },
  {
    org: "PhysicsWallah · Kunduz",
    role: "Student Mentor · Subject Matter Expert",
    when: "2024",
    headline: "Teaching what I learned",
    text: "Mentored 500+ students and facilitated 100+ sessions as part of a 15-mentor team, and worked as a Subject Matter Expert."
  },
  {
    org: "Maharashtra Mandal",
    role: "Head of Content & Social Media",
    when: "2025 – 26",
    headline: "Giving the Mandal its voice",
    text: "Grew from Associate Member to SubHead to Head of Content & Social Media, and now leads the society's content and social presence."
  }
];

/* ---------------- COMPETITIONS ---------------- */
const COMPETITIONS = [
  {
    rank: "National Winner",
    title: "Airothon 2025",
    org: "Agentic AI hackathon by Airolabs.ai",
    text: "Built an agentic finance platform: 4 core agents, 20+ sub-agents and 15+ tools, plus a trading agent acting on live news on a 1-minute timeframe. It runs on Hugging Face with chat and voice UIs.",
    tier: 1
  },
  {
    rank: "Gold",
    title: "Amorist — D2C strategy",
    org: "GC Business Strategy Case, IIT Kharagpur",
    text: "A 3-year roadmap projecting 3× revenue and breakeven in 1.8 years. Repricing raised contribution margin to 43.5% and LTV:CAC to 1.7×.",
    tier: 1
  },
  {
    rank: "Gold",
    title: "General Championship Tech",
    org: "IIT Kharagpur",
    text: "Won Gold in General Championship Tech, and placed in the top standings of 3 national case competitions against IIT and IIM teams.",
    tier: 1
  },
  {
    rank: "National Finalist",
    title: "ESG Invest Hackathon",
    org: "TechFest, IIT Bombay",
    text: "A 5-stock ESG portfolio built with Markowitz optimisation and factor models: 40% returns at 19.67% volatility, with Value-at-Risk risk checks.",
    tier: 2
  },
  {
    rank: "Hackathon build",
    title: "Smart Crop Advisory System",
    org: "Smart India Hackathon 2025 · AI + IoT",
    text: "TinyML and EfficientNetB3 pest detection (96% accuracy) combined with a live weather and soil-health advisory pipeline, delivered on a multilingual cloud platform for farmers.",
    tier: 2
  },
  {
    rank: "Case study",
    title: "MagentaCard",
    org: "GC Product Management",
    text: "Growth for a telecom-backed card product: pre-filled onboarding, frictionless KYC (target 60–70% activation), and AutoPay and loyalty for retention.",
    tier: 3
  },
  {
    rank: "Case study",
    title: "Fitpass",
    org: "Open IIT Product Management",
    text: "Benchmarked India's digital-fitness market, defined MAU, churn, NPS and CLV, and proposed an AI roadmap with AR scanning and wearable integrations.",
    tier: 3
  }
];

/* ---------------- SKILLS ---------------- */
const SKILLS = [
  { group: "Product", icon: "compass", items: ["Discovery", "PRDs", "Prioritisation", "Market sizing", "GTM", "A/B testing", "Funnels & cohorts", "Business modelling"] },
  { group: "AI / ML", icon: "cpu", items: ["PyTorch", "TensorFlow", "LangChain", "LangGraph", "RAG", "Agents & MCP", "Computer vision", "NLP / Transformers"] },
  { group: "Engineering", icon: "code", items: ["Python", "TypeScript", "SQL", "C++", "React / Next.js", "FastAPI", "Streamlit", "Supabase"] },
  { group: "Tools", icon: "tool", items: ["Figma", "Jira", "Notion", "Power BI", "Excel", "Git", "Hugging Face", "Claude Code", "SolidWorks", "ANSYS"] }
];

const CERTS = [
  "AI Product Management",
  "GenAI",
  "Deep Learning Specialisation (Andrew Ng)",
  "HelloPM Summer of Product",
  "Google Student Upskilling Programme",
  "Inventory Analytics with Advanced SQL"
];

/* ---------------- BEYOND WORK ---------------- */
const WRITING = [
  { platform: "Medium", title: "The Most Underrated Idea in Product Thinking", blurb: "The gap between building something useful and building something people come back to without thinking.", href: "https://medium.com/@mulaniaadil/the-most-underrated-idea-in-product-thinking-b098197108a1" },
  { platform: "Medium", title: "How to Catch Time Again", blurb: "Forty-five childhood photos, a cousin with VCR tapes, and what we lose when we stop recording.", href: "https://medium.com/@mulaniaadil/how-to-catch-time-again-aa7fd7c8a5ff" },
  { platform: "Medium", title: "A friend of mine told me they were struggling", blurb: "On not knowing what to say, and learning to show up anyway.", href: "https://medium.com/@mulaniaadil/a-friend-of-mine-told-me-they-were-struggling-9b7367f6db4e" },
  { platform: "Medium", title: "More on Medium", blurb: "Everything I've written, in one place.", href: "https://medium.com/@mulaniaadil" }
  // TODO: add LinkedIn posts here, e.g.
  // { platform: "LinkedIn", title: "...", blurb: "...", href: "https://..." },
];

const ART = {
  handle: "@stellaaaartt",
  href: "https://www.instagram.com/stellaaaartt/",
  note: "Sketching and painting are how I think without words. 7+ works exhibited at the ACFA exhibition, IIT Kharagpur.",
  // TODO: drop images into assets/art/ and list them here
  images: [
    // { src: "assets/art/1.jpg", alt: "Charcoal portrait" },
  ]
};

/* ---------------- SOCIALS ---------------- */
const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aadilmulani", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/mulaniaadil", icon: "github" },
  { label: "Topmate", href: "https://topmate.io/mulaniaadil/", icon: "calendar" },
  { label: "Medium", href: "https://medium.com/@mulaniaadil", icon: "book" },
  { label: "Instagram", href: "https://www.instagram.com/stellaaaartt/", icon: "instagram" }
];
