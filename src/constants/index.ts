import {
  CalendarDays,
  CloudSun,
  FileText,
  Gauge,
  Map,
  Route,
  ShieldCheck,
  ShipWheel,
  Trash2,
  Users,
  Waves,
  type LucideIcon,
} from "lucide-react";

export const appName = "River Diary";
export const developerName = "Ales Krejzl";
export const supportEmail = "ales.krejzl@gmail.com";

export const navItems = [
  { label: "Features", id: "features" },
  { label: "Water data", id: "water-data" },
  { label: "Privacy", id: "privacy-ready" },
  { label: "FAQ", id: "faq" },
];

export const heroPills = [
  "Paddling logbook",
  "CHMI water gauges",
  "River sections",
  "GPX route export",
];

export type Feature = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const features: Feature[] = [
  {
    icon: Route,
    title: "Trip logbook",
    text: "Save river trips with route, distance, crew, boat type, difficulty and notes.",
  },
  {
    icon: Gauge,
    title: "Water conditions",
    text: "Attach a water gauge snapshot to a trip and keep the level, flow and station context together.",
  },
  {
    icon: Users,
    title: "Crew history",
    text: "Track who paddled with you and see your trip archive grow through the season.",
  },
  {
    icon: Map,
    title: "Map and GPX",
    text: "Plan or save route points on a map and export trip routes as GPX files.",
  },
];

export type WaterDataItem = {
  icon: LucideIcon;
  title: string;
  text: string;
};

export const waterDataItems: WaterDataItem[] = [
  {
    icon: Waves,
    title: "River overview",
    text: "Popular Czech rivers are grouped by sections with quick navigability status.",
  },
  {
    icon: CloudSun,
    title: "Open hydrology data",
    text: "Current levels and flows are loaded from CHMI open hydrology data where available.",
  },
  {
    icon: CalendarDays,
    title: "Historical context",
    text: "Section detail includes recent water level trend data for easier trip decisions.",
  },
];

export const complianceLinks = [
  {
    icon: FileText,
    title: "Privacy Policy",
    text: "Public policy describing account data, river trip records, infrastructure providers, retention and deletion.",
    path: "privacy-policy/",
  },
  {
    icon: Trash2,
    title: "Delete Account",
    text: "Public page where users can request deletion of a River Diary account and associated app data.",
    path: "delete-account/",
  },
  {
    icon: ShieldCheck,
    title: "Google Play support",
    text: "Clear support links for app review, privacy questions and data deletion requests.",
    path: "#faq",
  },
];

export const faqItems = [
  {
    question: "Is River Diary available on Google Play?",
    answer:
      "The Android app is prepared for Google Play testing. This support page provides the public privacy and data deletion URLs needed for review.",
  },
  {
    question: "Does River Diary sell personal data?",
    answer:
      "No. River Diary does not sell personal information and does not share user data with third parties for advertising.",
  },
  {
    question: "What services store app data?",
    answer:
      "River Diary uses Firebase services from Google for authentication and cloud database storage connected to the signed-in user account.",
  },
  {
    question: "Can users delete their account data?",
    answer:
      "Yes. Users can request deletion of their account and associated app data through the public deletion page or by contacting support.",
  },
];

export const legalHighlights = [
  {
    icon: ShipWheel,
    title: "User-created logbook",
    text: "Paddlers choose which trips, crew names, route points and notes they add.",
  },
  {
    icon: ShieldCheck,
    title: "Private by account",
    text: "Trip records are associated with the signed-in user account and are not public.",
  },
  {
    icon: Trash2,
    title: "Deletion request path",
    text: "The deletion page gives users a clear way to request account and data removal.",
  },
];
