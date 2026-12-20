export const stats = [
  { title: "5 Years", label: "Professional Experience" },
  { title: "WordPress Expertise", label: "Custom Themes & Gutenberg Blocks" },
  { title: "Modern Frontend", label: "React, TypeScript, Vue & Angular" },
  { title: "Design to Code", label: "Figma, Responsive UI & UX" },
] as const;

export const projects = [
  {
    href: "https://moaa.xo.je/",
    image: "/images/portfolio/moaa.png",
    alt: "MOAA museum website screenshot",
    tag: "WordPress Block Theme",
    title: "Museum of Ancient Arts",
    desc: "A museum website concept built with a custom WordPress Full Site Editing block theme, featuring curated collections, detailed artwork pages, and reusable layouts.",
    builtWith: ["WordPress", "PHP", "JavaScript", "HTML", "CSS"] as const,
    secondaryLink: { href: "https://gitshare.me/repo/6be35562-f100-4c8b-8a49-d3c14ff0beaa", label: "GitHub" },
  },
  {
    href: "https://travelbook-b5hc.onrender.com/",
    image: "/images/portfolio/travelbook.png",
    alt: "Travelbook website screenshot",
    tag: "Travel Discovery Website",
    title: "Travelbook",
    desc: "An interactive travel discovery experience where users can explore 30 countries, filter destinations, save favorites, and browse detailed country guides with photography, live weather, and interactive maps.",
    builtWith: ["React", "TypeScript", "JavaScript", "Vite", "React Router", "Mapbox GL", "styled-components"] as const,
    secondaryLink: { href: "https://gitshare.me/repo/c43cf257-2039-499e-b2d3-19e9605623a5", label: "GitHub" },
  },
  {
    href: "https://pot-it.onrender.com/",
    image: "/images/portfolio/pot-it.png",
    alt: "Pot It plant shop screenshot",
    tag: "Full-Stack E-Commerce",
    title: "Pot It",
    desc: "A full-stack storefront for a fictional plant shop, featuring a browsable product catalog, category filtering, product details, cart management, and a simulated checkout experience.",
    builtWith: ["Angular", "TypeScript", "Node.js", "Express", "MySQL"] as const,
    secondaryLink: { href: "https://gitshare.me/repo/1c4e1cc2-b5dd-4438-8d62-9ba74fe0e4f9", label: "GitHub" },
  },
  {
    href: "",
    image: "/images/portfolio/cross-browser.png",
    alt: "Cross-Browser Visual Tester screenshot",
    tag: "Developer Tool",
    title: "Cross-Browser Visual Tester",
    desc: "A browser testing tool that captures and compares full-page screenshots across Chrome, Firefox, and Safari. It supports saved visual baselines, configurable pixel-difference thresholds, automated accessibility checks, and downloadable HTML reports.",
    builtWith: ["Vue", "TypeScript", "Tailwind CSS", "Node.js", "Express", "Playwright", "Vitest", "pixelmatch", "axe-core"] as const,
    secondaryLink: { href: "https://gitshare.me/repo/41b60260-699a-4692-980f-036747f1c64f", label: "GitHub" },
  },
] as const;

export const moaaGutenbergBlocks = [
  {
    name: "Visual Accordion Block",
    desc: "Interactive image accordion with customizable panels and support for dynamically linking content.",
    github: "https://gitshare.me/repo/ed188f31-2d15-4fd9-ac3e-a07d8d282ad1",
    live: "https://moaa.xo.je/#featured-art",
  },
  {
    name: "Item Browser Block",
    desc: "Filterable content browser with index and grid layouts, supporting custom post types and taxonomies.",
    github: "https://gitshare.me/repo/c3044dba-5332-4da7-b7bd-97e0cbf046a4",
    live: "https://moaa.xo.je/#the-collection",
  },
] as const;

export const experienceItems = [
  {
    n: "1",
    title: "Design & Prototyping",
    body: "Translated client requirements and brand guidelines into responsive website layouts and interactive prototypes using Figma and Sketch, with a focus on usability, accessibility, and SEO.",
  },
  {
    n: "2",
    title: "Custom WordPress Development",
    body: "Built custom WordPress themes using PHP, JavaScript, HTML, and SCSS, including classic and Full Site Editing block themes with reusable templates and patterns; leveraged AI-assisted tools to support coding and debugging.",
  },
  {
    n: "3",
    title: "Gutenberg Block Development",
    body: "Developed custom Gutenberg blocks using PHP and React, extending the WordPress editor with reusable components such as accordion and tabbed content blocks.",
  },
  {
    n: "4",
    title: "Third-Party Integrations",
    body: "Integrated external services into WordPress websites, including VinoShipper for live shipping rates and Mapbox for custom store locators.",
  },
  {
    n: "5",
    title: "Performance & Accessibility",
    body: "Audited websites using Google Lighthouse and PageSpeed Insights, identifying and implementing improvements to performance, accessibility, and SEO across desktop and mobile devices.",
  },
  {
    n: "6",
    title: "Website Support & Maintenance",
    body: "Handled client website updates and support requests through HubSpot, troubleshooting WordPress, plugin, and integration issues, coordinating tickets with the appropriate team members, and keeping clients informed throughout the resolution process.",
  },
] as const;

export const clientSites = [
  {
    href: "https://www.highlimbcider.com/",
    image: "/images/portfolio/hlc.png",
    tag: "E-Commerce",
    title: "High Limb Cider",
    desc: "A custom block theme with Full Site Editing capabilities for a craft cidery's e-commerce store and taproom.",
    builtWith: ["WordPress", "PHP", "JavaScript", "HTML", "SCSS", "Gulp.js", "WooCommerce", "ACF", "Mapbox GL", "HubSpot", "Gravity Forms", "Yoast SEO"] as const,
  },
  {
    href: "https://www.lindamay.com/",
    image: "/images/portfolio/lmpg.png",
    tag: "Luxury Real Estate",
    title: "Linda May Properties Group",
    desc: "A custom classic theme for a luxury real estate brokerage, featuring property listings and custom content management.",
    builtWith: ["WordPress", "PHP", "JavaScript", "HTML", "SCSS", "Gulp.js", "Custom Content Types", "Gravity Forms", "Yoast SEO"] as const,
  },
] as const;

export const toolkitGroups = [
  { id: "A", title: "Languages & Backend", items: ["PHP", "JavaScript", "TypeScript", "HTML", "CSS", "SCSS", "Node.js", "Express", "MySQL"] },
  {
    id: "B",
    title: "Frontend Development",
    items: ["React", "Angular", "Vue", "Next.js", "Tailwind CSS", "UIkit", "Bootstrap", "styled-components"],
  },
  {
    id: "C",
    title: "WordPress & Integrations",
    items: ["WordPress", "Gutenberg", "WooCommerce", "Elementor", "ACF", "Gravity Forms", "Yoast SEO", "Jetpack", "Pressable", "IDX Broker", "iHomefinder"],
  },
  {
    id: "D",
    title: "Testing & Development Tools",
    items: ["Playwright", "Gulp.js", "Vite", "Vitest", "Git", "GitHub", "npm"],
  },
  {
    id: "E",
    title: "Design & Collaboration",
    items: ["Figma", "Sketch", "HubSpot", "Basecamp"],
  },
  {
    id: "F",
    title: "AI-Assisted Development",
    items: ["Grok Build", "Grok Bot Agents", "Claude Code", "ChatGPT", "Gemini"],
  },
] as const;