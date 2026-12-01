import { render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { HelmetProvider } from 'react-helmet-async';
import ProjectRoutePage from '../../pages/ProjectRoutePage';
import { adjacentProjects, featuredProjects } from '../../data/projects';
import { getCaseStudy } from '../../content/case-studies';
import { caseStudyLabels } from '../../content/case-studies/labels';
import { showcaseHeading } from '../projects/screenshotLabels';
import '../../i18n';

const renderProject = (path: string) => render(<HelmetProvider><MemoryRouter initialEntries={[path]}><Routes><Route path="/:lang/projects/:slug" element={<ProjectRoutePage />} /></Routes></MemoryRouter></HelmetProvider>);

describe('case study routing', () => {
  it.each(featuredProjects)('renders the master followed by curated real screenshots for $title', (project) => {
    render(<HelmetProvider><MemoryRouter initialEntries={[`/en/projects/${project.slug}`]}><Routes><Route path="/:lang/projects/:slug" element={<ProjectRoutePage />} /></Routes></MemoryRouter></HelmetProvider>);
    const images = within(screen.getByRole('main')).getAllByRole('img');
    expect(images[0]).toHaveAttribute('src', project.masterVisual!.src);
    expect(images[0]).toHaveAttribute('loading', 'eager');
    expect(images).toHaveLength(2);
    expect(screen.getByRole('heading', { name: new RegExp(showcaseHeading(project, 'en')) })).toBeInTheDocument();
    for (const image of images.slice(1)) expect(image).toHaveAttribute('loading', 'lazy');
    expect(project.productSlides!.length).toBeLessThanOrEqual(project.slug === 'zigoma' ? 6 : 4);
  });
  it.each(featuredProjects.map(({ slug }) => slug))('resolves %s in all three languages', (slug) => {
    for (const language of ['fr', 'en', 'es'] as const) {
      expect(getCaseStudy(language, slug)?.context).toBeTruthy();
      expect(getCaseStudy(language, slug)?.solution).toBeTruthy();
    }
  });
  it('does not resolve an unknown project', () => {
    expect(getCaseStudy('fr', 'unknown')).toBeUndefined();
  });
  it('renders a localized known project and its neighboring projects', () => {
    render(<HelmetProvider><MemoryRouter initialEntries={['/fr/projects/zigoma']}><Routes><Route path="/:lang/projects/:slug" element={<ProjectRoutePage />} /></Routes></MemoryRouter></HelmetProvider>);
    expect(screen.getByRole('heading', { level: 1, name: 'ZIGOMA' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Projet suivant Networking AI/i })).toHaveAttribute('href', '/fr/projects/networking-ai');
    expect(adjacentProjects('zigoma').previous?.slug).toBe('cloudprep');
  });
  it('links ZIGOMA to its product website and demo request in a new tab', () => {
    renderProject('/en/projects/zigoma');
    const links = within(screen.getByRole('list', { name: caseStudyLabels.en.links.title })).getAllByRole('link');
    expect(links.map((link) => link.getAttribute('href'))).toEqual(['https://zigoma.ch', 'https://zigoma.ch/contact']);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noreferrer');
      expect(link).toHaveAccessibleName(new RegExp(caseStudyLabels.en.links.newTab));
    }
  });
  it('does not render a links block for a project with a private repository', () => {
    renderProject('/en/projects/networking-ai');
    expect(screen.queryByRole('list', { name: caseStudyLabels.en.links.title })).not.toBeInTheDocument();
    expect(document.querySelector('main a[href*="github.com"]')).toBeNull();
  });
  it('presents an in-design project with concept mockups and a target stack', () => {
    renderProject('/en/projects/cloudprep');
    expect(screen.getByRole('heading', { name: /Concept mockups/ })).toBeInTheDocument();
    expect(screen.getByText(caseStudyLabels.en.conceptNote)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Target stack/ })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: /Inside the product/ })).not.toBeInTheDocument();
    expect(screen.getByText('In design')).toBeInTheDocument();
  });
  it('offers a route back for an unknown slug', () => {
    render(<HelmetProvider><MemoryRouter initialEntries={['/en/projects/unknown']}><Routes><Route path="/:lang/projects/:slug" element={<ProjectRoutePage />} /></Routes></MemoryRouter></HelmetProvider>);
    expect(screen.getByRole('heading', { level: 1, name: 'Project not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to work' })).toHaveAttribute('href', '/en#work');
  });
  it('sets project-specific canonical, alternate languages and OpenGraph metadata', async () => {
    render(<HelmetProvider><MemoryRouter initialEntries={['/es/projects/jobtrace-ai']}><Routes><Route path="/:lang/projects/:slug" element={<ProjectRoutePage />} /></Routes></MemoryRouter></HelmetProvider>);
    await waitFor(() => expect(document.title).toContain('JobTrace AI'));
    expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute('href', 'https://henryteran.com/es/projects/jobtrace-ai');
    expect(document.querySelector('link[rel="alternate"][hreflang="fr"]')).toHaveAttribute('href', 'https://henryteran.com/fr/projects/jobtrace-ai');
    expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute('content', 'https://henryteran.com/es/projects/jobtrace-ai');
  });
});
