import horleytech from "../assets/horleytech.jpg";
import pinkpanda from "../assets/pinkpanda.jpg";
import ananse from "../assets/ananse.jpg";
import mary from "../assets/mary.webp";

export const contact = {
  name: "Mary Boateng",
  role: "Social Media Creative & Editor",
  email: "themaryboat@gmail.com",
  phone: "+234 708 480 7465",
  tel: "+2347084807465",
  whatsapp: "https://wa.me/2347084807465",
  base: "West Africa",
  instagram: "https://www.instagram.com/",
};

export const portrait = mary;

export type Metric = { label: string; value: number; suffix?: string };

export type CastMember = {
  index: string;
  brand: string;
  nickname: string;
  tag: string;
  sector: string;
  image: string;
  imageAlt: string;
  once: string;
  now: string;
  metrics: Metric[];
  tape: string;
  card: string;
};

export const cast: CastMember[] = [
  {
    index: "01",
    brand: "Horleytech",
    tag: "the comeback",
    nickname: "The seller who learned to teach",
    sector: "Tech retail — Lagos",
    image: horleytech,
    imageAlt: "Gadgets and accessories arranged on a dark surface",
    once: "Every post was a price tag. The feed sold, but it never spoke.",
    now: "Now it shares tech tips and device care. People save the posts, then buy.",
    metrics: [
      { label: "Impressions", value: 101, suffix: "K" },
      { label: "Engagement", value: 25, suffix: "K" },
      { label: "New followers", value: 4, suffix: "K" },
    ],
    tape: "bg-butter",
    card: "bg-cream",
  },
  {
    index: "02",
    brand: "Pink Panda",
    tag: "the glow-up",
    nickname: "The bakery that became a hangout",
    sector: "Hospitality & bakery — Accra",
    image: pinkpanda,
    imageAlt: "Hands lifting a pastry in a warm cafe",
    once: "Pretty pastries, flat photos. The feed looked like a menu, not a place.",
    now: "Now people sit in the frame. Warm captions, real talk, more comments.",
    metrics: [
      { label: "Impressions", value: 55.4, suffix: "K" },
      { label: "Engagement", value: 5, suffix: "K" },
      { label: "New followers", value: 2.3, suffix: "K" },
    ],
    tape: "bg-rose",
    card: "bg-blush",
  },
  {
    index: "03",
    brand: "Ananse Collective",
    tag: "the reveal",
    nickname: "The studio that stepped out of the back room",
    sector: "Branding & design agency — Accra",
    image: ananse,
    imageAlt: "African inspired prints and design tools on a studio desk",
    once: "So much talent, no plan to show it. The best work stayed in the studio.",
    now: "Now the illustrators and animators are the story. Live sessions, real talk.",
    metrics: [
      { label: "Impressions", value: 7, suffix: "K" },
      { label: "Engagement", value: 1, suffix: "K" },
      { label: "New followers", value: 525 },
    ],
    tape: "bg-mint",
    card: "bg-cream",
  },
];

export type Power = {
  title: string;
  icon: "spark" | "flower" | "heart" | "bolt" | "star";
  color: string;
  blurb: string;
  items: string[];
};

export const powers: Power[] = [
  {
    title: "Content Creation",
    icon: "spark",
    color: "bg-butter",
    blurb: "Made for the feed and for the story behind it.",
    items: ["Video editing & scripting", "UGC content", "Graphic design", "Page management"],
  },
  {
    title: "Social Media Management",
    icon: "flower",
    color: "bg-rose",
    blurb: "The daily work that keeps a brand consistent and awake.",
    items: ["Strategy & calendars", "Community management", "Instagram & TikTok SEO", "Monthly reporting"],
  },
  {
    title: "Content Strategy",
    icon: "star",
    color: "bg-lilac",
    blurb: "A clear plan for what to say, to whom, and why they care.",
    items: ["Audience research", "Pillars and formats", "Story frameworks", "Campaign planning"],
  },
  {
    title: "Copywriting",
    icon: "heart",
    color: "bg-mint",
    blurb: "Words that sound like the brand and stop the thumb.",
    items: ["Captions & hooks", "Email newsletters", "Brand voice guides", "Calls to action"],
  },
  {
    title: "Reporting & Insight",
    icon: "bolt",
    color: "bg-sky",
    blurb: "Numbers turned into decisions, not just screenshots.",
    items: ["Metric reading", "Performance reviews", "Content testing", "Growth tracking"],
  },
];

export const stats = [
  { value: 163, suffix: "K", label: "impressions", note: "across three brands" },
  { value: 31, suffix: "K", label: "engagements", note: "saves, shares, replies" },
  { value: 6.8, suffix: "K", label: "new followers", note: "people who chose to stay" },
  { value: 3, suffix: "", label: "brands", note: "with a new story to tell" },
];

export const chapters = [
  {
    no: "01",
    role: "Social Media Manager",
    place: "Horleytech",
    city: "Lagos",
    line: "Learned that a shop can also be a teacher.",
  },
  {
    no: "02",
    role: "Social Media Marketer",
    place: "DataFluent Academy",
    city: "Abuja",
    line: "Turned lessons into content people finish watching.",
  },
  {
    no: "03",
    role: "Digital Strategist",
    place: "Ananse Collective",
    city: "Accra",
    line: "Gave the makers a microphone and a plan.",
  },
  {
    no: "04",
    role: "Digital Marketing Assistant",
    place: "ErrandMedia",
    city: "Lagos",
    line: "Where the first small posts became a habit.",
  },
];

export const things = [
  "Creativity & innovation",
  "Strategic thinking",
  "Storytelling & communication",
  "Empathy & emotional intelligence",
  "Time management",
  "Collaboration & teamwork",
  "Flexibility & adaptability",
];

export const skills = [
  "Video editing",
  "Content creation",
  "Graphic design",
  "Content strategy",
  "Community management",
  "Copywriting",
  "Instagram & TikTok SEO",
  "Data & metric interpretation",
];

export const certificates = [
  "Social Media Management — Coursera",
  "Social Media Marketing — HubSpot",
  "Fundamentals of Digital Marketing — Google",
  "Email Marketing — HubSpot",
];
