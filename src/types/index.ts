export type IconName =
  | "Users"
  | "HardHat"
  | "Database"
  | "ShieldCheck"
  | "Truck"
  | "Handshake"
  | "GraduationCap"
  | "FileCheck2"
  | "Award"
  | "Building2"
  | "MapPin"
  | "Target"
  | "CheckCircle2"
  | "Briefcase"
  | "HeartHandshake"
  | "TrendingUp"
  | "Scale";

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  enabled: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon: IconName;
  highlights: string[];
}

export interface CoreValue {
  title: string;
  description: string;
  icon: IconName;
}

export interface WhyChooseItem {
  title: string;
  description: string;
  icon: IconName;
}

export interface ImpactPillar {
  title: string;
  description: string;
  metricLabel: string;
  icon: IconName;
}

export interface LeadershipMember {
  name: string;
  credentials?: string;
  role: string;
  image: string;
  isExecutive?: boolean;
}

export type GalleryCategory =
  | "All"
  | "Field Operations"
  | "Workforce Training"
  | "Community Engagement"
  | "Site Mobilization";

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  location: string;
  date?: string;
  image: string;
  description: string;
}

export interface ContactFormPayload {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}