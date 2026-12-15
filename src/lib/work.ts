import data from "@/content/projects.json";

export type ProjectLink = { label: string; href: string };

export type Project = {
  slug: string;
  name: string;
  org: string;
  year: string;
  /** Role and dates, shown under the title on the project page. */
  meta: string;
  /** One or two sentences for the homepage list. */
  summary: string;
  /** The longer intro on the project page. */
  text: string;
  /** `src` is empty when the project has no picture. */
  image: { src: string; alt: string; caption: string; fit: string };
  did: string[];
  workedWith: string;
  links: ProjectLink[];
};

export type SideProject = { name: string; text: string; links: ProjectLink[] };

export const projects: Project[] = data.projects;
export const sideProjects: SideProject[] = data.more;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
