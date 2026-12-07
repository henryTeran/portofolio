import type { EmailContent } from '../types.js';
import type { PortfolioLanguage } from '../../../types/portfolio.js';
import { button, emailLayout, escapeHtml } from './layout.js';

const copy = {
  fr: ['Merci pour votre message', 'Votre message a bien été reçu. Je reviendrai vers vous prochainement.'],
  en: ['Thank you for your message', 'Your message has been received. I will get back to you soon.'],
  es: ['Gracias por tu mensaje', 'He recibido tu mensaje. Te responderé pronto.'],
} as const;

export function acknowledgementEmail(name: string, language: PortfolioLanguage, kind: 'contact' | 'brief'): EmailContent {
  const [subject, intro] = copy[language];
  const detail = kind === 'brief' ? (language === 'fr' ? 'Votre brief projet est enregistré.' : language === 'es' ? 'Tu brief de proyecto está registrado.' : 'Your project brief is recorded.') : '';
  return emailLayout(subject, intro,
    `<p style="margin:0 0 24px;font-size:16px;line-height:24px;color:#2b3a48">${escapeHtml(name)}, ${escapeHtml(detail || intro)}</p>${button('henryteran.com', 'https://henryteran.com')}<div style="height:20px;line-height:20px;font-size:1px">&nbsp;</div>`,
    `${subject}\n\n${name}, ${intro} ${detail}\nhttps://henryteran.com`);
}
