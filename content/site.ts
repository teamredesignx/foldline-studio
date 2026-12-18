/**
 * Foldline: every word, colour and link on the site lives in this one file.
 * Edit it, save, and the site updates. You should not need to touch the components.
 *
 * Tip: wrap words in *asterisks* inside any title to make them the italic accent word.
 * Example: "Websites worth a *second look.*"
 */

export const site = {
  /** Business name, shown in the logo, footer and browser tab. */
  name: "Foldline",
  /** Used in the footer copyright line. */
  legalName: "Foldline Ltd",
  /** One short line. Appears in the browser tab title. */
  tagline: "Everything in its place",
  /** 150 to 160 characters. Shown in Google results and link previews. */
  description:
    "Foldline is a professional services business that keeps things clear, fast and easy to act on. Replace this with one honest sentence about yours.",
  /** Your live address, no trailing slash. Used for link previews. Leave "" until you know it. */
  url: "",

  /**
   * Colours. Any CSS colour works. The site is built from five roles:
   * paper (page background), ink (text), accent (buttons, links, big colour band),
   * tint (soft highlights) and highlight (small pops of contrast).
   */
  theme: {
    paper: "#f1ece3",
    paperDeep: "#e6dfd2",
    ink: "#14120f",
    inkSoft: "#4a453d",
    accent: "#2b35f5",
    accentDeep: "#1d26c9",
    tint: "#c9ccff",
    highlight: "#ff8a4c",
  },

  /** Switch sections off by setting them to false. Order is fixed; to reorder, edit app/page.tsx. */
  sections: {
    marquee: true,
    compare: true,
    services: true,
    work: true,
    process: true,
    about: true,
    testimonials: true,
    faq: true,
  },

  /** The main button in the menu and the floating button on phones. */
  cta: { label: "Book a call", href: "#contact" },

  nav: [
    { label: "Services", href: "#services" },
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
  ],

  hero: {
    eyebrow: "Professional services",
    /** Use \n for a line break. */
    title: "Work done well,\n*without the fuss.*",
    intro:
      "We help busy people and growing businesses get things sorted properly. Plain words, honest timelines and one person who always answers.",
    primary: { label: "See our work", href: "#work" },
    secondary: { label: "How we work", href: "#process" },
    /** Three quick numbers under the intro. */
    facts: [
      ["48h", "to a first reply"],
      ["800+", "happy clients"],
      ["100%", "plain English"],
    ],
    /** Text that runs around the spinning badge (desktop). About 50 characters. */
    stamp: "EST. 2014 · YOUR CITY · FAMILY RUN · ",
  },

  /**
   * The draggable before/after slider under the hero. Great for renovations, salons, dentists,
   * landscaping, redesigns, photography, anything with a visible change. Swap the two images
   * in /public/compare, or set `compare: null` (or sections.compare = false) to remove it.
   */
  compare: {
    before: { src: "/compare/before.svg", label: "Before" },
    after: { src: "/compare/after.svg", label: "After" },
    alt: "Drag the handle to compare before and after",
    caption: "Drag to compare",
  },

  marquee: {
    label: "Who we work with",
    items: [
      "Local businesses",
      "Growing teams",
      "Independent shops",
      "Clinics & practices",
      "Trades & builders",
      "Schools & tutors",
      "Restaurants & cafes",
      "Creators & studios",
    ],
  },

  services: {
    label: "What we do",
    title: "Six services, *one tidy team.*",
    intro: "Short, scannable and honest. Say what you do, who it is for and what happens next.",
    items: [
      { title: "Discovery call", text: "A free, no-pressure conversation to understand what you need and tell you straight what will help.", tags: ["Free", "30 minutes"] },
      { title: "Core service", text: "The thing you come to us for, done properly and delivered on the date we agreed.", tags: ["Fixed price", "On time"] },
      { title: "Advice & planning", text: "A clear plan with priorities, costs and next steps, so you can decide with confidence.", tags: ["Roadmap", "Reports"] },
      { title: "Done-for-you projects", text: "Hand it over and get on with your day. We manage it from start to finish and keep you updated.", tags: ["End to end"] },
      { title: "Training & workshops", text: "Practical sessions for you and your team, so you can handle more yourselves.", tags: ["In person", "Online"] },
      { title: "Care plans", text: "Ongoing support for a fixed monthly fee. A named person who answers the phone.", tags: ["Monthly", "Priority"] },
    ],
  },

  work: {
    label: "Selected work",
    title: "Recent projects, *real results.*",
    intro: "A few things we are proud of. Add a photo, a short title and one result for each.",
    /** Put images in /public/work. Any JPG, PNG, WebP or SVG at roughly 3:2 works. */
    items: [
      { title: "Harbour Street Clinic", kind: "Redesign · Booking", result: "+64% online bookings", image: "/work/project-1.svg" },
      { title: "Northgate Supplies", kind: "New build · Quotes", result: "Quote time cut to 2 min", image: "/work/project-2.svg" },
      { title: "Juniper Table", kind: "Redesign · Menus", result: "3× mobile reservations", image: "/work/project-3.svg" },
      { title: "Atlas & Co", kind: "Branding · Website", result: "Clearer service pages", image: "/work/project-4.svg" },
      { title: "Meridian Wellness", kind: "Refresh · Local search", result: "Page speed 41 → 96", image: "/work/project-5.svg" },
      { title: "Copperleaf Roasters", kind: "New build · Shop", result: "Repeat orders up 38%", image: "/work/project-6.svg" },
    ],
  },

  process: {
    label: "How it works",
    title: "Four steps. *No surprises.*",
    steps: [
      { title: "Look", text: "We listen, review where you are today and tell you what to keep, fix and drop." },
      { title: "Plan", text: "A simple plan with real dates and real prices, so you can judge it before anything starts." },
      { title: "Do", text: "We get on with it in the open. You see progress from the first week, not a big reveal." },
      { title: "Look after", text: "We hand over cleanly, then stay on hand with a simple support plan if you want one." },
    ],
  },

  about: {
    label: "About us",
    title: "A small team that likes *clear things.*",
    paragraphs: [
      "Tell your story in two short paragraphs. Who you are, how you started and what you care about.",
      "Then say what makes working with you different. Keep it human. People hire people.",
    ],
    /** Replace these with your real figures. */
    stats: [
      ["12", "years in business"],
      ["800+", "clients served"],
      ["48h", "average first reply"],
      ["4.9/5", "average rating"],
    ],
  },

  testimonials: {
    label: "Kind words",
    title: "What clients *say.*",
    intro: "Swap these for real quotes from real customers. Three is plenty.",
    items: [
      { quote: "We stopped getting phone calls asking where to find our prices. It simply answers the question now.", name: "Practice manager", company: "Harbour Street Clinic" },
      { quote: "The first draft arrived before I had finished explaining what I wanted. It was uncomfortably close.", name: "Owner", company: "Juniper Table" },
      { quote: "Plain language, weekly updates and no invoice surprises. That alone made it different.", name: "Operations lead", company: "Northgate Supplies" },
    ],
  },

  faq: {
    label: "Questions",
    title: "Good to *know.*",
    items: [
      ["How long does a project take?", "Most projects go from first call to finished in four to six weeks, with a first draft in two. Tell people your real numbers."],
      ["Do I need to know anything technical?", "No. We explain things in plain words and handle the details for you."],
      ["Can you work with what I already have?", "Yes. We start by seeing what you have and keep everything that works."],
      ["What does it cost?", "Say how you price. A fixed quote after a short call builds more trust than a vague 'from' price."],
      ["What if I need help later?", "Every project can come with a simple care plan. Or just call. We are easy to find."],
    ],
  },

  contact: {
    label: "Let's talk",
    title: "Tell us about *your project.*",
    intro: "Short, friendly and no pressure. Tell us what you need and we will reply within one working day.",
    email: "hello@example.com",
    phone: "",
    address: "12 Sample Lane, Yourtown",
    /**
     * Where the form goes.
     * - "" (empty): opens the visitor's email app with the message filled in. Works anywhere, no setup.
     * - A form service URL, e.g. "https://formspree.io/f/yourid": messages arrive in your inbox.
     */
    formAction: "",
    topicLabel: "What do you need help with?",
    topics: ["Get a quote", "Book a consultation", "Ask a question", "Something else"],
    messageLabel: "A few words about it",
    submitLabel: "Send enquiry",
    successTitle: "Thank you, we have it.",
    successText: "We will reply within one working day.",
  },

  footer: {
    blurb: "A short line about who you are and where you work.",
    socials: [
      { label: "Instagram", href: "" },
      { label: "Facebook", href: "" },
      { label: "LinkedIn", href: "" },
    ],
  },
};

export type Site = typeof site;
