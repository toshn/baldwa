import nodemailer from 'nodemailer';
import { CONTACT } from '@/data/site';

// The enquiry form's server side (client, 2026-12-19): e-mails each enquiry to the studio through an ordinary mailbox (SMTP).
// The mailbox details come from the server's environment variables (.env.example lists them), never from the code. Without
// them, or if the mail can't be sent, the form tells the visitor to call or write instead, so no enquiry is lost silently.
export const runtime = 'nodejs';

const LIMITS = { name: 100, phone: 30, type: 100, location: 200, message: 4000 } as const;
type Field = keyof typeof LIMITS;

// Abuse guard, kept in memory (one server process; it starts again from zero on a restart): per visitor and for the whole site.
const WINDOW = 10 * 60_000, PER_VISITOR = 5, PER_SITE = 60;
let hits: { ip: string; at: number }[] = [];
function tooMany(ip: string) {
  const now = Date.now();
  hits = hits.filter((h) => now - h.at < WINDOW);
  if (hits.length >= PER_SITE || hits.filter((h) => h.ip === ip).length >= PER_VISITOR) return true;
  hits.push({ ip, at: now });
  return false;
}

const reply = (status: number, error?: string) => Response.json(error ? { ok: false, error } : { ok: true }, { status });

export async function POST(request: Request) {
  // JSON only: a form on another site can't post this without the browser asking first, which is refused
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply(415, 'format');
  const raw = await request.text();
  if (raw.length > 20_000) return reply(413, 'size');
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return reply(400, 'format');
    body = parsed as Record<string, unknown>;
  } catch { return reply(400, 'format'); }

  // a field people can't see: only bots fill it in. They get a normal answer and nothing is sent.
  if (typeof body.bw_extra === 'string' && body.bw_extra.trim()) return reply(200);

  // control characters out (line breaks stay in the message only), each field cut to its length
  const get = (k: Field) => {
    const v = typeof body[k] === 'string' ? (body[k] as string) : '';
    const clean = k === 'message' ? v.replace(/\r\n?/g, '\n').replace(/[^\P{Cc}\n]/gu, '') : v.replace(/\p{Cc}+/gu, ' ');
    return clean.trim().slice(0, LIMITS[k]);
  };
  const name = get('name'), phone = get('phone'), type = get('type'), location = get('location'), message = get('message');
  if (!name || phone.replace(/\D/g, '').length < 7) return reply(400, 'fields');

  const { SMTP_HOST, SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    console.error('Enquiry not sent: SMTP_HOST, SMTP_USER or SMTP_PASS is not set.');
    return reply(503, 'setup');
  }
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (tooMany(ip)) return reply(429, 'limit');

  const port = Number(process.env.SMTP_PORT) || 465;
  const local = SMTP_HOST === '127.0.0.1' || SMTP_HOST === 'localhost';
  const when = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
  try {
    await nodemailer.createTransport({
      host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465 && !local, // always encrypted, except a test server on this machine
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000,
    }).sendMail({
      from: { name: 'Baldwa website', address: SMTP_USER }, // the mailbox itself: mail servers refuse other senders
      to: process.env.ENQUIRY_TO || CONTACT.email,
      subject: `New enquiry: ${name}${type ? ` (${type})` : ''}`,
      text: [
        'New enquiry from the website', '',
        `Name: ${name}`, `Phone: ${phone}`, `Project type: ${type || '-'}`, `Plot location: ${location || '-'}`, '',
        'About the project:', message || '-', '',
        `Received: ${when} (IST)`,
      ].join('\n'),
    });
  } catch (err) {
    // the reason only, never the visitor's details
    console.error('Enquiry not sent:', (err as { code?: string }).code ?? 'unknown error');
    return reply(502, 'send');
  }
  return reply(200);
}
