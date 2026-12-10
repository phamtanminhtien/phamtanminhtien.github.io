// All page content lives here, so editing the site rarely means touching markup.
import type { ImageMetadata } from 'astro';
import type { LucideName } from '../lib/icons';
import prepmoonImg from '../assets/projects/prepmoon-og.png';
import plansoftlyImg from '../assets/projects/plansoftly-og.jpg';
import cdvImg from '../assets/projects/cdvface-og.png';
import sscImg from '../assets/projects/ssc-og.jpg';

export const profile = {
  name: 'Pham Tan Minh Tien',
  shortName: 'Tien',
  role: 'Software engineer',
  intro:
    'I build web products and developer tools for working with AI agents, and I deploy and run them on AWS.',
  links: {
    github: 'https://github.com/phamtanminhtien',
    // TODO: paste your LinkedIn profile URL. Left empty, the link is hidden.
    linkedin: '',
    email: 'phamtanminhtien@gmail.com',
  },
};

export const focus: { icon: LucideName; label: string }[] = [
  { icon: 'Rocket', label: 'Shipping products' },
  { icon: 'Cloud', label: 'AWS cloud' },
  { icon: 'Bot', label: 'AI agents' },
];

export interface Product {
  id: string;
  name: string;
  icon: LucideName;
  tint: string;
  blurb: string;
  tags: string[];
  url: string;
  host: string;
  image: ImageMetadata;
  imageAlt: string;
}

export const products: Product[] = [
  {
    id: 'prepmoon',
    name: 'PrepMoon',
    icon: 'GraduationCap',
    tint: '#2E4FA3',
    blurb:
      "Free practice for Vietnam's high-school graduation exam. 86 official papers across 12 subjects, timed mock tests on the computer, and scoring on the Ministry's own scale.",
    tags: ['EdTech', 'Web app'],
    url: 'https://prepmoon.com/',
    host: 'prepmoon.com',
    image: prepmoonImg,
    imageAlt: 'PrepMoon preview: practice for the high-school graduation exam',
  },
  {
    id: 'plansoftly',
    name: 'PlanSoftly',
    icon: 'Heart',
    tint: '#5E7B63',
    blurb:
      'Wedding planner spreadsheets for Google Sheets and Excel, sold worldwide as instant downloads. Budget, guests, checklist and seating chart that do the math for you.',
    tags: ['E-commerce', 'Digital product'],
    url: 'https://plansoftly.com/',
    host: 'plansoftly.com',
    image: plansoftlyImg,
    imageAlt: 'PlanSoftly preview: wedding planner spreadsheet dashboard',
  },
  {
    id: 'cdv-face',
    name: 'CDV Face',
    icon: 'ScanFace',
    tint: '#5B45F5',
    blurb:
      'Face registration for live events. Guests enroll before fan meetings, concerts and private parties, then walk in with face check-in at the door.',
    tags: ['Events', 'Face recognition'],
    url: 'https://face.giaiphapcdv.vn/',
    host: 'face.giaiphapcdv.vn',
    image: cdvImg,
    imageAlt: 'CDV Face logo',
  },
  {
    id: 'ssc-agency',
    name: 'SSC Agency',
    icon: 'Megaphone',
    tint: '#D9383A',
    blurb:
      'Bilingual website for a growth-marketing agency that builds TikTok channels for food and beverage brands across Vietnam.',
    tags: ['Marketing site', 'VI / EN'],
    url: 'https://sscagency.vn/',
    host: 'sscagency.vn',
    image: sscImg,
    imageAlt: 'SSC Agency preview: TikTok growth for F&B',
  },
];

export const tools = {
  grok: {
    id: 'grok-build',
    name: 'Grok Build Community Edition',
    blurb:
      'Runs the Grok Build agent inside VS Code and Cursor: chat, tool calls, diffs and sessions without leaving the editor. Published on the VS Code Marketplace and Open VSX.',
    tags: ['TypeScript', 'VS Code extension'],
    store: 'https://marketplace.visualstudio.com/items?itemName=tienpham.grok-build-community-edition',
    repo: 'https://github.com/phamtanminhtien/grok-build-extension-community',
    gif: '/media/grok-demo.gif',
  },
  goroute: {
    id: 'goroute',
    name: 'goroute',
    blurb:
      'One OpenAI-compatible API in front of OpenAI, Anthropic and Codex. Streams responses, tracks usage, and keeps a diagnostic trail for every request.',
    tags: ['Go', 'LLM gateway'],
    repo: 'https://github.com/phamtanminhtien/goroute',
  },
  scriptgo: {
    id: 'scriptgo',
    name: 'ScriptGo',
    blurb:
      "Ahead-of-time compiler that turns TypeScript into a single native binary with Node.js semantics, using Microsoft's TypeScript-Go as its frontend. Built at Pilotworks.",
    tags: ['C', 'Compiler'],
    repo: 'https://github.com/pilotworks/scriptgo',
    site: 'https://scriptgo.pilotworks.dev/',
  },
};

export const cloud = {
  id: 'aws-hub',
  name: 'AWS SAA-C03 Study Hub',
  blurb:
    'An interactive way to prepare for AWS Solutions Architect – Associate: architecture diagrams, flashcards and full practice exams.',
  tags: ['AWS', 'TypeScript'],
  repo: 'https://github.com/pilotworks/AWS-Certified-Solutions-Architect-Associate-SAA-C03',
};

export const moreProjects = [
  { name: 'PatchPilot', note: 'Self-hosted AI coding workspace', href: 'https://github.com/phamtanminhtien/patchpilot' },
  { name: 'IHN Agent', note: 'Coding agent for the terminal', href: 'https://github.com/phamtanminhtien/ihn-agent' },
  { name: 'Fake SMTP Server', note: 'Catch and inspect test emails', href: 'https://github.com/phamtanminhtien/fakesmtpserver' },
  { name: 'telegram-notify-action', note: 'GitHub Action', href: 'https://github.com/phamtanminhtien/telegram-notify-action' },
  { name: 'react-lightweight-router', note: 'Tiny typed React router', href: 'https://github.com/phamtanminhtien/react-lightweight-router' },
];

// Brand slugs for src/lib/icons.ts `brand()`.
export const stack = [
  'typescript', 'go', 'nodedotjs', 'react', 'nextdotjs', 'nestjs', 'astro', 'tailwindcss',
  'aws', 'docker', 'githubactions', 'postgresql', 'redis',
  'claude', 'codex', 'modelcontextprotocol', 'vscode',
];

// The same stack, grouped for the one-screen profile page.
export const stackGroups: { title: string; icon: LucideName; slugs: string[] }[] = [
  {
    title: 'Languages & frameworks',
    icon: 'Code',
    slugs: ['typescript', 'go', 'nodedotjs', 'react', 'nextdotjs', 'nestjs', 'astro', 'tailwindcss'],
  },
  { title: 'Cloud & data', icon: 'Cloud', slugs: ['aws', 'docker', 'githubactions', 'postgresql', 'redis'] },
  { title: 'AI agents', icon: 'Bot', slugs: ['claude', 'codex', 'modelcontextprotocol', 'vscode'] },
];

// Lights hanging in the hero: each one jumps to a project on the page.
export const lights: { target: string; label: string; icon: LucideName }[] = [
  { target: 'prepmoon', label: 'PrepMoon', icon: 'GraduationCap' },
  { target: 'goroute', label: 'goroute', icon: 'Route' },
  { target: 'plansoftly', label: 'PlanSoftly', icon: 'Heart' },
  { target: 'grok-build', label: 'Grok Build', icon: 'Puzzle' },
  { target: 'cdv-face', label: 'CDV Face', icon: 'ScanFace' },
  { target: 'aws-hub', label: 'AWS Study Hub', icon: 'Cloud' },
  { target: 'ssc-agency', label: 'SSC Agency', icon: 'Megaphone' },
  { target: 'scriptgo', label: 'ScriptGo', icon: 'Binary' },
];
