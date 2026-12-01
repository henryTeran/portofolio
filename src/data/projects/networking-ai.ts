import type { PortfolioProject } from '../../types/portfolio';

/**
 * Screenshots come from the owner's local instance. Real contacts, companies and the
 * signed-in e-mail were replaced with fictional values before export.
 * The repository is private: no `links.github` on purpose.
 */
export const networkingAi: PortfolioProject = {
  slug: 'networking-ai', title: 'Networking AI', categoryKey: 'portfolio.networking-ai.category',
  taglineKey: 'portfolio.networking-ai.tagline', summaryKey: 'portfolio.networking-ai.summary',
  role: ['Architecture', 'Full-Stack Engineering', 'Applied AI', 'Security & Privacy'], period: '2026',
  technologies: ['Python', 'FastAPI', 'React', 'TypeScript', 'PostgreSQL', 'Celery', 'Redis', 'Qdrant', 'OpenAI', 'MCP', 'Docker', 'OpenTelemetry'],
  capabilities: ['Today plan', 'Follow-ups', 'Ask your network (RAG)', 'Event discovery', 'Message drafts', 'Contact import & dedup', 'Agenda', 'MCP connector'],
  featured: true,
  status: 'in-development',
  masterVisual: {
    id: 'master',
    src: '/images/projects/networking-ai/masterimage.webp',
    width: 1448,
    height: 1086,
    kind: 'composite',
    featured: true,
    alt: {
      fr: 'Composition Networking AI avec les écrans Aujourd’hui, Demander et Découvrir des événements.',
      en: 'Networking AI composition with the Today, Ask and Discover events screens.',
      es: 'Composición de Networking AI con las pantallas Hoy, Preguntar y Descubrir eventos.',
    },
    label: { fr: 'Vue du produit', en: 'Product overview', es: 'Vista del producto' },
    caption: {
      fr: 'Composition Networking AI avec les écrans Aujourd’hui, Demander et Découvrir des événements.',
      en: 'Networking AI composition with the Today, Ask and Discover events screens.',
      es: 'Composición de Networking AI con las pantallas Hoy, Preguntar y Descubrir eventos.',
    },
  },
  productSlides: [
    {
      id: 'today',
      src: '/images/projects/networking-ai/product/01-aujourdhui.webp',
      width: 1694,
      height: 953,
      kind: 'desktop',
      featured: true,
      label: { fr: 'Aujourd’hui', en: 'Today', es: 'Hoy' },
      caption: {
        fr: 'Plan de la semaine et relances expliquées ; chaque action reste une décision de l’utilisateur. Noms de contacts fictifs.',
        en: 'Weekly plan and explained follow-ups; every action remains the user’s decision. Contact names are fictional.',
        es: 'Plan semanal y seguimientos explicados; cada acción sigue siendo decisión del usuario. Nombres de contactos ficticios.',
      },
      alt: {
        fr: 'Networking AI — écran Aujourd’hui avec l’objectif de la semaine, trois relances expliquées et un événement à Genève.',
        en: 'Networking AI — Today screen with the weekly goal, three explained follow-ups and an event in Geneva.',
        es: 'Networking AI — pantalla Hoy con el objetivo semanal, tres seguimientos explicados y un evento en Ginebra.',
      },
    },
    {
      id: 'ask',
      src: '/images/projects/networking-ai/product/02-demander.webp',
      width: 1694,
      height: 953,
      kind: 'desktop',
      featured: true,
      label: { fr: 'Demander', en: 'Ask', es: 'Preguntar' },
      caption: {
        fr: 'Questions sur son réseau et son parcours, avec des réponses qui citent leurs sources.',
        en: 'Questions about your network and background, answered with cited sources.',
        es: 'Preguntas sobre la propia red y trayectoria, con respuestas que citan sus fuentes.',
      },
      alt: {
        fr: 'Networking AI — écran Demander avec une réponse de l’IA appuyée par des extraits numérotés du CV.',
        en: 'Networking AI — Ask screen with an AI answer backed by numbered CV excerpts.',
        es: 'Networking AI — pantalla Preguntar con una respuesta de la IA respaldada por extractos numerados del CV.',
      },
    },
    {
      id: 'events',
      src: '/images/projects/networking-ai/product/03-evenements.webp',
      width: 1694,
      height: 953,
      kind: 'desktop',
      featured: true,
      label: { fr: 'Événements', en: 'Events', es: 'Eventos' },
      caption: {
        fr: 'Plans de recherche d’événements par sujets, publics, lieux et formats.',
        en: 'Event search plans by topic, audience, location and format.',
        es: 'Planes de búsqueda de eventos por temas, público, lugares y formatos.',
      },
      alt: {
        fr: 'Networking AI — écran Découvrir des événements avec un plan de recherche Tech & IA à Genève.',
        en: 'Networking AI — Discover events screen with a Tech & AI search plan in Geneva.',
        es: 'Networking AI — pantalla Descubrir eventos con un plan de búsqueda Tech e IA en Ginebra.',
      },
    },
    {
      id: 'messages',
      src: '/images/projects/networking-ai/product/04-messages.webp',
      width: 1694,
      height: 953,
      kind: 'desktop',
      featured: true,
      label: { fr: 'Messages', en: 'Messages', es: 'Mensajes' },
      caption: {
        fr: 'Brouillon rédigé dans la langue de l’échange, contrôlé automatiquement puis approuvé par l’utilisateur. Noms fictifs.',
        en: 'Draft written in the conversation’s language, checked automatically, then approved by the user. Names are fictional.',
        es: 'Borrador redactado en el idioma de la conversación, revisado automáticamente y aprobado por el usuario. Nombres ficticios.',
      },
      alt: {
        fr: 'Networking AI — brouillon de message à relire avec le résultat du contrôle automatique et les boutons Approuver et Écarter.',
        en: 'Networking AI — message draft to review with the automatic check result and Approve and Discard buttons.',
        es: 'Networking AI — borrador de mensaje por revisar con el resultado del control automático y los botones Aprobar y Descartar.',
      },
    },
  ],
};
