// TrueHue - Personality Assessment Questionnaire
// 30 Real-World Situational Questions across 5 Distinct Dimensions

const QUESTIONS = [
  {
    "id": 1,
    "category": "Teamwork & Leadership",
    "scenario": "Your team is handed a high-stakes project with an ambiguous brief, unclear ownership, and an aggressive deadline. What is your immediate instinct?",
    "options": [
      {
        "text": "Step in immediately, define the core objective, assign concrete roles, and set a fast production cadence to build momentum.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Dissect the brief, identify unstated assumptions, build a structured risk matrix, and clarify specifications before anyone moves.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Gather the room for an energetic whiteboard brainstorm to unlock creative angles and get everyone excited about the challenge.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Check in with team members to gauge individual bandwidth and morale, ensuring responsibilities feel fair and nobody feels isolated.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 2,
    "category": "Teamwork & Leadership",
    "scenario": "During an important planning meeting, two respected colleagues reach an impasse and begin arguing over their conflicting approaches. How do you respond?",
    "options": [
      {
        "text": "Intervene firmly, cut through the circular debate, and urge the group to pick the fastest viable path so progress doesn't stall.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Call for a timeout to compare both proposals against objective data, benchmarks, and predefined success criteria.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Lighten the atmosphere with a touch of humour, highlight common ground, and suggest an imaginative hybrid combining the best of both.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Listen deeply to the underlying concerns of each person, validate their perspectives, and guide them gently toward mutual consensus.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 3,
    "category": "Teamwork & Leadership",
    "scenario": "You spot a recurring bottleneck in your team's workflow that costs hours each week, but nobody else seems to have addressed it. What do you do?",
    "options": [
      {
        "text": "Take unilateral initiative to eliminate the barrier or implement a new protocol without waiting for prolonged bureaucracy.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "Document the exact friction points with timestamps and data, then draft a detailed, step-by-step process optimization proposal.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "Pitch an inspiring vision of how much more fun and frictionless work could be, motivating colleagues to embrace a fresh approach together.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "Quietly assist those struggling most with the bottleneck, gradually introducing gentle adjustments that won't disrupt anyone's routine.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  },
  {
    "id": 4,
    "category": "Teamwork & Leadership",
    "scenario": "You are tasked with leading a new committee where most participants have never met and seem tentative. What is your strategy for the first session?",
    "options": [
      {
        "text": "Set a brisk tone: clarify milestones, establish clear accountability, and give everyone a tangible quick-win task before leaving.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Distribute a well-structured agenda and background brief in advance, ensuring the discussion adheres strictly to key deliverables.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Kick off with an engaging icebreaker and storytelling, establishing high psychological safety, laughter, and personal connection.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Create a warm, unhurried space where every member feels heard, paying special attention to quieter participants' comfort levels.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 5,
    "category": "Teamwork & Leadership",
    "scenario": "A project you contributed to receives a prestigious commendation. When the recognition is presented, what feels most natural to you?",
    "options": [
      {
        "text": "Feel proud of achieving the target against tough odds, and quickly turn attention toward conquering the next ambitious frontier.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Silently evaluate whether the outcome truly met your personal standard of excellence and appreciate the validation of your methodology.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Celebrate enthusiastically with the entire group, share the excitement publicly, and toast to the shared journey.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Ensure behind-the-scenes contributors who rarely get credit are acknowledged and celebrated for their quiet dedication.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 6,
    "category": "Teamwork & Leadership",
    "scenario": "A teammate continually misses deadlines, creating a backlog that begins impacting other people's work. How do you handle it?",
    "options": [
      {
        "text": "Address it point-blank in private: explain the negative impact, set an uncompromising standard, and demand an immediate turnaround.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "Review their schedule and workflow systematically to diagnose root causes, recommending a structured tracking tool to restore order.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "Reach out over coffee to re-energize them, discover what is dampening their enthusiasm, and brainstorm creative ways to rebuild momentum.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "Check in with genuine empathy to ask what personal or professional burdens they are carrying, offering your assistance to share the load.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  },
  {
    "id": 7,
    "category": "Crisis & Pressure",
    "scenario": "Forty-eight hours before a major product launch or event, the primary vendor announces they cannot deliver critical components. What is your initial reaction?",
    "options": [
      {
        "text": "Switch into crisis-command mode: demand alternatives from the vendor, mobilize an emergency workaround, and refuse to accept failure.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Remain outwardly calm, isolate the operational dependencies, audit backup suppliers, and draft contingency protocols A, B, and C.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Leverage your personal network, make rapid phone calls to contacts for favors, and reframe the obstacle as an opportunity for an inventive spin.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Keep the team grounded, steady unsettled nerves, and focus on practical steps everyone can manage calmly without burning out.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 8,
    "category": "Crisis & Pressure",
    "scenario": "You receive sharp, unexpected criticism on a piece of work you poured immense energy into. How do you process this feedback internally?",
    "options": [
      {
        "text": "Feel an instinctive flash of defiance, scrutinize whether the critic actually has the credentials to judge, and resolve to outperform expectations.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Dissect each critique dispassionately to see if the logic holds up; if valid, re-examine your data and methodically rebuild the work.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Feel momentary disappointment about the dampened enthusiasm, but quickly pivot toward how you can re-pitch the narrative more compellingly.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Reflect on how your delivery affected the relationship, hoping not to have let anyone down, and seek a collaborative conversation to reconcile.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 9,
    "category": "Crisis & Pressure",
    "scenario": "You enter a week where five separate high-priority tasks collide, and there are physically not enough hours to complete all of them fully. What is your approach?",
    "options": [
      {
        "text": "Ruthlessly triage: execute the top two needle-moving items with relentless focus and unilaterally postpone or delegate the rest.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "Construct a granular time-budget spreadsheet, calculate time estimates per task, and optimize execution sequences with zero distraction.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "Sprint through tasks with high bursts of adrenaline, improvising clever shortcuts and collaborating on the fly with peers to cross the finish line.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "Prioritize commitments where other people are waiting on you first, working steadily and maintaining quiet consistency without panicking.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  },
  {
    "id": 10,
    "category": "Crisis & Pressure",
    "scenario": "During an important live presentation or client pitch, your slides freeze and the audio begins malfunctioning. What happens next?",
    "options": [
      {
        "text": "Command the room immediately without missing a beat, speak with conviction from memory, and drive the presentation forward on raw authority.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Calmly troubleshoot the technical connection methodically while providing the audience with a precise verbal roadmap of the key data.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Turn the glitch into an engaging moment of self-deprecating wit, invite the room into an interactive dialogue, and keep energy sky-high.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Reassure everyone with a composed smile, check that attendees can hear you comfortably, and proceed with a warm, conversational tone.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 11,
    "category": "Crisis & Pressure",
    "scenario": "An unforeseen personal emergency forces you to abandon all work for three days. How do you prepare your responsibilities before stepping away?",
    "options": [
      {
        "text": "Issue concise, bullet-pointed mandates specifying who takes charge of what, leaving zero doubt about accountability.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Prepare comprehensive handover documentation, file links, and contingency flowcharts so operations continue with mathematical precision.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Send quick audio notes or voice memos to key collaborators highlighting the big-picture goals and trusting their instincts to steer the ship.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Apologize for the inconvenience to your peers, ensure colleagues are not overstressed by your absence, and leave notes of encouragement.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 12,
    "category": "Crisis & Pressure",
    "scenario": "You discover that a competitor or peer has executed an idea you were planning to launch, beating you to market. What is your dominant response?",
    "options": [
      {
        "text": "Channel intense competitive fire: challenge your group to build a superior, more aggressive version and take market leadership back.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "Conduct an exhaustive teardown of their offering to detect structural flaws, niche vulnerabilities, and technological gaps you can exploit.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "Celebrate that the concept is validated, brainstorm fresh angles or brand narratives that make your version vastly more charismatic and buzzworthy.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "Accept the reality gracefully, focus on serving your existing community with care, and avoid getting pulled into toxic, stressful rivalries.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  },
  {
    "id": 13,
    "category": "Communication & Conflict",
    "scenario": "In an open forum, an executive or senior figure cites statistics that you know with certainty are erroneous and misleading. What do you do?",
    "options": [
      {
        "text": "Challenge the statement directly and concisely right then, believing that leaving incorrect facts unchallenged risks strategic blunders.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Wait for an appropriate moment, cite the exact source or study that refutes the metric, and offer the verified data objectively.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Frame the correction as an intriguing 'what if' question that allows the speaker to save face while pivoting the conversation in a better direction.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Approach the speaker privately after the meeting to share the correction discreetly, shielding them from public embarrassment.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 14,
    "category": "Communication & Conflict",
    "scenario": "A friend or colleague repeatedly cancels pre-arranged plans at the last minute with vague explanations. How do you address it?",
    "options": [
      {
        "text": "Be straightforward: tell them plainly that your time is valuable, and that chronic cancellations won't be tolerated in your calendar.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Analyse the pattern: look back at when and why this occurs, and establish clear boundaries or stop booking commitments with them.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Send a lighthearted message teasing them about their disappearing act, but ask warmly if they're bored, stressed, or need a change of scene.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Express gentle concern, asking if everything is truly okay in their world and letting them know there is no pressure if they need space.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 15,
    "category": "Communication & Conflict",
    "scenario": "You need to convince a traditionalist, change-averse stakeholder to endorse an experimental new initiative. What is your pitch strategy?",
    "options": [
      {
        "text": "Focus on commercial outcomes, speed advantages, and the cost of inaction—highlighting how delay guarantees getting left behind.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "Present exhaustive empirical research, pilot case studies, error rates, and a phased rollout model that minimizes downside variance.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "Paint an intoxicating picture of future possibilities, tell compelling customer stories, and evoke their imagination with vibrant prototypes.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "Demonstrate how the change protects team well-being, eases chronic burdens, and will be introduced gradually with extensive support.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  },
  {
    "id": 16,
    "category": "Communication & Conflict",
    "scenario": "You find yourself at a dinner table where two close friends plunge into an uncomfortable, emotionally charged political or personal argument. What do you do?",
    "options": [
      {
        "text": "Step in and assertively cut off the debate, declaring that dinner is neither the time nor the place for destructive friction.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Deconstruct their arguments analytically, identifying logical fallacies on both sides and steering the discourse toward factual definitions.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Masterfully change the subject with an amusing anecdote or provocative pop-culture question that resets the emotional climate of the room.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Hold empathetic space, soothe hurt feelings with gentle body language, and quietly remind both individuals how much they care for each other.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 17,
    "category": "Communication & Conflict",
    "scenario": "You are asked to write an honest annual performance appraisal for an earnest teammate whose execution quality is frequently subpar. What is your tone?",
    "options": [
      {
        "text": "Direct, candid, and performance-centric: clearly delineate where standards were missed and establish a hard probationary timeline.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Analytical and precise: document specific instances with factual metrics, contrasting current outputs against benchmarks with zero ambiguity.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Inspirational and forward-looking: emphasize their latent potential, inspire confidence, and outline an exciting path for creative development.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Kind and supportive: soften critiques with genuine praise for their dedication, framing development areas as collaborative journeys.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 18,
    "category": "Communication & Conflict",
    "scenario": "You are stuck in a one-on-one conversation with someone who is monopolizing the dialogue with repetitive, unproductive venting. How do you exit?",
    "options": [
      {
        "text": "Interrupt politely but decisively, declare that you must return to your priorities, and excuse yourself without lingering.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "Ask targeted, analytical questions to challenge their loop: 'What concrete steps have you taken to resolve this?'—shifting them out of passive venting.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "Inject upbeat energy to spin the conversation toward a positive topic, make a warm remark, and naturally bridge your way out of the room.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "Listen patiently until they feel genuinely heard, offer a sympathetic nod, and gently transition away once their emotional tension subsides.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  },
  {
    "id": 19,
    "category": "Social Dynamics & Relationships",
    "scenario": "You arrive alone at a lively social gathering or networking mixer where you only know the host, who is currently preoccupied. What do you do?",
    "options": [
      {
        "text": "Scan the room for influential or interesting individuals, walk directly up to a circle, introduce yourself, and take command of your presence.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Observe the dynamics for a few minutes from the periphery, orient yourself, and initiate a deep conversation with one thoughtful-looking person.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Smile warmly, float effortlessly between lively groups, share a laugh, and immediately ignite engaging conversations across the floor.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Gravitate toward someone standing alone looking hesitant, offer a friendly greeting, and help them feel welcome and comfortable.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 20,
    "category": "Social Dynamics & Relationships",
    "scenario": "An entirely unplanned Saturday arrives with zero commitments, no emails, and no deadlines. What does your ideal day look like?",
    "options": [
      {
        "text": "Tackle a personal fitness milestone, check off high-impact personal projects, or conquer something demanding you've put off.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Immerse yourself uninterrupted in an intellectual rabbit hole, personal research, organizing your space, or mastering a complex hobby.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Spontaneously reach out to friends, explore a vibrant new part of town, try an exciting restaurant, and follow wherever the day's vibe leads.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Enjoy a tranquil, cozy day at home or in nature, tending to your garden, reading quietly, or spending gentle, restorative time with someone you love.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 21,
    "category": "Social Dynamics & Relationships",
    "scenario": "A close friend is wrestling with whether to quit a stable job to pursue an uncertain dream. What kind of guidance do you naturally offer?",
    "options": [
      {
        "text": "Tell them to bet on themselves: life is too short for complacency, and boldness usually beats hesitation every time.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "Help them model a realistic financial runway, assess risk-to-reward ratios, stress-test their plan, and identify practical mitigation steps.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "Remind them of their unique talents, spark enthusiasm for how fulfilling life could become, and urge them to embrace the adventure.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "Listen without judgment, ask how their mental and emotional health is holding up, and assure them you will support them whatever they decide.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  },
  {
    "id": 22,
    "category": "Social Dynamics & Relationships",
    "scenario": "You are coordinating a holiday trip with a group of six friends with diverse interests. How do you approach the planning process?",
    "options": [
      {
        "text": "Take executive charge: book the key reservations, set the broad itinerary, and prevent endless debate from sinking the trip.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Build a structured master sheet tracking flight times, budget allocations, verified reviews, and route logistics with meticulous precision.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Focus on curating unforgettable memorable experiences, hidden gems, lively night spots, and ensuring the collective mood stays high.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Check in with each friend individually to make sure everyone's preferences and dietary/financial limits are accommodated peacefully.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 23,
    "category": "Social Dynamics & Relationships",
    "scenario": "When someone you know achieves an extraordinary personal milestone, what is your genuine internal emotional reaction?",
    "options": [
      {
        "text": "Acknowledge their success with respect, while feeling an internal spark of motivation to push your own benchmarks even higher.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Analyse what specific strategies, discipline, or systematic habits enabled them to get there, appreciating the craft behind it.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Feel an explosion of joy for them, cheer loudly on their behalf, and want to bring everyone together to throw a celebration.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Feel a deep, quiet warmth in your chest, knowing how hard they struggled behind the scenes and how much they deserve peace and joy.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 24,
    "category": "Social Dynamics & Relationships",
    "scenario": "In your closest friendships, what quality do you consider the most unforgivable breach of trust?",
    "options": [
      {
        "text": "Passive betrayal, undermining your authority behind your back, or showing cowardice when loyalty was required.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "Chronic dishonesty, hypocrisy, distortion of truth, or deliberate manipulation of facts to mislead you.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "Cold emotional abandonment, exclusionary behaviour, or draining all the warmth and joy out of a relationship with petty judgment.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "Disregard for people's feelings, callous cruelty, or abandoning someone vulnerable who was counting on dependable care.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  },
  {
    "id": 25,
    "category": "Decision-Making & Strategy",
    "scenario": "You are preparing to make a substantial financial purchase (such as a vehicle, home upgrade, or major tech gear). What is your purchasing habit?",
    "options": [
      {
        "text": "Decide decisively based on top-tier performance, speed, and premium quality, closing the transaction swiftly without second-guessing.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Read technical spec sheets, comparative reviews, longevity statistics, and depreciation curves before finalizing the optimal choice.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Gravitate toward striking aesthetics, innovative features, and how the purchase will elevate your daily lifestyle, self-expression, and enjoyment.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Consult trusted friends or family, prioritizing long-term reliability, ease of use, ethical manufacturing, and family safety above all.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 26,
    "category": "Decision-Making & Strategy",
    "scenario": "You must choose between two career offers: Option A is established, predictable, and orderly; Option B is a volatile startup with high autonomy and uncapped upside. How do you lean?",
    "options": [
      {
        "text": "Strongly toward Option B: you crave control, high stakes, the thrill of winning, and the power to shape your own destiny.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Carefully scrutinize Option A's systems vs. Option B's unit economics, requiring solid empirical evidence before accepting unnecessary volatility.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Enthusiastically toward Option B: you love vibrant cultures, creative reinvention, spontaneous collaboration, and zero corporate monotony.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Toward Option A or whichever environment offers psychological safety, supportive coworkers, sustainable work-life balance, and low friction.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 27,
    "category": "Decision-Making & Strategy",
    "scenario": "You are forced to operate in an environment characterized by erratic noise, frequent interruptions, and constantly shifting daily rules. How do you cope?",
    "options": [
      {
        "text": "Impose your own order on your immediate perimeter: demand clarity, ignore the distraction, and bulldoze your targets through sheer grit.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "Feel profound cognitive strain; you isolate yourself with noise-cancelling headphones and create rigid personal boundaries to protect precision.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "Adapt with ease; you ride the chaos, find inspiration in the kinetic energy, and bounce dynamically between conversations and tasks.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "Quietly absorb the disruption, anchor those around you who are stressed, and patiently work on whatever stable tasks you can preserve.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  },
  {
    "id": 28,
    "category": "Decision-Making & Strategy",
    "scenario": "A project deadline looms tonight. Your deliverable is at 88% quality: functionally complete and effective, but lacking meticulous polish. What is your call?",
    "options": [
      {
        "text": "Ship it immediately: speed to market and real-world results trump obsessive perfection every single time.",
        "scores": {
          "red": 3,
          "yellow": 1
        }
      },
      {
        "text": "Request a brief extension or pull an all-nighter: releasing work with known flaws or inaccuracies compromises professional integrity.",
        "scores": {
          "blue": 3,
          "green": 1
        }
      },
      {
        "text": "Add a compelling executive summary or charismatic presentation layer to highlight the brilliant core ideas and ship it proudly.",
        "scores": {
          "yellow": 3,
          "red": 1
        }
      },
      {
        "text": "Review whether pushing it out now places unfair stress on the downstream team, making the decision that causes the least human strain.",
        "scores": {
          "green": 3,
          "blue": 1
        }
      }
    ]
  },
  {
    "id": 29,
    "category": "Decision-Making & Strategy",
    "scenario": "You discover an outdated institutional rule is actively throttling team productivity, but leadership has not sanctioned changing it. What do you do?",
    "options": [
      {
        "text": "Bypass the rule quietly to achieve the critical objective, following the principle that asking for forgiveness is faster than waiting for permission.",
        "scores": {
          "red": 3,
          "blue": 1
        }
      },
      {
        "text": "Research the history of why the rule was enacted, document its operational liabilities, and submit a formal, airtight policy amendment.",
        "scores": {
          "blue": 3,
          "red": 1
        }
      },
      {
        "text": "Rally peer sentiment, talk openly with influencers about the absurdity of the bottleneck, and create informal momentum for modern change.",
        "scores": {
          "yellow": 3,
          "green": 1
        }
      },
      {
        "text": "Comply with the policy respectfully while raising gentle concerns through official channels so as not to create conflict or distress for peers.",
        "scores": {
          "green": 3,
          "yellow": 1
        }
      }
    ]
  },
  {
    "id": 30,
    "category": "Decision-Making & Strategy",
    "scenario": "At the end of a long, exhausting year, when you look back and reflect on what gave your life the deepest sense of fulfillment, what stands out most?",
    "options": [
      {
        "text": "The formidable mountains you climbed, the hard goals you conquered, and the tangible impact of your relentless determination.",
        "scores": {
          "red": 3,
          "green": 1
        }
      },
      {
        "text": "The mastery you cultivated, the complex puzzles you unraveled, and the enduring standard of excellence and truth you upheld.",
        "scores": {
          "blue": 3,
          "yellow": 1
        }
      },
      {
        "text": "The vibrant connections you forged, the adventures you embarked upon, and the smiles, inspiration, and joy you sparked in others.",
        "scores": {
          "yellow": 3,
          "blue": 1
        }
      },
      {
        "text": "The quiet loyalty you showed, the people who felt safe and supported in your presence, and the peaceful bonds you nurtured.",
        "scores": {
          "green": 3,
          "red": 1
        }
      }
    ]
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = { QUESTIONS };
}
