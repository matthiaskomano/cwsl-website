import type {
  CoreValue,
  ImpactPillar,
  LeadershipMember,
  WhyChooseItem,
} from "@/types";

export const homeContent = {
  hero: {
    headline:
      "Connecting Local Talent to Opportunities. Building Liberia's Workforce.",
    description:
      "Community Workforce Solutions Liberia Incorporated provides reliable recruitment, manpower supply, and workforce development services connecting qualified Liberian talent with businesses driving industrial and economic growth.",
    primaryCta: { label: "Explore Our Services", href: "/services" },
    secondaryCta: { label: "Contact Us", href: "/contact" },
  },
  intro: {
    eyebrow: "Who We Are",
    title: "A Trusted Bridge Between Liberian Talent and Industrial Growth",
    paragraphs: [
      "Headquartered in Camp #4, Yekepa, Nimba County, Community Workforce Solutions Liberia Incorporated (CWSL) is a dedicated Liberian recruitment and workforce management firm serving mining companies, EPC contractors, construction firms, NGOs, and commercial enterprises.",
      "Under the leadership of CEO Mr. E. Chris Goffason Jr., we combine deep local community understanding with international recruitment standards to deliver vetted, dependable manpower while advancing sustainable national development.",
    ],
    stats: [
      { value: "8", label: "Core Workforce Services" },
      { value: "100%", label: "Commitment to Equal Opportunity" },
      { value: "Nimba & Beyond", label: "Strategic Regional Reach" },
    ],
  },
  whyChooseUs: [
    {
      title: "Deep Local Reach, Corporate Standards",
      description:
        "Rooted in Yekepa and Nimba County, we pair grassroots talent access with disciplined, auditable corporate recruitment processes.",
      icon: "MapPin",
    },
    {
      title: "Rigorous Candidate Verification",
      description:
        "Every shortlisted candidate is screened for skills, reliability, and credentials to protect project timelines and workplace safety.",
      icon: "ShieldCheck",
    },
    {
      title: "Transparent & Merit-Based Hiring",
      description:
        "We uphold fair, unbiased recruitment practices that build trust with both international employers and host communities.",
      icon: "Scale",
    },
    {
      title: "Responsive Workforce Mobilization",
      description:
        "Our structured local talent database enables rapid sourcing and placement for urgent industrial and operational demands.",
      icon: "TrendingUp",
    },
  ] satisfies WhyChooseItem[],
  dualCta: {
    employers: {
      eyebrow: "For Employers & Contractors",
      title: "Build a Reliable, Compliant Project Workforce",
      description:
        "Partner with CWSL for vetted skilled, semi-skilled, and general manpower backed by transparent documentation and strong community alignment.",
      ctaLabel: "Request Workforce Solutions",
      href: "/contact?subject=Employer%20Workforce%20Inquiry",
    },
    careers: {
      eyebrow: "For Liberian Job Seekers",
      title: "Connect Your Skills With Meaningful Opportunities",
      description:
        "Whether you are an experienced technician, heavy equipment operator, or dedicated general worker, connect with our team to register your profile for upcoming placements.",
      ctaLabel: "Inquire About Opportunities",
      href: "/contact?subject=Career%20%26%20Talent%20Registration",
    },
  },
  finalCta: {
    title: "Ready to Strengthen Your Workforce in Liberia?",
    description:
      "Speak directly with our team in Yekepa to discuss manpower supply, local recruitment support, or strategic workforce partnerships.",
    primaryCta: { label: "Contact CWSL Today", href: "/contact" },
    secondaryCta: { label: "View All Services", href: "/services" },
  },
};

export const aboutContent = {
  overview:
    "Community Workforce Solutions Liberia Incorporated (CWSL) is a premier Liberian recruitment, manpower supply, and workforce development company operating from Camp #4, Yekepa, Yarmien Administrative District, Nimba County. We serve as a dependable operational partner for mining enterprises, infrastructure contractors, NGOs, and growing businesses requiring qualified local personnel.",
  background:
    "Established to address the growing need for structured, transparent, and locally grounded staffing solutions in Liberia's industrial corridors, CWSL bridges the gap between capable Liberian workers and employers who demand professionalism, safety awareness, and accountability. Led by CEO Mr. E. Chris Goffason Jr., our organization is built on the conviction that sustainable business success and community prosperity go hand in hand.",
  vision:
    "To become a trusted workforce solutions partner in Liberia, recognized for connecting local talent with meaningful employment opportunities and supporting sustainable workforce development.",
  mission:
    "To provide reliable recruitment, manpower supply, and workforce development services while promoting equal employment opportunities, strengthening local talent, and supporting businesses and communities across Liberia.",
  coreValues: [
    {
      title: "Integrity",
      description:
        "We conduct every recruitment and client engagement with honesty, ethical discipline, and full transparency.",
      icon: "ShieldCheck",
    },
    {
      title: "Professionalism",
      description:
        "We uphold international corporate standards in communication, candidate evaluation, and service delivery.",
      icon: "Briefcase",
    },
    {
      title: "Reliability",
      description:
        "Employers and communities count on us to deliver vetted personnel accurately and on schedule.",
      icon: "CheckCircle2",
    },
    {
      title: "Equal Opportunity",
      description:
        "We champion fair, merit-based access to employment regardless of background, fostering inclusive workplaces.",
      icon: "Scale",
    },
    {
      title: "Accountability",
      description:
        "We take ownership of our placements, documentation, and commitments to every stakeholder we serve.",
      icon: "FileCheck2",
    },
    {
      title: "Community Development",
      description:
        "We invest in the long-term economic resilience of host communities through local hiring and capacity building.",
      icon: "HeartHandshake",
    },
    {
      title: "Excellence",
      description:
        "We continuously refine our sourcing, screening, and workforce support systems to exceed expectations.",
      icon: "Award",
    },
  ] satisfies CoreValue[],
  leadership: [
    {
      name: "Mr. E. Chris Goffason Jr.",
      credentials: "BSc, M.Ed.",
      role: "Chief Executive Officer",
      image: "/images/leadership/chris-goffason.jpg",
      isExecutive: true,
    },
    {
      name: "Mr. Lawrence T. Gwen",
      credentials: "AA, BSc.",
      role: "General Administrator",
      image: "/images/leadership/lawrence-gwen.jpg",
    },
    {
      name: "Mr. Jeremiah M. Hina",
      credentials: "BBA.",
      role: "Chief Financial Officer",
      image: "/images/leadership/jeremiah-hina.jpg",
    },
    {
      name: "Mr. Austin Gray",
      credentials: "LL.B. (Bachelor of Laws)",
      role: "Legal Adviser",
      image: "/images/leadership/austin-gray.jpg",
    },
    {
      name: "Hajar Kamara",
      role: "Procurement Officer",
      image: "/images/leadership/hajar-kamara.jpg",
    },
  ] satisfies LeadershipMember[],
  localCommitment:
    "CWSL is firmly dedicated to maximizing Liberian participation across industrial, mining, and commercial sectors. By identifying, preparing, and placing local workers into structured roles, we help companies meet local content objectives while keeping economic value circulating within Liberian families and communities.",
  areasOfOperation: [
    {
      region: "Yekepa & Yarmien Administrative District",
      detail:
        "Headquarters operations supporting mining concessions, contractors, and local industrial corridors.",
    },
    {
      region: "Nimba County",
      detail:
        "County-wide talent sourcing, community engagement, and workforce mobilization across major towns and districts.",
    },
    {
      region: "Nationwide Liberia",
      detail:
        "Scalable recruitment and manpower supply supporting projects, NGOs, and commercial partners across Liberia.",
    },
  ],
};

export const communityImpactContent = {
  intro:
    "At Community Workforce Solutions Liberia Incorporated, workforce recruitment is more than filling vacancies—it is a catalyst for dignified livelihoods, community stability, and national progress.",
  pillars: [
    {
      title: "Promoting Local Employment",
      description:
        "We prioritize connecting qualified residents from Yekepa, Nimba County, and across Liberia to active industrial and commercial job opportunities.",
      metricLabel: "Local-First Sourcing",
      icon: "Users",
    },
    {
      title: "Supporting Mining & Industrial Host Communities",
      description:
        "We work alongside communities affected by mining and large-scale industrial operations to ensure local residents participate fairly in economic growth.",
      metricLabel: "Host Community Alignment",
      icon: "Building2",
    },
    {
      title: "Equal Employment Opportunities",
      description:
        "Our transparent screening and shortlisting standards ensure every applicant is evaluated on merit, capability, and readiness.",
      metricLabel: "Merit-Based Access",
      icon: "Scale",
    },
    {
      title: "Developing Local Talent",
      description:
        "We identify emerging local skills and maintain structured talent registries that help capable Liberians transition into formal sector careers.",
      metricLabel: "Career Pathways",
      icon: "Target",
    },
    {
      title: "Workforce Training & Readiness",
      description:
        "Through workplace orientation, safety awareness, and skills development support, we prepare local personnel to thrive in demanding industrial environments.",
      metricLabel: "Skills & Safety Readiness",
      icon: "GraduationCap",
    },
    {
      title: "National Economic Development",
      description:
        "By strengthening Liberia's domestic workforce and supplying dependable manpower to key industries, we contribute directly to long-term national growth.",
      metricLabel: "Sustainable Growth",
      icon: "TrendingUp",
    },
  ] satisfies ImpactPillar[],
};