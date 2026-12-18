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
    image: "/images/gallery/site-mobilization-1.jpg",
    description:
      "Mobilization of vetted skilled and general personnel supporting active mining and civil works.",
  },
  {
    id: "gal-02",
    title: "Safety & Workplace Readiness Orientation",
    category: "Workforce Training",
    location: "Camp #4, Yekepa",
    date: "2026",
    image: "/images/gallery/safety-training-1.jpg",
    description:
      "Pre-deployment HSE briefing and workplace standards training for newly shortlisted local workers.",
  },
  {
    id: "gal-03",
    title: "Host Community Stakeholder Engagement",
    category: "Community Engagement",
    location: "Yarmien Administrative District",
    date: "2026",
    image: "/images/gallery/community-meeting-1.jpg",
    description:
      "Collaborative local hiring and talent registration sessions with community leaders and residents.",
  },
];