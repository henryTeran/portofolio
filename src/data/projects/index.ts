import type { PortfolioProject } from '../../types/portfolio';
import { zigoma } from './zigoma';
import { networkingAi } from './networking-ai';
import { applyflow } from './applyflow';
import { jobtrace } from './jobtrace';
import { wellsync } from './wellsync';
import { cloudprep } from './cloudprep';

export const featuredProjects: readonly PortfolioProject[] = [zigoma, networkingAi, applyflow, jobtrace, wellsync, cloudprep];
export const getProject = (slug: string): PortfolioProject | undefined =>
  featuredProjects.find((project) => project.slug === slug);

export const adjacentProjects = (slug: string) => {
  const index = featuredProjects.findIndex((project) => project.slug === slug);
  return index < 0 ? { previous: undefined, next: undefined } : {
    previous: featuredProjects[(index - 1 + featuredProjects.length) % featuredProjects.length],
    next: featuredProjects[(index + 1) % featuredProjects.length],
  };
};
