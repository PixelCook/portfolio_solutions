/* All editable page content lives here. To add a project, post, or role,
   push a new object into the matching array below — index.html and render.js
   don't need to change. */

const LINKS = {
  email: "zacharyigould@gmail.com",
  linkedin: "https://www.linkedin.com/in/zacharygo/",
  resume: "assets/resume.pdf",
};

const HERO = {
  role: "Solutions Engineer · Tel Aviv / U.S.",
  name: "Zachary Gould",
  thesis:
    "Five years at Cloudinary designing enterprise API, SDK, and CDN-backed solutions. The title says support. The work is Solutions.",
  stats: [
    { value: "$19M+", label: "ARR across 4 enterprise accounts" },
    { value: "98%", label: "SLA satisfaction, 3 years" },
    { value: "100%", label: "CSAT" },
  ],
};

const WORK = [
  {
    key: "pre-sales",
    text: "Discovery calls, proofs of concept, and the technical sections of RFP/RFI responses.",
  },
  {
    key: "architecture",
    text: "APIs, SDKs, transformation pipelines, caching, and CDN delivery for the highest-earning accounts.",
  },
  {
    key: "escalation",
    text: "The call for time-sensitive CDN, TLS, and DNS issues. I bring Engineering in and arrive with a mitigation plan.",
  },
  {
    key: "enablement",
    text: "Yearly on-site training in India, Israel, and the U.S. I also teach internal classes on DNS/TLS, SQL, Snowflake, and media scripting.",
  },
];

const PROJECTS = [
  {
    name: "Cloudinary API Toolkit",
    summary:
      "A no-code workflow builder for bulk Admin and Upload API operations, with dry runs, retries, and per-account rate limiting.",
    outcome: "High-volume account changes without one-off scripts.",
    stack: ["Python", "FastAPI", "Cloudinary APIs"],
    image: "assets/CloudinaryAPIToolkit.png",
    imageAlt: "Cloudinary API Toolkit workflow builder",
    liveUrl: "https://cldtoolkit-730346332312.europe-west1.run.app/",
    repoUrl: "https://github.com/PixelCook/Cloudinary-API-toolkit",
  },
  {
    name: "Cloudinary Evaluator",
    summary:
      "Reads a HAR file or HTML and scores how much of Cloudinary's optimization toolkit a site actually uses.",
    outcome: "Proves optimization impact in a single sales call.",
    stack: ["React", "Vite"],
    image: "assets/evaluator.jpg",
    imageAlt: "Cloudinary Evaluator scoring cloudinary.com at 94% of potential optimization value",
    liveUrl: "https://evaluator-a9d.pages.dev/",
    repoUrl: "https://github.com/PixelCook/evaluator",
  },
  {
    name: "Video Tutorial Platform",
    summary:
      "Turns uploaded videos into transcribed, AI-written tutorials with timestamped stills, then publishes them to a searchable gallery after review.",
    outcome: "Powers demo environments and enablement content.",
    stack: ["Next.js", "Prisma", "Cloud Run"],
    image: "assets/cld_video.png",
    imageAlt: "Video Tutorial Platform gallery",
    liveUrl: "https://cld-video-tutorial-git-730346332312.europe-west1.run.app/",
    accessNote: "password: tutorials",
  },
];

const WRITING = [
  {
    title: "Automate a Content Writing Workflow with Cloudinary + ChatGPT",
    url: "https://cloudinary.com/blog/automate-content-writing-workflow-cloudinary-chatgpt",
  },
  {
    title: "Automatically and Programmatically Update Assets Metadata",
    url: "https://cloudinary.com/blog/automatically-and-programmatically-update-assets-metadata",
  },
];

const TIMELINE = [
  {
    years: "2022 – now",
    title: "Cloudinary",
    text: "Senior Developer Support Engineer (Solutions-Focused).",
  },
  {
    years: "2021 – 22",
    title: "Hold My Ticket",
    text: "Full-stack developer on payments, auth, and production infrastructure.",
  },
  {
    years: "2014 – 20",
    title: "Ale Republic Brewery",
    text: "Founder. Grew it from 2 to 20 people and 20x monthly revenue, then sold it.",
  },
];

const LANGUAGES = "English · Spanish · Hebrew";
