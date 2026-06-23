import { Question, ProfileDetails } from './types';

export const QUESTIONS: Question[] = [
  // --- Extraversion (E) vs Introversion (I) ---
  {
    id: 1,
    text: "At a busy social gathering, you feel energized by meeting new people and participating in lively group chats, rather than seeking quiet conversation with a close friend.",
    dimension: 'EI',
    direction: 1,
    leftLabel: "Energized by Groups",
    rightLabel: "Energized by Quiet Conversations",
    category: "Social Energy"
  },
  {
    id: 2,
    text: "You prefer to think out loud and bounce ideas off others, rather than processing thoughts quietly in your head before speaking.",
    dimension: 'EI',
    direction: 1,
    leftLabel: "Think Out Loud",
    rightLabel: "Internal Reflection",
    category: "Communication"
  },
  {
    id: 3,
    text: "After a busy and demanding week, your favorite way to recharge is spending quiet time alone or in a cozy personal setting, rather than attending a big social event.",
    dimension: 'EI',
    direction: -1,
    leftLabel: "Prefer Solitude",
    rightLabel: "Prefer Socializing",
    category: "Energy Source"
  },
  {
    id: 4,
    text: "You find yourself initiating conversations with strangers or acquaintances easily, rather than waiting for others to approach you first.",
    dimension: 'EI',
    direction: 1,
    leftLabel: "Proactive Initiator",
    rightLabel: "Quiet Observer",
    category: "Social Comfort"
  },
  {
    id: 5,
    text: "When working on a project, you enjoy group brainstorming sessions more than researching and developing ideas independently.",
    dimension: 'EI',
    direction: 1,
    leftLabel: "Group Brainstorming",
    rightLabel: "Independent Creation",
    category: "Collaboration"
  },
  {
    id: 6,
    text: "You consider yourself a private person who keeps thoughts and feelings close, sharing them only with a trusted few.",
    dimension: 'EI',
    direction: -1,
    leftLabel: "Private & Selective",
    rightLabel: "Open & Expressive",
    category: "Self-expression"
  },

  // --- Sensing (S) vs Intuition (N) ---
  {
    id: 7,
    text: "You are naturally drawn to creative theories, future possibilities, and reading between the lines, rather than focusing on concrete details and present facts.",
    dimension: 'SN',
    direction: -1,
    leftLabel: "Future & Theory",
    rightLabel: "Facts & Realities",
    category: "Information Style"
  },
  {
    id: 8,
    text: "When studying a subject, you prefer learning about practical real-world applications over highly abstract ideas or philosophies.",
    dimension: 'SN',
    direction: 1,
    leftLabel: "Practical Appliance",
    rightLabel: "Theoretical Concepts",
    category: "Learning Interest"
  },
  {
    id: 9,
    text: "You find yourself daydreaming about what the world might look like in 20 years, rather than focusing on the tasks right in front of you.",
    dimension: 'SN',
    direction: -1,
    leftLabel: "Imaginative Foresight",
    rightLabel: "Immediate Present",
    category: "Attention Focus"
  },
  {
    id: 10,
    text: "You make decisions based on past experience and proven methods, rather than following a sudden flash of intuition or a hunch.",
    dimension: 'SN',
    direction: 1,
    leftLabel: "Proven Methods",
    rightLabel: "Intuitive Hunches",
    category: "Decision Base"
  },
  {
    id: 11,
    text: "You appreciate metaphors, symbolism, and poetry more than dry, literal descriptions or step-by-step manuals.",
    dimension: 'SN',
    direction: -1,
    leftLabel: "Metaphors & Art",
    rightLabel: "Literal & Precise",
    category: "Interpretation"
  },
  {
    id: 12,
    text: "You tend to notice immediate practical details (like a room's decor, someone's specific choice of words) before noticing the underlying 'vibe' or mood.",
    dimension: 'SN',
    direction: 1,
    leftLabel: "Physical Details",
    rightLabel: "Atmosphere & Vibes",
    category: "Sensory Intake"
  },

  // --- Thinking (T) vs Feeling (F) ---
  {
    id: 13,
    text: "When a friend is going through a tough time, you focus on offering emotional warmth and validation first, rather than analyzing their problem and offering logical solutions.",
    dimension: 'TF',
    direction: -1,
    leftLabel: "Empathy & Support",
    rightLabel: "Analysis & Solutions",
    category: "Support Style"
  },
  {
    id: 14,
    text: "In discussions, you prioritize objective truth and sound logic over protecting others' feelings or maintaining social harmony.",
    dimension: 'TF',
    direction: 1,
    leftLabel: "Truth & Logic",
    rightLabel: "Harmony & Feelings",
    category: "Interpersonal Priorities"
  },
  {
    id: 15,
    text: "You are easily swayed by a compelling, heartfelt personal story rather than cold, hard statistics and logical breakdowns.",
    dimension: 'TF',
    direction: -1,
    leftLabel: "Heartfelt Story",
    rightLabel: "Data & Stats",
    category: "Influence Filter"
  },
  {
    id: 16,
    text: "When working in a team, you believe efficiency, clear execution, and high standards are more important than keeping everyone happy and cooperative.",
    dimension: 'TF',
    direction: 1,
    leftLabel: "Efficiency & Excellence",
    rightLabel: "Inclusion & Harmony",
    category: "Workplace Focus"
  },
  {
    id: 17,
    text: "You tend to make decisions using your logical reason (brain) rather than your gut feelings and personal values (heart).",
    dimension: 'TF',
    direction: 1,
    leftLabel: "Logical Reason",
    rightLabel: "Personal Values",
    category: "Decision Engine"
  },
  {
    id: 18,
    text: "You feel deeply uncomfortable when there is conflict in your social circle, and will often compromise your standpoint to keep the peace.",
    dimension: 'TF',
    direction: -1,
    leftLabel: "Keep the Peace",
    rightLabel: "Stand for Principles",
    category: "Conflict Handling"
  },

  // --- Judging (J) vs Perceiving (P) ---
  {
    id: 19,
    text: "You prefer having a detailed plan or calendar for your week, rather than keeping your schedule flexible and open to spontaneous plans.",
    dimension: 'JP',
    direction: 1,
    leftLabel: "Structured Schedule",
    rightLabel: "Spontaneous Flexibility",
    category: "Organizing Standard"
  },
  {
    id: 20,
    text: "You find it highly motivating to set strict deadlines and complete work well in advance, rather than working in brief bursts of energy close to the limit.",
    dimension: 'JP',
    direction: 1,
    leftLabel: "Planful Milestones",
    rightLabel: "Last-minute Rush",
    category: "Task Approach"
  },
  {
    id: 21,
    text: "When traveling, you enjoy exploring spontaneous detours and wandering without a fixed plan, rather than sticking to a pre-defined itinerary.",
    dimension: 'JP',
    direction: -1,
    leftLabel: "Unplanned Wandering",
    rightLabel: "Detailed Itinerary",
    category: "Leisure Angle"
  },
  {
    id: 22,
    text: "You feel more comfortable when chores and responsibilities are neatly completed before you relax, rather than letting things pile up while you enjoy your free time.",
    dimension: 'JP',
    direction: 1,
    leftLabel: "Duty Before Leisure",
    rightLabel: "Relax & Tackle Later",
    category: "Life Rhythm"
  },
  {
    id: 23,
    text: "A cluttered or disorganized workspace doesn't bother you much, and you feel comfortable finding things on the fly in adaptive chaos.",
    dimension: 'JP',
    direction: -1,
    leftLabel: "Comfortable Chaos",
    rightLabel: "Structured Order",
    category: "Physical Order"
  },
  {
    id: 24,
    text: "You prefer making decisions quickly and checking tasks off your list, rather than keeping your options open as long as possible to gather information.",
    dimension: 'JP',
    direction: 1,
    leftLabel: "Swift Decisions",
    rightLabel: "Keep Options Open",
    category: "Closing Option"
  }
];

export const PROFILES: Record<string, ProfileDetails> = {
  // Analytical Thinkers (NTs)
  INTJ: {
    type: "INTJ",
    title: "The Architect",
    badge: "🧠 Strategic Visionary",
    shortDesc: "Thoughtful strategists who love logical systems and enjoy perfecting details.",
    longDesc: "Architects are independent, logical, and highly strategic thinkers. They have a strong inner confidence that makes them comfortable pushing past normal conventions to achieve their grand visions. They excel at mapping out long-term possibilities, finding efficiency loopholes, and examining things from every angle.",
    strengths: ["Rational & analytical", "Highly strategic", "Independent & self-driven", "Determined & focused"],
    weaknesses: ["Can appear aloof or cold", "Highly critical of others", "Prone to overthinking", "Impatient with inefficiency"],
    careers: ["Strategic Planner", "Software Architect", "Investment Analyst", "Research Scientist", "Systems Engineer"],
    famousPeople: ["Elon Musk", "Michelle Obama", "Christopher Nolan", "Friedrich Nietzsche"],
    relationships: "INTJs value intellectual sharing, complete honesty, and personal growth in relationships. They prefer deep conversations and direct problem-solving over dramatic arguments or superficial small talk.",
    color: "bg-emerald-50/70 border-emerald-500 text-emerald-950"
  },
  INTP: {
    type: "INTP",
    title: "The Logician",
    badge: "🔬 Quirky Theorist",
    shortDesc: "Flexible innovators who strive for complete truth and love analyzing patterns.",
    longDesc: "Logicians are brilliant, inventive intellects who live in a world of ideas, connections, and concepts. They find themselves constantly asking 'Why?' and seeking to understand the underlying architecture of life. They easily spot inconsistencies and enjoy problem-solving in creative, elegant ways.",
    strengths: ["Highly creative", "Deeply objective", "Intellectually curious", "Adaptable & open-minded"],
    weaknesses: ["Prone to analysis paralysis", "Detached from emotional realities", "Can easily lose focus on routine tasks", "Highly self-doubting"],
    careers: ["Software Engineer", "Academic Researcher", "Data Scientist", "Philosopher", "Financial Modeler"],
    famousPeople: ["Albert Einstein", "Marie Curie", "Bill Gates", "Rene Descartes"],
    relationships: "INTPs love to share thoughts and explore concepts with partners. They are low-maintenance, respectful of boundaries, but require a partner who appreciates deep thinking and gives them personal quiet space.",
    color: "bg-teal-50/70 border-teal-500 text-teal-950"
  },
  ENTJ: {
    type: "ENTJ",
    title: "The Commander",
    badge: "👑 Decisive Visionary",
    shortDesc: "Decisive leaders who strive to organize people, structures, and goals.",
    longDesc: "Commanders are strong-willed, structured, and action-oriented organizers. They are absolute natural-born leaders who love taking a big idea, designing an efficient execution roadmap, and rallying a team to hit concrete milestones. They are deeply rational and live for the thrill of scaling challenges.",
    strengths: ["Highly structured & organized", "Extremely decisive", "Strategic problem-solver", "Natural charisma & confidence"],
    weaknesses: ["Can be overly dominant", "Impatient with emotional arguments", "Highly demanding of others", "Can seem intolerant"],
    careers: ["Management Consultant", "Corporate Executive", "Venture Capitalist", "Project Director", "Public Relations Lead"],
    famousPeople: ["Steve Jobs", "Margaret Thatcher", "Gordon Ramsay", "Franklin D. Roosevelt"],
    relationships: "ENTJs form growth-oriented, high-standard relationships. They push their partners to achieve goals, but must learn to hold space for emotional expressions and validate feelings.",
    color: "bg-cyan-50/70 border-cyan-500 text-cyan-950"
  },
  ENTP: {
    type: "ENTP",
    title: "The Debater",
    badge: "⚡ Idea Catalyst",
    shortDesc: "Curious, witty thinkers who enjoy finding unconventional perspectives.",
    longDesc: "Debaters are clever and highly mentally flexible explorers who love playing devil's advocate to test boundaries. They thrive on ideas, intellectual sparring, and questioning common assumptions to see what is built on a solid foundation. They are energetic brainstormers.",
    strengths: ["Excellent brainstormers", "Witty & communicative", "Adaptable & curious", "Quick-thinking"],
    weaknesses: ["Can be argumentative", "Struggles to follow through", "Dislikes routine structures", "Can be emotionally insensitive"],
    careers: ["Product Manager", "Startup Founder", "Creative Director", "Investment Banker", "Venture strategist"],
    famousPeople: ["Mark Twain", "Tony Stark (Fictional)", "Thomas Edison", "Socrates"],
    relationships: "ENTPs seek partners who keep up with their rapid brainstorms. They desire fun, adventure, and continuous growth, and are strongly energized by shared exploration and challenging debates.",
    color: "bg-indigo-50/70 border-indigo-500 text-indigo-950"
  },

  // Empathetic Idealists (NFs)
  INFJ: {
    type: "INFJ",
    title: "The Advocate",
    badge: "✨ Quiet Catalyst",
    shortDesc: "Idealists with a deep moral compass who strive to uplift society.",
    longDesc: "Advocates are rare, compassionate, and highly insightful idealists. They possess a deep inner world and are guided by a strong moral compass. They don't just dream of a better world; they dedicate themselves to executing practical solutions to help support others, seeking deep meaning in everything they do.",
    strengths: ["Deeply empathetic", "Driven by high ideals", "Insightful and creative", "Extremely dedicated"],
    weaknesses: ["Prone to burnout", "Highly sensitive to criticism", "Can be extremely private", "Struggles with perfectionism"],
    careers: ["Counselor/Therapist", "Creative Writer", "Humanitarian Organizer", "Organizational Coach", "Advocate Educator"],
    famousPeople: ["Martin Luther King Jr.", "Nelson Mandela", "Mother Teresa", "Carl Jung"],
    relationships: "INFJs value soul-level intimacy, authenticity, and emotional depth. They seek deep and loyal partnerships that help grow their souls and shared dreams, avoiding casual interactions.",
    color: "bg-fuchsia-50/70 border-fuchsia-500 text-fuchsia-950"
  },
  INFP: {
    type: "INFP",
    title: "The Mediator",
    badge: "🌸 Gentle Dreamer",
    shortDesc: "Poetic, sensitive spirits who are always searching for genuine truth.",
    longDesc: "Mediators are sensitive, creative, and highly compassionate souls. They are deeply loyal to their personal values and are always looking for a silver lining or a way to bring harmony to a chaotic world. They express themselves beautifully through art, writing, and quiet support systems.",
    strengths: ["Altruistic & caring", "Richly creative & poetic", "Extremely open-minded", "Dedicated to authenticity"],
    weaknesses: ["Struggles with practical details", "Extremely prone to idealization", "Can take things too personally", "Highly self-sacrificing"],
    careers: ["Novelist/Writer", "Psychologist", "Fine Artist", "Environmental Activist", "UX Researcher"],
    famousPeople: ["William Shakespeare", "Princess Diana", "J.R.R. Tolkien", "Vincent van Gogh"],
    relationships: "INFPs are incredibly romantic, caring, and deeply loyal partners. They seek a profound soul-to-soul bond and value unconditional emotional warmth, though they may easily over-idealize friends and lovers.",
    color: "bg-pink-50/70 border-pink-500 text-pink-950"
  },
  ENFJ: {
    type: "ENFJ",
    title: "The Protagonist",
    badge: "📣 Inspiring Leader",
    shortDesc: "Warm, vocal coaches who inspire people to reach their highest potential.",
    longDesc: "Protagonists are charismatic, compassionate, and natural-born team-builders. They feel deeply satisfied when organizing groups of people to do good, showing an innate power to understand what others are feeling and guide them towards cooperative growth and harmony.",
    strengths: ["Inspirational & encouraging", "Highly empathetic", "Excellent group communicator", "Principled & altruistic"],
    weaknesses: ["Can be overly self-sacrificing", "Prone to smothering or lecturing", "Highly sensitive to disapproval", "Struggles with hard logic"],
    careers: ["Social Impact Lead", "Life Coach / Educator", "Human Resources Director", "Nonprofit Manager", "Public Speaker"],
    famousPeople: ["Barack Obama", "Oprah Winfrey", "Malala Yousafzai", "Maya Angelou"],
    relationships: "ENFJs throw themselves into relationships with pure loyalty and love. They are highly attentive, constantly looking to bring joy to their partner, but must remember to ask for validation in return.",
    color: "bg-violet-50/70 border-violet-500 text-violet-950"
  },
  ENFP: {
    type: "ENFP",
    title: "The Campaigner",
    badge: "🌟 Bright Free Spirit",
    shortDesc: "Enthusiastic and highly creative explorers who see potential everywhere.",
    longDesc: "Campaigners are vibrant, free-spirited, and passionate dreamers. They are driven by a deep curiosity about human nature and see life as a beautiful, rich puzzle where everything is connected. They light up rooms with their warmth and inspire others to live authentically.",
    strengths: ["Boundless imagination", "Incredibly warm & expressive", "Outstanding social connector", "Spontaneous & energetic"],
    weaknesses: ["Struggles to lock down projects", "Dislikes bureaucratic details", "Easily overwhelmed by routine", "Seeks excessive approval"],
    careers: ["Creative Consultant", "Journalist / Podcaster", "Marketing Strategist", "Event Designer", "Social Entrepreneur"],
    famousPeople: ["Walt Disney", "Robin Williams", "Quentin Tarantino", "Robert Downey Jr."],
    relationships: "ENFPs seek passion, excitement, and deep exploration. They love to support their partner's dreams, bringing a lively, playful, and emotionally conversational dynamic to love.",
    color: "bg-rose-50/70 border-rose-500 text-rose-950"
  },

  // Practical Analysts (STs)
  ISTJ: {
    type: "ISTJ",
    title: "The Logistician",
    badge: "📐 Practical Pillar",
    shortDesc: "Quiet, reliable realists who respect order, rules, and facts.",
    longDesc: "Logisticians are quiet, structured, and deeply reliable. They take absolute pride in their integrity, dedication to duty, and practical execution. They structure systems carefully, respect historical standards, and work tirelessly to ensure everything runs smoothly.",
    strengths: ["Strong sense of duty", "Highly detail-oriented", "Incredibly organized", "Calm and logical"],
    weaknesses: ["Can be stubborn", "Struggles to adapt to sudden changes", "Appears rigid or inflexible", "Prone to self-blame"],
    careers: ["Financial Auditor", "Operations Director", "Database Administrator", "Military Officer", "Judge / Lawyer"],
    famousPeople: ["George Washington", "Queen Elizabeth II", "Warren Buffett", "Angela Merkel"],
    relationships: "ISTJs are incredibly steady, loyal, and supportive partners who take family duty seriously. They express appreciation through helpful practical deeds rather than emotional words.",
    color: "bg-slate-50/80 border-slate-500 text-slate-950"
  },
  ISFJ: {
    type: "ISFJ",
    title: "The Defender",
    badge: "🛡️ Dedicated Protector",
    shortDesc: "Warm, reliable protectors who quietly care for their community.",
    longDesc: "Defenders are incredibly warm, practical, and dependable caretakers. They support their environments quietly, ensuring details are neat and schedules are met. They have a brilliant memory for personal details and go above and beyond to protect those around them.",
    strengths: ["Extremely supportive", "Reliable & practical", "Highly observant of needs", "Vast work ethic"],
    weaknesses: ["Prone to hiding feelings", "Overly humble / avoids recognition", "Over-commits to help others", "Resistant to modern change"],
    careers: ["Nursing / Healthcare", "Elementary Teacher", "Administrative Manager", "Social Worker", "Historical Archivist"],
    famousPeople: ["Mother Teresa", "King Charles", "Kate Middleton", "Beyoncé"],
    relationships: "ISFJs are deeply affectionate, supportive, and faithful partners. They spend their energy making a safe, comfortable, and beautifully warm home, valuing reliability above all.",
    color: "bg-stone-50/80 border-stone-500 text-stone-950"
  },
  ESTJ: {
    type: "ESTJ",
    title: "The Executive",
    badge: "📋 Order Implementer",
    shortDesc: "Excellent administrators who love structure and clear authority.",
    longDesc: "Executives are practical, factual, and incredibly traditional organizers. They value logical rules, community standards, and clear hierarchy. They lead by clear example, taking charge to secure stable results and bring groups together in structured harmony.",
    strengths: ["Outstanding organizer", "Highly dependable", "Direct and honest", "Excellent community leader"],
    weaknesses: ["Can be inflexible and rigid", "Struggles with emotional nuance", "Overly focused on social status", "Impatient with chaos"],
    careers: ["Store/Operations Manager", "School Principal", "Real Estate Developer", "Project Manager", "Financial Officer"],
    famousPeople: ["John D. Rockefeller", "Martha Stewart", "Frank Sinatra", "Sonia Sotomayor"],
    relationships: "ESTJs value clear mutual agreements, stability, and family traditions. They are energetic providers who value order, responsibility, and clean, direct communication in the home.",
    color: "bg-amber-50/70 border-amber-500 text-amber-950"
  },
  ESFJ: {
    type: "ESFJ",
    title: "The Consul",
    badge: "🤝 Warm Homemaker",
    shortDesc: "Caring, social spirits who thrive on community harmony and support.",
    longDesc: "Consuls are warm-hearted, expressive, and highly popular social pillars. They feel a deep duty to keep their communities happy, beautifully organized, and cooperative. They excel at hosting, remembering birthdays, and coordinating events to make everyone feel valued.",
    strengths: ["Warm and welcoming", "Strong sense of community", "Very loyal and dedicated", "Excellent practical helper"],
    weaknesses: ["Worries too much about social status", "Vulnerable to criticism", "Struggles with change", "Overly self-sacrificing"],
    careers: ["Hospitality Coordinator", "Human Resources Manager", "Special Education Teacher", "Office Manager", "Event Director"],
    famousPeople: ["Taylor Swift", "Bill Clinton", "Jennifer Lopez", "Steve Harvey"],
    relationships: "ESFJs are enthusiastic, warm, and highly attentive partners. They desire a high level of harmony and appreciation, and create stability by building a beautiful physical and social home life.",
    color: "bg-orange-50/70 border-orange-500 text-orange-950"
  },

  // Practical Explorers (SPs)
  ISTP: {
    type: "ISTP",
    title: "The Virtuoso",
    badge: "⚙️ Creative Mechanic",
    shortDesc: "Bold, logical builders who love physical testing and troubleshooting.",
    longDesc: "Virtuosos are practical, quiet, and highly adaptable problem solvers. They love to dismantle things with their hands, understand how gears fit together, and rebuild them. They approach problems with a calm, rational logic and a spontaneous sense of adventure.",
    strengths: ["Great troubleshooter", "Highly practical & direct", "Calm in crisis", "Optimistic and spontaneous"],
    weaknesses: ["Extremely private / hard to read", "Easily bored by theory", "Can take risky physical steps", "Dislikes binding commitment"],
    careers: ["Systems Analyst", "Mechanical Engineer", "Forensic Scientist", "Mechanic / Builder", "Emergency responder"],
    famousPeople: ["Michael Jordan", "Tom Cruise", "Bear Grylls", "Bruce Lee"],
    relationships: "ISTPs are independent, pragmatic, and playful partners. They value physical experiences, hobbies, and direct logic over complex emotional discussions, requiring a high degree of free space.",
    color: "bg-blue-50/70 border-blue-500 text-blue-950"
  },
  ISFP: {
    type: "ISFP",
    title: "The Adventurer",
    badge: "🎨 Sensitive Maker",
    shortDesc: "Flexible, quiet artists who love living in the present aesthetics.",
    longDesc: "Adventurers are quiet, gentle, and highly creative souls. They live fully in the present, taking in the physical world and recreating it in beautiful, expressive ways. They reject limiting boxes and enjoy exploring personal style, design, and emotional deepness.",
    strengths: ["Highly sensitive to beauty", "Charming & warm", "Spontaneous & open", "Strong personal style"],
    weaknesses: ["Struggles with long-range plans", "Highly sensitive to conflict", "Prone to low self-esteem", "Easily stressed by rules"],
    careers: ["Fashion / Graphic Designer", "Chef / Culinary Artist", "Landscape Architect", "Veterinarian", "Musician / Painter"],
    famousPeople: ["Michael Jackson", "Frida Kahlo", "Lana Del Rey", "Rihanna"],
    relationships: "ISFPs are gentle, dedicated, and highly romantic partners. They express deep romance through tangible thoughtful gestures and shared sensory activities, rather than long theoretical conversations.",
    color: "bg-purple-50/70 border-purple-500 text-purple-950"
  },
  ESTP: {
    type: "ESTP",
    title: "The Entrepreneur",
    badge: "🏎️ High-Speed Leader",
    shortDesc: "Energetic, action-oriented leaders who live for immediate thrills.",
    longDesc: "Entrepreneurs are bold, witty, and highly sensory powerhouses. They love to live on the edge, dive headfirst into chaos, and fix flight errors mid-air. They read situations instantly, make fast decisions based on immediate facts, and keep people laughing.",
    strengths: ["Incredibly bold & active", "Extremely observant", "Superb problem solver", "Socially engaging & charismatic"],
    weaknesses: ["Can be impatient", "Struggles to see long-term impact", "Can be emotionally blunt", "May violate official rules"],
    careers: ["Corporate Turnaround Expert", "Sales Director", "Emergency Surgeon", "Financial Trader", "Professional Athlete"],
    famousPeople: ["Donald Trump", "Madonna", "Ernest Hemingway", "Eddie Murphy"],
    relationships: "ESTPs are exciting, enthusiastic, and playful partners. They love immediate dates, sports, and active outings, bringing high energy to love, but sometimes holding back on emotional vulnerability.",
    color: "bg-lime-50/70 border-lime-500 text-lime-950"
  },
  ESFP: {
    type: "ESFP",
    title: "The Entertainer",
    badge: "🎉 Joyous Performer",
    shortDesc: "Vibrant, warm spirits who find spontaneous joy in every single moment.",
    longDesc: "Entertainers are enthusiastic, warm, and highly sensory performers. They love to occupy center stage, bringing contagious humor, styling, and joy into any room they enter. They care deeply for their friends, living purely in the moment with open-hearted generosity.",
    strengths: ["Fun-loving and social", "Practical and observant", "Exceptional people person", "Optimistic cheerleader"],
    weaknesses: ["Can easily lose focus", "Avoids planning for the future", "Highly sensitive to criticism", "Struggles with abstract talk"],
    careers: ["Event Coordinator", "Sales Representative", "Public Relations Specialist", "Recreational Guide", "Actor / Influencer"],
    famousPeople: ["Marilyn Monroe", "Elvis Presley", "Selena Gomez", "Jamie Foxx"],
    relationships: "ESFPs are highly romantic, warm, and fun-loving. They live for dynamic dates, social parties, and sweet surprises, keeping their relationships vibrant, though sometimes avoiding heavy family planning conversations.",
    color: "bg-amber-50/70 border-amber-500 text-amber-950"
  }
};
