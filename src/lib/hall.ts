import ugcVideo from "../assets/reels/ugc.mp4";
import ugcPoster from "../assets/reels/ugc-poster.jpg";
import cakeVideo from "../assets/reels/cake.mp4";
import cakePoster from "../assets/reels/cake-poster.jpg";
import techVideo from "../assets/reels/tech.mp4";
import techPoster from "../assets/reels/tech-poster.jpg";
import podcastVideo from "../assets/reels/podcast.mp4";
import podcastPoster from "../assets/reels/podcast-poster.jpg";
import cafeVideo from "../assets/reels/cafe.mp4";
import cafePoster from "../assets/reels/cafe-poster.jpg";
import storyVideo from "../assets/reels/brandstory.mp4";
import storyPoster from "../assets/reels/brandstory-poster.jpg";
import aiVideo from "../assets/reels/ai.mp4";
import aiPoster from "../assets/reels/ai-poster.jpg";

import views44 from "../assets/hall/stat-views-44k.webp";
import views39 from "../assets/hall/stat-views-39k.webp";
import views31 from "../assets/hall/stat-views-31k.webp";
import reach27 from "../assets/hall/stat-reach-27k.webp";
import reach2 from "../assets/hall/stat-reach-2k.webp";
import profile from "../assets/hall/stat-profile.webp";

import surf from "../assets/hall/design-surf.webp";
import drink from "../assets/hall/design-drink.webp";
import iphone from "../assets/hall/design-iphone.webp";
import netflix from "../assets/hall/design-netflix.webp";
import book from "../assets/hall/design-book.webp";
import battery from "../assets/hall/design-battery.webp";
import galaxy from "../assets/hall/design-galaxy.webp";
import macbook from "../assets/hall/design-macbook.webp";
import qr from "../assets/hall/design-qr.webp";

export type HallKind = "reel" | "stat" | "design";

export type HallItem = {
  id: string;
  kind: HallKind;
  title: string;
  tag: string;
  note: string;
  detail: string;
  image: string;
  video?: string;
  shape: "tall" | "wide" | "square";
};

export const hallFilters: { id: "all" | HallKind; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "reel", label: "Reels" },
  { id: "stat", label: "Results" },
  { id: "design", label: "Design" },
];

export const hallItems: HallItem[] = [
  {
    id: "ugc",
    kind: "reel",
    video: ugcVideo,
    image: ugcPoster,
    title: "The first three seconds",
    tag: "UGC storytelling",
    note: "A creator-led hook, scripted and cut for the scroll.",
    detail:
      "The brief was simple: make a phone feel personal. I wrote the opening line first, then cut the rest around hands, voice and one clean product moment.",
    shape: "tall",
  },
  {
    id: "cake",
    kind: "reel",
    video: cakeVideo,
    image: cakePoster,
    title: "Sugar, in close up",
    tag: "Product story",
    note: "Food content built on texture, sound and detail.",
    detail:
      "No talking head, no music video. Just crumb, cream and the sound of a spoon. The cut sells the first bite before the price.",
    shape: "tall",
  },
  {
    id: "tech",
    kind: "reel",
    video: techVideo,
    image: techPoster,
    title: "Everyday tech",
    tag: "Brand content",
    note: "A phone review framed as a street story, not a spec sheet.",
    detail:
      "I moved the camera out of the studio and into the street. Real light, real pocket, real battery worry. The specs come last, after the feeling.",
    shape: "tall",
  },
  {
    id: "podcast",
    kind: "reel",
    video: podcastVideo,
    image: podcastPoster,
    title: "The cutdown",
    tag: "Video edit",
    note: "A long conversation shaped into one watchable minute.",
    detail:
      "Forty minutes of talk became one minute. I kept the laugh, the pause and the one line people would quote, and cut everything that slowed it down.",
    shape: "tall",
  },
  {
    id: "cafe",
    kind: "reel",
    video: cafeVideo,
    image: cafePoster,
    title: "A place to sit",
    tag: "Lifestyle content",
    note: "Hospitality content that sells the feeling before the menu.",
    detail:
      "The brief asked for the menu. I gave them the morning instead: sunlight, a chair, a cup, then the pastry. People came for the feeling.",
    shape: "tall",
  },
  {
    id: "story",
    kind: "reel",
    video: storyVideo,
    image: storyPoster,
    title: "Let's start",
    tag: "Brand story",
    note: "An opening sequence that introduces the brand and the voice.",
    detail:
      "Every brand needs a first sentence. This is the opener: who they are, who they serve, and why anyone should care. Thirty seconds, kept warm.",
    shape: "tall",
  },
  {
    id: "ai",
    kind: "reel",
    video: aiVideo,
    image: aiPoster,
    title: "Above the city",
    tag: "AI video",
    note: "A concept film made with AI tools and a clear idea.",
    detail:
      "AI gave me the city. The idea gave it a reason. I built the shots, shaped the rhythm and cut it like a normal film, because the tool is never the story.",
    shape: "tall",
  },
  {
    id: "views44",
    kind: "stat",
    image: views44,
    title: "44,780 views in one month",
    tag: "Reels · one month",
    note: "Reels carried 70% of all views.",
    detail:
      "A month of reel-first posting for a retail brand. 12,658 accounts reached, and most of them were not followers yet. The plan was simple: show the product in use, not on a shelf.",
    shape: "tall",
  },
  {
    id: "views39",
    kind: "stat",
    image: views39,
    title: "39,889 views",
    tag: "Account views · July",
    note: "Six in ten viewers were new to the page.",
    detail:
      "A month of steady posting. 59.8% of the people who watched were not following yet, which is the whole point: bring new eyes, then earn the follow.",
    shape: "tall",
  },
  {
    id: "views31",
    kind: "stat",
    image: views31,
    title: "31,841 views",
    tag: "Reach growth",
    note: "Accounts reached up 79.7% in one month.",
    detail:
      "The same account, one month later. Reach almost doubled because the content moved from product shots to short, human stories people shared.",
    shape: "tall",
  },
  {
    id: "reach27",
    kind: "stat",
    image: reach27,
    title: "26,982 accounts reached",
    tag: "Paid and organic",
    note: "84.7% of the reach came from non-followers.",
    detail:
      "A paid push, but the creative did the work. The post was built for people who had never heard of the brand, and it still felt like a friend showing you something.",
    shape: "wide",
  },
  {
    id: "reach2",
    kind: "stat",
    image: reach2,
    title: "2,644 views, 1,264 reached",
    tag: "Small account, real growth",
    note: "Reach up 22.5% with no ad spend.",
    detail:
      "Not every win is huge. A small account, a steady plan, and a 22.5% lift in reach. Growth like this is built post by post.",
    shape: "wide",
  },
  {
    id: "profile",
    kind: "stat",
    image: profile,
    title: "Profile visits up 397%",
    tag: "Profile activity",
    note: "194 visits, 196 actions, in one month.",
    detail:
      "When the content gets better, people click the name. Profile visits jumped almost four times in a month. Small numbers, but they are the ones that turn into followers and sales.",
    shape: "wide",
  },
  {
    id: "surf",
    kind: "design",
    image: surf,
    title: "Surf film cover",
    tag: "Graphic design",
    note: "A poster cut from warm light and cold water.",
    detail:
      "A cover for a story about water and freedom. Type sits low, the wave does the talking, and the colour is the hook.",
    shape: "square",
  },
  {
    id: "drink",
    kind: "design",
    image: drink,
    title: "Lime, cold",
    tag: "Product graphic",
    note: "A drink post built on one colour and one splash.",
    detail:
      "Product on green, fruit in the air, nothing else. When the product is bright, the design should get out of the way.",
    shape: "square",
  },
  {
    id: "iphone",
    kind: "design",
    image: iphone,
    title: "iPhone rumour post",
    tag: "Tech news",
    note: "A rumour turned into a clean, fast carousel cover.",
    detail:
      "Tech news moves fast, so the cover has to land before the thumb does. One promise, one image, one reason to tap through.",
    shape: "tall",
  },
  {
    id: "netflix",
    kind: "design",
    image: netflix,
    title: "Netflix price story",
    tag: "News graphic",
    note: "A price rise explained without the panic.",
    detail:
      "Bad news still needs good design. Bold type, the brand colour, and a caption that answers the first question: what does this mean for me?",
    shape: "tall",
  },
  {
    id: "book",
    kind: "design",
    image: book,
    title: "Books to read",
    tag: "Carousel cover",
    note: "A reading list made to feel like a gift.",
    detail:
      "A soft cover for a hard sell: read more. The cream background and the red book make the list feel like something you want to save.",
    shape: "tall",
  },
  {
    id: "battery",
    kind: "design",
    image: battery,
    title: "Battery, compared",
    tag: "Comparison graphic",
    note: "Two phones, one clear answer.",
    detail:
      "Comparison posts win when they are honest. I put the numbers side by side, kept the layout quiet, and let the reader choose.",
    shape: "square",
  },
  {
    id: "galaxy",
    kind: "design",
    image: galaxy,
    title: "Galaxy S25 launch",
    tag: "Launch post",
    note: "A launch post that feels like an event.",
    detail:
      "Dark background, bright phone, one date. Launch content should feel like a ticket, not a catalogue entry.",
    shape: "tall",
  },
  {
    id: "macbook",
    kind: "design",
    image: macbook,
    title: "MacBook Neo",
    tag: "Product post",
    note: "A soft colourway, sold with soft type.",
    detail:
      "The pink does the work, so the type stays small and calm. A product post can be quiet and still stop the scroll.",
    shape: "tall",
  },
  {
    id: "qr",
    kind: "design",
    image: qr,
    title: "Practice Today",
    tag: "Campaign post",
    note: "An app promo with a reason to scan.",
    detail:
      "A clear promise, a phone in a hand, and a code where the thumb already is. The design answers one question: what do I get if I scan?",
    shape: "tall",
  },
];
