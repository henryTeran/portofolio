import type { ContactMessage, EmailContent } from '../types.js';
import { block, button, details, emailLayout, formatDate, languageLabel, quote, senderCard } from './layout.js';

const firstName = (name: string) => name.trim().split(/\s+/)[0] || name;

export function contactEmail(message: ContactMessage): EmailContent {
  const subject = `Nouveau message de ${message.name}`;
  const received = formatDate(message.submittedAt);
  const replyHref = `mailto:${message.email}?subject=${encodeURIComponent('Re: votre message sur henryteran.com')}`;
  const body =
    block('Expéditeur', senderCard(message.name, message.email, [message.intent ? `Objet : ${message.intent}` : ''])) +
    block('Message', quote(message.message)) +
    `${button(`Répondre à ${firstName(message.name)}`, replyHref)}<div style="height:28px;line-height:28px;font-size:1px">&nbsp;</div>` +
    block('Détails', details([
      ['Reçu le', received],
      ['Langue du visiteur', languageLabel(message.language)],
      ['Source', 'Formulaire de contact · henryteran.com'],
    ]));
  return emailLayout(subject, 'Un visiteur vous a écrit depuis votre portfolio. Son adresse email a été vérifiée.', body,
    `${subject}\n\nDe : ${message.name} <${message.email}>\n${message.intent ? `Objet : ${message.intent}\n` : ''}\n${message.message}\n\nReçu le : ${received}\nLangue : ${languageLabel(message.language)}\nRépondre : ${message.email}`,
    {
      badge: 'Nouveau contact',
      preheader: `${message.name} : ${message.message.replace(/\s+/g, ' ').slice(0, 110)}`,
      footnote: 'Adresse email confirmée par l’expéditeur avant transmission.',
    });
}
