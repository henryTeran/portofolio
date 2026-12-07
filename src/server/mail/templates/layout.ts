import type { EmailContent } from '../types.js';
import type { PortfolioLanguage } from '../../../types/portfolio.js';

// Email-safe building blocks: tables, inline styles and bgcolor only (Outlook,
// Gmail and Apple Mail ignore <style> blocks and modern CSS in different ways).
// Every visitor-provided value goes through escapeHtml/safeLines.

const font = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";
const colors = {
  page: '#eef1f4', card: '#ffffff', ink: '#0f1a24', text: '#2b3a48', muted: '#6b7a89', line: '#e4e9ee',
  soft: '#f6f8fa', dark: '#0c1117', accent: '#2bb3a6', accentSoft: '#e6f7f5', accentInk: '#0f6d64',
};

export const escapeHtml = (value: string): string => value.replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character] ?? character);

export const safeLines = (value: string): string => escapeHtml(value).replace(/\r?\n/g, '<br>');

const languageNames: Record<PortfolioLanguage, string> = { fr: 'Français', en: 'Anglais', es: 'Espagnol' };
export const languageLabel = (language: PortfolioLanguage): string => languageNames[language] ?? language;

/** "7 décembre 2026 à 20:24" in Geneva time; falls back to the raw value. */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  try {
    return new Intl.DateTimeFormat('fr-CH', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Zurich' }).format(date);
  } catch {
    return iso;
  }
}

const initials = (name: string): string =>
  name.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('') || '?';

/** Small uppercase label above a block. */
export const label = (text: string): string =>
  `<div style="font-size:11px;line-height:16px;letter-spacing:1.2px;text-transform:uppercase;font-weight:700;color:${colors.muted};margin:0 0 10px">${escapeHtml(text)}</div>`;

/** Vertical spacing that every client respects. */
export const spacer = (height: number): string =>
  `<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td height="${height}" style="height:${height}px;line-height:${height}px;font-size:1px">&nbsp;</td></tr></table>`;

/** Rounded call-to-action button (bulletproof enough for Outlook). */
export function button(text: string, href: string, variant: 'primary' | 'secondary' = 'primary'): string {
  const primary = variant === 'primary';
  const bg = primary ? colors.dark : colors.card;
  const fg = primary ? '#ffffff' : colors.ink;
  const border = primary ? colors.dark : colors.line;
  return `<table role="presentation" cellspacing="0" cellpadding="0" style="display:inline-table;margin:0 8px 8px 0"><tr><td bgcolor="${bg}" style="border-radius:10px;border:1px solid ${border};background:${bg}"><a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 22px;font-family:${font};font-size:15px;font-weight:600;line-height:20px;color:${fg};text-decoration:none;border-radius:10px">${escapeHtml(text)}</a></td></tr></table>`;
}

/** Sender identity card: initials avatar, name, email and optional extra lines. */
export function senderCard(name: string, email: string, extras: string[] = []): string {
  const lines = extras.filter(Boolean).map((line) => `<div style="font-size:14px;line-height:20px;color:${colors.muted}">${escapeHtml(line)}</div>`).join('');
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="${colors.soft}" style="background:${colors.soft};border:1px solid ${colors.line};border-radius:14px"><tr>
<td width="72" valign="middle" style="padding:18px 0 18px 20px;width:52px;min-width:52px"><table role="presentation" cellspacing="0" cellpadding="0"><tr><td width="52" height="52" align="center" valign="middle" bgcolor="${colors.dark}" style="width:52px;min-width:52px;height:52px;border-radius:26px;background:${colors.dark};color:#6ce5d8;font-size:18px;font-weight:700;letter-spacing:.5px">${escapeHtml(initials(name))}</td></tr></table></td>
<td valign="middle" style="padding:18px 20px 18px 16px"><div style="font-size:18px;line-height:24px;font-weight:700;color:${colors.ink}">${escapeHtml(name)}</div><div style="font-size:14px;line-height:22px"><a href="mailto:${escapeHtml(email)}" style="color:${colors.accentInk};text-decoration:none">${escapeHtml(email)}</a></div>${lines}</td>
</tr></table>`;
}

/** Highlighted free-text block (the visitor's message). */
export const quote = (text: string): string =>
  `<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr><td bgcolor="${colors.card}" style="border-left:4px solid ${colors.accent};background:${colors.card};padding:4px 0 4px 18px;font-size:16px;line-height:26px;color:${colors.text}">${safeLines(text || '—')}</td></tr></table>`;

/** Row of key figures (e.g. budget / delay / urgency). Empty values are skipped. */
export function stats(items: { label: string; value?: string }[]): string {
  const visible = items.filter((item) => item.value && item.value.trim());
  if (!visible.length) return '';
  const width = Math.floor(100 / visible.length);
  const cells = visible.map((item, index) => `<td width="${width}%" valign="top" style="padding:${index === 0 ? '0 6px 0 0' : index === visible.length - 1 ? '0 0 0 6px' : '0 6px'}"><table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="${colors.accentSoft}" style="background:${colors.accentSoft};border-radius:12px"><tr><td style="padding:14px 16px"><div style="font-size:11px;line-height:16px;letter-spacing:1px;text-transform:uppercase;font-weight:700;color:${colors.accentInk}">${escapeHtml(item.label)}</div><div style="font-size:16px;line-height:22px;font-weight:700;color:${colors.ink};padding-top:4px">${escapeHtml(item.value ?? '')}</div></td></tr></table></td>`).join('');
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>${cells}</tr></table>`;
}

/** Pill list for tags such as features or technologies. */
export function chips(values: string[]): string {
  const clean = values.map((value) => value.trim()).filter(Boolean);
  if (!clean.length) return `<div style="font-size:15px;color:${colors.muted}">—</div>`;
  return `<div style="line-height:34px">${clean.map((value) => `<span style="display:inline-block;margin:0 6px 6px 0;padding:4px 12px;border:1px solid ${colors.line};border-radius:999px;background:${colors.soft};font-size:13px;line-height:22px;color:${colors.text};white-space:nowrap">${escapeHtml(value)}</span>`).join('')}</div>`;
}

/** Key/value table; rows with empty values are omitted. */
export function details(rows: [string, string | undefined][]): string {
  const visible = rows.filter(([, value]) => value && value.trim());
  if (!visible.length) return '';
  return `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${colors.line};border-radius:12px;border-collapse:separate">${visible.map(([key, value], index) => `<tr><td width="38%" valign="top" style="padding:11px 16px;font-size:14px;line-height:20px;color:${colors.muted};${index ? `border-top:1px solid ${colors.line};` : ''}">${escapeHtml(key)}</td><td valign="top" style="padding:11px 16px;font-size:14px;line-height:20px;color:${colors.ink};font-weight:500;${index ? `border-top:1px solid ${colors.line};` : ''}">${safeLines(value ?? '')}</td></tr>`).join('')}</table>`;
}

/** Section = label + content + bottom spacing. */
export const block = (title: string, content: string): string => (content ? `${label(title)}${content}${spacer(28)}` : '');

// Kept for compatibility with earlier templates.
export const row = (rowLabel: string, value: string): string =>
  `<tr><td style="padding:8px 12px;color:${colors.muted};vertical-align:top;width:34%">${escapeHtml(rowLabel)}</td><td style="padding:8px 12px;color:${colors.ink};vertical-align:top">${safeLines(value || '—')}</td></tr>`;
export const section = (title: string, rows: string): string =>
  `<h2 style="margin:28px 0 10px;font-size:16px;color:${colors.ink}">${escapeHtml(title)}</h2><table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border:1px solid ${colors.line};border-radius:10px;background:#fff;font-size:14px;line-height:1.5">${rows}</table>`;

export type LayoutOptions = {
  /** Short uppercase tag shown in the header, e.g. "Nouveau contact". */
  badge?: string;
  /** Hidden preview text shown by mail apps next to the subject. */
  preheader?: string;
  /** Footer note under the card. */
  footnote?: string;
  /** Visible heading; defaults to the subject. */
  heading?: string;
};

export function emailLayout(subject: string, intro: string, body: string, text: string, options: LayoutOptions = {}): EmailContent {
  const heading = options.heading ?? subject;
  const preheader = options.preheader ?? intro;
  const badge = options.badge
    ? `<div style="margin:0 0 14px"><span style="display:inline-block;padding:5px 12px;border-radius:999px;background:${colors.accentSoft};font-size:11px;line-height:14px;letter-spacing:1.2px;text-transform:uppercase;font-weight:700;color:${colors.accentInk};white-space:nowrap">&#9679;&nbsp; ${escapeHtml(options.badge)}</span></div>`
    : '';
  const footnote = options.footnote
    ? `<div style="font-size:12px;line-height:18px;color:${colors.muted};padding:0 8px 10px">${escapeHtml(options.footnote)}</div>`
    : '';
  return {
    subject,
    html: `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:${colors.page};-webkit-text-size-adjust:100%">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${escapeHtml(preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="${colors.page}" style="background:${colors.page};font-family:${font}"><tr><td align="center" style="padding:32px 12px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px">
<tr><td bgcolor="${colors.dark}" style="background:${colors.dark};border-radius:18px 18px 0 0;padding:22px 28px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0"><tr>
<td valign="middle" style="padding:0"><table role="presentation" cellspacing="0" cellpadding="0"><tr>
<td width="40" height="40" align="center" valign="middle" style="width:40px;height:40px;border:1.5px solid #6ce5d8;border-radius:10px;color:#6ce5d8;font-size:15px;font-weight:800;letter-spacing:.5px">HT</td>
<td style="padding-left:12px"><div style="font-size:17px;line-height:20px;font-weight:800;color:#ffffff">Henry Teran</div><div style="font-size:11px;line-height:16px;letter-spacing:1.5px;color:#8fa3b3;white-space:nowrap">SOFTWARE · WEB · IA</div></td>
</tr></table></td>
</tr></table></td></tr>
<tr><td bgcolor="${colors.accent}" style="background:${colors.accent};height:3px;line-height:3px;font-size:1px">&nbsp;</td></tr>
<tr><td bgcolor="${colors.card}" style="background:${colors.card};padding:34px 32px 10px;border-radius:0 0 18px 18px">
${badge}<h1 style="margin:0 0 10px;font-size:26px;line-height:32px;font-weight:800;color:${colors.ink};letter-spacing:-.3px">${escapeHtml(heading)}</h1>
<p style="margin:0 0 28px;font-size:16px;line-height:24px;color:${colors.muted}">${escapeHtml(intro)}</p>
${body}
</td></tr>
<tr><td align="center" style="padding:22px 16px 0">${footnote}<div style="font-size:12px;line-height:18px;color:${colors.muted}">Henry Teran · Genève · <a href="https://henryteran.com" style="color:${colors.accentInk};text-decoration:none;font-weight:600">henryteran.com</a></div></td></tr>
</table></td></tr></table></body></html>`,
    text,
  };
}
