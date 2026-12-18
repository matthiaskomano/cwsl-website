import type { GalleryCategory, GalleryItem } from "@/types";

export const galleryCategories: GalleryCategory[] = [
  "All",
  "Field Operations",
  "Workforce Training",
  "Community Engagement",
  "Site Mobilization",
];

export const galleryItems: GalleryItem[] = [
  {
    id: "gal-01",
    title: "Industrial Site Manpower Deployment",
    category: "Site Mobilization",
    location: "Yekepa, Nimba County",
    date: "2026",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    description:
      "Mobilization of vetted skilled and general personnel supporting active mining and civil works.",
  },
  {
    id: "gal-02",
    title: "Safety & Workplace Readiness Orientation",
    category: "Workforce Training",
    location: "Camp #4, Yekepa",
    date: "2026",
    image:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    description:
      "Pre-deployment HSE briefing and workplace standards training for newly shortlisted local workers.",
  },
  {
    id: "gal-03",
    title: "Host Community Stakeholder Engagement",
    category: "Community Engagement",
    location: "Yarmien Administrative District",
    date: "2026",
    image:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    description:
      "Collaborative local hiring and talent registration sessions with community leaders and residents.",
  },
  {
    id: "gal-04",
    title: "Heavy Infrastructure & Technical Operations",
    category: "Field Operations",
    location: "Nimba County",
    date: "2026",
    image:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1200&q=80",
    description:
      "Certified technicians, operators, and artisans placed across ongoing construction corridors.",
  },
];