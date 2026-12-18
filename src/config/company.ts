import type { SocialLink } from "@/types";

export const companyConfig = {
  name: "Community Workforce Solutions Liberia Incorporated",
  shortName: "CWSL",
  tagline: "Recruitment, Manpower Supply & Workforce Solutions",
  motto: "Local Talent. Equal Opportunity. National Development.",
  ceo: "Mr. E. Chris Goffason Jr.",
  ceoTitle: "Chief Executive Officer",
  contact: {
    phoneDisplay: "0776832711",
    phoneInternational: "+231 776 832 711",
    phoneHref: "tel:+231776832711",
    whatsappNumber: "231776832711",
    whatsappHref:
      "https://wa.me/231776832711?text=Hello%20CWSL%2C%20I%20would%20like%20to%20inquire%20about%20your%20workforce%20solutions.",
    email: "communityworkforcesolutionslib@gmail.com",
    emailHref: "mailto:communityworkforcesolutionslib@gmail.com",
    address:
      "Camp #4, Yekepa, Yarmien Administrative District, Nimba County, Liberia",
    shortAddress: "Camp #4, Yekepa, Nimba County, Liberia",
    businessHours: "Monday – Friday: 8:00 AM – 5:00 PM (GMT)",
  },
  // Configurable via NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL in .env.local
  googleMapsEmbedUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_URL ||
    "https://www.google.com/maps?q=Yekepa,+Nimba+County,+Liberia&output=embed",
  socialLinks: [
    { name: "LinkedIn", href: "#", enabled: true },
    { name: "Facebook", href: "#", enabled: true },
    { name: "X", href: "#", enabled: false },
  ] satisfies SocialLink[],
  // Curated industrial & workforce photography (swap with local /images/*.jpg files anytime)
  images: {
    logo: "/images/cwsl-logo.jpeg",
    hero: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1920&q=85",
    about:
      "https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1200&q=80",
    servicesBanner:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=80",
    community:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80",
    contactBanner:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1920&q=80",
  },
} as const;