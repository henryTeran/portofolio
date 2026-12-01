import type { PortfolioLanguage, PortfolioProject, ProjectStatus } from '../../types/portfolio';

export const statusLabels: Record<ProjectStatus, Record<PortfolioLanguage, string>> = {
  'in-development': { fr: 'En développement actif', en: 'In active development', es: 'En desarrollo activo' },
  'in-design': { fr: 'En conception', en: 'In design', es: 'En diseño' },
};

export const screenshotLabels = { fr: 'Au cœur du produit', en: 'Inside the product', es: 'Dentro del producto' };
export const conceptLabels = { fr: 'Maquettes conceptuelles', en: 'Concept mockups', es: 'Maquetas conceptuales' };

/** Concept mockups must never be presented as screenshots of a working product. */
export const showcaseHeading = (project: PortfolioProject, language: PortfolioLanguage) =>
  (project.status === 'in-design' ? conceptLabels : screenshotLabels)[language];
