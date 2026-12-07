import type { EmailContent, ProjectBriefMessage } from '../types.js';
import { block, button, chips, details, emailLayout, formatDate, languageLabel, quote, senderCard, stats } from './layout.js';

const firstName = (name: string) => name.trim().split(/\s+/)[0] || name;

export function projectBriefEmail(message: ProjectBriefMessage): EmailContent {
  const services = [message.hasDesign && 'Design', message.needsHosting && 'Hébergement', message.needsMaintenance && 'Maintenance', message.needsTraining && 'Formation'].filter((value): value is string => Boolean(value));
  const subject = `Demande de devis · ${message.projectType} — ${message.name}`;
  const received = formatDate(message.submittedAt);
  const replyHref = `mailto:${message.email}?subject=${encodeURIComponent(`Re: votre projet ${message.projectType}`)}`;
  const phoneHref = message.phone ? `tel:${message.phone.replace(/[^\d+]/g, '')}` : '';
  const actions =
    button(`Répondre à ${firstName(message.name)}`, replyHref) +
    (phoneHref ? button('Appeler', phoneHref, 'secondary') : '');
  const body =
    block('Client', senderCard(message.name, message.email, [message.company ?? '', message.phone ?? ''])) +
    block('En bref', stats([
      { label: 'Budget', value: message.budget },
      { label: 'Délai', value: message.timeline },
      { label: 'Urgence', value: message.urgency },
    ])) +
    block(`Projet · ${message.projectType}`, quote(message.projectDescription)) +
    block('Fonctionnalités souhaitées', chips(message.features)) +
    block('Technologies', chips(message.technologies)) +
    (services.length ? block('Services demandés', chips(services)) : '') +
    (message.additionalInfo ? block('Informations complémentaires', quote(message.additionalInfo)) : '') +
    `${actions}<div style="height:28px;line-height:28px;font-size:1px">&nbsp;</div>` +
    block('Détails', details([
      ['Reçu le', received],
      ['Langue du client', languageLabel(message.language)],
      ['Source', 'Formulaire « Décrire mon projet » · henryteran.com'],
    ]));
  const text = `${subject}\n\nClient : ${message.name} <${message.email}>\nEntreprise : ${message.company || '—'}\nTéléphone : ${message.phone || '—'}\n\nBudget : ${message.budget || '—'}\nDélai : ${message.timeline || '—'}\nUrgence : ${message.urgency || '—'}\n\nProjet (${message.projectType}) :\n${message.projectDescription}\n\nFonctionnalités : ${message.features.join(', ') || '—'}\nTechnologies : ${message.technologies.join(', ') || '—'}\nServices : ${services.join(', ') || '—'}\nInformations : ${message.additionalInfo || '—'}\n\nReçu le : ${received}\nLangue : ${languageLabel(message.language)}`;
  return emailLayout(subject, 'Un prospect a décrit son projet depuis votre portfolio. Son adresse email a été vérifiée.', body, text, {
    badge: 'Demande de devis',
    heading: `Nouvelle demande de devis`,
    preheader: `${message.name}${message.company ? ` (${message.company})` : ''} · ${message.projectType}${message.budget ? ` · ${message.budget}` : ''}`,
    footnote: 'Adresse email confirmée par le client avant transmission.',
  });
}
