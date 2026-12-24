export const REGISTER_URL =
  "https://clients.forms.meraevents.ai/customForms/ges-2026";

export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/ecell.iitkgp",
  instagram: "https://www.instagram.com/ecell_iitkgp/",
  linkedin:
    "https://www.linkedin.com/company/entrepreneurship-cell-iit-kharagpur/",
  twitter: "https://x.com/ecell_iitkgp",
};

export const ABOUT_BLOCKS = [
  {
    id: "iit-kgp",
    label: "Established in 1951",
    heading: "IIT Kharagpur",
    body: "Established in 1951, IIT Kharagpur marked a significant step in India's journey towards scientific and technological self-reliance. Guided by the motto \"Excellence in Action is Yoga\", it is India's largest technical institution. Its NIRF 2026 rankings include 3rd in Architecture, 4th in Innovation, 5th in Engineering, 5th in Research, and 6th Overall.",
    image: "/about/about-img-0.jpeg",
    imageAlt: "IIT Kharagpur main gate lit at night",
    highlight: "NIRF 2026 · 4th Innovation · 6th Overall",
    chips: ["NIRF 2026", "4th Innovation", "6th Overall"],
  },
  {
    id: "ecell-about",
    label: "Established in 2006",
    heading: "Entrepreneurship Cell",
    body: "Entrepreneurship Cell, IIT Kharagpur is a student body dedicated to inspiring startups and cultivating an entrepreneurial culture. With 24+ unicorns, 250+ mentor networks, and 300+ successful startups in our ecosystem, our motto is \"Fostering the spirit of Entrepreneurship among the youth in the campus and beyond.\"",
    image: "/about/about-img-1.jpeg",
    imageAlt: "Audience seated in an auditorium at IIT Kharagpur",
    highlight: "24+ Unicorns · 250+ Mentors · 300+ Startups",
    chips: ["24+ Unicorns", "250+ Mentors", "300+ Startups"],
  },
  {
    id: "ges-about",
    label: "20th edition · Since 2007",
    heading: "Global Entrepreneurship Summit",
    body: "Global Entrepreneurship Summit (GES) is the annual international entrepreneurial summit conducted by Entrepreneurship Cell, IIT Kharagpur, bringing together global thought leaders, investors, founders, and innovators. Since 2007, it has built an ecosystem driving meaningful conversations, pitching, and impactful entrepreneurial journeys.",
    image: "/about/about-img-2.jpeg",
    imageAlt: "Summit session in a full auditorium",
    highlight: "12th – 14th Feb 2027 · IIT Kharagpur",
    chips: ["12th – 14th Feb 2027", "IIT Kharagpur"],
  },
];

export const IMPACT_STATS = [
  { value: 25000, suffix: "+", label: "Footfall" },
  { value: 80, suffix: "+", label: "Speakers" },
  { value: 10, suffix: "+", label: "Competitions" },
  { value: 2.87, suffix: "CR", label: "MAS Invested (2 Yrs)", decimals: 2 },
  { value: 24, suffix: "+", label: "Unicorns" },
];

export const STARTUP_INITIATIVES = [
  {
    index: "01",
    title: "Empresario",
    description:
      "Annual global business model competition discovering innovative ideas from students and early-stage founders, with professional mentorship, INR 8M+ in services, and 85+ VCs.",
    tag: "INR 8M+ Services",
  },
  {
    index: "02",
    title: "Million At Stake",
    description:
      "IIT Kharagpur's premier Shark Tank-style funding event with funding opportunities of over INR 1.2 Cr and INR 2.87 Cr invested across 2025 & 2026 after rigorous legal due diligence.",
    tag: "INR 2.87 Cr Invested",
  },
  {
    index: "03",
    title: "EAD & LSM",
    description:
      "Entrepreneurship Awareness Drive & Local Startups Meet connecting campuses, angel networks, and early-stage founders nationwide before culminating at GES '27.",
    tag: "Pan-India Reach",
  },
];

export const WHY_ATTEND_CARDS = [
  {
    id: "startups",
    title: "Startup Incentives",
    subtitle: "Investor connect, exposure & hiring",
    points: [
      "Investor-Startup Connect: Showcase innovative products in front of students, eminent entrepreneurs, industry leaders, and professors.",
      "Product-Expo: Funding and mentoring opportunities with a chance to pitch to top VCs.",
      "Intern Carnival: Hire interns from talented IIT Kharagpur students & enthusiastic GES participants.",
      "Co-Founders Meet: Connect with like-minded builders to explore possibilities of a venture together.",
    ],
    variant: "primary" as const,
  },
  {
    id: "students",
    title: "Student Incentives",
    subtitle: "Upskilling, prizes & unforgettable nights",
    points: [
      "Campus Ambassador: Earn exciting prizes and exclusive goodies throughout your GES journey.",
      "Arena (Informal Night): Unwind at a vibrant social night filled with entertainment & comedy.",
      "Sessions & Competitions: Engage with top industry leaders and compete for prize pools worth ₹6 Lakhs+.",
      "Certificate & Internships: Receive a recognized participation certificate and startup internship access.",
    ],
    variant: "linen" as const,
  },
  {
    id: "collaborations",
    title: "Collaboration Incentives",
    subtitle: "E-Cells, faculty & ecosystem partners",
    points: [
      "Networking: Meet founders, CXOs, and investors to find mentorship, advisors, and co-founders.",
      "Connect The Dots: A platform for E-Cells to share journeys, challenges, and drive peer impact.",
      "Professors' Meetup: Connect across disciplines, explore product-driven research, and build national academic networks.",
    ],
    variant: "teal" as const,
  },
];

export interface Competition {
  id: string;
  code: string;
  title: string;
  shortTitle: string;
  category: string;
  prize: string;
  partner?: string;
  description: string;
  image: string;
  registerUrl: string;
  track: "flagship" | "competitions" | "pitching";
}

export const COMPETITIONS: Competition[] = [
  {
    id: "empresario",
    code: "GES-01",
    title: "Empresario",
    shortTitle: "Empresario",
    category: "Annual Business Model Competition",
    prize: "INR 8M+ Services",
    partner: "85+ VCs · E-Cell IIT Kharagpur",
    description:
      "Empresario discovers innovative and enterprising ideas from students and early-stage founders, pairing professional mentorship with the chance to pitch directly before Venture Capitalists, Angel Investors, and Industry Leaders.",
    image: "/images/ges2026-opt/empresario-D9MXCza-.jpg",
    registerUrl:
      "https://unstop.com/competitions/empresario-global-business-model-competition-iit-kharagpur-1538824",
    track: "flagship",
  },
  {
    id: "million-at-stake",
    code: "GES-02",
    title: "Million At Stake",
    shortTitle: "Million At Stake",
    category: "Premier Commercial Pitching",
    prize: "INR 2.87 Cr Invested",
    partner: "IIT Kharagpur's Own Shark Tank",
    description:
      "Premier funding event providing visionary startups over INR 1.2 Cr in active funding opportunities. Extensive due diligence and rigorous scrutiny prepare high-conviction ventures for pitch day.",
    image: "/images/mas-check-real.jpg",
    registerUrl: REGISTER_URL,
    track: "pitching",
  },
  {
    id: "the-delhivery-way",
    code: "GES-03",
    title: "The Delhivery Way",
    shortTitle: "Delhivery Way",
    category: "Go-To-Market Strategy",
    prize: "INR 1.5 Lakhs+",
    partner: "Presented by Delhivery",
    description:
      "Build a Go-To-Market strategy for a personal parcel consumer service app. Solve high-stakes operational, logistics, and customer acquisition challenges at national scale.",
    image: "/images/ges2026-opt/RD-BczLzcqA.jpg",
    registerUrl: REGISTER_URL,
    track: "competitions",
  },
  {
    id: "prodedge",
    code: "GES-04",
    title: "ProdEdge",
    shortTitle: "ProdEdge",
    category: "Product Management",
    prize: "INR 1.5 Lakhs+",
    partner: "Presented by TrueFoundry",
    description:
      "Solve real-world problems, craft a killer value proposition, and influence like a true product leader across discovery, positioning, and execution rounds.",
    image: "/images/ges2026-opt/about10-AgNFOjw6.jpg",
    registerUrl: REGISTER_URL,
    track: "competitions",
  },
  {
    id: "business-game",
    code: "GES-05",
    title: "Business Game",
    shortTitle: "Business Game",
    category: "Strategy & Negotiation",
    prize: "INR 2 Lakhs+",
    partner: "Presented by Naviotech Solutions",
    description:
      "Teams prepare concise business solutions and face dynamic challenges including pitching, marketing, strategy, and live negotiation under shifting market constraints.",
    image: "/images/ges2026-opt/businessgame-CvpCMmf8.jpg",
    registerUrl: REGISTER_URL,
    track: "competitions",
  },
  {
    id: "invest-o-spective",
    code: "GES-06",
    title: "Invest-O-Spective",
    shortTitle: "Invest-O-Spective",
    category: "Venture Capital Thesis",
    prize: "INR 1.5 Lakhs+",
    partner: "Presented by Entrepreneurs First",
    description:
      "Focused on startups, investor strategies, and venture capital. Teams prepare an original investment thesis, evaluate unit economics, and present it to veteran judges.",
    image: "/images/ges2026-opt/invest-o-spective-DjJnBex5.jpg",
    registerUrl: REGISTER_URL,
    track: "competitions",
  },
  {
    id: "ai-volution",
    code: "GES-07",
    title: "AI-Volution",
    shortTitle: "AI-Volution",
    category: "National AI/ML Hackathon",
    prize: "INR 2 Lakhs+",
    partner: "Ashoka · Connecting Dreams",
    description:
      "A national AI/ML hackathon fostering innovation and creativity where participants design, train, and ship functional AI-based applications to solve pressing problems.",
    image: "/images/ges2026-opt/ini1-CkKuwpYT.jpg",
    registerUrl: REGISTER_URL,
    track: "competitions",
  },
  {
    id: "supply-macy",
    code: "GES-08",
    title: "Supply-Macy",
    shortTitle: "Supply-Macy",
    category: "Operations & Supply Chain",
    prize: "INR 1.5 Lakhs+",
    partner: "Presented by Light Metrics",
    description:
      "An operations and supply chain challenge where teams diagnose bottlenecks and engineer resilient solutions for a real-life global supply chain problem.",
    image: "/images/ges2026-opt/about1-XcE6sFxG.jpg",
    registerUrl: REGISTER_URL,
    track: "competitions",
  },
  {
    id: "startup-pitch",
    code: "GES-09",
    title: "Startup Pitch",
    shortTitle: "Startup Pitch",
    category: "Direct Funding Pitch",
    prize: "INR 50,000+",
    partner: "E-Cell IIT Kharagpur",
    description:
      "Pitch your ideas and unlock sharper investor insights. Stand a direct chance to capture attention, feedback, and funding opportunities from visiting angels and funds.",
    image: "/images/ges2026-opt/about9-D55qqG5H.jpg",
    registerUrl: REGISTER_URL,
    track: "pitching",
  },
];

export const MORE_COMPETITIONS = [
  {
    title: "Bid-2-Win",
    description:
      "Plan smart to seize promising startups, bid strategically to secure innovations.",
  },
  {
    title: "Venture Vault",
    description:
      "Solve business problems within the time limit to escape the mystery vault.",
  },
  {
    title: "CXOs Roundtable",
    description:
      "Embark on a journey of influence with executive scenarios and leadership roles up for grabs.",
  },
  {
    title: "Startup Quiz",
    description:
      "Ignite your Startup IQ and test your entrepreneurial mettle against the nation's sharpest minds.",
  },
];

export const INFORMAL_NIGHT = [
  { year: "2023", name: "Jaspreet Singh" },
  { year: "2024", name: "Biswa Kalyan Rath" },
  { year: "2025", name: "Nishant Suri" },
  { year: "2026", name: "Ashish Solanki" },
];

export interface Speaker {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  organization: string;
  image: string;
  bio: string[];
}

export const SPEAKERS: Speaker[] = [
  {
    id: "sundar-pichai",
    firstName: "Sundar",
    lastName: "Pichai",
    role: "CEO",
    organization: "Google & Alphabet",
    image: "/speakers-hd/sundar-pichai.jpg",
    bio: [
      "An IIT Kharagpur alumnus leading Google and Alphabet, Sundar Pichai has steered global innovation across search, Android, Chrome, cloud computing, and artificial intelligence.",
      "His keynote returns inspire generations of founders at IIT Kharagpur to think at planetary scale while staying grounded in curiosity and first principles.",
    ],
  },
  {
    id: "alakh-pandey",
    firstName: "Alakh",
    lastName: "Pandey",
    role: "Founder & CEO",
    organization: "PhysicsWallah",
    image: "/speakers-studio/alakh-pandey.jpg",
    bio: [
      "Starting from a modest YouTube classroom, Alakh Pandey transformed affordable education for millions of students and built PhysicsWallah into one of India's most impactful edtech unicorns.",
      "His journey highlights community-led growth, deep empathy for learners, and sustainable unit economics.",
    ],
  },
  {
    id: "ritesh-aggarwal",
    firstName: "Ritesh",
    lastName: "Aggarwal",
    role: "Co-Founder & CEO",
    organization: "OYO",
    image: "/speakers-hd/ritesh-aggarwal.jpg",
    bio: [
      "Thiel Fellow and founder of OYO Rooms, Ritesh Agarwal reimagined hospitality globally while still in his early twenties.",
      "He speaks on operational execution, navigating hyper-growth and downturns, and empowering small business owners with technology.",
    ],
  },
  {
    id: "nitin-gadkari",
    firstName: "Nitin",
    lastName: "Gadkari",
    role: "Minister",
    organization: "Road Transport & Highways",
    image: "/speakers-hd/nitin-gadkari.jpg",
    bio: [
      "Union Minister of Road Transport and Highways of India, known for accelerating national infrastructure modernization, electric mobility, and green energy initiatives.",
      "At GES, he addresses the pivotal intersection of public policy, sustainable infrastructure, and youth-led enterprise.",
    ],
  },
  {
    id: "smriti-irani",
    firstName: "Smriti",
    lastName: "Irani",
    role: "Former Minister",
    organization: "Women & Child Development",
    image: "/speakers-hd/smriti-irani.jpg",
    bio: [
      "Former Union Cabinet Minister who championed grassroots digital empowerment, textile innovation, and inclusive women-led entrepreneurship initiatives across India.",
      "Her dialogues focus on leadership resilience, scale, and building ventures that uplift communities.",
    ],
  },
  {
    id: "suresh-prabhu",
    firstName: "Suresh",
    lastName: "Prabhu",
    role: "Former Minister",
    organization: "Ministry of Railways",
    image: "/speakers-hd/suresh-prabhu.jpg",
    bio: [
      "Former Union Minister of Railways, Commerce & Industry, and Civil Aviation, known for championing startup policy frameworks and global trade partnerships.",
      "He brings macro-economic clarity on how emerging founders can align with India's global growth trajectory.",
    ],
  },
  {
    id: "arjun-malhotra",
    firstName: "Arjun",
    lastName: "Malhotra",
    role: "Co-Founder",
    organization: "HCL",
    image: "/speakers-studio/arjun-malhotra.jpg",
    bio: [
      "A pioneer of the Indian IT revolution and proud IIT Kharagpur alumnus, Arjun Malhotra co-founded HCL in 1976 and later led Headstrong to a landmark global acquisition.",
      "His insights bridge foundational hardware/software entrepreneurship with decades of cross-border leadership.",
    ],
  },
  {
    id: "anupam-mittal",
    firstName: "Anupam",
    lastName: "Mittal",
    role: "Co-Founder",
    organization: "Shaadi.com",
    image: "/speakers-studio/anupam-mittal.jpg",
    bio: [
      "Founder & CEO of People Group (Shaadi.com, Makaan.com, Mauj Mobile) and active angel investor with over 250 early-stage bets across India's consumer and SaaS ecosystem.",
      "He brings candid lessons on product-market fit, brand resilience, and building enduring internet businesses.",
    ],
  },
  {
    id: "sean-sohn",
    firstName: "Sean",
    lastName: "Sohn",
    role: "CEO",
    organization: "Krafton India",
    image: "/speakers-studio/sean-sohn.jpg",
    bio: [
      "Leading Krafton's expansion across India's rapidly surging gaming and interactive entertainment market, Sean Sohn oversees flagship franchises and ecosystem investments.",
      "He shares global perspectives on building culturally resonant consumer products and nurturing creator economies.",
    ],
  },
  {
    id: "rajat-sharma",
    firstName: "Rajat",
    lastName: "Sharma",
    role: "Chairman",
    organization: "India TV",
    image: "/speakers-studio/rajat-sharma.jpg",
    bio: [
      "Chairman and Editor-in-Chief of India TV and creator of the iconic broadcast format Aap Ki Adalat, Rajat Sharma has shaped Indian media entrepreneurship for decades.",
      "He brings sharp storytelling insights, trust-building principles, and media leadership lessons.",
    ],
  },
  {
    id: "kartik-marshan",
    firstName: "Karthi Kumar",
    lastName: "Marshan",
    role: "Former CMO",
    organization: "Mastercard",
    image: "/speakers-cutout/kartik-marshan.png",
    bio: [
      "A veteran brand strategist and marketing leader who led flagship consumer campaigns at Mastercard and Kotak Mahindra Bank.",
      "He explores behavioral storytelling, category creation, and turning bold positioning into measurable commercial momentum.",
    ],
  },
  {
    id: "rajni-hasija",
    firstName: "Rajni",
    lastName: "Hasija",
    role: "Former Director",
    organization: "IRCTC",
    image: "/speakers-studio/rajni-hasija.jpg",
    bio: [
      "Former Chairman & Managing Director (Additional Charge) and Director of Tourism & Marketing at IRCTC, guiding digital scale across one of the world's largest ticketing networks.",
      "She speaks on executing massive public-sector transformation with agile, customer-centric thinking.",
    ],
  },
];

export interface EventHighlight {
  id: string;
  title: string;
  category: string;
  format: "featured" | "spotlight";
  attendees: string;
  venue: string;
  summary: string;
  details: string[];
  image: string;
}

export const EVENT_HIGHLIGHTS: EventHighlight[] = [
  {
    id: "keynote-sessions",
    title: "Keynote Sessions",
    category: "Main Stage",
    format: "featured",
    attendees: "2,400+ seats",
    venue: "Kalidas Auditorium · IIT Kharagpur",
    summary:
      "Distinguished speakers deliver impactful addresses, providing insights, inspiration, and setting the tone for GES with their expertise in entrepreneurship.",
    details: [
      "Hear firsthand journeys from unicorn founders, Fortune 500 leaders, and policy architects.",
      "Live Q&A rounds connecting students and early-stage teams directly with speakers.",
      "Curated keynote tracks across DeepTech, Consumer Brands, AI, and Venture Capital.",
    ],
    image: "/images/ges2026-opt/event1-DdOAbbho.jpg",
  },
  {
    id: "workshops",
    title: "Workshops",
    category: "Hands-On Labs",
    format: "featured",
    attendees: "600+ builders",
    venue: "Vikramshila Seminar Halls",
    summary:
      "Interactive sessions where participants engage in hands-on activities, fostering skill development and practical knowledge in various aspects of entrepreneurship.",
    details: [
      "Tactical bootcamps covering GenAI product building, GTM strategy, and fundraising decks.",
      "Direct mentor feedback and real-time collaborative frameworks with industry operators.",
      "Completion certificates and curated resource kits from partner organizations.",
    ],
    image: "/images/ini2-real.jpg",
  },
  {
    id: "fireside-chats",
    title: "Fireside Chats",
    category: "Intimate Dialogue",
    format: "featured",
    attendees: "1,100+ attendees",
    venue: "Netaji Auditorium · IIT Kharagpur",
    summary:
      "Intimate conversations between accomplished individuals, offering a relaxed platform to discuss personal experiences, challenges, and strategies.",
    details: [
      "Unfiltered stories behind pivotal pivots, near-misses, and breakout wins.",
      "Candid founder-to-founder moderation surfacing actionable leadership playbooks.",
      "Open floor audience exchanges designed for genuine curiosity and nuance.",
    ],
    image: "/images/ges2026-opt/event3-COQfNM1A.jpg",
  },
  {
    id: "empresario-highlights",
    title: "Empresario & MAS Showcases",
    category: "On-the-spot · IIT Kharagpur",
    format: "spotlight",
    attendees: "85+ VCs",
    venue: "Arena & Innovation Courtyard",
    summary:
      "Witness final pitches for INR 8M+ Empresario services and Million At Stake checks across 300+ startups under one roof.",
    details: [
      "Live demo tables and founder Q&A with visiting venture partners.",
      "INR 2.87 Cr invested across MAS 2025 and 2026 winning startups.",
      "Real-time deal room energy and media spotlights across all three days.",
    ],
    image: "/images/ges2026-opt/event2-CWSShDmY.jpg",
  },
  {
    id: "arena-informal-night",
    title: "Arena · Informal Night",
    category: "Evening · IIT Kharagpur",
    format: "spotlight",
    attendees: "4,000+ students",
    venue: "Main Open Air Arena",
    summary:
      "Unwind at our iconic social night featuring India's favorite stand-up comedians — following Jaspreet Singh, Biswa Kalyan Rath, Nishant Suri, and Ashish Solanki.",
    details: [
      "2023: Jaspreet Singh · 2024: Biswa Kalyan Rath",
      "2025: Nishant Suri · 2026: Ashish Solanki",
      "2027 headliner reveal coming soon for 12th – 14th Feb 2027!",
    ],
    image: "/images/ges2026-opt/about11-DT05Q56C.jpg",
  },
];

export interface Testimonial {
  id: string;
  quoteBefore: string;
  highlight: string;
  quoteAfter: string;
  author: string;
  role: string;
  initials: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "kishore-jayaraman",
    quoteBefore: "Amazing event truly ",
    highlight: "inspiring",
    quoteAfter:
      " for all budding young entrepreneurs who were there for the event.",
    author: "Mr. Kishore Jayaraman",
    role: "President, Rolls-Royce, India & South Asia",
    initials: "KJ",
  },
  {
    id: "d-subbarao",
    quoteBefore:
      "E-Cell is doing a tremendous job in promoting entrepreneurship. India needs more ecosystems like this to become a ",
    highlight: "superpower",
    quoteAfter: ".",
    author: "Dr. D Subbarao",
    role: "Former RBI Governor",
    initials: "DS",
  },
  {
    id: "aditya-mony",
    quoteBefore:
      "It was great to present to this audience at IIT Kharagpur. A fantastic amount of energy and enthusiasm from this group that I know will ",
    highlight: "change the world",
    quoteAfter: ". Great being here.",
    author: "Mr. Aditya Mony",
    role: "CTO, JP Morgan Chase & Co",
    initials: "AM",
  },
  {
    id: "ram-gopal",
    quoteBefore:
      "The entrepreneurship cell of IIT Kharagpur does awesome work increasing the awareness, interest, and desire of ",
    highlight: "budding ventures",
    quoteAfter: ". I wish them the very best. Thank you.",
    author: "Mr. Ram Gopal",
    role: "CEO, Barclays Bank",
    initials: "RG",
  },
  {
    id: "aloknath-de",
    quoteBefore:
      "A summit like GES brings corporates, startups, and VCs together. It is not just an event, it's a field to nurture ideas associated with the ",
    highlight: "commercialization of ideas",
    quoteAfter: ".",
    author: "Mr. Aloknath De",
    role: "CTO, Samsung R&D",
    initials: "AD",
  },
];

export const SPONSORS_2026 = [
  { tier: "Title Partner", names: ["SBI Life"] },
  { tier: "Co-Title Partner", names: ["blinkX by JM Financial"] },
  { tier: "Title Media Partner", names: ["The Times of India"] },
  {
    tier: "Strategic Partners",
    names: ["HDFC Mutual Fund Campus Connect", "Bank of India Mutual Fund"],
  },
  { tier: "Corporate Partners", names: ["QWR", "Surya", "Recla Steel"] },
  {
    tier: "Automobile & Technology Partners",
    names: ["e-went", "Tally Solutions"],
  },
  {
    tier: "Associate Partners",
    names: [
      "Monad",
      "Intenext Solutions",
      "Unicorn India Ventures",
      "Berrylicious",
    ],
  },
  {
    tier: "Study Abroad · Knowledge · Incubation · Luxury",
    names: [
      "IDP Education",
      "Wadhwani Foundation",
      "AFBIC IIT Kharagpur",
      "Classic Cars Calcutta",
    ],
  },
  {
    tier: "CAP Partners",
    names: [
      "Tribe Kombucha",
      "Pulseband",
      "Nutribs",
      "Blau",
      "Hoi Polloi",
      "Hitbullseye",
      "Gift Kya De",
      "BellaVita",
      "Blessed Bharat",
    ],
  },
];

export const SPONSORS_2025 = [
  { tier: "Title Partner", names: ["MG Motor"] },
  { tier: "Co-Title Partner", names: ["Tata Capital"] },
  { tier: "Strategic Partner", names: ["Binance"] },
  {
    tier: "Major Partners",
    names: ["Redoq", "Nippon India Mutual Fund", "WinZO"],
  },
  {
    tier: "Associate Partners",
    names: ["Imperial Overseas", "VisionIAS", "TruScholar", "Invest School"],
  },
  {
    tier: "CAP Partners",
    names: [
      "The Product Folks",
      "Hindustan Pencils",
      "Turms Intelligent Apparel",
      "Cavin's",
    ],
  },
];

export const CONTACT_TEAM_2027 = [
  {
    name: "Ansh Kumar",
    role: "Core Organizing Team · GES '27",
    email: "ansh.kumar@ecell-iitkgp.co.in",
    phone: "+91 62013 49135",
    initials: "AK",
  },
  {
    name: "Bhumika Yadav",
    role: "Core Organizing Team · GES '27",
    email: "bhumika.yadav@ecell-iitkgp.co.in",
    phone: "+91 72890 36000",
    initials: "BY",
  },
  {
    name: "Yash Jain",
    role: "Core Organizing Team · GES '27",
    email: "yash.jain@ecell-iitkgp.co.in",
    phone: "+91 63762 27010",
    initials: "YJ",
  },
];
