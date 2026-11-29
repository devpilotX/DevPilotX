import { Icons } from "@/components/icons";
import {
  Cloud,
  FolderKanban,
  GitBranch,
  HomeIcon,
  NotebookIcon,
  Server,
  Sparkles,
  SquareTerminal,
  Terminal,
} from "lucide-react";
import { Python } from "@/components/ui/svgs/python";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import mmduLogo from "@/assets/mmdu-80.webp";
import jnvLogo from "@/assets/jnv-80.webp";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://devpilotx.me").replace(/\/$/, "");
const PERSONAL_HANDLE = "@Dipanshu03J";
const EMAIL = "connect.dipanshukumar@gmail.com";
const PORTRAIT = "/portrait.png";

export interface SupportOption {
  name: string;
  url: string;
  note: string;
}

// Support goes through Buy Me a Coffee. Add more ways to pay here and the
// coffee section lists them.
const supportOptions: SupportOption[] = [
  {
    name: "Buy Me a Coffee",
    url: "https://buymeacoffee.com/devpilotx",
    note: "One-time, any amount, paid by card. You do not need an account to send one.",
  },
];

export const DATA = {
  name: "Dipanshu",
  fullName: "Dipanshu Kumar",
  firstName: "Dipanshu",
  handle: PERSONAL_HANDLE,
  brand: "DevPilotX",
  initials: "DK",
  url: SITE_URL,
  // Bump this date when the home page content changes. The sitemap uses it as
  // the lastmod value, so it should only move when something visible moved.
  updatedAt: "2026-11-29",
  location: "India",
  role: "Founder, DevPilotX",
  // Used for the meta description, so it stays under about 155 characters.
  description:
    `Dipanshu Kumar (${PERSONAL_HANDLE}) builds websites, dashboards and workflow automations under DevPilotX. Explore live products and the decisions behind them.`,
  lead:
    "I build business websites, dashboards and workflow automations. I design, code and run them from India.",
  avatarUrl: PORTRAIT,
  skills: [
    { name: "Python", icon: Python },
    { name: "Shell scripting", icon: Terminal },
    { name: "Linux", icon: SquareTerminal },
    { name: "Docker", icon: Docker },
    { name: "PostgreSQL", icon: Postgresql },
    { name: "Git & GitHub", icon: GitBranch },
    { name: "AWS EC2", icon: Cloud },
    { name: "Oracle Cloud", icon: Server },
    { name: "AI tools", icon: Sparkles },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/projects/", icon: FolderKanban, label: "Projects" },
    { href: "/blog/", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: EMAIL,
    social: {
      GitHub: {
        name: "GitHub",
        label: "DevPilotX on GitHub",
        kind: "code",
        url: "https://github.com/devpilotX",
        icon: Icons.github,
        dock: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        label: "Dipanshu Kumar on LinkedIn",
        kind: "personal",
        url: "https://www.linkedin.com/in/dipanshu03j",
        icon: Icons.linkedin,
        dock: true,
      },
      X: {
        name: "X",
        label: "Dipanshu Kumar on X",
        kind: "personal",
        url: "https://x.com/dipanshu03j",
        icon: Icons.x,
        dock: false,
      },
      Instagram: {
        name: "Instagram",
        label: "Dipanshu Kumar on Instagram",
        kind: "personal",
        url: "https://www.instagram.com/dipanshu03j/",
        icon: Icons.instagram,
        dock: false,
      },
      YouTube: {
        name: "YouTube",
        label: "Dipanshu Kumar on YouTube",
        kind: "personal",
        url: "https://www.youtube.com/@Dipanshu03J",
        icon: Icons.youtube,
        dock: false,
      },
      Email: {
        name: "Email",
        label: "Email Dipanshu Kumar",
        kind: "contact",
        url: `mailto:${EMAIL}`,
        icon: Icons.email,
        dock: true,
      },
    },
  },
  support: supportOptions,
  work: [
    {
      company: "DevPilotX",
      location: "Remote",
      title: "Founder",
      logoUrl: PORTRAIT,
      start: "Jan 2025",
      end: "Present",
      description:
        "I build and run my own products, plus websites for businesses. My part is the decisions and the hands-on work: Python and shell scripts, PostgreSQL, Docker, and servers I run myself on AWS EC2 and Oracle Cloud behind Nginx and Cloudflare, with releases shipped through GitHub Actions. I use AI heavily to build faster, and bring in a small team when a job calls for one.",
    },
  ],
  education: [
    {
      school: "Maharishi Markandeshwar (Deemed to be University)",
      href: "https://mmumullana.org",
      degree: "Bachelor of Computer Applications (BCA), Mullana, Ambala",
      logo: mmduLogo,
      start: "2021",
      end: "2024",
    },
    {
      school: "Jawahar Navodaya Vidyalaya, Darbhanga",
      href: "https://navodaya.gov.in",
      degree: "Senior Secondary (Class XII), Bihar",
      logo: jnvLogo,
      start: "2019",
      end: "2021",
    },
  ],
} as const;

export type SocialLink = (typeof DATA.contact.social)[keyof typeof DATA.contact.social];

export const socialLinks: SocialLink[] = Object.values(DATA.contact.social);

export const personalProfiles = socialLinks.filter(link => link.kind === "personal");

/** The GitHub user account also identifies the author under his developer brand. */
export const profileUrls = socialLinks
  .map((social) => social.url)
  .filter((url) => url.startsWith("https://"));
