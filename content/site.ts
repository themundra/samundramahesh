export const site = {
  name: "Falano Samundra",
  displayName: "Falano Samundra",
  brandName: "Samundra Mahesh",
  shortName: "Falano",
  mobileFallbackTitle: "Samundra",
  role: "Website & App Design · Creative Services",
  description:
    "Website & app design, creative services, and founder of Drone Hospital Nepal.",
  ogImage: "/og/default.png",
  email: "falano.mundra@gmail.com",
  location: "Kathmandu, Nepal",
  handle: "@falano.mundra",
  bio: "I design and build websites and apps, help brands with social and business content, and run Drone Hospital Nepal — a workshop for drone repair, maintenance, and pilot training.",
  cvHref: "/cv",
  cvDownloadHref: "/downloads/Mahesh_Dangal_CV_2026.md",
  socials: [
    {
      id: "whatsapp",
      label: "WhatsApp",
      handle: "@falano.mundra",
      href: "https://wa.me/9779808984494",
      teaser: "Message directly for quick project questions.",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      handle: "themundra",
      href: "https://www.linkedin.com/in/themundra/",
      teaser: "Roles, recommendations, and professional updates.",
    },
    {
      id: "github",
      label: "GitHub",
      handle: "themundra",
      href: "https://github.com/themundra",
      teaser: "Code, experiments, and public repositories.",
    },
    {
      id: "instagram",
      label: "Instagram",
      handle: "@falano.mundra",
      href: "https://instagram.com/falano.mundra",
      teaser: "Visual updates, process, and behind-the-work.",
    },
    {
      id: "threads",
      label: "Threads",
      handle: "@falano.mundra",
      href: "https://www.threads.net/@falano.mundra",
      teaser: "Quick thoughts, build notes, and daily threads.",
    },
    {
      id: "tiktok",
      label: "TikTok",
      handle: "@falano.mundra",
      href: "https://www.tiktok.com/@falano.mundra",
      teaser: "Short-form craft and creative experiments.",
    },
    {
      id: "youtube",
      label: "YouTube",
      handle: "@falano.mundra",
      href: "https://www.youtube.com/@falano.mundra",
      teaser: "Longer cuts, walkthroughs, and deeper notes.",
    },
  ],
} as const;

export const primaryNav = [
  { href: "/", label: "Home" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

export const footerNav = [
  ...primaryNav,
  { href: "/cv", label: "CV" },
] as const;

export const contactPage = {
  eyebrow: "Get in touch",
  headline: "Let’s talk clearly",
  support:
    "Website or app work, social and content projects, or Drone Hospital workshop questions — email, socials, or the form below. Hiring or collaboration? View the CV anytime.",
} as const;
