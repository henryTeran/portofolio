import type { LanguageCode } from '../constants/i18n';

interface ProjectCopy {
  category: string;
  tagline: string;
  summary: string;
}

type ProjectSlug = 'zigoma' | 'networking-ai' | 'applyflow' | 'jobtrace-ai' | 'wellsync' | 'cloudprep';

const copy: Record<LanguageCode, Record<ProjectSlug, ProjectCopy>> = {
  fr: {
    zigoma: { category: 'Logiciel métier · IA appliquée', tagline: 'L’ERP suisse qui calcule juste et explique tout', summary: 'Douze modules dans une seule application pour les PME et les fiduciaires : CRM, ventes, achats, stock, comptabilité et TVA, projets, RH et salaires. L’IA explique et prépare, des moteurs déterministes calculent, une personne autorisée valide.' },
    'networking-ai': { category: 'Carrière · IA appliquée', tagline: 'Savoir qui rencontrer, où, quoi dire et quand relancer', summary: 'Un assistant personnel de networking qui repère les bonnes personnes et les bons événements, prépare messages et relances, et répond aux questions sur son propre réseau. L’IA propose ; l’utilisateur décide et envoie lui-même.' },
    applyflow: { category: 'Recrutement · IA appliquée', tagline: 'ATS et CRM de candidatures assistés par IA', summary: 'Un espace pour suivre les offres et candidatures, rapprocher les profils des postes et orchestrer les traitements en arrière-plan.' },
    'jobtrace-ai': { category: 'Career intelligence', tagline: 'Intelligence de carrière issue des emails', summary: 'Une application qui synchronise les emails, extrait des données structurées et déduplique les événements pour clarifier le suivi des candidatures.' },
    wellsync: { category: 'Santé · Mobile', tagline: 'Plateforme de bien-être assistée par IA', summary: 'Une expérience mobile de suivi du bien-être avec recommandations personnalisées et assistance contextuelle.' },
    cloudprep: { category: 'EdTech · Architecture logicielle', tagline: 'Préparation universelle aux certifications professionnelles', summary: 'Une plateforme d’apprentissage bâtie sur un cœur universel et des packs d’examen versionnés : plan d’étude quotidien, examens blancs, mode hors ligne et tuteur IA facultatif. Spécification et architecture terminées, implémentation à venir.' },
  },
  en: {
    zigoma: { category: 'Business software · Applied AI', tagline: 'The Swiss ERP that calculates right and explains everything', summary: 'Twelve modules in a single application for SMEs and fiduciary firms: CRM, sales, purchasing, stock, accounting and VAT, projects, HR and payroll. AI explains and prepares, deterministic engines calculate, an authorized person validates.' },
    'networking-ai': { category: 'Career · Applied AI', tagline: 'Know whom to meet, where, what to say and when to reconnect', summary: 'A personal networking assistant that finds the right people and events, prepares messages and follow-ups, and answers questions about your own network. AI proposes; the user decides and sends everything themselves.' },
    applyflow: { category: 'Recruitment · Applied AI', tagline: 'AI-powered ATS and job application CRM', summary: 'A workspace to track jobs and applications, match profiles to roles and run background processing.' },
    'jobtrace-ai': { category: 'Career intelligence', tagline: 'Career intelligence from email', summary: 'An application that synchronizes email, extracts structured data and deduplicates events to clarify application tracking.' },
    wellsync: { category: 'Health · Mobile', tagline: 'AI-powered wellness platform', summary: 'A mobile wellness tracking experience with personalized recommendations and contextual assistance.' },
    cloudprep: { category: 'EdTech · Software architecture', tagline: 'A universal platform for professional certification prep', summary: 'A learning platform built on a universal core and versioned exam packs: daily study plans, mock exams, offline mode and an optional AI tutor. Specification and architecture complete, implementation ahead.' },
  },
  es: {
    zigoma: { category: 'Software empresarial · IA aplicada', tagline: 'El ERP suizo que calcula con precisión y lo explica todo', summary: 'Doce módulos en una sola aplicación para pymes y fiduciarias: CRM, ventas, compras, inventario, contabilidad e IVA, proyectos, RR. HH. y nóminas. La IA explica y prepara, motores deterministas calculan y una persona autorizada valida.' },
    'networking-ai': { category: 'Carrera · IA aplicada', tagline: 'Saber a quién conocer, dónde, qué decir y cuándo retomar el contacto', summary: 'Un asistente personal de networking que identifica a las personas y los eventos adecuados, prepara mensajes y seguimientos, y responde preguntas sobre la propia red. La IA propone; el usuario decide y envía todo por sí mismo.' },
    applyflow: { category: 'Selección · IA aplicada', tagline: 'ATS y CRM de candidaturas con IA', summary: 'Un espacio para seguir ofertas y candidaturas, relacionar perfiles con puestos y ejecutar procesos en segundo plano.' },
    'jobtrace-ai': { category: 'Inteligencia profesional', tagline: 'Información profesional a partir del correo', summary: 'Una aplicación que sincroniza correos, extrae datos estructurados y elimina duplicados para facilitar el seguimiento de candidaturas.' },
    wellsync: { category: 'Salud · Móvil', tagline: 'Plataforma de bienestar con IA', summary: 'Una experiencia móvil para seguir el bienestar con recomendaciones personalizadas y asistencia contextual.' },
    cloudprep: { category: 'EdTech · Arquitectura de software', tagline: 'Plataforma universal de preparación para certificaciones profesionales', summary: 'Una plataforma de aprendizaje construida sobre un núcleo universal y paquetes de examen versionados: plan de estudio diario, exámenes de prueba, modo sin conexión y tutor de IA opcional. Especificación y arquitectura completas, implementación por delante.' },
  },
};

export const getProjectCopy = (language: LanguageCode, slug: string): ProjectCopy | undefined =>
  copy[language][slug as ProjectSlug];
