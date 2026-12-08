// TrueHue - Archetypes and Personality Color Profiles
// Comprehensive Psychometric Analysis for all 12 Dual-Color Combinations + Color Fundamentals

const COLOR_PROFILES = {
  red: {
    color: "red",
    title: "RED – The Driver",
    archetype: "The Driver",
    motto: "Action, Impact & Resolution",
    keywords: ["Confident", "Ambitious", "Decisive", "Competitive", "Action-Oriented"],
    description: "Reds are natural catalysts propelled by an instinctual desire to solve problems, overcome barriers, and produce measurable results. Unfazed by ambiguity or pressure, they cut through hesitation and steer groups toward victory.",
    accent: "#E04848",
    lightAccent: "rgba(224, 72, 72, 0.12)",
    gradient: "linear-gradient(135deg, #FF6B6B 0%, #E04848 100%)",
    glow: "rgba(224, 72, 72, 0.25)"
  },
  blue: {
    color: "blue",
    title: "BLUE – The Thinker",
    archetype: "The Thinker",
    motto: "Precision, Truth & Integrity",
    keywords: ["Analytical", "Logical", "Organised", "Thoughtful", "Detail-Oriented"],
    description: "Blues are the intellectual anchors of any organization. Guided by empirical logic, methodical discipline, and high standards, they verify facts, anticipate blind spots, and craft robust systems that endure.",
    accent: "#2563EB",
    lightAccent: "rgba(37, 99, 235, 0.12)",
    gradient: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
    glow: "rgba(37, 99, 235, 0.25)"
  },
  yellow: {
    color: "yellow",
    title: "YELLOW – The Influencer",
    archetype: "The Influencer",
    motto: "Inspiration, Connection & Energy",
    keywords: ["Social", "Enthusiastic", "Creative", "Expressive", "Optimistic"],
    description: "Yellows bring vital spark and magnetism into human dynamics. They perceive possibilities where others see walls, communicate with contagious optimism, and build bridges between diverse minds through storytelling and warmth.",
    accent: "#D97706",
    lightAccent: "rgba(217, 119, 6, 0.14)",
    gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
    glow: "rgba(217, 119, 6, 0.25)"
  },
  green: {
    color: "green",
    title: "GREEN – The Supporter",
    archetype: "The Supporter",
    motto: "Harmony, Empathy & Steadfastness",
    keywords: ["Patient", "Empathetic", "Dependable", "Calm", "Cooperative"],
    description: "Greens provide the steady emotional bedrock of communities. Patient, deeply empathetic, and trustworthy, they excel in active listening, consensus building, and maintaining quiet resilience when chaos swirls around them.",
    accent: "#059669",
    lightAccent: "rgba(5, 150, 105, 0.12)",
    gradient: "linear-gradient(135deg, #10B981 0%, #047857 100%)",
    glow: "rgba(5, 150, 105, 0.25)"
  }
};

const ARCHETYPES = {
  // -------------------------------------------------------------------------
  // RED DOMINANT
  // -------------------------------------------------------------------------
  "red-yellow": {
    id: "red-yellow",
    primary: "red",
    secondary: "yellow",
    combinationName: "The Trailblazer",
    subtitle: "Charismatic Driver & Visionary Catalyst",
    tagline: "Marrying bold decisiveness with infectious energy to build ambitious movements.",
    overallDescription: "As a Trailblazer, your primary Red driver propels you to act decisively and take command, while your secondary Yellow brings magnetic charisma, optimism, and verbal flair. You don't just solve problems—you turn solutions into exciting crusades that people want to rally behind. You move at lightning speed, get bored by rigid micro-management, and thrive when tackling audacious challenges that require both strategic guts and social persuasion.",
    
    strengths: [
      "Incredible forward momentum: You convert abstract ideas into tangible reality faster than almost anyone.",
      "Inspirational leadership: You cast compelling visions and make difficult goals feel both exhilarating and achievable.",
      "Fearless under pressure: Crisis situations awaken your sharpest instincts rather than paralyzing you.",
      "Persuasive agility: You can read a room instantly and pivot your communication to win buy-in."
    ],
    weaknesses: [
      "Impatience with operational details: You can prematurely declare victory before administrative loose ends are tied up.",
      "Tendency to steamroll slower thinkers: Your rapid processing speed can accidentally leave quiet team members feeling overwhelmed.",
      "Overcommitting on impulse: Your Yellow optimism paired with Red ambition can lead you to launch more projects than can be sustainably nurtured.",
      "Low tolerance for repetitive maintenance: Once the initial thrill of conquering a frontier fades, your attention wanders."
    ],
    communication: {
      style: "Direct, dynamic, high-energy, and persuasive. You speak in big-picture headlines, move quickly from problem to remedy, and appreciate punchy, candid dialogue.",
      frustrations: "Passive aggression, indecisiveness, endless meetings without clear action items, and people who shoot down innovative ideas with bureaucratic caution.",
      tipsForOthers: "Be concise, bring solutions rather than just complaints, match their forward energy, and don't take their rapid, direct feedback as personal animosity."
    },
    challenges: "You tackle crises head-on with a combination of fearless initiative and improvisational brilliance. You refuse to accept defeat, reframing obstacles as puzzles waiting to be cracked.",
    groupDynamics: "You naturally occupy the front of the room. In groups, you act as the engine of pace and inspiration, pushing everyone out of comfort zones and demanding excellence while keeping team spirit vibrant.",
    decisionMaking: "Fast, intuitive, and outcome-oriented. You synthesize the key facts rapidly, weigh the upside, trust your gut, and adjust course on the fly rather than waiting for 100% certainty.",
    motivations: {
      fuel: "Autonomy, visible breakthroughs, high-stakes challenges, recognition, and the freedom to pioneer new ideas.",
      drain: "Micromanagement, slow consensus committees, mundane administrative paperwork, and overly conservative cultures."
    },
    newExperiences: "You approach new experiences with hungry anticipation. You view unfamiliar terrain as an opportunity to test your capability and expand your sphere of influence.",
    idealEnvironments: "Fast-paced, entrepreneurial, merit-based environments with high autonomy, charismatic collaborators, and ambitious targets.",
    howOthersPerceive: {
      firstImpression: "A magnetic, confident force of nature who commands attention and radiates ambition.",
      longTermReality: "A deeply loyal champion of those who pull their weight, though occasionally exhausting in your relentless push for more."
    },
    insights: {
      unrealisedThings: [
        "Your casual offhand suggestions are often interpreted by others as urgent non-negotiable mandates.",
        "Your public confidence can sometimes intimidate people into withholding valuable contrarian insights.",
        "You actually crave quiet moments of appreciation far more than your tough, self-sufficient exterior suggests."
      ],
      unexpectedTrait: "A surprisingly tender protectiveness over teammates who show genuine loyalty and hard work.",
      strongestAdvantage: "Your unique ability to ignite enthusiasm and decisive execution simultaneously.",
      growthArea: "Mastering the art of pause: Practicing intentional patience for operational foundations and listening before declaring the direction."
    },
    compatibility: {
      red: "High-voltage synergy when aligned on targets; risk of head-to-head power struggles if territories overlap.",
      blue: "Essential complement. Blue grounds your velocity with rigorous analysis, provided you don't dismiss their caution as pessimism.",
      yellow: "Vibrant and fun creative explosion. You share infectious optimism, but need designated project managers to ensure execution.",
      green: "Deep grounding. Green offers the calm stability and empathetic care that prevents you from burning yourself and others out."
    }
  },

  "red-blue": {
    id: "red-blue",
    primary: "red",
    secondary: "blue",
    combinationName: "The Strategist",
    subtitle: "Calculated Commander & Systematic Operator",
    tagline: "Combining fierce decisive drive with airtight logical precision.",
    overallDescription: "As a Strategist, you possess one of the most formidable analytical-action profiles. Your primary Red gives you unwavering determination and ambition, while your secondary Blue equips you with disciplined logic, foresight, and systematic planning. You don't just charge into battle—you enter with mapped contingencies, calculated probabilities, and uncompromising standards of excellence. You despise sloppy execution, respect competence above all else, and consistently out-deliver expectations.",
    
    strengths: [
      "Strategic clarity: You effortlessly connect high-level goals with bulletproof, step-by-step operational roadmaps.",
      "High standards of excellence: You refuse to tolerate mediocre work, holding yourself and peers to top-tier benchmarks.",
      "Exceptional crisis containment: In chaos, you pair decisive authority with cool, dispassionate problem-solving.",
      "Objective discernment: You evaluate problems based on merit, data, and outcomes, entirely free of sentimental bias."
    ],
    weaknesses: [
      "Extreme self-reliance: You can struggle to delegate because you believe others will compromise on accuracy or speed.",
      "Perceived coldness: Your laser focus on metrics and results can come across as hyper-critical or emotionally distant.",
      "Discomfort with emotional ambiguity: You struggle when dealing with feelings that cannot be quantified or resolved logically.",
      "Risk of relentless burnout: Your internal bar keeps moving higher, leaving little room to celebrate intermediate wins."
    ],
    communication: {
      style: "Concise, factual, authoritative, and structured. You value clarity, data-backed assertions, and minimal conversational fluff.",
      frustrations: "Disorganization, excuses, emotional drama at work, vague handovers, and sloppy attention to details.",
      tipsForOthers: "Come prepared with data, avoid emotional pleading, stick to the agenda, and deliver on promises without excuses."
    },
    challenges: "You approach obstacles as architectural flaws to be diagnosed and engineered out of existence. You dissect variables, eliminate inefficiencies, and execute corrections with surgical resolve.",
    groupDynamics: "You act as the quality controller and strategic compass. You ensure that big dreams are grounded in realistic resource models and that every team member knows their exact deliverables.",
    decisionMaking: "Rigorous and decisive. You rapidly review the key metrics, dismiss irrelevant noise, weigh downside exposure, and commit firmly to the highest-probability path.",
    motivations: {
      fuel: "Conquering complex problems, building scalable systems, operational dominance, and professional competence.",
      drain: "Emotional politics, shifting rules, chaotic unorganized environments, and being forced to compromise on quality."
    },
    newExperiences: "Calculated exploration. You investigate new domains by researching foundational principles first, then testing execution in controlled, strategic increments.",
    idealEnvironments: "Professional, structured, high-performing cultures where competence is rewarded, meritocracy rules, and systems are treated with respect.",
    howOthersPerceive: {
      firstImpression: "Formidable, sharp, composed, and highly professional, if somewhat intimidating.",
      longTermReality: "An unshakable pillar of integrity and competence whose counsel and protection become invaluable in hard times."
    },
    insights: {
      unrealisedThings: [
        "People often perceive your neutral silence as silent disapproval or judgment.",
        "Your desire for perfection can stall others from taking preliminary initiatives.",
        "Colleagues frequently feel immense relief when you explicitly tell them their work is solid."
      ],
      unexpectedTrait: "An intensely private moral compass and loyalty that quietly shields team members from organizational turmoil.",
      strongestAdvantage: "Your rare duality: the engine to drive forward and the intellectual rigor to avoid common traps.",
      growthArea: "Developing emotional bandwidth: Acknowledging human limitations, offering proactive praise, and accepting that 90% accuracy delivered today beats 100% delivered too late."
    },
    compatibility: {
      red: "Mutual respect for speed and toughness. Highly effective if clear boundaries and domains of authority are respected.",
      blue: "Deep intellectual rhythm. You respect their meticulous accuracy, though you will push them to decide faster.",
      yellow: "A contrasting dance. Yellow brings creative freshness you lack, while you keep their chaotic impulses grounded.",
      green: "A balancing sanctuary. Green helps soften your edges and fosters the human warmth that your systematic nature forgets."
    }
  },

  "red-green": {
    id: "red-green",
    primary: "red",
    secondary: "green",
    combinationName: "The Guardian Leader",
    subtitle: "Protective Driver & Steadfast Champion",
    tagline: "Channeling decisive strength in service of people, loyalty, and enduring stability.",
    overallDescription: "As a Guardian Leader, you represent an uncommon and deeply grounding synthesis. Your primary Red gives you courage, decisiveness, and tenacity, while your secondary Green infuses you with empathy, patience, and fierce loyalty to your people. You don't lead for personal ego—you lead to protect, stabilize, and clear the path for your community. When external threats arise, your Red instincts stand firm; when tending to your inner circle, your Green warmth provides genuine safety.",
    
    strengths: [
      "Protective courage: You will fearlessly confront injustice, bureaucracy, or bad actors on behalf of your team.",
      "Pragmatic patience: You understand that people need time to adjust, yet you never lose sight of the mission.",
      "Deeply dependable: If you give your word to accomplish something, it is as good as done.",
      "Balanced authority: You command respect without needing to be loud or tyrannical."
    ],
    weaknesses: [
      "Carrying the weight of the world: You absorb both operational stress and emotional burdens, leading to sudden exhaustion.",
      "Internal conflict between speed and harmony: You can feel torn between the urge to push forward fast (Red) and the desire not to upset people (Green).",
      "Stubborn loyalty to underperformers: You may protect struggling peers long past the point of reasonable turnaround.",
      "Bottled resentment: You rarely complain, but when your threshold is breached, your anger can be surprisingly intense."
    ],
    communication: {
      style: "Firm, grounded, calm, and sincere. You speak with quiet authority, listen attentively, and address issues respectfully without theatrics.",
      frustrations: "Selfishness, dishonesty, individuals who mistreat vulnerable peers, and reckless disruption for disruption's sake.",
      tipsForOthers: "Be honest, show genuine commitment, don't play political games, and respect the trust they extend to you."
    },
    challenges: "You stand firm like a breakwater in stormy seas. You shoulder responsibility calmly, defend your team from external panic, and quietly take whatever hard steps are needed to secure safety.",
    groupDynamics: "You are the protective backbone of any group. Members naturally turn to you when uncertainty strikes because you provide both strategic direction and genuine emotional reassurance.",
    decisionMaking: "Considered and mission-oriented. You determine what is best for the long-term health of both the project and the people, refusing to sacrifice either for cheap shortcuts.",
    motivations: {
      fuel: "Defending important causes, building tight-knit and loyal teams, meaningful accomplishments, and peace of mind.",
      drain: "Toxic office politics, chronic instability, callous management, and disloyalty."
    },
    newExperiences: "Thoughtfully measured. You embrace change when it clearly improves conditions for your team, but resist frivolous disruption that threatens harmony.",
    idealEnvironments: "Mission-driven organizations, collaborative teams with strong values, and environments where loyalty and hard work are genuinely respected.",
    howOthersPerceive: {
      firstImpression: "A grounded, sturdy presence who exudes quiet confidence and understated capability.",
      longTermReality: "An indispensable ally whose loyalty runs deep and whose strength becomes legendary when tested."
    },
    insights: {
      unrealisedThings: [
        "People often rely on you as their emotional crutch without realizing how much pressure you are holding.",
        "Your silence in disagreements is often mistaken for consent, when you are actually quietly assessing your boundaries.",
        "You rarely grant yourself the same patience and grace you generously extend to everyone else."
      ],
      unexpectedTrait: "A hidden reservoir of fierce, unapologetic competitiveness when your values or loved ones are challenged.",
      strongestAdvantage: "Your ability to be both strong and kind, decisive yet empathetic.",
      growthArea: "Vocalizing your personal needs early: Setting healthy boundaries before your deep reserves of patience are depleted."
    },
    compatibility: {
      red: "You appreciate their drive, but you will hold the line if their bluntness hurts team morale.",
      blue: "Constructive alliance. You respect their logic and integrity, offering the human touch that their systems require.",
      yellow: "You enjoy their brightness and enthusiasm, though you occasionally have to rein in their impractical tangents.",
      green: "Comfortable and deeply trusting. Mutual loyalty is high, though you must supply the decisive momentum."
    }
  },

  // -------------------------------------------------------------------------
  // BLUE DOMINANT
  // -------------------------------------------------------------------------
  "blue-red": {
    id: "blue-red",
    primary: "blue",
    secondary: "red",
    combinationName: "The Architect",
    subtitle: "Strategic Realist & Precision Builder",
    tagline: "Harnessing deep empirical analysis to execute high-impact, permanent solutions.",
    overallDescription: "As an Architect, you possess an intellectual engine geared for strategic mastery. Your primary Blue seeks objective truth, structural elegance, and empirical accuracy, while your secondary Red gives you an uncompromising will to see your insights implemented in the physical world. You are not an armchair theorist—you are an intellectual engineer who diagnoses complex systemic flaws and drives structural reforms with relentless discipline and razor-sharp logic.",
    
    strengths: [
      "Incisive root-cause diagnostics: You see through superficial symptoms to the core structural flaws of any problem.",
      "Airtight execution: Your plans are stress-tested, resilient to edge cases, and built to survive real-world turbulence.",
      "Uncompromising intellectual integrity: You never compromise on factual truth or professional standards for political ease.",
      "High operational stamina: Once locked onto a complex goal, you maintain methodical discipline until victory."
    ],
    weaknesses: [
      "Hyper-critical scrutiny: You spot flaws in seconds, which can make others feel their efforts are never appreciated.",
      "Impatience with illogic: You find it exhausting to deal with emotional reasoning or ungrounded opinions.",
      "Reluctance to release imperfect drafts: Your Blue perfectionism can delay launch dates if you feel a flaw remains.",
      "Intimidating directness: When correcting errors, you focus solely on accuracy and can unintentionally bruise egos."
    ],
    communication: {
      style: "Precise, articulate, objective, and dense with insight. You frame arguments around logic, data, and cause-and-effect.",
      frustrations: "Wishful thinking, unverified assertions, vague buzzwords, emotional blackmail, and intellectual laziness.",
      tipsForOthers: "Bring verified evidence, structure your thoughts before speaking, invite their critique, and accept their direct feedback as intellectual respect."
    },
    challenges: "You analyze obstacles with icy calm. You strip emotion away from the crisis, construct a contingency matrix, and methodically engineer your way out with surgical precision.",
    groupDynamics: "You are the intellectual gatekeeper. You challenge assumptions, refine methodology, and ensure the team's ambitions are grounded in reality and disciplined execution.",
    decisionMaking: "Data-driven, deliberate, and definitive. You eliminate variables, test edge cases, and once the data points to the optimal path, you commit with Red decisiveness.",
    motivations: {
      fuel: "Autonomy to solve high-complexity puzzles, building scalable systems, objective truth, and undisputed professional mastery.",
      drain: "Superficial projects, chaotic leadership, emotional drama, and being forced to rubber-stamp substandard work."
    },
    newExperiences: "Methodical expansion. You study new territories deeply before stepping forward, ensuring you understand the governing laws before taking action.",
    idealEnvironments: "Technically demanding, intellectually stimulating environments with high standards, clear protocols, and minimal political theater.",
    howOthersPerceive: {
      firstImpression: "Brilliant, composed, aloof, and remarkably competent.",
      longTermReality: "A master craftsman and indispensable strategist whose standards elevate everyone around them."
    },
    insights: {
      unrealisedThings: [
        "Your intellectual critique often feels like a personal rejection to colleagues who tie their identity to their ideas.",
        "People hesitate to bring you half-formed creative concepts for fear you will dissect them prematurely.",
        "Your quiet nod of approval holds ten times more weight for peers than a flood of generic compliments."
      ],
      unexpectedTrait: "A dry, razor-sharp sense of humor that catches people completely off guard.",
      strongestAdvantage: "Your ability to be both intellectually rigorous and practically dangerous.",
      growthArea: "Cultivating constructive encouragement: Praising progress along the way rather than waiting for 100% perfection."
    },
    compatibility: {
      red: "Mutual respect for competence. You keep their boldness from walking off cliffs; they push you to execute faster.",
      blue: "Flawless intellectual alignment. Extremely productive, though both of you must watch out for over-analysis.",
      yellow: "Friction and brilliance. Yellow brings vital vitality and creative angles, but tests your patience for rigor.",
      green: "Peaceful collaboration. Green values your steady reliability; you appreciate their quiet, undemanding presence."
    }
  },

  "blue-yellow": {
    id: "blue-yellow",
    primary: "blue",
    secondary: "yellow",
    combinationName: "The Innovative Thinker",
    subtitle: "Conceptual Designer & Strategic Storyteller",
    tagline: "Bridging analytical rigor with creative imagination to turn complex data into captivating insight.",
    overallDescription: "As an Innovative Thinker, your mind holds a rare dialogue between analytical depth (Blue) and creative spark (Yellow). You can immerse yourself in data, logic, and meticulous research, and then effortlessly translate those complex concepts into compelling narratives, visual metaphors, and human-centered designs. You bring elegance to engineering and structure to art, making you an exceptional communicator of deep, intricate ideas.",
    
    strengths: [
      "Translating complexity: You turn opaque, intimidating data into clear, engaging, and memorable concepts.",
      "Lateral problem-solving: You connect disparate fields, discovering inventive patterns others overlook.",
      "High aesthetic and logical standards: You care about both functional accuracy and presentation beauty.",
      "Engaging intellectual curiosity: You ask profound, unexpected questions that spark curiosity in everyone around you."
    ],
    weaknesses: [
      "Internal cognitive tension: Your Blue wants to dig deeper and perfect the system, while your Yellow wants to share and move to the next shiny concept.",
      "Overthinking social interactions: You analyze conversations with diagnostic precision, sometimes second-guessing natural rapport.",
      "Perfectionist procrastination: You can spend weeks crafting the ideal framework before presenting it to the world.",
      "Sensitivity to intellectual dismissal: You feel deeply hurt when carefully formulated ideas are ignored or trivialized."
    ],
    communication: {
      style: "Articulate, expressive, thoughtful, and imaginative. You weave data with storytelling, analogies, and subtle wit.",
      frustrations: "Dogmatic thinking, intellectual arrogance, dry spreadsheets without human context, and superficial hype.",
      tipsForOthers: "Acknowledge both their analytical thoroughness and their creative flair; give them space to explore ideas before demanding final conclusions."
    },
    challenges: "You step back to conceptualize the problem from multiple perspectives. You research the principles, visualize alternative models, and craft an elegant, inventive solution.",
    groupDynamics: "You act as the intellectual bridge. You help technical specialists understand human needs, and help creative dreamers ground their visions in operational feasibility.",
    decisionMaking: "Thoughtful and holistic. You gather solid data, consider human and cultural impacts, explore creative scenarios, and select options that are both logically sound and inspiring.",
    motivations: {
      fuel: "Intellectual discovery, creative synthesis, elegant design, meaningful dialogue, and recognition for originality.",
      drain: "Mind-numbing repetition, rigid bureaucratic rules, dogmatic leaders, and environments hostile to fresh ideas."
    },
    newExperiences: "Insatiably curious. You enter new domains like a scholar-explorer, wanting to understand the underlying mechanics while savoring the sensory novelty.",
    idealEnvironments: "Innovative labs, multidisciplinary design studios, strategic think tanks, and cultures that reward both analytical depth and creative expression.",
    howOthersPerceive: {
      firstImpression: "Thoughtful, articulate, quirky, and surprisingly engaging.",
      longTermReality: "An intellectual treasure trove whose creative solutions and depth of insight continually surprise and delight."
    },
    insights: {
      unrealisedThings: [
        "You alternate between intense social extroversion and prolonged solitary hermit mode, confusing casual friends.",
        "Your presentations often pack so much information that audiences need time to digest the brilliance.",
        "You are far more emotionally perceptive of group subtleties than you let on."
      ],
      unexpectedTrait: "An intensely playful, whimsical side that emerges once you feel intellectually safe.",
      strongestAdvantage: "Your capacity to make profound, rigorous thinking accessible, beautiful, and compelling.",
      growthArea: "Embracing 'good enough': Releasing prototypes to the public before you feel they are 100% theoretically flawless."
    },
    compatibility: {
      red: "Stimulating balance. Red forces you to finish and launch; you protect Red from blind analytical oversights.",
      blue: "Deeply resonant. You share high standards, though your Yellow creativity adds a breath of fresh air.",
      yellow: "Lively and generative. You share enthusiasm for ideas, while your Blue ensures those ideas have genuine substance.",
      green: "Gentle and supportive. You find peace in their calm, non-judgmental presence."
    }
  },

  "blue-green": {
    id: "blue-green",
    primary: "blue",
    secondary: "green",
    combinationName: "The Conscientious Anchor",
    subtitle: "Methodical Specialist & Thoughtful Advisor",
    tagline: "Anchoring organizations with quiet accuracy, ethical consistency, and dependable care.",
    overallDescription: "As a Conscientious Anchor, you are the gold standard of reliability, thoroughness, and quiet wisdom. Your primary Blue equips you with an analytical eye, organizational discipline, and respect for truth, while your secondary Green infuses you with gentleness, patience, and empathetic consideration. You work quietly behind the scenes, catching errors before they escalate, maintaining ethical standards, and ensuring that systems serve human dignity rather than exploiting it.",
    
    strengths: [
      "Flawless reliability: When you take ownership of a responsibility, everyone sleeps soundly knowing it will be done right.",
      "Thoughtful, objective counsel: Friends and colleagues seek you out for unbiased, wise, and discreet guidance.",
      "High emotional and operational stability: You remain even-keeled, patient, and grounded when drama erupts.",
      "Exceptional quality control: You catch inconsistencies, ethical compromises, and subtle errors that everyone else missed."
    ],
    weaknesses: [
      "Extreme reluctance to disrupt the peace: You may withhold necessary criticism or downplay urgent issues to avoid friction.",
      "Resistance to sudden, chaotic change: Rapid pivots without adequate warning or preparation cause you severe internal stress.",
      "Tendency to hide your light under a bushel: You rarely self-promote, allowing less thorough people to claim credit.",
      "Paralysis by caution: When faced with high-risk decisions, you can over-research in hopes of finding a risk-free path."
    ],
    communication: {
      style: "Quiet, measured, polite, and precise. You listen thoroughly before speaking, choose your words deliberately, and avoid grandstanding.",
      frustrations: "Recklessness, broken promises, loud aggressive posturing, sudden plan changes, and sloppy corner-cutting.",
      tipsForOthers: "Give them time to think before demanding an answer, speak in a calm tone, show appreciation for their quiet efforts, and honor your commitments."
    },
    challenges: "You approach crises by anchoring reality. You assess the facts methodically, ensure people are supported, and quietly construct stable step-by-step procedures to restore order.",
    groupDynamics: "You are the silent pillar of the team. You keep track of commitments, safeguard process integrity, support struggling colleagues, and prevent costly, avoidable blunders.",
    decisionMaking: "Deliberate, thorough, and principled. You research the precedents, evaluate human impacts, verify details, and select options that minimize risk and protect stability.",
    motivations: {
      fuel: "Predictability, high ethical standards, deep quiet work, respectful colleagues, and knowing your work protects others.",
      drain: "Chaotic fire-drills, aggressive politics, constant interruptions, and working with unreliable collaborators."
    },
    newExperiences: "Cautious and reflective. You prefer to understand the terrain, read the instructions, and step in with a trusted companion rather than diving headfirst.",
    idealEnvironments: "Stable, well-managed, respectful environments that value accuracy, ethics, long-term craft, and sustainable work-life harmony.",
    howOthersPerceive: {
      firstImpression: "Calm, reserved, modest, and exceptionally dependable.",
      longTermReality: "The moral conscience and operational rock of the organization—someone whose absence immediately reveals how much they held together."
    },
    insights: {
      unrealisedThings: [
        "Your quiet competence is often taken for granted because you make difficult tasks look so effortless.",
        "Colleagues frequently wish you would speak up earlier in meetings because your observations are so accurate.",
        "You carry internal anxiety about making mistakes that is vastly disproportionate to your near-flawless track record."
      ],
      unexpectedTrait: "An ironclad, immovable boundary when core values, ethics, or fair treatment are violated.",
      strongestAdvantage: "Your unique blend of rigorous intellectual precision and gentle, non-threatening empathy.",
      growthArea: "Stepping into visible authority: Voicing your insights proactively and learning to accept that healthy conflict is necessary for growth."
    },
    compatibility: {
      red: "You appreciate their strength and clarity, but require them to treat team members with respect and moderation.",
      blue: "A shared sanctuary of order and truth. You communicate seamlessly through facts and systems.",
      yellow: "They bring warmth and fun to your routine, though their disorganization can occasionally tax your patience.",
      green: "Harmonious and peaceful. Mutual respect and support are profound, though someone must initiate big moves."
    }
  },

  // -------------------------------------------------------------------------
  // YELLOW DOMINANT
  // -------------------------------------------------------------------------
  "yellow-red": {
    id: "yellow-red",
    primary: "yellow",
    secondary: "red",
    combinationName: "The Visionary Pioneer",
    subtitle: "Dynamic Pioneer & High-Impact Catalyst",
    tagline: "Fueling charismatic movements with competitive drive and relentless speed.",
    overallDescription: "As a Visionary Pioneer, you are an unstoppable engine of optimism, courage, and initiative. Your primary Yellow makes you warm, highly expressive, and creatively boundless, while your secondary Red gives you the backbone, competitive fire, and drive to turn wild ideas into commercial or cultural reality. You live on the frontier of what's possible, captivate rooms effortlessly, and thrive when launching ambitious ventures that shake up the status quo.",
    
    strengths: [
      "Magnetic storytelling: You captivate audiences and turn skeptics into passionate believers with effortless charm.",
      "Relentless creative momentum: You generate dozens of innovative concepts and possess the guts to launch them.",
      "Fearless social confidence: You can walk into any room, connect with anyone, and build valuable partnerships instantly.",
      "Resilience through optimism: You bounce back from rejection and defeat faster than almost anyone."
    ],
    weaknesses: [
      "Shiny-object syndrome: You are easily seduced by the next thrilling frontier before your current project is consolidated.",
      "Difficulty with sustained routine: Administrative tasks and rigid maintenance feel like cognitive prison.",
      "Occasional conversational domination: In your enthusiasm, you can consume all the oxygen in a discussion.",
      "Overestimating capacity: Your limitless optimism can lead to promising deadlines that defy the laws of physics."
    ],
    communication: {
      style: "Expressive, animated, compelling, and punchy. You use vivid metaphors, infectious energy, and direct calls to action.",
      frustrations: "Pessimism, bureaucratic red tape, slow-moving consensus, pedantic nitpicking, and joyless work environments.",
      tipsForOthers: "Match their positive energy, focus on the big-picture outcome, celebrate their creative ideas, and help them build practical guardrails without crushing their spirit."
    },
    challenges: "You tackle crises with charismatic improvisation. You rally people, inspire hope, find unconventional workarounds, and push through obstacles with sheer willpower and charm.",
    groupDynamics: "You are the cultural heartbeat and strategic spark. You elevate the energy of any room, spark spontaneous collaboration, and push teams to dream bigger and execute bolder.",
    decisionMaking: "Fast, intuitive, and opportunity-led. You evaluate how exciting the upside is, whether it moves the needle, trust your creative instincts, and leap boldly.",
    motivations: {
      fuel: "Creative freedom, public recognition, pioneering new ventures, high-energy collaboration, and big wins.",
      drain: "Monotony, micromanagement, isolation, bureaucratic scrutiny, and being told 'we've always done it this way'."
    },
    newExperiences: "You live for novelty. You see new experiences as your natural playground and proactively seek out uncharted territory.",
    idealEnvironments: "High-growth startups, media, marketing, innovation hubs, and fast-moving creative agencies with high autonomy.",
    howOthersPerceive: {
      firstImpression: "Exhilarating, charming, ambitious, and impossibly energetic.",
      longTermReality: "A genuine game-changer whose visionary spark and courage leave an indelible mark on every project they touch."
    },
    insights: {
      unrealisedThings: [
        "Your infectious optimism can sometimes cause peers to hide legitimate operational risks from you.",
        "When you go quiet, colleagues often worry that they have failed or offended you.",
        "You actually crave deep, structured operational partners who can help anchor your wild brilliance."
      ],
      unexpectedTrait: "A razor-sharp competitive instinct that emerges the instant someone says an idea is 'impossible'.",
      strongestAdvantage: "Your ability to make the impossible feel inevitable and bring an army of supporters along for the ride.",
      growthArea: "Developing finishing power: Cultivating the discipline to see key initiatives through to boring operational completion."
    },
    compatibility: {
      red: "High-octane power partnership. You generate the vision and buzz; they bring the hammer of execution.",
      blue: "Crucial counterbalance. Blue provides the structural reality check you need, provided you respect their analysis.",
      yellow: "Spectacular creative explosion. Pure fun and inspiration, but desperately requires operational boundaries.",
      green: "Grounding warmth. Green provides emotional safety and loyalty, keeping your high-flying energy centered."
    }
  },

  "yellow-blue": {
    id: "yellow-blue",
    primary: "yellow",
    secondary: "blue",
    combinationName: "The Creative Synthesizer",
    subtitle: "Strategic Storyteller & Analytical Creative",
    tagline: "Synthesizing imaginative inspiration with intellectual depth and structural insight.",
    overallDescription: "As a Creative Synthesizer, you possess one of the most intellectually fascinating minds in the personality spectrum. Your primary Yellow gives you warmth, social intuition, creative imagination, and expressive charm, while your secondary Blue grounds you with analytical depth, love of truth, and structural taste. You are that rare individual who can brainstorm wildly on the whiteboard in the morning, and then write an elegant, data-backed strategic proposal in the afternoon.",
    
    strengths: [
      "Persuasive architecture: You construct arguments that are both logically airtight and emotionally captivating.",
      "Multi-perspective brilliance: You understand both the human emotional angle and the technical structural reality.",
      "Refined creative taste: Your ideas are not just wild; they are thoughtfully crafted, tasteful, and functionally viable.",
      "Deeply engaging conversationalist: You can discuss pop culture, deep philosophy, and technical systems with equal flair."
    ],
    weaknesses: [
      "Oscillating between socializing and total isolation: Your Yellow craves connection, while your Blue demands solitude to recharge.",
      "Intellectual perfectionism in creative work: You can obsess over finding the 'perfect' creative angle, stalling execution.",
      "Hyper-awareness of contradiction: You spot inconsistencies in people and systems, which can make you cynical.",
      "Difficulty picking a single lane: You are fascinated by so many different fields that specialization can feel restrictive."
    ],
    communication: {
      style: "Warm, witty, articulate, and intellectually stimulating. You use vivid storytelling backed by concrete examples and keen logic.",
      frustrations: "Dogmatic rigidity, superficial banter, dry bureaucracy, and people who present sloppy opinions as verified facts.",
      tipsForOthers: "Engage with their ideas playfully yet with substance; offer genuine feedback that honors both their creativity and analytical precision."
    },
    challenges: "You step back to conceptualize the underlying puzzle. You gather data, brainstorm fresh angles, test hypotheses with trusted peers, and engineer an elegant, human-friendly solution.",
    groupDynamics: "You act as the cultural and intellectual catalyst. You synthesize diverse viewpoints, bring levity to tense debates, and ensure solutions are both technically sound and people-pleasing.",
    decisionMaking: "Synthesized and balanced. You weigh the empirical evidence (Blue) alongside human morale and future possibilities (Yellow), choosing creative, sustainable paths.",
    motivations: {
      fuel: "Intellectual banter, creative autonomy, producing beautiful and effective work, and connecting with curious minds.",
      drain: "Dry data entry, dogmatic echo chambers, harsh punitive environments, and intellectual stagnation."
    },
    newExperiences: "Eager and analytical. You jump in with open arms, but simultaneously examine the experience through a fascinating anthropological lens.",
    idealEnvironments: "Brand strategy firms, creative consulting, UX design, investigative media, and cross-functional leadership teams.",
    howOthersPerceive: {
      firstImpression: "Charming, articulate, bright, and refreshingly original.",
      longTermReality: "A deeply thoughtful, multi-talented mind whose insights and creative frameworks become indispensable assets."
    },
    insights: {
      unrealisedThings: [
        "People often mistake your playful wit for superficiality until they hear your deep analytical breakdowns.",
        "You often feel misunderstood because you don't fit cleanly into either the 'artsy' or 'analytical' camp.",
        "Your internal standards for yourself are vastly more demanding than anyone around you suspects."
      ],
      unexpectedTrait: "A quiet, meticulous archivist habit—you love curating books, notes, data, or artifacts with intense care.",
      strongestAdvantage: "Your unique ability to make complex, serious ideas joyful, engaging, and impossible to ignore.",
      growthArea: "Single-minded focus: Picking one primary masterpiece at a time and committing to its completion before starting the next."
    },
    compatibility: {
      red: "Productive dynamic. They push you to execute; you make their messages far more nuanced and appealing.",
      blue: "Deep intellectual rapport. You share an appreciation for truth, but your warmth brings them out of their shell.",
      yellow: "Delightful camaraderie. Shared humor and social sparkle, though you will subtly demand more substance.",
      green: "Soothing and restorative. Green provides the quiet emotional sanctuary where your busy mind can relax."
    }
  },

  "yellow-green": {
    id: "yellow-green",
    primary: "yellow",
    secondary: "green",
    combinationName: "The Heartfelt Connector",
    subtitle: "Harmonizer & Community Champion",
    tagline: "Uniting people with boundless warmth, empathy, optimism, and inclusive joy.",
    overallDescription: "As a Heartfelt Connector, you are the ultimate social glue of any community or team. Your primary Yellow brings radiant optimism, humor, and expressive enthusiasm, while your secondary Green infuses you with deep empathy, active listening, and patient devotion to others. You possess an extraordinary emotional radar: you notice who is feeling excluded, you diffuse tension with warmth, and you create environments where everyone feels celebrated, safe, and valued.",
    
    strengths: [
      "Unmatched emotional intelligence: You read feelings, subtext, and group atmosphere with extraordinary accuracy.",
      "Inclusive community building: You have a gift for making strangers feel like lifelong friends within minutes.",
      "Natural mediator: You resolve conflicts by helping both sides feel genuinely heard, validated, and respected.",
      "Contagious morale booster: Your warmth and humor can uplift an entire room on its darkest day."
    ],
    weaknesses: [
      "Reluctance to deliver painful feedback: You care so deeply about feelings that you may sugarcoat essential hard truths.",
      "People-pleasing burnout: You pour so much emotional energy into supporting others that you neglect your own boundaries.",
      "Vulnerability to personal criticism: Harsh or cold feedback can cut you deeply and shake your self-assurance.",
      "Avoidance of fierce competition: You naturally prioritize collective harmony over winning at someone else's expense."
    ],
    communication: {
      style: "Warm, empathetic, expressive, and affirming. You listen with your entire heart, use encouraging language, and validate others.",
      frustrations: "Cruelty, cold indifference, exclusionary cliques, harsh cynicism, and being treated like a cog in a machine.",
      tipsForOthers: "Acknowledge their human contribution, approach disagreements with kindness, be authentic, and don't mistake their sweetness for weakness."
    },
    challenges: "You prioritize human well-being first. You ensure the emotional climate remains stable, facilitate honest and supportive dialogue, and find solutions that protect people's dignity and connection.",
    groupDynamics: "You are the heart and soul of the team. You create psychological safety, celebrate every milestone, foster cross-functional friendships, and keep morale high through hard times.",
    decisionMaking: "Human-centric and consensus-oriented. You evaluate how decisions will impact real people's lives and relationships, seeking win-win outcomes that preserve trust.",
    motivations: {
      fuel: "Genuine human connection, helping others thrive, collaborative harmony, creative expression, and authentic appreciation.",
      drain: "Toxic rivalries, cold corporate bureaucracy, isolation, harsh criticism, and prolonged interpersonal conflict."
    },
    newExperiences: "Warmly enthusiastic, especially when shared with people you care about. You love building shared memories and celebrating adventures together.",
    idealEnvironments: "Mission-driven non-profits, human resources, creative teaching, community building, coaching, and empathetic team cultures.",
    howOthersPerceive: {
      firstImpression: "Warm, radiant, approachable, and delightfully friendly.",
      longTermReality: "A beloved confidant, unshakeable supporter, and irreplaceable anchor of joy and emotional safety."
    },
    insights: {
      unrealisedThings: [
        "People often rely on you as their free therapist without checking if your own emotional cup is full.",
        "Your easygoing friendliness sometimes causes aggressive personalities to underestimate your inner strength.",
        "You absorb other people's stress and mood like a sponge, often leaving you exhausted without knowing why."
      ],
      unexpectedTrait: "A quiet, fierce courage that surfaces whenever someone you love is being bullied or marginalized.",
      strongestAdvantage: "Your superpower of turning cold groups into loving, loyal, high-trust communities.",
      growthArea: "Embracing necessary boundary-setting: Learning that saying 'no' to others is often the only way to say 'yes' to yourself."
    },
    compatibility: {
      red: "A classic yin-and-yang. Red provides drive and shields you from manipulators; you soften their edges and humanize their leadership.",
      blue: "Gentle balance. You bring emotional warmth to their structured world; they provide objective grounding when you feel overwhelmed.",
      yellow: "Joyful explosion of laughter and celebration. Boundless fun, though you both need practical operational support.",
      green: "Pure empathy and peace. Deep mutual trust and safety, though you may need someone outside to spur bold new directions."
    }
  },

  // -------------------------------------------------------------------------
  // GREEN DOMINANT
  // -------------------------------------------------------------------------
  "green-red": {
    id: "green-red",
    primary: "green",
    secondary: "red",
    combinationName: "The Steadfast Champion",
    subtitle: "Patient Anchor & Quiet Achiever",
    tagline: "Grounded in patient loyalty, awakened into decisive action when duty calls.",
    overallDescription: "As a Steadfast Champion, you possess a quiet, deeply grounding strength that people underestimate at their peril. Your primary Green makes you patient, composed, modest, and dedicated to supporting your community, while your secondary Red equips you with an iron backbone, fierce loyalty, and decisive execution when core values or teammates are threatened. You don't seek the spotlight, but when a tough job needs to be finished or people need protection, you step up and get it done.",
    
    strengths: [
      "Incredible endurance: You work through obstacles with calm, uncomplaining persistence that outlasts louder peers.",
      "Pragmatic loyalty: You stand by your team through thick and thin, delivering concrete results without drama.",
      "Quiet authority: When you finally decide to speak up or take a stand, people listen with immense respect.",
      "Crisis stability: You absorb panic, anchor the room, and take practical, direct steps to resolve emergencies."
    ],
    weaknesses: [
      "Bottling up frustration: You tolerate friction for long periods, but when pushed too far, your Red eruption can shock people.",
      "Reluctance to step into the limelight: You often allow less capable but louder people to claim leadership positions.",
      "Stubborn resistance to bad authority: When an arrogant leader dictates bad rules, your quiet obstinacy can stall progress.",
      "Neglecting your own ambitions: You spend so much energy stabilizing others' worlds that your personal dreams take a back seat."
    ],
    communication: {
      style: "Calm, practical, sincere, and direct. You avoid hyperbole, speak truth plainly, and mean every word you say.",
      frustrations: "Arrogance, posturing, people who abandon their commitments, disloyalty, and unnecessary drama.",
      tipsForOthers: "Be genuine, treat everyone with respect, don't mistake their quietness for weakness, and value their loyalty."
    },
    challenges: "You anchor the frontline. You remain calm, steady unsettled nerves, identify the single most urgent practical task, and execute it with quiet, relentless determination.",
    groupDynamics: "You are the silent pillar of strength. You do the heavy lifting that others avoid, provide emotional safety, and ensure the team's foundation never cracks under external pressure.",
    decisionMaking: "Pragmatic, steady, and protective. You consider the real-world impact on people first, but won't hesitate to make tough calls when survival or integrity requires it.",
    motivations: {
      fuel: "Genuine team loyalty, tangible meaningful accomplishments, peace of mind, and protecting those who depend on you.",
      drain: "Toxic politics, arrogant blowhards, chaotic instability, and environments that exploit reliable workers."
    },
    newExperiences: "Thoughtfully measured. You prefer familiar, stable ground, but will fearlessly embrace new challenges if doing so is necessary for your family or team.",
    idealEnvironments: "Close-knit teams, mission-driven operational organizations, healthcare, craftsmanship, and cultures that reward substance over flash.",
    howOthersPerceive: {
      firstImpression: "Calm, humble, reserved, and approachable.",
      longTermReality: "An unshakable rock of integrity whose courage and practical strength become legendary in difficult times."
    },
    insights: {
      unrealisedThings: [
        "People rely on your quiet presence far more than you realize—your calm steadies entire rooms.",
        "Your rare bursts of anger are deeply intimidating because they contrast so sharply with your usual patience.",
        "You have all the qualities of an extraordinary senior leader if you would simply step forward and claim it."
      ],
      unexpectedTrait: "A formidable, competitive determination to finish what you started, no matter how hard it gets.",
      strongestAdvantage: "Your combination of unshakeable patience with the latent courage to act decisively when it matters most.",
      growthArea: "Advocating for yourself proactively: Voicing your ambitions and boundaries before resentment quietly builds."
    },
    compatibility: {
      red: "Mutual respect for resilience. You won't be bullied by them, and they respect your genuine backbone.",
      blue: "Solid, reliable teamwork. Both of you value substance and integrity over superficial hype.",
      yellow: "They bring sunshine and fresh energy into your routine; you keep their feet on solid ground.",
      green: "Gentle and harmonious. Deeply comfortable and peaceful, though someone must initiate changes."
    }
  },

  "green-blue": {
    id: "green-blue",
    primary: "green",
    secondary: "blue",
    combinationName: "The Thoughtful Advisor",
    subtitle: "Conscientious Anchor & Serene Specialist",
    tagline: "Cultivating harmony and wisdom through calm empathy, disciplined thought, and meticulous care.",
    overallDescription: "As a Thoughtful Advisor, you radiate an aura of serene intelligence and deep reliability. Your primary Green makes you patient, empathetic, discreet, and deeply dedicated to harmony, while your secondary Blue brings analytical rigor, methodical precision, and a love for truth. You are the quiet confidant people turn to when they need honest, thoughtful, and unvarnished wisdom without judgment or drama.",
    
    strengths: [
      "Incredible listening and synthesis: You hear not just what people say, but the logic and emotion beneath their words.",
      "Fair and objective discernment: You evaluate complex situations without emotional bias, yet with deep human compassion.",
      "Exceptional conscientiousness: You follow through on details and commitments with quiet, flawless accuracy.",
      "De-escalating presence: Your calm demeanor naturally diffuses panic, anger, and chaotic tension in any room."
    ],
    weaknesses: [
      "Extreme aversion to direct confrontation: You will endure significant discomfort before voicing a hard objection.",
      "Perfectionist self-doubt: You can question whether your work or ideas are ready, hesitating to share them publicly.",
      "Difficulty saying 'no': Your empathy combined with conscientiousness leads to quietly absorbing others' overflow work.",
      "Cautious reluctance to seize sudden opportunities: You prefer to research and prepare, which can cause you to miss fast-moving windows."
    ],
    communication: {
      style: "Gentle, thoughtful, precise, and respectful. You listen with patience, speak with care, and present well-considered thoughts.",
      frustrations: "Rudeness, dishonesty, loud aggressive posturing, sudden erratic plan changes, and sloppy corner-cutting.",
      tipsForOthers: "Speak calmly, give them time to reflect before expecting a decision, show appreciation for their thoroughness, and honor your word."
    },
    challenges: "You step back to absorb the situation without panic. You collect the facts, consult affected parties gently, and construct a stable, humane, and step-by-step path forward.",
    groupDynamics: "You are the team's conscience and anchor. You maintain calm, ensure no one is left behind, verify the quality of work, and provide quiet, invaluable counsel to leadership.",
    decisionMaking: "Thoughtful, principled, and risk-aware. You balance empirical evidence with human well-being, selecting paths that protect stability, fairness, and quality.",
    motivations: {
      fuel: "Quiet contemplation, meaningful supportive work, harmonious relationships, orderly environments, and intellectual craft.",
      drain: "Aggressive competition, constant chaos, erratic deadlines, office politics, and public confrontations."
    },
    newExperiences: "Gentle and considered. You approach change with thoughtful curiosity, preferring time to study and adapt rather than being thrown into the deep end.",
    idealEnvironments: "Research libraries, healthcare, counselling, sustainable design, ethics boards, and supportive academic or specialist teams.",
    howOthersPerceive: {
      firstImpression: "Quiet, gentle, modest, and exceptionally intelligent.",
      longTermReality: "An indispensable advisor and trusted friend whose wisdom, integrity, and steady presence are cherished by all."
    },
    insights: {
      unrealisedThings: [
        "Your quiet observations are often the most profound insights in the room, but you keep them to yourself.",
        "People respect you far more than you realize because you never engage in petty gossip or self-promotion.",
        "Your internal anxiety about making mistakes is virtually invisible to everyone around you."
      ],
      unexpectedTrait: "A remarkably dry, subtle sense of humor that only your closest confidants ever get to experience.",
      strongestAdvantage: "Your unique ability to combine deep human empathy with objective, unshakeable intellectual integrity.",
      growthArea: "Claiming your rightful seat at the table: Sharing your expertise without waiting to be asked, and trusting your intellect."
    },
    compatibility: {
      red: "You appreciate their decisiveness, but you will withdraw if their tone becomes harsh or dismissive.",
      blue: "Effortless mutual understanding. You communicate through logic, order, and high standards of integrity.",
      yellow: "They bring warmth and laughter into your world; you provide the grounding anchor their busy minds need.",
      green: "Pure sanctuary. A peaceful, restorative bond where both of you feel deeply safe and understood."
    }
  },

  "green-yellow": {
    id: "green-yellow",
    primary: "green",
    secondary: "yellow",
    combinationName: "The Welcoming Spirit",
    subtitle: "Nurturing Collaborator & Gentle Optimist",
    tagline: "Creating warm, inclusive, and uplifting spaces where people flourish without pressure.",
    overallDescription: "As a Welcoming Spirit, your presence is an immediate breath of fresh air. Your primary Green gives you patient empathy, deep dependability, and a desire for harmony, while your secondary Yellow brings gentle cheerfulness, creative warmth, and open-hearted sociability. You are not loud or domineering; instead, you possess an easy, disarming charm that puts everyone at ease, brings out the best in diverse groups, and gently lifts spirits wherever you go.",
    
    strengths: [
      "Natural hospitality and warmth: You make people feel welcomed, accepted, and emotionally safe effortlessly.",
      "Empathetic encouragement: You have an uncanny ability to notice who is discouraged and say the exact right word to restore their confidence.",
      "Collaborative harmony: You facilitate teamwork effortlessly, ensuring everyone's voice is heard without competitive friction.",
      "Resilient cheerfulness: You face daily challenges with gentle patience and a quiet, uplifting smile."
    ],
    weaknesses: [
      "Extreme vulnerability to harsh criticism: Cold or biting feedback can hurt you deeply and linger in your mind for days.",
      "Reluctance to step into competitive arenas: You would rather concede than engage in ruthless zero-sum battles.",
      "Difficulty maintaining strict task discipline: In your desire to support people, you can let deadlines or personal agendas slip.",
      "Chronic self-effacement: You often downplay your extraordinary contributions, crediting everyone else instead."
    ],
    communication: {
      style: "Warm, conversational, positive, and affirming. You use inclusive language, listen deeply, and celebrate others' ideas.",
      frustrations: "Cynicism, cold formality, exclusionary behaviour, aggressive intimidation, and ungrateful entitlement.",
      tipsForOthers: "Be warm, appreciate their helpfulness, provide gentle constructive guidance, and never treat their kindness as an invitation to exploit them."
    },
    challenges: "You approach challenges by gathering support. You ensure everyone feels cared for, keep spirits high with warmth, and work steadily and collaboratively toward a peaceful resolution.",
    groupDynamics: "You are the team's goodwill ambassador and social glue. You organize celebrations, welcome newcomers, smooth over misunderstandings, and keep team morale high.",
    decisionMaking: "Empathetic and cooperative. You seek outcomes that maximize shared happiness and minimize distress, prioritizing relationships and well-being.",
    motivations: {
      fuel: "Genuine friendships, appreciation, collaborative projects, creative freedom, and creating joyful experiences for others.",
      drain: "Ruthless competition, isolation, cold corporate bureaucracy, harsh interpersonal conflict, and chronic negativity."
    },
    newExperiences: "Joyfully curious when shared with friends. You love experiencing new foods, places, and cultures in a warm, relaxed, and unhurried setting.",
    idealEnvironments: "Community organizations, creative education, event design, wellness, non-profit initiatives, and collaborative small teams.",
    howOthersPerceive: {
      firstImpression: "Delightfully approachable, kind, radiant, and gentle.",
      longTermReality: "A beloved soul whose genuine goodness, loyalty, and quiet joy enrich the lives of everyone lucky enough to know them."
    },
    insights: {
      unrealisedThings: [
        "Your emotional warmth often prevents conflicts from ever starting, without you even realizing you diffused them.",
        "People often turn to you when they are at their lowest because they know you will never judge them.",
        "You tend to view your extraordinary social and emotional talents as 'just being nice', when they are rare and invaluable."
      ],
      unexpectedTrait: "A surprisingly playful, creative wit that sparkles when you are relaxed among close companions.",
      strongestAdvantage: "Your unmatched ability to make human beings feel seen, cherished, and inspired to cooperate.",
      growthArea: "Developing firm personal boundaries: Protecting your generous heart from individuals who take without giving in return."
    },
    compatibility: {
      red: "They provide decisive direction and protect your space; you soften their edges and remind them of the human heart.",
      blue: "They appreciate your gentle nature and non-threatening presence; you bring warmth into their structured world.",
      yellow: "A joyful, uplifting partnership filled with laughter, creative adventures, and shared optimism.",
      green: "A sanctuary of peace, kindness, and mutual support where you can completely let down your guard."
    }
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { COLOR_PROFILES, ARCHETYPES };
}
