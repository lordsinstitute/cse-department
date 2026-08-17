import {
  Blocks,
  Bot,
  BriefcaseBusiness,
  Compass,
  Globe,
  GraduationCap,
  Handshake,
  Landmark,
  Rocket,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ObwFeature {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ObwTimelineItem {
  phase: string;
  title: string;
  description: string;
}

export interface ObwTrack {
  title: string;
  description: string;
  outcomes: string[];
  icon: LucideIcon;
  accentClassName: string;
}

export interface ObwMetric {
  value: string;
  label: string;
  description: string;
}

export interface ObwFaq {
  question: string;
  answer: string;
}

export interface ObwJourneyMilestone {
  id: string;
  stage: string;
  date: string;
  location: string;
  description: string;
}

export interface ObwTimelineEntry {
  month: string;
  title: string;
  description: string;
}

export interface ObwBuilderProfile {
  name: string;
  role: string;
  builderType: string;
  campus: string;
}

export interface ObwProject {
  title: string;
  track: string;
  summary: string;
}

export interface ObwGalleryItem {
  title: string;
  caption: string;
  heightClassName: string;
}

export interface ObwPartner {
  name: string;
  role: string;
}

export const heroHighlights = [
  {
    value: "6 weeks",
    label: "guided journey from learning to launch",
  },
  {
    value: "6 tracks",
    label: "AI, open source, payments, security, web and entrepreneurship",
  },
  {
    value: "4 phases",
    label: "campus activations, meetups, sprint and final hackathon",
  },
] as const;

export const whatIsOpenBuildWeek: ObwFeature[] = [
  {
    title: "A builder-first movement",
    description:
      "OpenBuildWeek is a six-week innovation program where participants learn, build and collaborate around meaningful problems using open technologies.",
    icon: Rocket,
  },
  {
    title: "A learning-to-building journey",
    description:
      "Workshops, mentorship and practical checkpoints guide builders from idea clarity to implementation with confidence and momentum.",
    icon: GraduationCap,
  },
  {
    title: "A community-led innovation program",
    description:
      "Students, communities, maintainers and ecosystem partners build together so prototypes can grow into real initiatives with local relevance.",
    icon: Handshake,
  },
] as const;

export const timelineItems: ObwTimelineItem[] = [
  {
    phase: "Week 1",
    title: "Learn",
    description:
      "Participants understand core themes, join orientation sessions and identify the challenge they want to solve.",
  },
  {
    phase: "Week 2-3",
    title: "Build",
    description:
      "Teams define scope, begin implementation and ship early prototypes with mentor support and structured reviews.",
  },
  {
    phase: "Week 4-5",
    title: "Connect",
    description:
      "Builders collaborate across campuses and communities, gather feedback and improve usability, reliability and narrative.",
  },
  {
    phase: "Week 6",
    title: "Impact",
    description:
      "Projects are presented with clear outcomes, open documentation and next steps for real-world deployment or continuation.",
  },
] as const;

export const learningTracks: ObwTrack[] = [
  {
    title: "Artificial Intelligence",
    description:
      "Create AI-powered workflows and assistants that solve real user needs with responsible design and clear outcomes.",
    outcomes: ["Task-focused copilots", "Workflow automations", "Evaluation-aware prototypes"],
    icon: Bot,
    accentClassName: "from-[#ede9fe] via-white to-white",
  },
  {
    title: "Open Source",
    description:
      "Ship in public with maintainable repos, clear documentation and contributor pathways that outlive the program.",
    outcomes: ["Contributor-ready repositories", "Open documentation", "Roadmaps for ongoing development"],
    icon: Blocks,
    accentClassName: "from-[#f5f3ff] via-white to-white",
  },
  {
    title: "Open Payments",
    description:
      "Build practical payment-enabled experiences for creators, communities and digital products using open standards.",
    outcomes: ["Wallet and payout flows", "Donation and tipping prototypes", "Clear value exchange journeys"],
    icon: Wallet,
    accentClassName: "from-[#F3F0FF] via-white to-white",
  },
  {
    title: "Cyber Security",
    description:
      "Design systems, tools and workflows with secure defaults, resilience thinking and trust-first implementation.",
    outcomes: ["Security-first prototypes", "Threat-aware workflows", "Protective product design concepts"],
    icon: Compass,
    accentClassName: "from-[#fff7ed] via-white to-white",
  },
  {
    title: "Web Development",
    description:
      "Create polished digital products and platforms ready for real users, real communities and rapid iteration.",
    outcomes: ["Responsive web products", "Builder portals and dashboards", "Production-ready frontend systems"],
    icon: Globe,
    accentClassName: "from-[#fef3c7] via-white to-white",
  },
  {
    title: "Entrepreneurship",
    description:
      "Turn technical projects into compelling ventures with user clarity, positioning and execution strategy.",
    outcomes: ["Founder-ready prototypes", "Go-to-market thinking", "Problem validation and pitch clarity"],
    icon: BriefcaseBusiness,
    accentClassName: "from-[#eef2ff] via-white to-white",
  },
] as const;

export const eventJourney = [
  {
    title: "Apply with intent",
    description:
      "Students and builders join as problem-solvers, collaborators or specialists ready to contribute to meaningful innovation work.",
  },
  {
    title: "Get matched to the right track",
    description:
      "Participants are placed into track-aligned teams with balanced skills and shared goals for focused execution.",
  },
  {
    title: "Build with support",
    description:
      "Mentor sessions, office hours and peer reviews keep momentum high while teams refine scope and improve quality.",
  },
  {
    title: "Launch and continue",
    description:
      "Teams present outcomes, publish artifacts and identify the next step toward real-world implementation and sustained community impact.",
  },
] as const;

export const impactGoals: ObwMetric[] = [
  {
    value: "1200+",
    label: "students",
    description: "Builders learning and shipping through a structured, high-quality innovation experience.",
  },
  {
    value: "5+",
    label: "campuses",
    description: "Active collaboration across multiple academic communities and local innovation hubs.",
  },
  {
    value: "6",
    label: "weeks",
    description: "A focused timeline that balances learning depth, execution speed and meaningful outcomes.",
  },
  {
    value: "1",
    label: "mission",
    description: "Build solutions that create impact through open technologies and community-led innovation.",
  },
] as const;

export const communityPartners: ObwFeature[] = [
  {
    title: "An Initiative By HackUnion",
    description:
      "HackUnion anchors OpenBuildWeek inside a trusted builder ecosystem with strong student communities and execution culture.",
    icon: Landmark,
  },
  {
    title: "Knowledge Partner: Lords Skill Academy",
    description:
      "Lords Skill Academy supports the learning experience with practical guidance, structured content and mentorship depth.",
    icon: GraduationCap,
  },
  {
    title: "Supported Through Interledger Foundation",
    description:
      "The Local Impact Grant helps scale open innovation outcomes and enable builder-led projects with community relevance.",
    icon: BriefcaseBusiness,
  },
] as const;

export const grantPriorities = [
  "Builder support and accessibility for participants across the full six-week journey.",
  "Open educational resources for open payments, AI, open source and emerging technologies.",
  "Mentor operations, office hours and review systems for stronger project execution.",
  "Outcome reporting focused on impact metrics, learning quality and community growth.",
] as const;

export const faqs: ObwFaq[] = [
  {
    question: "Who is Open Build Week for?",
    answer:
      "Open Build Week is designed for developers, designers, technical writers, founders, community leads and curious builders who want to learn by shipping. You do not need to be an expert in every track to contribute.",
  },
  {
    question: "Do I need a team before applying?",
    answer:
      "No. You can apply with a team, with an idea or as an individual. The program includes team matching so strong solo applicants can still join a project room that fits their skills.",
  },
  {
    question: "What does a successful outcome look like?",
    answer:
      "A strong outcome is a scoped prototype, published code or documentation, a demo narrative and a realistic next step. The goal is progress that can survive after the event, not performative hacking.",
  },
  {
    question: "Is Open Build Week only about code?",
    answer:
      "No. Product thinking, research, design, documentation, security review, community testing and storytelling all matter. Great build weeks need more than engineering alone.",
  },
  {
    question: "Will sessions be online or in person?",
    answer:
      "The format can support hybrid delivery. Core learning sessions and check-ins are designed to work online, while local partner communities can host in-person work sessions where available.",
  },
] as const;

export const manifestoLines = [
  {
    lead: "Most people consume.",
    focus: "Builders create.",
  },
  {
    lead: "Most events end.",
    focus: "Builders continue.",
  },
  {
    lead: "Learning matters.",
    focus: "Building changes everything.",
  },
  {
    lead: "Ideas are easy.",
    focus: "Execution is the edge.",
  },
] as const;

export const journeyMilestones: ObwJourneyMilestone[] = [
  {
    id: "campus-01",
    stage: "Campus Activation 01",
    date: "July 03",
    location: "CBIT, Hyderabad",
    description:
      "Program introduction, builder orientation and challenge briefing for first cohort participants.",
  },
  {
    id: "campus-02",
    stage: "Campus Activation 02",
    date: "July 10",
    location: "VNR VJIET, Hyderabad",
    description:
      "Hands-on workshops focused on open payments fundamentals and practical AI workflows.",
  },
  {
    id: "campus-03",
    stage: "Campus Activation 03",
    date: "July 18",
    location: "MGIT, Hyderabad",
    description:
      "Open source onboarding sessions and team formation around challenge themes and outcomes.",
  },
  {
    id: "campus-04",
    stage: "Campus Activation 04",
    date: "July 25",
    location: "JNTUH Affiliated Network",
    description:
      "Advanced build clinics, mentor office hours and delivery planning for builder teams.",
  },
  {
    id: "meetup",
    stage: "Community Meetup",
    date: "August 09",
    location: "T-Hub Community Space",
    description:
      "Cross-campus meetup connecting participants, maintainers and community partners around shared progress.",
  },
  {
    id: "sprint",
    stage: "Builder Sprint",
    date: "August 30",
    location: "Hybrid Build Rooms",
    description:
      "Focused sprint week to strengthen prototypes, improve documentation and prepare final presentations.",
  },
  {
    id: "hackathon",
    stage: "Final Hackathon",
    date: "September 12",
    location: "Hyderabad",
    description:
      "Final showcase where teams present shipped work to mentors, judges and ecosystem partners.",
  },
];

export const campusNodes = [
  { name: "CBIT", x: 16, y: 22 },
  { name: "VNR", x: 38, y: 48 },
  { name: "MGIT", x: 59, y: 24 },
  { name: "SNIST", x: 74, y: 56 },
  { name: "MJCET", x: 28, y: 72 },
  { name: "ANURAG", x: 52, y: 78 },
  { name: "OBW Hub", x: 88, y: 36 },
] as const;

export const verticalTimeline: ObwTimelineEntry[] = [
  {
    month: "June",
    title: "Program Planning",
    description: "Partnership alignment, curriculum setup and campus activation planning.",
  },
  {
    month: "July",
    title: "Campus Workshops",
    description: "On-ground activations, onboarding and practical skill sessions across campuses.",
  },
  {
    month: "August",
    title: "Community Meetups",
    description: "Cross-campus collaboration and ecosystem-driven mentorship touchpoints.",
  },
  {
    month: "September",
    title: "Builder Sprint",
    description: "Intensive build window focused on iteration, quality and demo readiness.",
  },
  {
    month: "September 12",
    title: "Final Hackathon",
    description: "Public showcase, judging and recognition of shipped builder outcomes.",
  },
];

export const finalHackathonHighlights = [
  "Final Challenge: Build practical solutions with open innovation principles.",
  "Project Showcase: Live demos from top teams across tracks.",
  "Mentors and Judges: Industry experts, maintainers and community leaders.",
  "Prize Pool: Support for teams ready to continue after hackathon day.",
] as const;

export const builderWallProfiles: ObwBuilderProfile[] = [
  {
    name: "Aditi Reddy",
    role: "Frontend Engineer",
    builderType: "Frontend Builder",
    campus: "CBIT",
  },
  {
    name: "Rahul Verma",
    role: "AI Engineer",
    builderType: "AI Builder",
    campus: "VNR VJIET",
  },
  {
    name: "Sneha Iyer",
    role: "Maintainer",
    builderType: "Open Source Contributor",
    campus: "MGIT",
  },
  {
    name: "Harsha Teja",
    role: "Security Research Student",
    builderType: "Cyber Security Builder",
    campus: "SNIST",
  },
  {
    name: "Naveen Kumar",
    role: "Product Builder",
    builderType: "Open Payments Builder",
    campus: "MJCET",
  },
  {
    name: "Priya K",
    role: "Community Lead",
    builderType: "Community Innovation Builder",
    campus: "ANURAG",
  },
] as const;

export const showcasedProjects: ObwProject[] = [
  {
    title: "AI Resume Analyzer",
    track: "Artificial Intelligence",
    summary: "A feedback assistant helping students improve resumes for builder roles.",
  },
  {
    title: "Open Wallet Tracker",
    track: "Open Payments",
    summary: "A dashboard for tracking payment flows and contributor rewards across projects.",
  },
  {
    title: "Cyber Risk Dashboard",
    track: "Cyber Security",
    summary: "A lightweight threat-monitoring interface for student-led web applications.",
  },
  {
    title: "Community Platform",
    track: "Innovation",
    summary: "A collaboration workspace for managing campus activations and builder sprints.",
  },
  {
    title: "Open Payments Explorer",
    track: "Open Payments",
    summary: "A learning-first explorer to visualize payment standards and implementation paths.",
  },
] as const;

export const galleryItems: ObwGalleryItem[] = [
  {
    title: "Campus Workshop Session",
    caption: "Hands-on builder workshop",
    heightClassName: "h-52",
  },
  {
    title: "Community Meetup Circle",
    caption: "Cross-campus collaboration",
    heightClassName: "h-68",
  },
  {
    title: "Mentor Office Hours",
    caption: "Practical project guidance",
    heightClassName: "h-48",
  },
  {
    title: "Builder Sprint Room",
    caption: "Team execution and iteration",
    heightClassName: "h-72",
  },
  {
    title: "Hackathon Demo Stage",
    caption: "Final showcase moment",
    heightClassName: "h-58",
  },
  {
    title: "Networked Campuses",
    caption: "Builder ecosystem in motion",
    heightClassName: "h-64",
  },
] as const;

export const partners: ObwPartner[] = [
  {
    name: "Interledger Foundation",
    role: "Local Impact Grant Support",
  },
  {
    name: "HackUnion",
    role: "Initiative Organizer",
  },
  {
    name: "Lords Skill Academy",
    role: "Knowledge Partner",
  },
  {
    name: "Community Partners",
    role: "Ecosystem Enablers",
  },
] as const;