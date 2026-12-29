export const social = [
  { href: "https://x.com/groverneev01", label: "X (Twitter)", icon: "fa6-brands:x-twitter" },
  { href: "https://github.com/groverneev", label: "GitHub", icon: "fa6-brands:github" },
  { href: "https://techunpacked.substack.com", label: "Substack", icon: "simple-icons:substack" },
  {
    href: "https://www.linkedin.com/in/neevgrover/",
    label: "LinkedIn",
    icon: "fa6-brands:linkedin",
  },
];

export const projects = [
  {
    href: "https://collegestatistics.org",
    title: "College Statistics",
    description: "A data visualization dashboard comparing university statistics over time",
  },
  {
    href: "https://buddybridge.us",
    title: "BuddyBridge",
    description: "A free service connecting seniors with local teen volunteers for everyday help",
  },
];

export interface ResearchItem {
  href: string;
  linkLabel?: string;
  links?: { label: string; href: string }[];
  title: string;
  description: string;
}

export const research: ResearchItem[] = [
  {
    href: "https://openreview.net/forum?id=YOsKI1mVib",
    linkLabel: "OpenReview",
    links: [
      { label: "PDF", href: "https://openreview.net/pdf?id=YOsKI1mVib" },
      { label: "Code", href: "https://github.com/groverneev/eval-awareness-probes" },
    ],
    title: "Evaluation Awareness Probes",
    description:
      "A NeurIPS 2026 workshop paper testing whether activation probes detect evaluation awareness or just prompt content",
  },
  {
    href: "https://dunebroom.com",
    title: "DuneBroom",
    description:
      "An autonomous beach-cleaning robot using edge AI and computer vision to detect litter",
  },
];

export const navLinks = [
  { href: "https://techunpacked.substack.com", label: "Blog", external: true },
  { href: "/#projects", label: "Projects", external: false },
  { href: "/#research", label: "Research", external: false },
  { href: "/#contact", label: "Contact", external: false },
];

export const FORMSPREE_URL = "https://formspree.io/f/xnnvbrzq";
