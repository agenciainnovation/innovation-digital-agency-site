import type { Project } from "@/data/siteData";

// Publication is explicit: public navigation never uses the raw draft collection.
export const isPublishableProject = (project: Project): boolean =>
  project.authorized && project.status === "published" &&
  Boolean(project.heroImage) && project.validation.scope &&
  project.validation.materials && project.validation.attribution;

export const getPublishedProjects = (projects: Project[]) =>
  projects.filter(isPublishableProject).sort((a, b) => a.order - b.order);

export const getVerifiedResults = (projects: Project[]) =>
  getPublishedProjects(projects).flatMap(project =>
    project.results.filter(result => result.verified && Boolean(result.source && result.period && result.comparisonBase))
      .map(result => ({ ...result, client: project.client, slug: project.slug })));

export const getCaseOrigin = (value: string | null, projects: Project[]): string | null =>
  value && getPublishedProjects(projects).some(project => project.slug === value) ? value : null;

export const caseBriefingPath = (slug: string) => `/briefing?case=${encodeURIComponent(slug)}`;
