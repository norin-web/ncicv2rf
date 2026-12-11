export const site = {
  brand: "NCIC Visitation",
  email: "maticsupport@pittrade.store",
  copyright: "© 2026 NCIC Visitation. All rights reserved.",
  tagline: "Inmate lookup, saved contacts, video visits, and AI support on iPhone.",
  disclaimer:
    "NCIC Visitation is an independent application and is not affiliated with any correctional agency or government institution. Third-party names, services, and trademarks remain the property of their respective owners.",
};

export const app = {
  id: "6811834463",
  url: "https://apps.apple.com/app/id6811834463",
};

export const nav = [
  { label: "Home", to: "/" },
  { label: "App", to: "/app" },
  { label: "About", to: "/about" },
  { label: "Support", to: "/support" },
  { label: "Contact", to: "/contact" },
] as const;

export const hero = {
  title: "Stay close. Clearly organized.",
  subtitle:
    "Search public U.S. Federal Bureau of Prisons inmate records, save contacts locally on your device, manage video visits, and ask an AI assistant for guidance.",
  cta: "Download on App Store",
  secondary: "Explore the app",
};

export const featuresBento = [
  {
    id: "search",
    title: "Search by name or register number",
    body: "Look up publicly available inmate records through the U.S. Federal Bureau of Prisons and review housing details in seconds.",
    image: "/images/screen-search.webp",
    alt: "Inmate search by register number screen",
  },
  {
    id: "details",
    title: "Inmate records and facility details",
    body: "View register number, housing unit, age, and facility location in one clear sheet, then save contacts directly on your iPhone.",
    image: "/images/screen-details.webp",
    alt: "Inmate record details screen",
  },
  {
    id: "requests",
    title: "Track every contact request",
    body: "Follow submitted contact requests, review recipient details, and stay updated on decisions without juggling notes.",
    image: "/images/screen-request.webp",
    alt: "Contact request review status screen",
  },
  {
    id: "video",
    title: "Arrange remote video visits",
    body: "Prepare for supported remote video visits and add visit-related events to your device calendar when you choose.",
    image: "/images/screen-video.webp",
    alt: "Video visits booking screen",
  },
] as const;

export const privacyHighlights = [
  {
    id: "local",
    title: "Stored locally on your device",
    body: "Saved inmate contacts, preferences, and AI conversation history stay on your iPhone. No proprietary server stores your saved contacts.",
  },
  {
    id: "noads",
    title: "No ads or IDFA tracking",
    body: "The app displays zero third-party advertising and never uses IDFA or cross-app tracking.",
  },
  {
    id: "noanalytics",
    title: "No third-party analytics SDKs",
    body: "We do not embed third-party analytics SDKs to track how you browse or use the app.",
  },
  {
    id: "permissions",
    title: "Permissions only when needed",
    body: "Camera, Microphone, and Calendar are requested only when you choose video visits or calendar events, and can be changed in iOS Settings.",
  },
] as const;

export const appTabs = [
  {
    id: "search",
    label: "Search",
    title: "Public BOP inmate lookup",
    body: "Search by name or federal register number using publicly available U.S. Federal Bureau of Prisons information.",
    image: "/images/screen-search.webp",
    alt: "NCIC Visitation inmate search screen",
  },
  {
    id: "details",
    label: "Details",
    title: "Clear inmate profile sheet",
    body: "Review register number, housing unit, age, and facility location before saving a contact or submitting a request.",
    image: "/images/screen-details.webp",
    alt: "NCIC Visitation inmate details screen",
  },
  {
    id: "requests",
    label: "Requests",
    title: "Clear request status tracking",
    body: "See submitted requests under review, inspect recipient details, or withdraw a request whenever you need.",
    image: "/images/screen-request.webp",
    alt: "NCIC Visitation request status screen",
  },
  {
    id: "video",
    label: "Video visits",
    title: "Remote video visit preparation",
    body: "Review facility guidelines before booking a supported video visit and add visit-related events to your device calendar when you choose.",
    image: "/images/screen-video.webp",
    alt: "NCIC Visitation video visits screen",
  },
] as const;

export const faq = [
  {
    q: "Where does inmate information come from?",
    a: "Inmate search uses publicly available correctional information provided through the U.S. Federal Bureau of Prisons (BOP). Always verify critical details directly with the correctional institution or official government source.",
  },
  {
    q: "Where are my saved contacts and AI conversations stored?",
    a: "Saved inmate contacts, preferences, and AI conversation history are stored locally on your device. We do not operate a server-side database that stores your saved contacts.",
  },
  {
    q: "How does the AI support assistant work?",
    a: "When you ask a question in the AI support assistant, only the text you voluntarily enter is sent to OpenAI's GPT service to generate a response. Saved contacts and other local app data are not automatically shared. Avoid entering sensitive or confidential personal information.",
  },
  {
    q: "Which device permissions might the app request?",
    a: "Depending on the features you use, the app may request Camera (for supported video visits), Microphone (for audio during calls and video visits), and Calendar (when you choose to add visit-related events). You can manage all permissions in iOS Settings.",
  },
  {
    q: "Does the app guarantee approval of contact requests or visits?",
    a: "No. Communication and visitation are governed by the rules, schedules, and approval processes of each correctional facility or authority.",
  },
  {
    q: "How do I contact support?",
    a: "Email maticsupport@pittrade.store with your question and we will get back to you.",
  },
] as const;

export const about = {
  title: "Built to keep families informed and organized.",
  lead: "NCIC Visitation brings public inmate lookup, facility information, local contact saving, video visit tools, and an AI support assistant into one calm iPhone app.",
  paragraphs: [
    "Navigating correctional facility rules, inmate locators, contact requests, and video visit schedules can be stressful. NCIC Visitation organizes these tools in one clear interface designed to minimize data collection.",
    "Public inmate information is retrieved from publicly available U.S. Federal Bureau of Prisons (BOP) services. Contacts you save and AI support conversations remain stored locally on your device rather than on a proprietary server.",
    "NCIC Visitation is independently developed and is not affiliated with any correctional agency or government institution. All communication approvals, schedules, and rules are determined by the relevant correctional facility.",
  ],
};
