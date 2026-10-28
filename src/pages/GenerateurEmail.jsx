import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';

const LOGO_URL = 'https://crown-cheerleading-events.fr/logo.png';
const CONTACT = 'contact@crown-cheerleading-events.fr';

const ANTON = "font-family:'Anton', Impact, Arial, sans-serif";
const MONT = "font-family:'Montserrat', Arial, sans-serif";

const DEFAULT_BODY = `Bonjour à toutes et à tous,

Nous avons le plaisir de vous présenter l'organisation de la journée de compétition du Paris Spring Open Championship, le dimanche 4 avril 2027.

## Billetterie

- **Accès prioritaire pour les clubs dès décembre 2026.** Nous vous enverrons un lien vers une billetterie privée.
- **Un billet par athlète qui concourt dans la session.**
- Les billets restants seront mis en vente au grand public en février 2027.

> Parents, familles, proches : **passez par votre club**
> Merci de relayer ces informations auprès de l'entourage de vos athlètes.

## Dates clés

| DÉC. 2026 | Envoi du lien de la billetterie privée aux clubs
| FÉV. 2027 | Ouverture de la billetterie au grand public
| 4 AVRIL 2027 | Jour J : Paris Spring Open Championship`;

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// **gras** → gras coloré, après échappement
function inline(s, strong = '#141417') {
  return esc(s).replace(/\*\*(.+?)\*\*/g, `<strong style="color:${strong};">$1</strong>`);
}

function row(content, top = 14) {
  return `<tr><td class="px" style="padding:${top}px 32px 0;">${content}</td></tr>`;
}

function renderBlock(lines) {
  if (lines[0].startsWith('## ')) {
    const heading = row(
      `<p class="anton" style="margin:0;${ANTON};font-size:30px;line-height:34px;color:#141417;text-transform:uppercase;">${inline(lines[0].slice(3))}</p>`,
      36
    );
    return heading + (lines.length > 1 ? renderBlock(lines.slice(1)) : '');
  }

  if (lines.every((l) => l.startsWith('- '))) {
    const items = lines
      .map(
        (l) =>
          `<tr><td width="22" valign="top" style="width:22px;font-family:Arial, sans-serif;font-size:15px;line-height:24px;color:#94681a;padding-top:12px;">■</td><td class="mont" style="${MONT};font-size:15px;line-height:24px;color:#33333a;padding-top:12px;">${inline(l.slice(2))}</td></tr>`
      )
      .join('');
    return row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${items}</table>`, 0);
  }

  if (lines.every((l) => l.startsWith('|'))) {
    const rows = lines
      .map((l, i) => {
        const [left, ...rest] = l.slice(1).split('|');
        const border = `border-top:2px solid #e2dfd8;${i === lines.length - 1 ? 'border-bottom:2px solid #e2dfd8;' : ''}`;
        return `<tr><td width="150" class="anton" style="width:150px;${border}padding:14px 0;${ANTON};font-size:22px;color:#94681a;">${inline(left.trim())}</td><td class="mont" style="${border}padding:14px 0;${MONT};font-size:15px;line-height:22px;color:#33333a;">${inline(rest.join('|').trim())}</td></tr>`;
      })
      .join('');
    return row(`<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0">${rows}</table>`);
  }

  if (lines.every((l) => l.startsWith('>'))) {
    const [title, ...text] = lines.map((l) => l.replace(/^>\s?/, ''));
    const body = text.length
      ? `<p class="mont" style="margin:8px 0 0;${MONT};font-size:14px;line-height:22px;color:#ffffff;">${text.map((t) => inline(t, '#ffffff')).join('<br>')}</p>`
      : '';
    return row(
      `<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#35676e" style="background-color:#35676e;"><tr><td style="padding:22px 24px;"><p class="anton" style="margin:0;${ANTON};font-size:24px;line-height:28px;color:#ffffff;text-transform:uppercase;">${inline(title, '#f5cb79')}</p>${body}</td></tr></table>`,
      28
    );
  }

  return row(
    `<p class="mont" style="margin:0;${MONT};font-size:15px;line-height:24px;color:#33333a;">${lines.map(inline).join('<br>')}</p>`
  );
}

function buildEmail({ preheader, kicker, title, subtitle, body }) {
  const blocks = body
    .split(/\n\s*\n/)
    .map((b) => b.split('\n').map((l) => l.trimEnd()).filter(Boolean))
    .filter((b) => b.length)
    .map(renderBlock)
    .join('');

  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="fr">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="x-apple-disable-message-reformatting">
<meta name="format-detection" content="telephone=no, date=no, address=no, email=no">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(title)}</title>
<link href="https://fonts.googleapis.com/css2?family=Anton&amp;family=Montserrat:wght@500;700;800&amp;display=swap" rel="stylesheet">
<style>
body{margin:0;padding:0;}
table{border-collapse:collapse;mso-table-lspace:0;mso-table-rspace:0;}
img{border:0;outline:none;text-decoration:none;-ms-interpolation-mode:bicubic;}
a[x-apple-data-detectors]{color:inherit!important;text-decoration:none!important;}
@media (max-width:599px){
  .ecw{width:100%!important;min-width:0!important;}
  .px{padding-left:20px!important;padding-right:20px!important;}
  .h1{font-size:40px!important;line-height:44px!important;}
}
</style>
</head>
<body style="margin:0;padding:0;background-color:#efede8;-webkit-text-size-adjust:100%;text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#efede8;">${esc(preheader)}</div>
<table role="presentation" width="100%" border="0" cellpadding="0" cellspacing="0" bgcolor="#efede8" style="background-color:#efede8;">
<tr><td align="center" style="padding:24px 0;">
<table role="presentation" class="ecw" align="center" width="600" border="0" cellpadding="0" cellspacing="0" bgcolor="#ffffff" style="width:600px;min-width:600px;max-width:600px;background-color:#ffffff;">
<tr><td align="center" bgcolor="#0b0b0d" class="px" style="background-color:#0b0b0d;background-image:radial-gradient(circle at 50% 30%, #21474d 0%, #142124 40%, #0b0b0d 75%);padding:36px 32px 28px;">
<img src="${LOGO_URL}" width="200" alt="CROWN Cheerleading Events" style="display:block;width:200px;max-width:200px;height:auto;margin:0 auto;color:#94681a;font-family:Arial, sans-serif;font-size:22px;font-weight:bold;letter-spacing:3px;">
</td></tr>
<tr><td height="6" bgcolor="#f5cb79" style="height:6px;font-size:0;line-height:0;background-color:#f5cb79;">&nbsp;</td></tr>
<tr><td class="px" style="padding:32px 32px 8px;">
${kicker ? `<p class="mont" style="margin:0;${MONT};font-size:13px;font-weight:800;letter-spacing:5px;color:#94681a;">${esc(kicker.toUpperCase())}</p>` : ''}
<h1 class="anton h1" style="margin:10px 0 0;font-family:'Anton', Impact, 'Arial Narrow', Arial, sans-serif;font-size:52px;line-height:56px;font-weight:400;color:#141417;text-transform:uppercase;">${esc(title)}</h1>
${subtitle ? `<p class="mont" style="margin:14px 0 0;${MONT};font-size:15px;font-weight:700;letter-spacing:2px;color:#94681a;">${esc(subtitle.toUpperCase())}</p>` : ''}
</td></tr>
${blocks}
<tr><td align="center" class="px" style="padding:36px 32px 8px;">
<a href="mailto:${CONTACT}" target="_blank" style="display:inline-block;background-color:#f5cb79;color:#0b0b0d;${ANTON};font-size:20px;letter-spacing:2px;text-decoration:none;padding:14px 40px;">NOUS CONTACTER</a>
<p class="mont" style="margin:12px 0 0;${MONT};font-size:13px;color:#6b6b72;">Une question ? Écrivez-nous à ${CONTACT}</p>
</td></tr>
<tr><td class="px mont" style="padding:28px 32px 40px;${MONT};font-size:15px;line-height:24px;color:#33333a;">
<p style="margin:0;">Sportivement,</p>
<p style="margin:6px 0 0;font-weight:800;color:#141417;">L'équipe Crown Cheerleading Events</p>
</td></tr>
<tr><td bgcolor="#35676e" align="center" class="px" style="background-color:#35676e;padding:28px 32px;">
<p class="anton" style="margin:0;${ANTON};font-size:22px;letter-spacing:4px;color:#f5cb79;">CROWN CHEERLEADING EVENTS</p>
<p class="mont" style="margin:10px 0 0;${MONT};font-size:13px;line-height:20px;color:#ffffff;">
<a href="mailto:${CONTACT}" style="color:#ffffff;text-decoration:none;">${CONTACT}</a><br>
<a href="https://www.instagram.com/crown.cheerleading.events" target="_blank" style="color:#ffffff;text-decoration:none;">Instagram : @crown.cheerleading.events</a>
</p>
<p class="mont" style="margin:12px 0 0;${MONT};font-size:11px;line-height:17px;color:#d6e6e8;">Association loi 1901 · 11 avenue Ledru-Rollin, 75012 Paris</p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

const inputClass =
  'w-full bg-crown-black border border-gold/20 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-gold transition-colors';

function TextField({ label, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="block text-sm font-display font-semibold text-white mb-1">{label}</span>
      <input type="text" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={inputClass} />
    </label>
  );
}

export function GenerateurEmail() {
  const [preheader, setPreheader] = useState('');
  const [kicker, setKicker] = useState('Paris Spring Open Championship');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('Dimanche 4 avril 2027 · Gif-sur-Yvette');
  const [body, setBody] = useState(DEFAULT_BODY);
  const [copied, setCopied] = useState('');

  const html = useMemo(
    () => buildEmail({ preheader, kicker, title, subtitle, body }),
    [preheader, kicker, title, subtitle, body]
  );

  async function copy(kind) {
    if (kind === 'rich') {
      // Collage direct dans Gmail / Apple Mail avec la mise en forme
      await navigator.clipboard.write([
        new ClipboardItem({
          'text/html': new Blob([html], { type: 'text/html' }),
          'text/plain': new Blob([body], { type: 'text/plain' }),
        }),
      ]);
    } else {
      await navigator.clipboard.writeText(html);
    }
    setCopied(kind);
    setTimeout(() => setCopied(''), 2000);
  }

  function download() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
    a.download = `${(title || 'email').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.html`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  return (
    <div className="min-h-screen bg-crown-black pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6">
        <Link
          to="/admin-da7c27dc"
          className="inline-flex items-center gap-2 text-gold text-sm font-display font-semibold mb-10 hover:opacity-80 transition-opacity"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Retour
        </Link>

        <h1 className="text-4xl font-display font-black text-white mb-2">
          Email depuis <span className="text-gold-gradient">template</span>
        </h1>
        <p className="text-gray-400 mb-12 max-w-2xl">
          Rédigez le contenu, l'aperçu se met à jour en direct. Copiez ensuite l'email pour le coller dans votre
          messagerie, ou téléchargez le fichier HTML.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-crown-gray border border-gold/20 rounded-2xl p-6 md:p-8 space-y-6">
            <TextField label="Titre" value={title} onChange={setTitle} placeholder="Organisation de la journée & billetterie" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TextField label="Sur-titre" value={kicker} onChange={setKicker} />
              <TextField label="Sous-titre" value={subtitle} onChange={setSubtitle} />
            </div>
            <TextField
              label="Texte d'aperçu (boîte de réception)"
              value={preheader}
              onChange={setPreheader}
              placeholder="Block schedule, billetterie et dates clés…"
            />
            <label className="block">
              <span className="block text-sm font-display font-semibold text-white mb-1">Contenu</span>
              <span className="block text-xs text-gray-500 mb-2">
                Ligne vide = nouveau bloc · <code>## Titre</code> section · <code>- item</code> liste ·{' '}
                <code>&gt; Titre</code> puis <code>&gt; texte</code> encadré · <code>| DATE | texte</code> tableau ·{' '}
                <code>**gras**</code>
              </span>
              <textarea
                rows={22}
                value={body}
                onChange={(e) => setBody(e.target.value)}
                className={`${inputClass} font-mono text-sm`}
              />
            </label>
            <div className="flex flex-wrap gap-4 border-t border-gold/10 pt-6">
              <Button onClick={() => copy('rich')} disabled={!title.trim()}>
                {copied === 'rich' ? 'Copié !' : "Copier l'email"}
              </Button>
              <Button variant="outline" onClick={() => copy('html')} disabled={!title.trim()}>
                {copied === 'html' ? 'Copié !' : 'Copier le HTML'}
              </Button>
              <Button variant="ghost" onClick={download} disabled={!title.trim()}>
                Télécharger .html
              </Button>
            </div>
          </div>

          <iframe title="Aperçu de l'email" srcDoc={html} className="w-full h-[1100px] rounded-2xl border border-gold/20 bg-[#efede8]" />
        </div>
      </div>
    </div>
  );
}
