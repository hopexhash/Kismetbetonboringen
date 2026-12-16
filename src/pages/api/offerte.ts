/**
 * POST /api/offerte/ – verwerkt offerteaanvragen en verstuurt ze per e-mail via Resend.
 *
 * Vereiste omgevingsvariabelen (zie README / .env.example):
 *   RESEND_API_KEY   – API-sleutel van https://resend.com
 *   MAIL_TO          – ontvanger(s), komma-gescheiden (standaard: bedrijfs-e-mail)
 *   MAIL_FROM        – afzender op een geverifieerd domein, bijv. "Kismet Website <offerte@kismetbetonboringen.nl>"
 * Optioneel:
 *   TURNSTILE_SECRET_KEY  – Cloudflare Turnstile verificatie (samen met PUBLIC_TURNSTILE_SITE_KEY)
 *   SEND_CONFIRMATION     – "true" om de aanvrager een ontvangstbevestiging te sturen
 *   RESEND_API_URL        – alleen voor testen: alternatief endpoint (standaard https://api.resend.com/emails)
 */
import type { APIRoute } from 'astro';
import { validateQuote, MAX_FILES, MAX_TOTAL_BYTES, ACCEPTED_IMAGE_TYPES, MIN_FILL_MS, type QuoteFields } from '../../lib/quote';
import { company } from '../../config/site';

export const prerender = false;

const resendUrl = () => env('RESEND_API_URL') || 'https://api.resend.com/emails';

const env = (key: string): string | undefined => {
  const v = (import.meta.env as Record<string, string | undefined>)[key] ?? process.env[key];
  return v && v.trim() ? v.trim() : undefined;
};

// Eenvoudige rate limiting per IP (per serverless-instantie; aanvulling op honeypot/Turnstile)
const hits = new Map<string, number[]>();
function rateLimited(ip: string, limit = 5, windowMs = 10 * 60 * 1000) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > limit;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const str = (fd: FormData, k: string) => {
  const v = fd.get(k);
  return typeof v === 'string' ? v.replace(/\u0000/g, '').trim() : '';
};

function respond(request: Request, status: number, body: Record<string, unknown>) {
  const wantsJson = request.headers.get('accept')?.includes('application/json');
  if (wantsJson) {
    return new Response(JSON.stringify(body), {
      status,
      headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' },
    });
  }
  // Fallback zonder JavaScript: doorsturen naar bedankpagina of terug naar het formulier
  const location = status === 200 ? '/bedankt/' : `/contact/?status=fout#offerte`;
  return new Response(null, { status: 303, headers: { location } });
}

async function verifyTurnstile(token: string, ip: string, secret: string) {
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token, remoteip: ip }),
    });
    const data = (await res.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export const POST: APIRoute = async ({ request, clientAddress }) => {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || clientAddress || 'unknown';

  // Basis-controle op herkomst (CSRF): alleen eigen origin toestaan als de header aanwezig is
  const origin = request.headers.get('origin');
  if (origin && new URL(request.url).host !== new URL(origin).host) {
    return respond(request, 403, { ok: false, error: 'Ongeldige aanvraag.' });
  }

  const contentLength = Number(request.headers.get('content-length') || 0);
  if (contentLength > MAX_TOTAL_BYTES + 512 * 1024) {
    return respond(request, 413, { ok: false, error: 'De bijlagen zijn te groot. Verstuur maximaal 4 MB aan foto’s.' });
  }

  if (rateLimited(ip)) {
    return respond(request, 429, { ok: false, error: 'Te veel aanvragen in korte tijd. Probeer het later opnieuw of neem telefonisch contact op.' });
  }

  let fd: FormData;
  try {
    fd = await request.formData();
  } catch {
    return respond(request, 400, { ok: false, error: 'Het formulier kon niet worden gelezen.' });
  }

  // Honeypot + invultijd: bots krijgen een neutraal "ok" zodat ze niet gaan bijsturen
  const honeypot = str(fd, 'website');
  const startedAt = Number(str(fd, '_t'));
  const tooFast = Number.isFinite(startedAt) && startedAt > 0 && Date.now() - startedAt < MIN_FILL_MS;
  if (honeypot || tooFast) {
    return respond(request, 200, { ok: true });
  }

  const turnstileSecret = env('TURNSTILE_SECRET_KEY');
  if (turnstileSecret) {
    const token = str(fd, 'cf-turnstile-response');
    if (!token || !(await verifyTurnstile(token, ip, turnstileSecret))) {
      return respond(request, 400, { ok: false, error: 'De spamcontrole is mislukt. Vernieuw de pagina en probeer het opnieuw.' });
    }
  }

  const fields: QuoteFields = {
    naam: str(fd, 'naam'),
    bedrijf: str(fd, 'bedrijf'),
    telefoon: str(fd, 'telefoon'),
    email: str(fd, 'email'),
    type: str(fd, 'type'),
    locatie: str(fd, 'locatie'),
    omschrijving: str(fd, 'omschrijving'),
    privacy: fd.get('privacy') === 'on' || fd.get('privacy') === 'true',
  };
  const errors = validateQuote(fields);
  if (Object.keys(errors).length) {
    return respond(request, 422, { ok: false, error: 'Controleer de gemarkeerde velden.', fields: errors });
  }

  // Simpele inhoudscontrole tegen linkspam
  const linkCount = (fields.omschrijving.match(/https?:\/\//gi) || []).length;
  if (linkCount > 3) {
    return respond(request, 422, { ok: false, error: 'Uw bericht bevat te veel links.' });
  }

  // Bijlagen
  const files = fd.getAll('fotos').filter((f): f is File => typeof f === 'object' && f !== null && 'arrayBuffer' in f && (f as File).size > 0);
  if (files.length > MAX_FILES) {
    return respond(request, 422, { ok: false, error: `U kunt maximaal ${MAX_FILES} foto’s toevoegen.` });
  }
  let total = 0;
  const attachments: { filename: string; content: string }[] = [];
  for (const [i, file] of files.entries()) {
    total += file.size;
    if (total > MAX_TOTAL_BYTES) {
      return respond(request, 413, { ok: false, error: 'De foto’s zijn samen groter dan 4 MB.' });
    }
    if (file.type && !ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      return respond(request, 422, { ok: false, error: 'Alleen afbeeldingen (JPG, PNG, WebP of HEIC) zijn toegestaan.' });
    }
    const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 5) || 'jpg';
    const buf = Buffer.from(await file.arrayBuffer());
    attachments.push({ filename: `foto-${i + 1}.${ext}`, content: buf.toString('base64') });
  }

  const apiKey = env('RESEND_API_KEY');
  const mailFrom = env('MAIL_FROM');
  const mailTo = (env('MAIL_TO') || company.email).split(',').map((s) => s.trim()).filter(Boolean);
  if (!apiKey || !mailFrom) {
    console.error('[offerte] E-mailverzending niet geconfigureerd: RESEND_API_KEY en/of MAIL_FROM ontbreken.');
    return respond(request, 503, {
      ok: false,
      error: 'Het formulier is tijdelijk niet beschikbaar. Neem telefonisch of via WhatsApp contact met ons op.',
    });
  }

  const rows: [string, string][] = [
    ['Naam', fields.naam],
    ['Bedrijfsnaam', fields.bedrijf || '—'],
    ['Telefoon', fields.telefoon],
    ['E-mail', fields.email],
    ['Type werkzaamheden', fields.type],
    ['Locatie', fields.locatie],
  ];
  const html = `<!doctype html><html><body style="margin:0;background:#f4f3ef;font-family:Arial,Helvetica,sans-serif;color:#141416">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px"><tr><td align="center">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-top:6px solid #F5B301">
    <tr><td style="background:#0a0a0b;padding:22px 28px;color:#fff;font-size:18px;font-weight:bold;letter-spacing:2px">KISMET <span style="color:#F5B301">BETONBORINGEN</span></td></tr>
    <tr><td style="padding:28px"><h1 style="margin:0 0 18px;font-size:22px">Nieuwe offerteaanvraag</h1>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;line-height:1.5">
        ${rows.map(([k, v]) => `<tr><td style="padding:8px 0;border-bottom:1px solid #eee;color:#666;width:170px;vertical-align:top">${k}</td><td style="padding:8px 0;border-bottom:1px solid #eee;font-weight:bold">${escapeHtml(v)}</td></tr>`).join('')}
      </table>
      <h2 style="font-size:16px;margin:24px 0 8px">Omschrijving</h2>
      <p style="margin:0;font-size:15px;line-height:1.6;white-space:pre-wrap">${escapeHtml(fields.omschrijving)}</p>
      <p style="margin:24px 0 0;font-size:13px;color:#666">${attachments.length ? `${attachments.length} foto('s) bijgevoegd.` : 'Geen foto’s bijgevoegd.'} Beantwoord deze e-mail om direct te reageren aan ${escapeHtml(fields.naam)}.</p>
    </td></tr>
  </table></td></tr></table></body></html>`;
  const text = `Nieuwe offerteaanvraag\n\n${rows.map(([k, v]) => `${k}: ${v}`).join('\n')}\n\nOmschrijving:\n${fields.omschrijving}\n\nFoto's: ${attachments.length}`;

  try {
    const res = await fetch(resendUrl(), {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: mailFrom,
        to: mailTo,
        reply_to: fields.email,
        subject: `Offerteaanvraag: ${fields.type} – ${fields.naam}${fields.bedrijf ? ` (${fields.bedrijf})` : ''}`,
        html,
        text,
        attachments,
      }),
    });
    if (!res.ok) {
      console.error('[offerte] Resend fout', res.status, await res.text().catch(() => ''));
      return respond(request, 502, { ok: false, error: 'Het versturen is niet gelukt. Probeer het later opnieuw of neem telefonisch contact op.' });
    }
  } catch (err) {
    console.error('[offerte] Netwerkfout bij verzenden', err);
    return respond(request, 502, { ok: false, error: 'Het versturen is niet gelukt. Probeer het later opnieuw of neem telefonisch contact op.' });
  }

  // Optionele ontvangstbevestiging aan de aanvrager (fouten hierbij blokkeren de aanvraag niet)
  if (env('SEND_CONFIRMATION') === 'true') {
    await fetch(resendUrl(), {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: mailFrom,
        to: [fields.email],
        reply_to: mailTo[0],
        subject: 'Wij hebben uw aanvraag ontvangen – Kismet Betonboringen',
        text: `Beste ${fields.naam},\n\nBedankt voor uw aanvraag voor ${fields.type.toLowerCase()}. Wij hebben uw bericht in goede orde ontvangen en nemen zo snel mogelijk contact met u op.\n\nMet vriendelijke groet,\n${company.name}\n${company.phoneDisplay}\n${company.email}`,
      }),
    }).catch((err) => console.error('[offerte] Bevestiging niet verstuurd', err));
  }

  return respond(request, 200, { ok: true });
};

export const ALL: APIRoute = () =>
  new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), {
    status: 405,
    headers: { 'content-type': 'application/json', allow: 'POST' },
  });
