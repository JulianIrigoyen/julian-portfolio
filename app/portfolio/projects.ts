// Descriptions are Julian's own lines from the scroll page (the August 26 cards,
// 53fe1e4, or his later corrections on that page), restored 2026-09-21. The
// redesign session had rewritten every one of them. Smith-Magenis has no line of
// his and keeps the redesign's. Do not rewrite these; edit only what he asks.
export const CONTACT_EMAIL = "julian@supersolid.co";

export type Project = {
  id: string;
  name: string;
  category: string;
  description: string;
  href?: string;
  status?: string;
  image?: { src: string; alt: string; caption: string; cover?: boolean };
};

// The order is Julian's, shared by the featured rows and the compact list.
export const PROJECTS: Project[] = [
  {
    id: "project-supersolid", name: "Supersolid", category: "Studio · Cofounder",
    description: "The studio I started this year with Dmitry Sabanin, my former boss and mentor, and Emiliano Migliorata, my best friend. We build our own products, and we cofound with other founders on theirs.",
    href: "https://supersolid.co",
    image: { src: "/work/supersolid-2611.png", alt: "Supersolid’s website", caption: "Supersolid / Studio website" },
  },
  {
    id: "project-poor", name: "Poor Hedge Fund", category: "Systematic trading",
    description: "A self-funded systematic fund. A Rust engine runs strategies against live orderbooks, every market and instrument its own actor, with a web console and a native Mac and iPhone app built to view and manage platform processes. Our own capital, our own risk.",
    href: "https://poorhedgefund.com",
    image: { src: "/work/poorhedgefund-2611.png", alt: "Poor Hedge Fund’s public website", caption: "Poor Hedge Fund / Public website" },
  },
  {
    id: "project-djinn", name: "DJINN", category: "Autonomous agent",
    description: "An agentic workflow platform. In continuous development since January 2026 and running unattended on a cloud VM since June, reachable through Slack (and more channels), trusted with real infrastructure: feature development and reviews, watchdogs, nightly digests, incident detection, and a knowledge store it maintains itself.",
    href: "https://djinn.supersolid.co",
    image: { src: "/work/djinn-2611.png", alt: "DJINN’s public website", caption: "DJINN / Project website" },
  },
  {
    id: "experiment-vibedeus", name: "Vibe Deus", category: "Music tools · Web & iPhone",
    // Drafted 2026-11-17 from vibedeus.world's own copy; replace with Julian's line.
    description: "Music production tools for anyone: find tracks and samples, plan sets in key, explore world radio, build in Ableton and turn sound into visuals. Zeus is the studio in the browser — record loops and takes, play the house synth, the theremin and the drums, arrange, mix and export the song.",
    href: "https://vibedeus.world",
    image: { src: "/work/vibedeus-2611.png", alt: "Vibe Deus’ landing page: find your sound, give it form", caption: "Vibe Deus / Landing page" },
  },
  {
    id: "project-shipwin", name: "Solidship", category: "Product · Supersolid",
    // Drafted 2026-11-16 from Julian's pitch; replace with his own line.
    description: "One account for everything a product needs to run online: code hosting, deploys, a database, error tracking, uptime and analytics. An MCP server lets AI agents use it too. Supersolid’s next product.",
    status: "In development",
    image: { src: "/work/shipwin-2611.png", alt: "Solidship’s landing page", caption: "Solidship / Landing page" },
  },
  {
    id: "experiment-jtreks", name: "jtreks", category: "Trekking guides & maps",
    description: "Trekking guides where every claim is traced back to a government portal, a park authority or a peer-reviewed paper — 32 ranges, 243 articles, 3,403 sources. The 3D route maps are drawn from the same satellite elevation data as the Lanín climb below.",
    href: "https://jtreks.co",
    image: { src: "/work/jtreks-2611.png", alt: "jtreks’ home page", caption: "jtreks / Home page" },
  },
  {
    id: "experiment-ascenso", name: "Ascenso", category: "Mountain simulation · Unreal Engine 5",
    // Julian's text, September 21, reordered and tightened at his request. Do not rewrite.
    description: "Ascenso introduces fantasy, history and culture in beautiful worlds designed using real elevation data, myths and legends, and even real mountaineering skills. Through it, you’ll get an exciting glimpse into what it feels like to actually reach a summit, while learning how to do it and about the places where you’d do it on the way. It’s a complementary product to my other trekking / mountain related project, jtreks, which helps you plan trekking trips fast and easily with real, useful, properly sourced data. Currently in development, soon to release for early access.",
    href: "https://ascenso.world",
    image: { src: "/work/ascenso-2611.png", alt: "Ascenso’s wall of summits: forty mountains, from Lanín to Everest", caption: "Ascenso / Website" },
  },
  {
    id: "experiment-cruce", name: "Cruce", category: "Historical game · Unreal Engine 5",
    // Drafted from the Cruce README on November 25; Julian to replace with his own line.
    description: "San Martín’s crossing of the Andes, 1816–1817, as a game. Colonial Mendoza around its Plaza Mayor, the El Plumerillo camp, and the real terrain from Mendoza to Aconcagua, built on Ascenso’s mountains. Every scene comes from scripts, so each part can be rebuilt and improved. In development.",
    image: { src: "/work/cruce.png", alt: "San Martín in Mendoza’s Plaza Mayor, January 1817, with townspeople and a mule train", caption: "Cruce / Mendoza, 1817" },
  },
  {
    id: "project-keonda", name: "Keonda", category: "Social marketplace",
    description: "A social marketplace for the sea: a live chart of boats, chat between guests, captains and providers, and a marketplace underneath it. Live in the App Store.",
    href: "https://apps.apple.com/us/app/keonda/id6785094649",
    image: { src: "/work/keonda.png", alt: "Keonda’s landing page: Ibiza and Formentera on the live chart, with boats and coves", caption: "Keonda / Landing page" },
  },
  {
    id: "project-smith-magenis", name: "Smith-Magenis", category: "Awareness & family resources",
    description: "A multilingual resource site about Smith-Magenis syndrome, bringing together information, support organizations and resources for families.",
    href: "https://sms-awareness.vercel.app",
    image: { src: "/work/smith-magenis-2611.png", alt: "Séquence 17’s Smith-Magenis website", caption: "Séquence 17 / Association website" },
  },
  {
    id: "project-half", name: "Half Production", category: "Events · Ibiza",
    description: "A multilingual event-production site for an Argentina-to-Ibiza crew, with the public brand, Dharma, Boiler Cook, crew pages, print-ready QR assets, and an internal booking desk that turns Ibiza calendars, artist fees and warm-path relationships into a shortlist for monthly guest slots.",
    href: "https://half-productions.vercel.app",
    image: { src: "/work/half-productions-2611.png", alt: "Half Production’s home page", caption: "Half Production / Website" },
  },
  {
    id: "project-innovalport", name: "Innovalport", category: "B2B commerce",
    description: "An import platform for Argentine companies buying from international suppliers: catalogue, landed-cost simulator, wholesale orders and logistics, wired into MercadoLibre and Tiendanube.",
    href: "https://www.innovalportb2b.com",
    image: { src: "/work/innovalport-2611.png", alt: "Innovalport’s home page", caption: "Innovalport / Website" },
  },
  {
    id: "project-outflow", name: "Outflow", category: "Music & education",
    description: "A DJ school and sound rental house in Buenos Aires. Courses, equipment and bookings, in Spanish, for a business that lives on its reputation.",
    href: "https://www.outflow.com.ar",
    image: { src: "/work/outflow-2611.png", alt: "Outflow’s home page", caption: "Outflow / Website" },
  },
];
