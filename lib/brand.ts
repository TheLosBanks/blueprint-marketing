// Single source of truth for the Blueprint brand.
// Name is a working title ("Blueprint") and is swappable in one place here.

export const brand = {
  name: "Blueprint",
  wordmark: "Blueprint",
  tagline: "Your marketing shouldn't be random.",
  method: "Blueprint Marketing",
  founder: "Kristin Ludwick",
  founderTitle: "Marketing Strategist",
  experience: "20+ years",
  email: "hello@kristinbuildsbrands.com",
  domain: "kristinbuildsbrands.com",

  hero: {
    eyebrow: "Blueprint Marketing for small businesses",
    headlineLead: "Hello.",
    headline: "Your marketing shouldn't be random.",
    sub:
      "Most businesses don't have a marketing problem. They have an alignment problem. Blueprint connects your goals, brand positioning, messaging, and social strategy into one clear plan to grow.",
    primaryCta: "Book a Strategy Call",
    secondaryCta: "See the Method",
  },

  // What Blueprint Marketing is — used in the method section.
  methodIntro:
    "A structured, repeatable system that aligns your business goals, brand positioning, and marketing execution into one clear path to growth. No guesswork, no expensive noise.",

  blueprintSteps: [
    {
      num: "01",
      title: "Align",
      body: "Start with your real business goals, then map brand, message, and channels to them so every dollar pulls in the same direction.",
    },
    {
      num: "02",
      title: "Position",
      body: "Clarify what you stand for and how you're different, so the market understands you in seconds, not minutes.",
    },
    {
      num: "03",
      title: "Build",
      body: "Turn the strategy into a concrete plan: messaging, content, and a social system you can actually run.",
    },
    {
      num: "04",
      title: "Grow",
      body: "Execute in the right order, measure what matters, and refine. Marketing that compounds instead of restarting every month.",
    },
  ],

  services: [
    {
      id: "branding",
      tag: "Branding",
      title: "Brand Clarity",
      body: "Refine your foundation, differentiation, and market position so everything you say sounds like you.",
    },
    {
      id: "content",
      tag: "Content",
      title: "Content Strategy",
      body: "Build content around your goals and your customer's journey, not around whatever the algorithm rewarded this week.",
    },
    {
      id: "social",
      tag: "Social",
      title: "Social Strategy",
      body: "Use social media as part of the bigger business picture, with a plan you can sustain instead of chasing trends.",
    },
    {
      id: "strategy",
      tag: "Strategy",
      title: "Marketing Strategy",
      body: "The full Blueprint: goals, positioning, messaging, and channel plan aligned into one path forward.",
    },
    {
      id: "influencer",
      tag: "Influencer",
      title: "Influencer Marketing",
      body: "Find and work with the right partners whose audience actually matches who you're trying to reach.",
    },
    {
      id: "affiliate",
      tag: "Affiliate",
      title: "Affiliate Marketing",
      body: "Stand up partner and affiliate programs that turn other people's reach into measurable growth for you.",
    },
  ],

  stats: [
    { value: "20+", label: "Years in marketing" },
    { value: "1", label: "Aligned plan, not ten tools" },
    { value: "4", label: "Stages, start to growth" },
    { value: "100%", label: "Built around your goals" },
  ],

  testimonial: {
    quote:
      "Kristin cut through the noise and gave us a plan that finally made sense. For the first time our marketing felt intentional instead of random.",
    name: "Small business owner",
    detail: "Blueprint client",
  },

  beliefs: [
    "Without strategy, marketing becomes expensive noise.",
    "Social media works best when it's aligned with business goals.",
    "Marketing should be intentional, ordered, and worth the investment.",
  ],

  about: [
    "I'm Kristin Ludwick, a marketing strategist with 20+ years of experience helping brands turn clarity into growth.",
    "Blueprint exists because marketing is rarely a budget problem. It's an alignment problem. My job is to help you do the right things, in the right order, with the right message.",
  ],

  guides: [
    {
      title: "The Alignment Audit",
      body: "A short self-check to find where your goals, brand, and marketing have drifted apart.",
    },
    {
      title: "Content That Has a Job",
      body: "How to plan content around your customer journey instead of posting and praying.",
    },
    {
      title: "Social With a Strategy",
      body: "Turn social media from a daily scramble into a system that supports the business.",
    },
  ],

  nav: [
    { label: "Method", href: "#method" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Guides", href: "#guides" },
    { label: "Contact", href: "#contact" },
  ],

  colors: {
    bg: "#0b1020",
    bg2: "#12172c",
    accent: "#7c5cff",
    accent2: "#25c6b8",
    text: "#f5f7fb",
    muted: "#b6bfd2",
  },
};

export type Brand = typeof brand;
