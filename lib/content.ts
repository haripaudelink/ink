import siteContentJson from '@/content/site-content.json';

export type NavLink = { href: string; label: string };
export type ServiceItem = {
  title: string;
  description: string;
  icon: string;
  tag: string;
  highlights: string[];
};
export type StatItem = { label: string; value: string };
export type TeamMember = { name: string; role: string; image: string };
export type ContactInfo = {
  address: string;
  email: string;
  phones: string[];
  workingHours: string;
  facebookUrl: string;
  linkedinUrl: string;
  mapQuery: string;
};

export const siteContent = siteContentJson as {
  companyName: string;
  companyTagline: string;
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  navLinks: NavLink[];
  services: ServiceItem[];
  heroStats: StatItem[];
  team: TeamMember[];
  contact: ContactInfo;
};
