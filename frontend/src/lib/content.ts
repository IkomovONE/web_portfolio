import type { Post } from "@/data/posts";
import type { Project } from "@/data/portfolio";
import {
  about,
  experience,
  exploring,
  languages,
  nowItems,
  personalInfo,
  projects,
  recommendations,
  skills,
} from "@/data/portfolio";
import { posts } from "@/data/posts";

export type PersonalInfo = typeof personalInfo;
export type About = typeof about;
export type Experience = (typeof experience)[number];
export type Recommendation = (typeof recommendations)[number];
export type Language = (typeof languages)[number];
export type NowItem = (typeof nowItems)[number];
export type { Post, Project };

export interface SiteContent {
  personalInfo: PersonalInfo;
  about: About;
  skills: typeof skills;
  exploring: string[];
  projects: Project[];
  experience: Experience[];
  recommendations: Recommendation[];
  languages: Language[];
  nowItems: NowItem[];
  posts: Post[];
}

// The TypeScript data files are the one-time seed. Once SQLite has been
// initialised, all public pages and admin forms read the database instead.
export function seedContent(): SiteContent {
  return structuredClone({
    personalInfo,
    about,
    skills,
    exploring,
    projects,
    experience,
    recommendations,
    languages,
    nowItems,
    posts,
  });
}
