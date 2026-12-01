import type { PortfolioProject } from '../../types/portfolio';

/**
 * CloudPrep is specified but not implemented yet: every visual below is a concept
 * mockup from the design phase and must stay labelled as such (status `in-design`).
 */
export const cloudprep: PortfolioProject = {
  slug: 'cloudprep', title: 'CloudPrep', categoryKey: 'portfolio.cloudprep.category',
  taglineKey: 'portfolio.cloudprep.tagline', summaryKey: 'portfolio.cloudprep.summary',
  role: ['Product Design', 'Software Architecture', 'Applied AI'], period: '2026',
  technologies: ['Expo', 'React Native', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Redis', 'Qdrant', 'OpenAPI', 'n8n'],
  capabilities: ['Exam packs', 'Daily study plan', 'Practice & explanations', 'Mock exams', 'Spaced repetition', 'Offline-first sync', 'Optional AI tutor'],
  featured: true,
  status: 'in-design',
  masterVisual: {
    id: 'master',
    src: '/images/projects/cloudprep/masterimage.webp',
    width: 1448,
    height: 1086,
    kind: 'composite',
    featured: true,
    alt: {
      fr: 'Planche conceptuelle CloudPrep : écrans mobiles et web de préparation à la certification AWS SAA-C03, du tableau de bord à l’examen blanc.',
      en: 'CloudPrep concept board: mobile and web screens for AWS SAA-C03 certification prep, from the dashboard to the mock exam.',
      es: 'Lámina conceptual de CloudPrep: pantallas móviles y web de preparación para la certificación AWS SAA-C03, del panel al examen de prueba.',
    },
    label: { fr: 'Vue du concept', en: 'Concept overview', es: 'Vista del concepto' },
    caption: {
      fr: 'Planche conceptuelle des écrans mobiles et web, réalisée pendant la phase de conception.',
      en: 'Concept board of the mobile and web screens, produced during the design phase.',
      es: 'Lámina conceptual de las pantallas móviles y web, realizada durante la fase de diseño.',
    },
  },
  productSlides: [
    {
      id: 'mobile-journey',
      src: '/images/projects/cloudprep/concepts/01-parcours-mobile.webp',
      width: 760,
      height: 540,
      kind: 'composite',
      featured: true,
      label: { fr: 'Parcours mobile', en: 'Mobile journey', es: 'Recorrido móvil' },
      caption: {
        fr: 'Concept : accueil, tableau de bord et parcours d’apprentissage sur mobile.',
        en: 'Concept: welcome, dashboard and learning path on mobile.',
        es: 'Concepto: bienvenida, panel y ruta de aprendizaje en el móvil.',
      },
      alt: {
        fr: 'Maquette conceptuelle CloudPrep : écrans mobiles d’accueil, de progression et de liste des domaines à étudier.',
        en: 'CloudPrep concept mockup: mobile welcome, progress and study-domain screens.',
        es: 'Maqueta conceptual de CloudPrep: pantallas móviles de bienvenida, progreso y dominios de estudio.',
      },
    },
    {
      id: 'practice-exam',
      src: '/images/projects/cloudprep/concepts/02-pratique-examen-mobile.webp',
      width: 780,
      height: 540,
      kind: 'composite',
      featured: true,
      label: { fr: 'Pratique & examen blanc', en: 'Practice & mock exam', es: 'Práctica y examen de prueba' },
      caption: {
        fr: 'Concept : question d’entraînement, explication de la réponse et examen blanc chronométré.',
        en: 'Concept: practice question, answer explanation and timed mock exam.',
        es: 'Concepto: pregunta de práctica, explicación de la respuesta y examen de prueba cronometrado.',
      },
      alt: {
        fr: 'Maquette conceptuelle CloudPrep : question d’entraînement, résultat expliqué avec schéma d’architecture et examen blanc de 65 questions.',
        en: 'CloudPrep concept mockup: practice question, explained result with an architecture diagram and a 65-question mock exam.',
        es: 'Maqueta conceptual de CloudPrep: pregunta de práctica, resultado explicado con diagrama de arquitectura y examen de prueba de 65 preguntas.',
      },
    },
    {
      id: 'web-dashboard',
      src: '/images/projects/cloudprep/concepts/03-tableau-de-bord-web.webp',
      width: 580,
      height: 365,
      kind: 'desktop',
      featured: true,
      label: { fr: 'Tableau de bord web', en: 'Web dashboard', es: 'Panel web' },
      caption: {
        fr: 'Concept : progression, activité récente et répartition par domaine d’examen.',
        en: 'Concept: progress, recent activity and breakdown by exam domain.',
        es: 'Concepto: progreso, actividad reciente y distribución por dominio del examen.',
      },
      alt: {
        fr: 'Maquette conceptuelle CloudPrep : tableau de bord web avec progression, activité récente et répartition par domaine.',
        en: 'CloudPrep concept mockup: web dashboard with progress, recent activity and domain breakdown.',
        es: 'Maqueta conceptual de CloudPrep: panel web con progreso, actividad reciente y distribución por dominio.',
      },
    },
    {
      id: 'user-flow',
      src: '/images/projects/cloudprep/concepts/04-parcours-utilisateur.webp',
      width: 1105,
      height: 350,
      kind: 'composite',
      featured: true,
      label: { fr: 'Parcours utilisateur', en: 'User flow', es: 'Flujo de usuario' },
      caption: {
        fr: 'Concept : du tableau de bord au quiz, à l’examen blanc et au suivi de progression.',
        en: 'Concept: from the dashboard to quizzes, the mock exam and progress tracking.',
        es: 'Concepto: del panel a los cuestionarios, el examen de prueba y el seguimiento del progreso.',
      },
      alt: {
        fr: 'Maquette conceptuelle CloudPrep : parcours en cinq écrans, de l’accueil au suivi de progression.',
        en: 'CloudPrep concept mockup: five-screen flow from the home screen to progress tracking.',
        es: 'Maqueta conceptual de CloudPrep: recorrido de cinco pantallas, del inicio al seguimiento del progreso.',
      },
    },
  ],
};
