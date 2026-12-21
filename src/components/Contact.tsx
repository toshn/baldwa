'use client';
import { useRef, useState, type FormEvent } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion, useNearViewport } from '@/lib/dom';
import { CONTACT } from '@/data/site';

// Project types (client, 2026-12-08). Choosing Other shows a field to type the project type in.
const TYPES = ['Residential', 'Industrial', 'Commercial', 'Other'];

type Note = { kind: 'ok' | 'err'; text: string } | null;

// variant 'card' (Contact page hero): only the form card, no heading and no line ribbon behind it.
export default function Contact({ variant = 'section' }: { variant?: 'section' | 'card' }) {
  const [note, setNote] = useState<Note>(null);
  const [busy, setBusy] = useState(false);
  const [type, setType] = useState(TYPES[0]);
  const other = useRef<HTMLInputElement>(null);
  const root = useRef<HTMLElement>(null);
  const near = useNearViewport(root, '600px');

  useGSAP(() => {
    if (!near) return;
    if (prefersReducedMotion()) return;
    const form = root.current?.querySelector<HTMLElement>('.enq');
    if (!form) return;
    // Fields rise in one after another when the form scrolls into view.
    gsap.from('.enq-pop', {
      y: 16, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out',
      scrollTrigger: { trigger: form, start: 'top 85%', once: true },
    });
  }, { scope: root, dependencies: [near] });

  // Background: a ribbon of flowing parallel lines drawn on a canvas behind the card.
  useGSAP(() => {
    if (!near) return;
    const canvas = root.current?.querySelector<HTMLCanvasElement>('.contact-waves');
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const LINES = 24;
    const gold = getComputedStyle(canvas).getPropertyValue('--gold').trim() || '#f4b251';
    let w = 0, h = 0, visible = false;

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.strokeStyle = gold;
      const amp = Math.min(h * 0.16, 150);
      const gap = Math.max(5, Math.min(w / 150, 9));
      for (let i = 0; i < LINES; i++) {
        const o = i - (LINES - 1) / 2;
        ctx.globalAlpha = 0.28 + 0.4 * (1 - Math.abs(o) / (LINES / 2));
        ctx.beginPath();
        for (let x = -20; x <= w + 20; x += 12) {
          const u = x / w;
          // Centre line: two slow sines; the ribbon widens and pinches along its length.
          const mid = h * 0.52 + amp * Math.sin(u * 5.2 + t * 0.45) + amp * 0.45 * Math.sin(u * 2.3 - t * 0.3 + 1.4);
          const spread = 0.5 + 0.5 * Math.sin(u * 4.1 + t * 0.35 + 0.8);
          const y = mid + o * gap * (0.3 + 1.1 * spread);
          if (x === -20) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(gsap.ticker.time);
    };
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    if (prefersReducedMotion()) return () => ro.disconnect(); // static ribbon only

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);
    // touch screens draw every other frame (quick mobile speed pass, 2026-12-09): the ribbon drifts slowly, so 30 fps looks the same
    const half = matchMedia('(hover: none) and (pointer: coarse)').matches;
    let odd = false;
    const tick = (time: number) => { if (!visible) return; odd = !odd; if (half && odd) return; draw(time); };
    gsap.ticker.add(tick);
    return () => { gsap.ticker.remove(tick); io.disconnect(); ro.disconnect(); };
  }, { scope: root, dependencies: [near] });

  // Sends to src/app/api/enquiry/route.ts, which e-mails the studio (client, 2026-12-19). If that fails the visitor is given
  // the phone number and e-mail address, and what they typed stays in the form.
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (data.type === 'Other' && data.typeOther?.trim()) data.type = `Other: ${data.typeOther.trim()}`;
    delete data.typeOther;
    if (!data.name?.trim() || !data.phone?.trim()) {
      setNote({ kind: 'err', text: 'Please add your name and phone number so we can reach you.' });
      (form.elements.namedItem(data.name?.trim() ? 'phone' : 'name') as HTMLInputElement).focus();
      return;
    }
    if (data.phone.replace(/\D/g, '').length < 7) {
      setNote({ kind: 'err', text: 'Please check your phone number so we can reach you.' });
      (form.elements.namedItem('phone') as HTMLInputElement).focus();
      return;
    }
    setBusy(true);
    setNote(null);
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), signal: AbortSignal.timeout(45_000) });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setType(TYPES[0]);
      setNote({ kind: 'ok', text: `Thank you, ${data.name.trim().split(' ')[0]}. Your enquiry has been sent.` });
    } catch {
      setNote({ kind: 'err', text: `Sorry, your enquiry could not be sent. Please call ${CONTACT.phone} or write to ${CONTACT.email}.` });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="contact" className={variant === 'card' ? 'contact contact--card' : 'contact gut'} ref={root} aria-label={variant === 'card' ? 'Enquiry form' : undefined}>
      {variant === 'section' && <canvas className="contact-waves" aria-hidden="true" />}
      <div className={variant === 'card' ? 'contact-in' : 'wrap contact-in'}>
        {variant === 'section' && (
          <div className="contact-head rv">
            <p className="eyebrow">Start a project</p>
            <h2>Bring us a plot and a <em>conversation</em></h2>
          </div>
        )}

        {/* A numbered spec sheet: underline fields on a light glass panel, no card shadow */}
        <form className="enq" onSubmit={onSubmit} noValidate>
          <div className="fld enq-pop"><label htmlFor="f-name"><i>01</i>Your name</label><input id="f-name" name="name" autoComplete="name" required /></div>
          <div className="fld enq-pop"><label htmlFor="f-phone"><i>02</i>Phone</label><input id="f-phone" name="phone" type="tel" autoComplete="tel" required /></div>
          <div className="fld full enq-pop">
            <span className="fld-l"><i>03</i>Project type</span>
            <div className="chips" role="radiogroup" aria-label="Project type">
              {TYPES.map((t, i) => (
                <span key={t}><input type="radio" name="type" id={`t${i}`} value={t} checked={type === t}
                  onChange={() => { setType(t); if (t === 'Other') requestAnimationFrame(() => other.current?.focus({ preventScroll: true })); }} /><label htmlFor={`t${i}`}>{t}</label></span>
              ))}
            </div>
            {type === 'Other' && (
              <input ref={other} className="type-other" name="typeOther" aria-label="Type of project" placeholder="Type of project" maxLength={80} />
            )}
          </div>
          <div className="fld full enq-pop"><label htmlFor="f-loc"><i>04</i>Plot location</label><input id="f-loc" name="location" /></div>
          <div className="fld full enq-pop"><label htmlFor="f-msg"><i>05</i>About the project</label><textarea id="f-msg" name="message" rows={2} /></div>
          {/* for bots only: people never see or reach it (the server ignores enquiries that fill it in) */}
          <div aria-hidden="true" style={{ position: 'absolute', left: -9999, width: 1, height: 1, overflow: 'hidden' }}><input name="bw_extra" tabIndex={-1} autoComplete="off" /></div>
          <div className="submit enq-pop">
            <button className="btn-pop" type="submit" aria-disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'} <svg width="22" height="10" viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M0 5h20M16 1l4 4-4 4" /></svg></button>
            <p className={`form-note${note ? ' ' + note.kind : ''}`} aria-live="polite">{note?.text}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
