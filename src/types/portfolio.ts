export type ProjectStatus =
  | "Completed"
  | "In Progress"
  | "Prototype"
  | "Module"
  | "Concept";

export type ProjectCategory =
  | "AI & ML"
  | "Cybersecurity"
  | "Data Analytics"
  | "Full-Stack"
  | "Geospatial"
  | "Mobile";

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel?: string;
  layer: "input" | "process" | "ai" | "output";
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  shortTitle: string;
  badgeCategory: string;
  categories: ProjectCategory[];
  status: ProjectStatus;
  featured?: boolean;
  thumbnail?: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  objectives: string[];
  proposedSolution: string;
  technologies: string[];
  features: string[];
  workingVsPlanned?: {
    working: string[];
    planned: string[];
  };
  metrics?: ProjectMetric[];
  metricsNote?: string;
  challenges: string[];
  solutions: string[];
  futureEnhancements: string[];
  architecture: {
    description: string;
    nodes: ArchitectureNode[];
  };
  githubUrl?: string;
  liveUrl?: string;
  relatedSlugs: string[];
  classification:
    | "Independent Project"
    | "Internship Project"
    | "Real-World Business Application"
    | "Related Module"
    | "Prototype"
    | "Proposed Concept";
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  type: string;
  configurableNote?: string;
  summary: string;
  responsibilities: string[];
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  iconName: string;
  skills: {
    name: string;
    tag?: string;
  }[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: string;
  highlights: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  category: string;
  year: string;
  description: string;
  assetAvailable: boolean;
  assetPath?: string;
  note: string;
}
