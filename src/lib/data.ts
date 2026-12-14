import glowside from "../assets/glowside.webp";
import wura from "../assets/wura.webp";
import itan from "../assets/itan.webp";
import sarah from "../assets/sarah.webp";

export const contact = {
  name: "Sarah Ogunwale",
  role: "Social Media Creative & Editor",
  email: "sarah.ogunwale.creates@gmail.com",
  phone: "+234 812 447 9063",
  tel: "+2348124479063",
  whatsapp: "https://wa.me/2348124479063",
  base: "Lagos, Nigeria",
  instagram: "https://www.instagram.com/",
};

export const portrait = sarah;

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
    brand: "Glowside",
    tag: "the glow-up",
    nickname: "The serum brand that learned to teach",
    sector: "Skincare & wellness — Lagos",
    image: glowside,
    imageAlt: "A serum bottle, a cream jar and dried flowers on a blush background",
    once: "Every post was a price tag. The feed sold, but it never spoke.",
    now: "Now it shares skin routines and honest answers. People save the posts, then buy.",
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
    brand: "Bakes by Wura",
    tag: "the hangout",
    nickname: "The bakery that became a hangout",
    sector: "Bakery & café — Lagos",
    image: wura,
    imageAlt: "Hands lifting a cinnamon roll over a café counter",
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
    brand: "Ìtàn Studio",
    tag: "the reveal",
    nickname: "The studio that stepped out of the back room",
    sector: "Animation & illustration — Abuja",
    image: itan,
    imageAlt: "Colour swatches, paint pots and printed posters on a studio desk",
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
    place: "Glowside",
    city: "Lagos",
    line: "Learned that a skincare label can also be a teacher.",
  },
  {
    no: "02",
    role: "Social Media Marketer",
    place: "Halcyon Academy",
    city: "Abuja",
    line: "Turned lessons into content people finish watching.",
  },
  {
    no: "03",
    role: "Digital Strategist",
    place: "Ìtàn Studio",
    city: "Abuja",
    line: "Gave the makers a microphone and a plan.",
  },
  {
    no: "04",
    role: "Digital Marketing Assistant",
    place: "Brightpost Media",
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
