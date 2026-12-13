/* =========================================================
   ALL PORTFOLIO CONTENT LIVES HERE.
   Anything marked  TODO  is a placeholder waiting for your link.
   ========================================================= */

const PROFILE = {
  name: "Aadil Mulani",
  taglines: [
    "a Manufacturing Science & Engineering undergrad at IIT Kharagpur",
    "AI and product enthusiast"
  ],
  resume: "assets/resume/Aadil_Mulani_Resume.pdf",
  email: "aadilmulanihere@gmail.com",
  formspreeId: "mpprwwbp"
};

const ABOUT = {
  // **double stars** = bold, *single stars* = italic
  paras: [
    "I'm a fourth-year dual-degree student at IIT Kharagpur, pursuing a B.Tech in Manufacturing Science & Engineering and an M.Tech in Industrial Engineering & Management.",
    "I've spent years learning how things work, and an unreasonable amount of time wondering how they could work better.",
    "Over the last two years, I've had the chance to work with a bunch of early-stage startups, take up **6+\u00a0internships across Product Management and Founder's Office roles**, and participate in **7+\u00a0hackathons and case competitions**. It's been a fun mix of figuring out what people actually need, exploring product ideas, working on GTM and growth, and occasionally wondering why something that seemed so simple on paper is suddenly so complicated.",
    "At the same time, I've been spending a lot of time exploring **AI/ML, data science, computer vision, GenAI, and agentic AI**. I enjoy getting my hands dirty with code, experimenting with models, understanding what's happening under the hood, and building useful applications.",
    "I've also co-organised the **10th edition of TEDxIITKharagpur**. I like being involved in the whole journey, from asking *\"What if we built this?\"* to actually figuring out how to make it work.",
    "When I'm not buried in books or code, I'm sketching, painting, and writing. I like blending creativity with tech.",
    "I'm still figuring things out and learning as I go."
  ],
  stats: [
    { n: "06+", t: "Internships", s: "Product & Founder's Office" },
    { n: "07+", t: "Competitions", s: "Case comps & product challenges" },
    { n: "05+", t: "Projects", s: "AI, ML & engineering" },
    { n: "05+", t: "Product teardowns", s: "Breaking down products to understand them" },
  ],
  closing: "Not a genius, billionaire, or philanthropist. Just a guy who likes building things."
};

/* ---------------- PROJECTS ----------------
   featured: true  -> big card at the top
   study: {...}    -> adds a "Read case study" pop-up            */
const PROJECTS = [
  {
    id: "voicedash",
    featured: true,
    title: "AI Voice Agent Dashboard",
    kind: "Client dashboard for a voice AI agent",
    when: "Dec 2026",
    headline: "What did the AI say on that call?",
    blurb: "A clean, real-time dashboard where clients of a Retell AI voice agent can see live calls, call history, recordings, transcripts and analytics in one place, instead of getting a spreadsheet.",
    tags: ["Next.js", "TypeScript", "Supabase", "Retell AI", "Tailwind", "Recharts"],
    links: [
      { label: "Live demo", href: "https://aivoice-agent-dashboard.vercel.app/demo" },
      { label: "GitHub", href: "https://github.com/mulaniaadil/AI-voice-agent-Dashboard" }
    ],
    study: {
      "Problem": "Businesses that run an AI voice agent usually get call results as a spreadsheet. It's hard to see what's happening right now, listen back to a call, or spot patterns across the week.",
      "What I built": [
        "A dashboard with live call activity, ongoing calls with running timers, paginated call history, and a page for every call with its transcript, recording, analysis and metadata.",
        "Real-time updates: Retell sends call events to a Supabase Edge Function, which saves them in Postgres, and the dashboard updates instantly through Supabase Realtime.",
        "Bring your own key: any signed-in visitor can paste their own Retell API key, pick one of their agents and see their own calls. The key is encrypted in a cookie in their browser and never stored on the server.",
        "A demo mode with realistic sample calls for an AI receptionist at a dental clinic. Calls are generated from the clock, so new calls start, end and get analysed while you watch."
      ],
      "How it works": [
        "One data layer with three backends (Supabase, the Retell API and demo data), so every page works in every mode.",
        "Postgres with row-level security, a stats view and Realtime; the webhook handles events that arrive twice or out of order.",
        "Signed session cookies and an encrypted API key cookie, built only on Web Crypto."
      ],
      "Outcome": "Live on Vercel, with a shareable demo link that opens straight into the dashboard without logging in."
    }
  },
  {
    id: "smartcrop",
    featured: true,
    title: "AgroTech: Voice-First AI Crop Companion",
    kind: "Smart India Hackathon 2025 · AgriTech",
    when: "Aug – Sep 2025",
    headline: "Can a farmer get expert advice in their own language?",
    blurb: "A voice-first farming assistant that grew out of our Smart India Hackathon idea. AgroTech brings together a fertilizer and soil-health calculator, crop advisory, AI plant-disease detection, mandi prices and a voice chatbot, all in English, Hindi and Punjabi.",
    tags: ["React", "TypeScript", "FastAPI", "Gemini", "LangChain", "ChromaDB", "Vision Transformer"],
    images: Array.from({ length: 5 }, (_, i) => `assets/competitions/smartcrop/0${i + 1}.webp`),
    links: [
      { label: "Live demo", href: "https://smartagrotechai.lovable.app/" },
      { label: "GitHub", href: "https://github.com/mulaniaadil/Agro-Tech" }
    ],
    study: {
      "The problem": "Small and marginal farmers, 86% of India's farmers, rely on outdated practices and unverified advice from shopkeepers. Guidance isn't specific to their soil, alerts arrive late, digital literacy is low, and middlemen exploit price information gaps.",
      "The working app": [
        "Fertilizer and soil health: exact kg of DAP, urea and MOP for the farmer's field, a pH verdict and a split-dose schedule.",
        "Crop advisory: the 3 best crops for the season, each with a 0 to 100 suitability score and the reasons behind it.",
        "Plant disease and pest detection: a local Vision Transformer names the disease (and says \"Uncertain\" instead of guessing), then Gemini checks the leaf and pest photos and returns a structured report.",
        "AgriBot: chat by typing, speaking or sending a leaf photo, and hear the answer spoken back.",
        "Live mandi prices and trends, and every screen in English, Hindi and Punjabi."
      ],
      "Design principle": "The math decides, the LLM explains. Fertilizer doses and crop scores come from deterministic, tested code; Gemini only turns those numbers into friendly advice in the farmer's language and is told never to change them. A wrong dose costs farmers money and harms the soil.",
      "How it works": [
        "React and TypeScript frontend with a FastAPI backend; RAG over a fertilizer dataset with Gemini embeddings and ChromaDB, with an offline fallback.",
        "Browser audio is converted to 16 kHz WAV on the device so speech recognition works in every browser.",
        "Without an API key, the calculators and the offline disease model still work. 31 backend tests cover the maths and every AI code path."
      ],
      "At the hackathon": [
        "Personalised advice on crops, sowing, irrigation and fertiliser based on soil, weather and farm history.",
        "Pest detection on the device using TinyML, so it works without cloud or internet.",
        "Proactive weather warnings, and live mandi prices to help farmers decide where and when to sell.",
        "A voice-first, offline-first interface in regional languages, with SMS/IVR fallbacks."
      ],
      "The pest model": "An EfficientNetB3 base trained in two phases: first a new classification head on frozen layers, then fine-tuning the whole network at a low learning rate with early stopping. The model reached 96% accuracy on pest images.",
      "Expected impact": "Based on ICT studies: a 12–20% yield uplift, about 10% lower input costs through better fertiliser use, and 5–15% higher income from smarter mandi choices. It aligns with Digital Agri Mission, PM-KISAN and the Soil Health Card scheme."
    }
  },
  {
    id: "ainews",
    featured: true,
    title: "AI News Aggregator",
    kind: "LLM-powered daily news digest",
    when: "Dec 2026",
    headline: "What happened in AI today, in one email?",
    blurb: "A pipeline that collects AI news from seven sources, summarises each story with Gemini, merges duplicates, ranks them against my interests and learns from my 👍 / 👎 feedback, then emails me a short daily digest.",
    tags: ["Python", "Gemini", "PostgreSQL", "Streamlit", "Docker", "GitHub Actions"],
    links: [
      { label: "GitHub", href: "https://github.com/mulaniaadil/AI-news-Aggregator" }
    ],
    study: {
      "Problem": "Keeping up with AI means checking company blogs, research papers, Hacker News and YouTube every day. Most of it repeats, and most of it isn't relevant to me.",
      "What I built": [
        "Scrapers for seven sources: OpenAI, Anthropic, Google DeepMind, Hugging Face, arXiv, Hacker News (AI stories with 100+ points) and YouTube transcripts.",
        "A Digest Agent that turns every article, paper or video into a short title and a 2 to 3 sentence summary using Gemini.",
        "De-duplication with Gemini embeddings, so a story covered in five places appears once, marked as also covered by the others.",
        "A Curator Agent that scores every story from 0 to 10 against my interests and my past likes and dislikes.",
        "An Email Agent that writes a personal intro and sends the top stories as an HTML email, with 👍 / 👎 links on every story that feed the next day's ranking.",
        "A Streamlit dashboard to browse, filter, search and rate past stories."
      ],
      "How it works": [
        "Every Gemini answer is checked against a Pydantic schema, so the pipeline never parses free-form text.",
        "Retries with backoff and a fallback model when the API is busy; items are keyed by source, so nothing is processed twice.",
        "Runs every day in the cloud on GitHub Actions, with PostgreSQL storing stories and feedback."
      ],
      "Outcome": "One short, ranked email a day instead of checking a dozen sites, and it gets more relevant the more I rate."
    }
  },
  {
    id: "campusfest",
    featured: true,
    title: "CampusFest Growth OS",
    kind: "Growth analytics product",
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
    title: "ForgeFlow: Factory Layout Studio",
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
    id: "voicestudio",
    title: "Voice Agent Studio",
    kind: "Real-time, emotion-aware voice assistant",
    when: "Dec 2026",
    blurb: "A voice assistant you can talk to live. It transcribes speech with Deepgram, picks up the user's mood from what they say, replies with a Groq LLM and speaks back through Murf, changing its voice to match the mood. It also runs in a LiveKit real-time room.",
    tags: ["Python", "FastAPI", "Deepgram", "Groq", "Murf TTS", "LiveKit"],
    links: [
      { label: "GitHub", href: "https://github.com/mulaniaadil/AI-voice-assistant" }
    ]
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
    id: "styletransfer",
    title: "AdaIN Real-Time Style Transfer",
    kind: "Deep learning · Self project",
    when: "Mar–Apr 2026",
    headline: "Any style, in real time",
    blurb: "A real-time arbitrary style transfer system: a convolutional encoder-decoder on a frozen VGG19 encoder (up to relu4_1), with AdaIN matching each channel's mean and standard deviation instead of Gram matrices, which makes the style step linear rather than quadratic in cost. Style strength is adjustable with alpha blending, and it runs live through a Flask app.",
    tags: ["Computer vision", "VGG19", "AdaIN", "Flask"],
    links: []
  },
  {
    id: "milp",
    title: "Supply Chain Inventory Optimisation (MILP)",
    kind: "Operations research · Lab project",
    when: "",
    headline: "The right stock, in the right place",
    blurb: "A mixed integer linear programming model in MATLAB (intlinprog) that plans inventory replenishment across a multi-echelon supply chain: 1 central warehouse, 2 regional warehouses and 4 retailers over 15 periods. It uses binary variables and Big-M constraints to set (s,S) reorder points, order-up-to levels and shipments, minimising ordering, holding and transport costs together. Along the way I found and fixed indexing errors in the reference paper's formulation.",
    tags: ["MATLAB", "MILP", "Optimisation", "Supply chain"],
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

/* ---------------- PRODUCT TEARDOWNS ----------------
   images: slides shown in the case-study viewer (first one is the card cover).
   Put them in assets/teardowns/<id>/01.webp, 02.webp ... and use pages("<id>", count). */
const pages = (id, n) => Array.from({ length: n }, (_, i) => `assets/teardowns/${id}/${String(i + 1).padStart(2, "0")}.webp`);
const TEARDOWNS = [
  {
    id: "tria",
    title: "Tria: Web3 wallet",
    kind: "Web3 · crypto wallet & payments",
    when: "Oct 2025",
    blurb:
      "Tria makes crypto feel effortless: gasless, cross-chain, no seed phrase. I found that this is also its trust problem, and designed features that show users what's happening under the hood.",
    facts: [
      { v: "A fast-growing market", l: "$17.2B wallet market, 22% CAGR" },
      { v: "Too seamless to trust", l: "Users doubt steps they can't see" },
      { v: "Show, don't hide", l: "Target: +40% first-transaction completion" }
    ],
    tags: ["Market sizing", "Competitor benchmark", "UX audit", "Feature design", "Impact metrics"],
    images: pages("tria", 5),
    links: [
      { label: "LinkedIn post", href: "https://lnkd.in/p/dCnKaNYA" },
      { label: "View the deck", href: "assets/decks/Tria_wallet_teardown.pdf" }
    ],
    study: {
      "The product":
        "Tria is a self-custodial crypto wallet and payments app. Its BestPath engine routes gasless, cross-chain transactions; users sign in socially with no seed phrase; idle assets earn yield automatically; and Tria Visa cards work at 130M+ merchants in 150+ countries. It reached 250K+ users in 12 months and raised $12M in 2025.",
      "The market":
        "Web3 wallets were a $17.2B market in 2025, growing at 22% a year, with 810M wallet users worldwide (43% in Asia-Pacific). Digital wallets move $14–16T a year.",
      "What I found": [
        "Across wallets, the recurring pain points are clutter, no guidance, poor visibility of funds, confusing copy and weak proof of safety.",
        "MetaMask: transaction history can't be sorted or filtered, switching between accounts means scrolling long lists, and there's no view of total net worth.",
        "Tria: chain abstraction hides too much, so power users lose control and new users lack reassurance. Its best features aren't felt during onboarding. And when a complex step feels too easy, users ask whether it really happened on-chain.",
        "Benchmarked against MetaMask, Coinbase Wallet, Trust Wallet, Exodus, Nexo, Valora and others on platforms, assets supported and the problem each one solves."
      ],
      "What I'd build": [
        "Progressive transparency: a \"Show details\" toggle with live chain data and routing, plus micro-tooltips like \"BestPath saved you ₹112 in gas\".",
        "Value-first onboarding: an \"old way vs Tria way\" demo and flows personalised by intent (spend, stake or earn).",
        "Confidence-driven transactions: step-by-step status (\"Swapped → Bridged → Confirmed on Polygon\") and a live system-health signal.",
        "SmartFlow: detect related actions (swap → bridge → stake) and bundle them into one approval, with a 10-second undo.",
        "Global Spend Optimizer: compare FX, gas and card routes in real time, pick the cheapest, and show what the user saved."
      ],
      "Expected impact":
        "Targets I set for these features: first-transaction completion +40%, repeat volume +30%, power-user churn −20%, drop-offs −30% and 25% faster transactions."
    }
  },
  {
    id: "phonepe",
    title: "PhonePe for elderly users",
    kind: "Fintech · UPI · inclusive design",
    when: "2026",
    blurb:
      "Elderly users can use smartphones. What stops them is the moment right before they hit Pay. I redesigned PhonePe's payment flow around certainty instead of speed.",
    facts: [
      { v: "Trust, not technology", l: "UPI adoption among 60+ is under 14%" },
      { v: "Fear before the PIN", l: "Recipient anxiety scored 24/25" },
      { v: "Remove fear, add users", l: "Target: +35% elderly MAU in 12 months" }
    ],
    tags: ["User persona", "Journey mapping", "Prioritisation", "Solution design", "Metrics & rollout"],
    images: pages("phonepe", 7),
    links: [{ label: "LinkedIn post", href: "https://lnkd.in/p/djeTe-Hy" }],
    study: {
      "The problem":
        "India has 140M+ elderly citizens, but UPI adoption among 60+ users is under 14%. Not because they lack smartphones, but because paying feels risky: what if the money goes to the wrong person and can't come back? For most of us a UPI payment takes 5 seconds; for many elderly users it takes 30 seconds, two deep breaths and a family member nearby.",
      "The user":
        "\"Dadiji\": retired, pension income, Class 12 educated and Hindi-literate, living with family in a Tier-2 city, on an Android phone her son gave her. She prefers cash because she trusts what she can see.",
      "What I found": [
        "Mapping her journey surfaced six anxious moments: a cluttered home screen, too many payment methods, a UPI ID that looks like gibberish, no clear confirmation of amount and name, last-chance anxiety at the PIN, and an unclear success screen.",
        "Scored on severity, frequency, trust, adoption impact and feasibility, the top three were recipient-verification anxiety (24/25), home-screen overload (23) and PIN-entry confidence (23).",
        "Most product teams optimise for speed. Elderly users optimise for certainty."
      ],
      "What I'd build": [
        "Payment Summary Layer: a trust-first screen before the PIN showing the recipient, past payments to them and fraud warnings (Saved / Known / Unknown / Flagged). Pure UI on top of UPI, under 80 ms.",
        "Senior Mode: one screen, one action. Larger fonts, fewer buttons, Hindi-first labels, opt-in and always one tap from standard mode.",
        "AI Voice Helper: a patient, multilingual voice companion through every step (\"Ramesh Kumar ko bhej rahe hain. Kya yeh sahi hai?\"), with offline prompts and escalation to a human on suspected fraud."
      ],
      "Expected impact":
        "Targets: +35% elderly monthly active users in 12 months, +22% payment completion for 60+ users, and 28% fewer family-assisted transactions, rolled out in three phases over a year."
    }
  },
  {
    id: "pulsevibe",
    title: "LinkedIn PulseVibe",
    kind: "B2B sales · GenAI feature",
    when: "May 2026",
    blurb:
      "Sales reps spend 15 minutes researching each lead and still get a 2% reply rate. I designed PulseVibe, a GenAI sidekick inside the LinkedIn profile view that does that homework in 15 seconds.",
    facts: [
      { v: "Research is the bottleneck", l: "10–15 min of homework per lead" },
      { v: "Generic pitches get ignored", l: "~2% response rate today" },
      { v: "Personal, at scale", l: "Target: replies from 2% to 12%" }
    ],
    tags: ["User persona", "Pain points", "Multi-agent LLM", "Business impact", "Prototype"],
    images: pages("pulsevibe", 1),
    links: [
      { label: "Try the prototype", href: "https://pulsevibe-genai-pilot.lovable.app" },
      { label: "LinkedIn post", href: "https://lnkd.in/p/duRxeZnm" }
    ],
    study: {
      "The problem":
        "Every B2B rep's morning: stalk the prospect's posts, Google their company news, stare at a blank note, then send a generic \"hope this finds you well\" anyway. 15 minutes per lead for a 2% response rate. That's not a people problem, it's a product problem.",
      "The user":
        "Arjun Mehta, 28, an enterprise account executive at a SaaS company. He sends 50+ targeted messages a day, mostly from the LinkedIn mobile app between meetings, and needs warm ways into target accounts fast.",
      "What I'd build": [
        "Pulse Synthesis: a multi-agent LLM reads the prospect's last 30 posts, comments, articles and press mentions to find what they care about right now.",
        "Interactive Angles: three ways in. Challenging (make them think), Empathetic (speak to their pain) or Collaborative (find the overlap). The rep picks the energy.",
        "1-Tap Draft: a message that mirrors the prospect's tone and vocabulary, with toggles for length and style."
      ],
      "Why LinkedIn should care":
        "It turns Sales Navigator from a search tool into a selling tool, making each paid seat worth far more and giving enterprise sales teams a reason to upgrade and add seats.",
      "Expected impact":
        "My estimates: response rates from 2% to 12%+, research time from 15 minutes to 15 seconds, and one rep handling 4× the pipeline. I built a simple working prototype to test the flow."
    }
  },
  {
    id: "zomato",
    title: "Zomato Mood Order",
    kind: "Food delivery · conversational GenAI",
    when: "May–Jun 2026",
    blurb:
      "How Zomato could turn \"I don't know what I want\" into a filled cart: a conversational discovery layer that suggests food from your mood, the occasion and your past orders.",
    facts: [
      { v: "Faster decisions", l: "Target: +23% order conversion" },
      { v: "Bigger baskets", l: "Target: +18% average order value" },
      { v: "Fewer drop-offs", l: "Target: −31% cart abandonment" }
    ],
    tags: ["GPT-4o", "RAG", "NLP", "Conversational UX"],
    images: pages("zomato", 2),
    links: [
      { label: "Try the prototype", href: "https://lnkd.in/dqi2SDbt" },
      { label: "View the deck", href: "https://drive.google.com/file/d/1BzvIZRL1NNspnKBDbe50uF91LWjNcynw/view?usp=drive_link" },
      { label: "LinkedIn post", href: "https://lnkd.in/p/dRGD_-Yf" }
    ],
    study: {
      "The problem":
        "68% of users open Zomato, scroll and close the app without ordering. Filters make you name the exact cuisine or restaurant you want, and recommendations look back at your history instead of at how you feel right now. Too many choices, no decision.",
      "The user":
        "Riya Sharma, 24, a software associate in Bengaluru with a high-stress job. She orders 4–6 times a week, scrolls for 5+ minutes and often gives up, sometimes skipping the meal altogether.",
      "What I'd build": [
        "Mood Order: a conversational layer inside Zomato. Type or say your mood, the occasion or a craving.",
        "An LLM reads the context, a retrieval (RAG) layer pulls the best-matching dishes, and the AI writes the pitch and builds the cart.",
        "The journey: open Zomato → tap Mood Order → chat → cart built, with a decision in under 60 seconds."
      ],
      "Expected impact":
        "Targets: +23% order conversion, +18% average order value from contextual combos and add-ons, −31% cart abandonment, and +15% discovery of long-tail restaurants that match a mood."
    }
  },
  {
    id: "paytm",
    title: "Paytm's path to profitability",
    kind: "Fintech · strategy",
    when: "2026",
    blurb:
      "After the RBI's action on Paytm Payments Bank, no AI feature or growth hack saved Paytm. A series of brave, boring cuts did. A case study in prioritisation by subtraction.",
    facts: [
      { v: "A regulatory shock", l: "RBI action on Paytm Payments Bank, Jan 2024" },
      { v: "Revenue in free fall", l: "Revenue dropped over 30%" },
      { v: "Subtraction wins", l: "Sold, shut and cut its way to profit" }
    ],
    tags: ["Strategy", "Prioritisation", "Fintech regulation", "Platform architecture", "Unit economics"],
    images: pages("paytm", 13),
    links: [{ label: "LinkedIn post", href: "https://lnkd.in/p/dw7t3AN7" }],
    study: {
      "What happened":
        "On 31 January 2024 the RBI effectively cancelled Paytm Payments Bank's licence. Wallets, FASTag, UPI settlements and deposits all ran through that one bank, so a single point of failure hit the whole product suite. Market cap fell over 80%, lending disbursements fell over 70%, and revenue dropped from ₹9,978 Cr to ₹6,900 Cr.",
      "What Paytm did": [
        "Unbundled the super app: sold ticketing to Zomato for $244M and shut loss-making games and food delivery, keeping payments, merchant infrastructure and lending distribution.",
        "Rebuilt UPI on a multi-bank setup (Yes Bank, Axis, HDFC, SBI) as a third-party app provider. It kept its 13% UPI share and won NPCI approval to onboard new users again by October 2024.",
        "Cut costs hard: total expenses fell from ₹11,644 Cr to ₹8,521 Cr, marketing was cut by 46%, and the workforce was eventually reduced by about half.",
        "Moved lending off its own balance sheet: partner banks carry the credit risk, and Paytm earns a distribution fee.",
        "Won back growth with simpler product: a cleaner UI, credit on UPI, and a privacy toggle to hide payments."
      ],
      "The real moat":
        "Not consumer UPI numbers but paying merchants. Paytm has 1.51 crore merchants on device subscriptions, against PhonePe's 91 lakh. With only 7% of them taking loans today against an industry norm of 20–30%, there is room to grow lending revenue without acquiring a single new user.",
      "The result":
        "From a ₹540 Cr net loss in FY25 to a ₹552 Cr net profit in FY26, its first full-year profit since the 2021 IPO. It came from operational discipline, not one breakthrough product.",
      "The lesson":
        "Product teams are taught to build: new features, new verticals, new dashboards. Rarely are we taught how to stop. Paytm's turnaround shows that sometimes the highest-leverage product decision is subtraction. Three takeaways for fintech PMs: compliance is a feature, core loops beat super apps, and distribution beats balance sheet."
    }
  }
];


/* ---------------- INTERNSHIPS ---------------- */
const INTERNSHIPS = [
  {
    org: "Nutpa Labs",
    role: "Product Management Intern",
    when: "Jun – Aug 2026",
    points: [
      "Led product discovery by analysing 15+ competitors and 100+ feature workflows, identifying learning-outcome gaps across various segments.",
      "Prioritised an 8-feature MVP roadmap through market research, user behaviour analysis and product opportunity assessment.",
      "Developed market sizing, revenue and growth models to support product strategy, roadmap planning and long-term business decisions."
    ]
  },
  {
    org: "Uniquirk",
    role: "Founder's Office Intern",
    when: "Dec 2025 – Jan 2026",
    points: [
      "Spearheaded LinkedIn strategy for 2 US startup founders, creating engaging content to grow their personal brand and reach.",
      "Crafted 15+ founder-led posts generating 10K+ impressions through consistent thought leadership content.",
      "Evaluated engagement trends and optimised the content strategy, increasing profile interactions and engagement by 30%."
    ]
  },
  {
    org: "Express Browser",
    role: "Founder's Office Intern",
    when: "Jun – Sep 2025",
    points: [
      "Collaborated with the founding team to formulate and execute the GTM strategy, acquiring 200+ active users in 2 months.",
      "Led community growth campaigns, driving a 140% month-over-month increase in user adoption and validating early product-market fit.",
      "Evaluated premium browser offerings and user behaviour to identify feature opportunities, contributing to an overall 30% user retention rate."
    ]
  },
  {
    org: "BorderPlus",
    role: "Product Development Intern",
    when: "Jul – Aug 2025",
    points: [
      "Worked with senior leadership, supporting product strategy, roadmap planning and feature prioritisation.",
      "Analysed 8+ competitors, benchmarked 20+ features and identified key market gaps to improve product positioning and user experience.",
      "Recommended 3 strategic feature enhancements, using market analysis and user insight, to improve customer retention."
    ]
  },
  {
    org: "DevLaunch",
    role: "Product & Growth Intern",
    when: "Apr – Jul 2025",
    points: [
      "Authored and published 10+ high-engagement LinkedIn content pieces, generating 25K+ impressions and boosting brand visibility.",
      "Hosted 3 live webinars and mentored 400+ students, increasing user sign-ups by 20% week-over-week through community engagement.",
      "Increased engagement by 35% through UX research, an onboarding redesign and co-developing 3+ features based on 100+ user insights."
    ]
  },
  {
    org: "Heltar",
    role: "Business Development Intern",
    when: "Dec 2024 – Jan 2025",
    points: [
      "Researched and documented 6+ WhatsApp automation use cases across industries, aiding the product roadmap and supporting B2B outreach.",
      "Designed and implemented customised chatbot workflows integrating WhatsApp Forms via API, enabling live client demos.",
      "Co-managed an end-to-end client project and authored 2 SEO-rich blogs, enhancing product adoption, organic outreach and discoverability."
    ]
  },
  {
    org: "PW (PhysicsWallah)",
    role: "Student Mentor",
    when: "Apr 2024 – Jan 2025",
    points: [
      "Facilitated 100+ sessions and mentored 500+ students.",
      "Worked with a team of 15 mentors to design and run tutoring strategies."
    ]
  },
  {
    org: "Kunduz",
    role: "Subject Matter Expert",
    when: "Feb – Dec 2024",
    points: [
      "Solved students' academic questions as a Subject Matter Expert on Kunduz's doubt-solving platform."
    ]
  }
];

/* ---------------- EXPERIENCES (leadership, community, mentoring) ---------------- */
const EXPERIENCES = [
  {
    org: "TEDxIITKharagpur",
    role: "Coordinator · Co-organiser · Sponsorship & Finance Head",
    when: "2024 – present",
    text: "Co-organised the 10th edition end to end: sponsorships, speaker curation, logistics and design. As Sponsorship & Finance Head I brought in AIGF, Nippon India and Cavin's (₹4L+) and worked with 7+ speakers."
  },
  {
    org: "Student Welfare Group, IIT Kharagpur",
    role: "Mentor",
    when: "Aug 2025 – Jul 2026",
    text: "Mentored first-year students through their transition to IIT Kharagpur, helping them settle into academics, hall life and campus."
  },
  {
    org: "Institute Wellness Group",
    role: "Student Member",
    when: "2024 – 25",
    text: "Planned and ran 10+ campus-wide events on a ₹124K budget, reaching 5,000+ students. These included KHAT, a letter-writing drive with 2,000+ letters, and Dinner With Chefs across 21 halls. One of our reels crossed 13K views."
  },
  {
    org: "LBS Hall of Residence",
    role: "Secretary, Social & Cultural",
    when: "Jan – Jun 2024",
    text: "Led the hall's social and cultural calendar for 1,800+ residents, organising intra-hall events with 1,000+ participants."
  },
  {
    org: "Think India IIT KGP",
    role: "Core Team Member",
    when: "2024 – 25",
    text: "Led 8+ national and community events, took engineering outreach to rural schools for 100+ students, and organised a self-defence workshop for 100+ women."
  },
  {
    org: "Maharashtra Mandal",
    role: "Head of Content & Social Media",
    when: "2025 – 26",
    text: "Grew from Associate Member to SubHead to Head of Content & Social Media, and now leads the society's content and social presence."
  },
  {
    org: "The Rap Society, IIT Kharagpur",
    role: "Member",
    when: "Oct 2023 – Jan 2025",
    text: "Wrote and performed my first rap, about hostel life, at open mics across campus, and competed in Rapmania at Spring Fest 2024, one of Asia's largest college cultural festivals."
  }
];

/* ---------------- COMPETITIONS ---------------- */
const slides = (id, n) => Array.from({ length: n }, (_, i) => `assets/competitions/${id}/${String(i + 1).padStart(2, "0")}.webp`);
const COMPETITIONS = [
  {
    rank: "Gold",
    title: "Amorist: D2C strategy",
    comp: "General Championship Case Study",
    team: "IIT Kharagpur",
    text: "A 3-year roadmap projecting 3× revenue and breakeven in 1.8 years. Repricing raised contribution margin to 43.5% and LTV:CAC to 1.7×.",
    tier: 1,
    id: "amorist",
    kind: "GC Business Strategy Case · D2C fragrance",
    blurb:
      "Amorist is an Indian D2C brand selling affordable luxury fragrances. It was growing on discounts and losing money on every new customer. Our plan: turn a promo-driven brand into one people choose for identity, and make the unit economics work.",
    tags: ["Market sizing", "Segmentation", "Pricing", "Unit economics", "Channel strategy", "3-year plan"],
    images: slides("amorist", 11),
    study: {
      "The problem": [
        "Brand: generic visuals and an invisible founder, so no emotional pull and weak recall.",
        "Pricing: permanent ~50% discounts (MRP ₹2,499, sold at ₹1,249), which eroded margins and premium perception.",
        "Acquisition: almost entirely paid D2C, with high CAC and weak trust signals.",
        "Retention: no loyalty system, so customers bought once and left. LTV:CAC was stuck below 1."
      ],
      "The customers":
        "Three segments: the Promo-Hunter (high acquisition, high churn), the Identity Seeker (the core target for defensibility) and the Occasion Buyer (gifting and travel). The path to profit is moving growth from subsidised trial to lifetime value from Identity Seekers.",
      "What we recommended": [
        "Positioning: \"A scent for the unseen you\", with the founder as the face of the brand and a \"Behind the Scent\" content series.",
        "A 15 ml discovery funnel as a trial gateway (not a standalone SKU), with upgrade credit towards the 100 ml bottle.",
        "Pricing: a fixed ₹1,249 real price for the 100 ml signature bottle, with seasonal promotions instead of always-on discounts.",
        "Channels: D2C-led, with pop-ups and marketplaces for discovery, plus corporate gifting as a stable B2B engine.",
        "A post-purchase journey: trial → feedback → personalised scent recommendations → upgrade → retention loop."
      ],
      "The numbers":
        "Over three years: blended CAC from ₹405 to ₹333, repeat purchase rate to 38%, CLV/CAC from 0.6× to 1.7×, revenue up about 3×, and breakeven at 1.8 years."
    }
  },
  {
    id: "trace",
    rank: "Case competition",
    title: "TRACE: AI that investigates KPIs",
    comp: "Accenture Innovation Challenge",
    team: "2026 · Team TRACE",
    kind: "Accenture Innovation Challenge 2026",
    when: "Aug 2026",
    text: "Dashboards show what changed; finding why takes days. TRACE is an AI investigation layer that turns a KPI drop into a tested, evidence-backed explanation and a next action.",
    blurb:
      "Trusted Root-cause Analysis & Contextual Explainability. Dashboards tell you WHAT changed; TRACE works out WHY, with evidence, confidence and a recommended next step. Built with Mobashshir and Eisa Shaiju.",
    tags: ["Root-cause analysis", "Hybrid RAG", "Hypothesis testing", "Decision intelligence", "B2B SaaS"],
    images: slides("trace", 5),
    tier: 2,
    study: {
      "The problem":
        "Business decisions are slow because the evidence is fragmented. When revenue drops, the answer is spread across sales data, CRM, inventory, support tickets, reviews and documents. Analysts spend days pulling it together, juggle competing explanations, and still end up with weak traceability.",
      "Why existing tools fall short":
        "BI monitors. LLMs narrate. Neither investigates. Dashboards show what happened; generic AI assistants explain what might have happened, without grounded evidence. TRACE sits between them as the investigation layer.",
      "How TRACE works": [
        "Detect a meaningful change in a KPI, then decompose it into drivers.",
        "Generate competing hypotheses and test them statistically instead of asking an LLM to guess.",
        "Retrieve supporting and contradicting evidence across structured and unstructured sources with hybrid RAG.",
        "Explain the result with a confidence score and citations, then recommend the next action, with a human in the loop.",
        "Store every investigation as decision memory, so the organisation gets smarter over time."
      ],
      "Business model":
        "B2B SaaS that lands with analysts and expands to teams, enterprises and an organisation-wide platform. The rollout goes from prototype to pilot on real customer data, then production and enterprise scale.",
      "The takeaway":
        "TRACE is not a dashboard replacement. It turns a plausible explanation into a defensible decision."
    }
  },
  {
    id: "pulserad",
    rank: "Case competition",
    title: "PulseRad SafeQueue",
    comp: "GE HealthCare Case Competition",
    team: "Team SynerPheonix",
    kind: "GE HealthCare case competition",
    when: "Aug 2026",
    text: "Radiologists are the attention bottleneck. SafeQueue checks whether an AI alert is reliable enough before it is allowed to reorder the radiology worklist.",
    blurb:
      "From AI alerts to safe prioritisation. The problem isn't more images; it's knowing which one deserves attention first. SafeQueue adds a reliability gate between AI findings and the radiologist's worklist.",
    tags: ["Healthcare AI", "Human-in-the-loop", "Reliability gate", "AWS HealthImaging"],
    images: slides("pulserad", 3),
    tier: 2,
    study: {
      "The problem":
        "Imaging volume and complexity keep rising, while radiologists remain the final attention bottleneck. Outpatient turnaround times more than doubled between 2014 and 2023, and in the emergency department a single CT can add up to 150 minutes to a patient's stay. Urgent studies compete with routine ones, and too many AI alerts cause fatigue.",
      "The insight":
        "An AI flag is not the same as a reliable priority. Model confidence, image quality and missing clinical context all change how much an alert should be trusted.",
      "What we built": [
        "A reliability gate: before AI can influence the worklist, it checks model confidence, image quality, uncertainty and whether the study is within the model's intended scope.",
        "SafeQueue then prioritises high-confidence cases, keeps moderate ones in standard review, and abstains when the signal is weak.",
        "Every decision is explained to the clinician, who can override it. Feedback flows back into the system.",
        "The architecture runs on AWS HealthImaging and open DICOM standards, with audit logs, HIPAA-aligned security and PACS/EHR integrations."
      ],
      "The takeaway":
        "We don't just ask AI what it sees. We ask whether it is reliable enough to change what the clinician sees first. It supports decisions; it does not diagnose."
    }
  },
  {
    id: "raamcare",
    rank: "Case competition",
    title: "RaamCare 2–4",
    comp: "Raam Group Case Competition",
    team: "Track 2",
    kind: "Raam Group case competition · auto retail",
    when: "Dec 2026",
    text: "Mass-market car owners leave authorised service once the warranty ends: 88% come back in Year 1, only 40% in Year 2. A Year 2–4 retention programme built on value, convenience and trust.",
    blurb:
      "Cutting service drop-off in Year 2. Raam Group sells and services cars across brands and cities, but customers drift to local garages once the warranty ends. RaamCare 2–4 makes authorised service harder to leave, without competing purely on price.",
    tags: ["Retention", "Root-cause analysis", "Membership design", "Pilot design", "Auto retail"],
    images: slides("raamcare", 5),
    tier: 2,
    study: {
      "The shift":
        "Margins on new cars are thin (2–5%), so dealer profit is moving to after-sales: service, parts and accessories over the whole ownership journey. Customers now judge the experience, not just the repair, and they expect transparency. The dealership that owns the ownership journey owns the customer.",
      "The problem":
        "Raam has scale (60+ outlets, 15+ cities, 2,500+ employees), but mass-market retention falls sharply once the warranty ends. In an illustrative cohort of 100 customers, 88 return for service in Year 1 and only 40 in Year 2.",
      "Why customers leave": [
        "Price gap: local garages are 30–40% cheaper, and the premium becomes visible.",
        "Convenience gap: local garages are closer, faster and easier to schedule.",
        "Perceived value gap: for routine maintenance on an older car, \"good enough\" feels the same."
      ],
      "What we proposed": [
        "RaamCare membership (annual or 2-year): prepaid planned service, parts discounts and priority support, priced below paying for each visit, so the premium becomes predictable.",
        "Remove friction: flexible slots, pickup and drop from home or work, live updates and digital billing.",
        "Build trust: a Digital Vehicle Passport with live service updates, digital records and genuine-parts proof.",
        "A phased pilot: 5–8 outlets with a control group, then measure, optimise and scale across outlet clusters."
      ],
      "Expected impact":
        "Targets: Year-2 retention from 40% to 60%, ₹1.17–1.33 Cr of annual service revenue recovered (a derived estimate), +10–15 points in CSAT/NPS, and 20–30% more service visits per vehicle."
    }
  },
  {
    rank: "Case study",
    title: "MagentaCard",
    comp: "General Championship Product Management",
    team: "IIT Kharagpur",
    text: "Growth for a telecom-backed card product: pre-filled onboarding, frictionless KYC (target 60–70% activation), and AutoPay and loyalty for retention.",
    tier: 3,
    id: "magentacard",
    kind: "GC Product Management · Deutsche Telekom fintech",
    blurb:
      "MagentaCard is Deutsche Telekom's payment card in Germany. People didn't discover it at the right moment, didn't form a habit, and saw it as \"just for telecom bills\". We redesigned how it is acquired, activated and kept in use, starting from moments when users are already paying.",
    tags: ["Market sizing", "Acquisition funnel", "Retention", "Trust & privacy", "Metrics", "GTM"],
    images: slides("magentacard", 9),
    study: {
      "The context":
        "Germany is shifting from cash to cards and wallets. Cash usage fell from 74% to 51%, and digital payments are growing at 14%+ a year. Telekom already has the users in its Magenta app, but the card is not top of mind.",
      "Four gaps": [
        "Acquisition: generic marketing instead of high-intent telecom moments.",
        "Retention: users try it once, then go back to their existing cards.",
        "Value perception: seen as \"just for telecom\", with no reason to choose it over cashback cards and neobanks.",
        "Trust and privacy: people hesitate to trust a telecom company with fintech, and GDPR compliance was not communicated."
      ],
      "What we proposed": [
        "Contextual activation: offer the card exactly when the user is paying a bill, recharging or renewing a plan, with pre-filled data and low-friction KYC.",
        "CRM recovery for drop-offs at every step of onboarding.",
        "Make it the default for telecom payments, with AutoPay and Apple/Google Pay provisioning to build a habit.",
        "A membership ecosystem: spending earns extra data, roaming, travel and lifestyle perks, not just cashback.",
        "Transparent data use and privacy controls, plus Magenta AI support to answer questions in the app."
      ],
      "How we'd measure it":
        "North star: monthly active spenders. Targets: 40–50% of activated users, 12–18% prompt click-through, 60–70% activation, 70–80% first transaction and 45–55% 30-day repeat usage, rolled out over 12 months."
    }
  },
  {
    rank: "Case study",
    title: "Fitpass",
    comp: "Open IIT Product Management",
    team: "Team A66",
    text: "Benchmarked India's digital-fitness market, defined MAU, churn, NPS and CLV, and proposed an AI roadmap with AR scanning and wearable integrations.",
    tier: 3,
    id: "fitpass",
    kind: "Open IIT Product Management · Team A66",
    blurb:
      "Fitpass is India's largest fitness membership service. We looked at how to increase retention, integrate technology better and build community, through personalisation, gamification and an AI fitness coach.",
    tags: ["Market research", "User personas", "Competitor analysis", "GTM", "KPIs"],
    images: slides("fitpass", 10),
    study: {
      "The context":
        "India's fitness app market is growing fast, and Fitpass leads it with 8,100+ gyms across 75+ cities. But competitors like HealthifyMe and cult.fit compete on AI coaching and content, and Fitpass's app and in-person experience were weak spots.",
      "Who we designed for":
        "Four personas: a busy software engineer who travels, a 22-year-old beginner on a budget, a retired teacher who needs low-impact exercise, and a homemaker who struggles to find time.",
      "What we proposed": [
        "Personalisation: tailored workouts from age, occupation and health conditions, adapting as users progress.",
        "Gamification: virtual challenges with friends and family, leaderboards, and rewards synced with fitness trackers.",
        "An A–Z Fitness Coach: AR body scanning, wearable integrations and real-time health insights."
      ],
      "Go-to-market":
        "Three phases over 12 months: launch and awareness, growth with corporate and community partnerships, then market leadership with deeper AI personalisation. Success is measured on acquisition, engagement (DAU/MAU), churn, lifetime value and NPS."
    }
  },
  {
    id: "qpocabs",
    rank: "Case study",
    title: "QPo Cabs: Ride-hailing in Chennai",
    comp: "Open IIT Case Study",
    team: "Team C71",
    kind: "Open IIT Case Study · mobility",
    text: "A market-entry strategy for an affordable, safety-first ride-hailing start-up in Chennai: hotel partnerships, women drivers through NGOs, ML demand forecasting and transparent fares.",
    blurb:
      "QPo Cabs is an affordable, safety-first ride-hailing start-up competing with Ola, Uber and Rapido. We built its strategy to grow in Chennai, where autos are everywhere but fares and availability are unpredictable.",
    tags: ["Market sizing", "SWOT", "User personas", "Demand forecasting", "GTM", "KPIs"],
    images: slides("qpocabs", 8),
    tier: 3,
    study: {
      "The context":
        "India's ride-hailing market is growing quickly but is dominated by Ola, Uber and Rapido. QPo's edge is affordable shared rides, safety features like SOS buttons, dash cameras and live tracking, and women-only rides. Its weaknesses are a small driver network and low brand recognition.",
      "Who we designed for":
        "Six personas, from an IT professional and a college student to a tourist, a school student, a hotel manager and an experienced auto driver, each with different needs around safety, price and reliability.",
      "What we proposed": [
        "Hotel partnerships: put QPo in front of the 1.3 million tourists a month who rely on autos.",
        "Recruit and train women drivers through NGOs like ANEW, IWDI and WEEDS, building trust as a safe option.",
        "ML demand forecasting and hotspot management to cut the average 9-minute wait and pre-position drivers.",
        "Transparent fares: riders can propose a fare that drivers accept or negotiate, which also helps under-served areas."
      ],
      "Go-to-market":
        "Three phases over 12 months, from core infrastructure and early partnerships, to demand forecasting and tech features, to QPo Premium and full hotel coverage. Success is tracked on DAU/MAU, CAC, driver retention, rides per driver and NPS."
    }
  },
  {
    id: "inhaler",
    rank: "Case study",
    title: "Smart Inhaler",
    comp: "Product Design Case",
    team: "IIT Kharagpur",
    kind: "Product design · health hardware",
    text: "Up to 80% of asthma patients use their inhaler wrong. A ₹1,272 IoT add-on that corrects angle and timing in real time, watches air quality and sends an SOS in emergencies.",
    blurb:
      "262 million people have asthma, and about 80% of them misuse their inhalers. We designed a low-cost smart inhaler that guides every dose, warns about triggers and calls for help when it matters.",
    tags: ["Problem research", "Competitor analysis", "IoT / ESP32", "Costing", "Healthcare"],
    images: slides("inhaler", 12),
    tier: 3,
    study: {
      "The problem":
        "Inhalers only work if they are used correctly, and most aren't. Up to 35% of adults hold them at the wrong angle, and even a 5° tilt sends 28% more of the drug to the throat instead of the lungs. About 45% get the press-and-breathe timing wrong, and nothing warns patients about the air around them or calls for help during a severe attack.",
      "Why existing products fall short":
        "CapMedic, Amiko Respiro and Hailie track usage, but none combine real-time angle correction, inhalation monitoring, air-quality sensing and an emergency SOS, and they cost around $99.",
      "What we designed": [
        "Better medicine delivery: a motion sensor checks the angle, a pressure sensor checks inhalation flow, and a force sensor checks press–inhale timing, with LED and haptic feedback.",
        "Smart usage data: every dose is logged for personalised monitoring and, anonymised, for population-level research.",
        "Preventive safety: a BME680 sensor tracks humidity and VOCs to warn about triggers, and a GSM module sends an SOS to caregivers when repeated rapid use signals distress."
      ],
      "Cost":
        "A hardware bill of materials of ₹997, or ₹1,272 a unit fully landed for a 1,000-unit pilot, which is 3–6× cheaper than existing smart inhalers.",
      "What's next":
        "Machine learning to predict worsening conditions from breathing patterns, and integration with hospital and telemedicine platforms for remote monitoring."
    }
  }
];

/* ---------------- SKILLS ---------------- */
const SKILLS = [
  { group: "Product", icon: "compass", items: ["Discovery", "PRDs", "Prioritisation", "Market sizing", "GTM", "A/B testing", "Funnels & cohorts", "Business modelling"] },
  { group: "AI / ML", icon: "cpu", items: ["PyTorch", "TensorFlow", "LangChain", "LangGraph", "RAG", "Agents & MCP", "Computer vision", "NLP / Transformers"] },
  { group: "Engineering", icon: "code", items: ["Python", "TypeScript", "SQL", "C++", "React / Next.js", "FastAPI", "Streamlit", "Supabase"] },
  { group: "Tools", icon: "tool", items: ["Figma", "Jira", "Notion", "Power BI", "Excel", "Git", "Hugging Face", "Claude Code", "SolidWorks", "ANSYS"] }
];

const COURSEWORK = [
  "Programming and Data Structures (Theory + Lab)",
  "Artificial Intelligence (AI61005)",
  "Embedded Machine Learning",
  "Stanford CS229: Machine Learning (MOOC)",
  "Stanford CS230: Deep Learning (MOOC)",
  "Stanford CME295: Transformers & LLMs (MOOC)",
  "Probability and Statistics",
  "Linear Algebra",
  "Advanced Calculus",
  "Numerical Analysis",
  "Complex Analysis",
  "Operations Research",
  "Design of Machine Elements",
  "Computer Integrated Manufacturing",
  "Entrepreneurship Essentials",
  "Science and Humanism"
];

/* ---------------- ARTICLES ---------------- */
const WRITING = [
  { platform: "Medium", title: "The Product That Didn't Want to Be a Dating App", blurb: "How YouTube became YouTube by dropping its original idea and watching what people actually uploaded.", href: "https://medium.com/@mulaniaadil/the-product-that-didnt-want-to-be-a-dating-app-1f91672bb761" },
  { platform: "Medium", title: "How Tesla Broke the Other Cars First", blurb: "Not a car story, but a positioning one: how Tesla changed what luxury was supposed to mean.", href: "https://medium.com/@mulaniaadil/how-tesla-broke-the-other-cars-first-b9586a365284" },
  { platform: "Medium", title: "The Most Underrated Idea in Product Thinking", blurb: "The gap between building something useful and building something people come back to without thinking.", href: "https://medium.com/@mulaniaadil/the-most-underrated-idea-in-product-thinking-b098197108a1" },
  { platform: "Medium", title: "How to Catch Time Again", blurb: "Forty-five childhood photos, a cousin with VCR tapes, and what we lose when we stop recording.", href: "https://medium.com/@mulaniaadil/how-to-catch-time-again-aa7fd7c8a5ff" },
  { platform: "Medium", title: "More on Medium", blurb: "Everything I've written, in one place.", href: "https://medium.com/@mulaniaadil" }
  // TODO: add LinkedIn posts here, e.g.
  // { platform: "LinkedIn", title: "...", blurb: "...", href: "https://..." },
];

/* ---------------- SOCIALS ---------------- */
const SOCIALS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aadilmulani", icon: "linkedin" },
  { label: "GitHub", href: "https://github.com/mulaniaadil", icon: "github" },
  { label: "Topmate", href: "https://topmate.io/mulaniaadil/", icon: "calendar" },
  { label: "Medium", href: "https://medium.com/@mulaniaadil", icon: "book" },
  { label: "Instagram", href: "https://www.instagram.com/mulaniaadil_/", icon: "instagram" }
];
