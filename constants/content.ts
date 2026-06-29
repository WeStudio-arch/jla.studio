export const PORTFOLIO_CONTENT = {
  hero: {
    badge: "AVAILABLE FOR Q3 2026",
    title: "HIGH FIDELITY DIGITAL CRAFT.",
    subtitle: "Real work for real visions. No recycled templates, no generic agency fluff. Bespoke Graphic & Web design built from scratch.",
    cta: "Start a project",
    subCta: "Direct WhatsApp chat. Zero forms to fill"
  },
  bento: [
    { id: "01", title: "BRAND   IDENTITY", description: "Logotypes, typography systems, and uncompromising art direction for ambitious brands." },
    { id: "02", title: "UI / UX   DESIGN", description: "User interfaces, intuitive design systems, and high-conversion web & mobile layouts crafted to pixel perfection." },
    { id: "03", title: "ART   DIRECTION", description: "Editorial layouts, campaign visuals, and bespoke digital assets designed to give your brand an unfair advantage." },
    { id: "04", title: "MOTION   DESIGN", description: "Fluid micro-interactions, bespoke animations, and high-end digital motion crafted to bring static interfaces to life." }
  ],
  workflow: {
    sectionLabel: "01 // THE WORKFLOW",
    title: "HOW WE BUILD.",
    subtitle: "No guesswork, no agency bloat. A linear, uncompromising design protocol engineered for speed.",
    stages: [
      { stage: "STAGE 01", title: "DECONSTRUCTION", text: "We strip away the noise. Deep structural analysis, UX wireframing, and content hierarchy." },
      { stage: "STAGE 02", title: "HIGH-FIDELITY CRAFT", text: "Iterative visual design in Figma. Bespoke typography, motion design, and prototypes." },
      { stage: "STAGE 03", title: "PRODUCTION SHIP", text: "Zero handoff friction. Clean design tokens and production-ready assets ready to deploy." }
    ],
    guarantees: [
      { text: "Async WhatsApp Access", hasPulse: true },
      { text: "100% Figma Sources", hasPulse: false },
      { text: "Flat-Rate Pricing", hasPulse: false }
    ]
  },
  climax: {
    sectionLabel: "02 // INITIATION",
    titleLine1: "HAVE A VISION?",
    titleLine2: "LET'S BUILD IT.",
    email: "jeanlucanicet@gmail.com",
    phone: "+261 34 71 018 49",
    footerNoise: "LET'S MAKE NOISE.",
    copyrightLeft: "© 2026 WE STUDIO. ALL RIGHTS RESERVED.",
    copyrightRight: "DESIGNED & ENGINEERED FROM SCRATCH."
  }
} as const;
