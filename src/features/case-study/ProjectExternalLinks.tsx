import { ArrowUpRight } from 'lucide-react';
import type { LanguageCode } from '../../constants/i18n';
import type { PortfolioProject, ProjectLinks } from '../../types/portfolio';
import { caseStudyLabels } from '../../content/case-studies/labels';
import { trackCTA } from '../../analytics/trackingEvents';

const LINK_ORDER = ['website', 'demo', 'github'] as const satisfies readonly (keyof ProjectLinks)[];

export default function ProjectExternalLinks({ project, language }: { project: PortfolioProject; language: LanguageCode }) {
  const labels = caseStudyLabels[language].links;
  const links = LINK_ORDER.flatMap((kind) => {
    const href = project.links?.[kind];
    return href ? [{ kind, href }] : [];
  });
  if (!links.length) return null;

  return <ul className="mb-8 flex flex-wrap gap-3" aria-label={labels.title}>
    {links.map(({ kind, href }) => <li key={kind}>
      <a href={href} target="_blank" rel="noreferrer" onClick={() => trackCTA(`case_study_${project.slug}_${kind}`)} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--v2-border)] px-4 text-sm font-semibold text-[var(--v2-accent)] transition-colors hover:border-[var(--v2-accent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--v2-accent)]">
        {labels[kind]}<span className="sr-only"> ({labels.newTab})</span><ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </li>)}
  </ul>;
}
