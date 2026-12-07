export type SocialLink = {
  label: string;
  href: string;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
};

export type Strength = {
  id: string;
  title: string;
  description: string;
};

export type Education = {
  degree: string;
  institution: string;
  location: string;
  start: string;
  end: string;
  gpa: string;
};

export type ExperienceItem = {
  id: string;
  company: string;
  role: string;
  start: string;
  end: string;
  current?: boolean;
  responsibilities: string[];
};

export type SkillCategory = {
  id: string;
  title: string;
  items: string[];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  featured?: boolean;
  status?: "live" | "in-progress";
  overview?: string;
  contribution?: string[];
  architectureNotes?: string[];
  challenges?: string[];
  /** Path under /public to a screenshot of the live project. */
  image?: string;
};

export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type ArchitectureNode = {
  id: string;
  label: string;
  detail: string;
  illustrative?: boolean;
};
