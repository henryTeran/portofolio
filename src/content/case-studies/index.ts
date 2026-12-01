import type { LanguageCode } from '../../constants/i18n';
import type { ProjectCaseStudy } from '../../types/portfolio';
import { zigomaCaseStudy } from './zigoma';
import { networkingAiCaseStudy } from './networking-ai';
import { applyflowCaseStudy } from './applyflow';
import { jobtraceCaseStudy } from './jobtrace';
import { wellsyncCaseStudy } from './wellsync';
import { cloudprepCaseStudy } from './cloudprep';

export type CaseStudyTranslations = Record<LanguageCode, ProjectCaseStudy>;

const narratives: Record<string, CaseStudyTranslations> = {
  zigoma: zigomaCaseStudy,
  'networking-ai': networkingAiCaseStudy,
  applyflow: applyflowCaseStudy,
  'jobtrace-ai': jobtraceCaseStudy,
  wellsync: wellsyncCaseStudy,
  cloudprep: cloudprepCaseStudy,
};

export const getCaseStudy = (language: LanguageCode, slug: string): ProjectCaseStudy | undefined =>
  narratives[slug]?.[language];
