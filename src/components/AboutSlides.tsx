'use client';
import { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/dom';
import { jumpTo } from '@/lib/smooth';
import { ABOUT, BRAND, HOME } from '@/data/site';

// About page (client, 2026-11-27, after "Recording 2026-11-27 165937.mp4", "exactly like this"): five full-screen slides on the
// almond page like the other pages (client, 2026-12-02; dark navy before): About Us, The Journey, Our Reach, Our Services,
// Our Approach (in place of Awards; swapped with The Journey, client 2026-12-02). The Our Services slide (a table of the
// services against the three groups) was taken out on request (client, 2026-12-08), so there are four.
// Each slide: a spaced capital title, a grey line under it, a thin rule whose bright part grows with the slide number, then
// its content; the dots and the "01 / 04" counter sit at the foot. The brief's About text: body[0] on the first slide,
// body[1] and body[2] on Our Approach.
// Paging (client, 2026-12-02: "on one scroll the next slide appears", it must stay still between slides): the section is
// pinned (CSS sticky) and one scroll gesture (a wheel turn or a trackpad swipe with all its inertia, a touch swipe, an arrow
// or Page key) moves exactly one slide; the rest of that gesture is swallowed, so a fast scroll never skips or rocks. The
// slide itself is a tween on the track, not scrubbed by the scroll; the scroll position is set to match it, so the
// scrollbar and the dots agree and the page carries on past the first and last slides. Narrow or short screens and reduced
// motion: the slides stacked one under another. A slide's content rises in when it lands.
// Styles: about-slides.css. Placeholders in square brackets (figures) wait for the client.

const N = 4;
// Each slide's heading, in slide order. On wide screens one fixed heading shows them (title and line crossfade, the rule
// under them fills from 0 on the first slide to full on the last, client 2026-12-02); the slides' own headings keep their
// place (and the H1 for search engines and screen readers) but are invisible.
const HEADS: { title: string; desc?: string }[] = [
  { title: ABOUT.nav, desc: ABOUT.h1 },
  { title: 'The Journey', desc: BRAND.summary },
  { title: 'Our Reach', desc: ABOUT.reachText },
  { title: ABOUT.approach.title },
];
const pad = (n: number) => String(n).padStart(2, '0');

/* eslint-disable @next/next/no-img-element */
function Head({ i, title, desc, h1 = false }: { i: number; title: string; desc?: string; h1?: boolean }) {
  return (
    <header className="ab2-head">
      <p className="ab2-title">{title}</p>
      {desc && (h1 ? <h1 className="ab2-desc">{desc}</h1> : <p className="ab2-desc">{desc}</p>)}
      <div className="ab2-bar" style={{ ['--p' as string]: `${((i + 1) / N) * 100}%` }} aria-hidden="true" />
    </header>
  );
}

const Pin = () => (
  <svg className="ab2-pin-ico" viewBox="0 0 24 32" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M12 30s9-10.2 9-17A9 9 0 0 0 3 13c0 6.8 9 17 9 17z" /><circle cx="12" cy="12.5" r="3.2" />
  </svg>
);

export default function AboutSlides() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const pager = useRef<((k: number) => void) | null>(null);
  const [active, setActive] = useState(0);
  const f = ABOUT.founder;
  const [q1, q2] = f.quote;

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 901px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)', () => {
      const sec = root.current!, tr = track.current!;
      sec.classList.add('ab2--live');
      const slides = gsap.utils.toArray<HTMLElement>('.ab2-slide', tr);
      // the fixed heading: its height is given to every slide's (invisible) heading, so the content always starts under it
      const fhead = sec.querySelector<HTMLElement>('.ab2-fhead')!, heads = gsap.utils.toArray<HTMLElement>('.ab2-fh-item', fhead);
      const fill = fhead.querySelector('.ab2-fh-bar i');
      // (without its top padding: the slides have the same padding above their heading)
      const fit = () => sec.style.setProperty('--ab2-head-h', `${fhead.offsetHeight - parseFloat(getComputedStyle(fhead).paddingTop)}px`);
      const fro = new ResizeObserver(fit);
      fro.observe(fhead);
      fit();
      const MOVE = .85;  // seconds per slide
      const GAP = 160;   // ms of quiet that ends a scroll gesture (trackpad inertia keeps a swipe going until it stops)
      let i = 0, busyUntil = 0, lastWheel = 0, released = false, driving = false;

      const trig = ScrollTrigger.create({
        trigger: sec, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true,
        // arriving from below (scrolling back up from the footer): stop exactly on the last slide
        // (not when the jump is our own: the last slide sits exactly on the trigger's end, so leaving it reads as re-entering)
        onEnterBack: () => { if (driving) return; jumpTo(trig.end); show(N - 1, false); busyUntil = performance.now() + 300; },
        // the scroll moved some other way (scrollbar, Home / End, a link): follow it to the nearest slide
        onUpdate: (self) => {
          if (!self.isActive || performance.now() < busyUntil) return;
          const k = Math.round(self.progress * (N - 1));
          if (k !== i) show(k, true, false);
        },
      });
      const slideY = (k: number) => trig.start + ((trig.end - trig.start) * k) / (N - 1);
      const inZone = () => scrollY >= trig.start - 2 && scrollY <= trig.end + 2;

      // show slide k: the track slides there, the scroll position is set to match (invisible while pinned)
      function show(k: number, animate = true, setScroll = true) {
        k = Math.max(0, Math.min(N - 1, k));
        const changed = k !== i;
        i = k;
        setActive(k);
        if (setScroll) { driving = true; jumpTo(slideY(k)); driving = false; }
        gsap.to(tr, { xPercent: (-100 * k) / N, duration: animate ? MOVE : 0, ease: 'power3.inOut', overwrite: true });
        // the heading stays put: the old title fades out, the new one fades in; the rule fills one step further
        heads.forEach((h, j) => gsap.to(h, j === k
          ? { autoAlpha: 1, duration: animate ? .5 : 0, delay: animate ? .25 : 0, ease: 'power2.out', overwrite: true }
          : { autoAlpha: 0, duration: animate ? .3 : 0, ease: 'power2.in', overwrite: true }));
        gsap.to(fill, { scaleX: k / (N - 1), duration: animate ? MOVE : 0, ease: 'power3.inOut', overwrite: true });
        if (animate) busyUntil = performance.now() + MOVE * 1000;
        if (changed || !animate) gsap.fromTo(slides[k].querySelectorAll('.ab2-rise'), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .9, delay: animate ? MOVE * .45 : 0, ease: 'power3.out', stagger: .07, overwrite: true });
      }
      pager.current = (k) => { if (inZone()) show(k); };
      const atEdge = (dir: number) => (dir < 0 && i === 0) || (dir > 0 && i === N - 1);

      // Wheel / trackpad: the first event of a gesture moves one slide, the rest of the gesture is swallowed. Past the
      // first or last slide a new gesture is let through to the page (and stays let through until it ends).
      const onWheel = (e: WheelEvent) => {
        const now = performance.now(), gap = now - lastWheel;
        lastWheel = now;
        if (gap > GAP) released = false;
        if (released || !inZone() || e.ctrlKey) return;
        const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : 0, dir = Math.sign(d);
        const fresh = gap > GAP && now >= busyUntil;
        if (fresh && dir && atEdge(dir)) { released = true; return; }
        e.preventDefault(); e.stopImmediatePropagation(); // Lenis never sees it
        if (fresh && dir) show(i + dir);
      };

      // Touch: one swipe, one slide
      let ty = 0, tx = 0, swipe: 'idle' | 'page' | 'done' = 'idle';
      const onTouchStart = (e: TouchEvent) => { ty = e.touches[0].clientY; tx = e.touches[0].clientX; swipe = 'idle'; };
      const onTouchMove = (e: TouchEvent) => {
        if (swipe === 'page' || !inZone()) return;
        const dy = ty - e.touches[0].clientY, dx = tx - e.touches[0].clientX, dir = Math.sign(dy);
        if (swipe === 'idle' && Math.abs(dy) > 4 && Math.abs(dy) > Math.abs(dx) && atEdge(dir) && performance.now() >= busyUntil) { swipe = 'page'; return; }
        if (e.cancelable) e.preventDefault();
        if (swipe === 'idle' && Math.abs(dy) > 40 && performance.now() >= busyUntil) { swipe = 'done'; show(i + dir); }
      };

      // Keys: arrows, Page Up / Down and space move one slide
      const onKey = (e: KeyboardEvent) => {
        if (!inZone() || e.metaKey || e.ctrlKey || e.altKey) return;
        if ((e.target as HTMLElement | null)?.closest('input, textarea, select, button, a, [contenteditable]') && e.key === ' ') return;
        const dir = e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey) ? 1
          : e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey) ? -1 : 0;
        if (!dir || atEdge(dir)) return;
        e.preventDefault();
        if (performance.now() >= busyUntil) show(i + dir);
      };

      window.addEventListener('wheel', onWheel, { capture: true, passive: false });
      window.addEventListener('touchstart', onTouchStart, { passive: true });
      window.addEventListener('touchmove', onTouchMove, { passive: false });
      window.addEventListener('keydown', onKey);
      i = Math.round(trig.progress * (N - 1));
      show(i, false, false);
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return () => {
        window.removeEventListener('wheel', onWheel, { capture: true });
        window.removeEventListener('touchstart', onTouchStart);
        window.removeEventListener('touchmove', onTouchMove);
        window.removeEventListener('keydown', onKey);
        trig.kill(); pager.current = null; fro.disconnect(); sec.style.removeProperty('--ab2-head-h');
        gsap.set([...heads, fill], { clearProps: 'all' });
        sec.classList.remove('ab2--live'); gsap.set(tr, { clearProps: 'all' }); gsap.set('.ab2-rise', { clearProps: 'all' });
      };
    });
    return () => mm.revert();
  }, { scope: root });

  // Dots: go to that slide (stacked layout: scroll to it)
  const go = (i: number) => {
    if (pager.current) { pager.current(i); return; }
    document.getElementById(`ab2-s${i}`)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <section className="ab2" ref={root} aria-label={ABOUT.nav}>
      <div className="ab2-pin">
        <div className="ab2-track" ref={track}>

          {/* 1. About us (client, 2026-12-18; order 2026-12-19): the year founded and the founder's quote, his bio (in place of
              the brief's About paragraph, body[0]), then the figures with his name and role at their right, and his portrait. */}
          <div className="ab2-slide ab2-s-about" id="ab2-s0">
            <div className="ab2-in">
              <Head i={0} {...HEADS[0]} h1 />
              <div className="ab2-body">
                <div className="ab2-about-copy">
                  <div className="ab2-about-top ab2-rise">
                    <p className="ab2-est">{ABOUT.established}</p>
                    <p className="ab2-quote"><span className="ab2-qmark" aria-hidden="true" /><span>{q1}</span>{' '}<strong>{q2}</strong></p>
                  </div>
                  <div className="ab2-lede ab2-bio-text ab2-rise">{f.bio.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}</div>
                  <dl className="ab2-stats ab2-rise">
                    {ABOUT.stats.map((s, k) => (
                      <div key={k} className="ab2-stat">
                        <dt className="ab2-num">{s.value}<sup>{s.sup}</sup></dt>
                        <dd>{s.label[0]}<br />{s.label[1]}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="ab2-bio-head ab2-rise">
                    <strong className="ab2-bio-name">{f.name}</strong>
                    <span className="ab2-bio-role">{f.role} <i aria-hidden="true">|</i> {f.degree}</span>
                  </p>
                </div>
                <figure className="ab2-founder ab2-rise">
                  <img src={f.image.src} alt={f.image.alt} width={f.image.width} height={f.image.height} fetchPriority="high" />
                </figure>
              </div>
            </div>
          </div>

          {/* 2. The journey: the studio introduction and two team photos, in black and white */}
          <div className="ab2-slide ab2-s-journey" id="ab2-s1">
            <div className="ab2-in">
              <Head i={1} {...HEADS[1]} />
              <div className="ab2-body">
                {/* the brief's studio introduction (HOME.intro, client 2026-12-02; it repeated Our Approach's paragraphs before) */}
                <div className="ab2-journey-copy ab2-rise">
                  <p>{HOME.intro[0]}</p>
                  <p>{HOME.intro[1]}</p>
                </div>
                <div className="ab2-collage ab2-rise">
                  {ABOUT.journey.map((im) => <span key={im.src}><img src={im.src} alt={im.alt} loading="lazy" decoding="async" style={{ objectPosition: im.focus }} /></span>)}
                </div>
              </div>
            </div>
          </div>

          {/* 3. Our reach: from the studio in Udaipur, across Rajasthan and nationwide (brief, FAQ) */}
          <div className="ab2-slide ab2-s-reach" id="ab2-s2">
            <div className="ab2-in">
              <Head i={2} {...HEADS[2]} />
              <div className="ab2-body">
                <ol className="ab2-reach ab2-rise">
                  {ABOUT.reach.map((r) => (
                    <li key={r.place}><Pin /><span className="ab2-reach-l">{r.label}</span><span className="ab2-reach-p">{r.place}</span></li>
                  ))}
                </ol>
              </div>
            </div>
          </div>

          {/* 5. Our approach (client, 2026-12-02, in place of Awards): the second half of the About text and two site photos
              (the founder's name and role under the second were taken off on request, client 2026-12-21) */}
          <div className="ab2-slide ab2-s-approach" id="ab2-s3">
            <div className="ab2-in">
              <Head i={3} {...HEADS[3]} />
              <div className="ab2-body">
                <div className="ab2-approach-copy ab2-rise">
                  <p>{ABOUT.body[1]}</p>
                  <p>{ABOUT.body[2]}</p>
                </div>
                <div className="ab2-photos ab2-rise">
                  {ABOUT.approach.photos.map((ph) => (
                    <figure key={ph.src}>
                      <span><img src={ph.src} alt={ph.alt} width={ph.width} height={ph.height} decoding="async" /></span>
                    </figure>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* the fixed heading (wide screens): stays still while the slides change under it */}
        <div className="ab2-fhead" aria-hidden="true">
          <div className="ab2-fh-stack">
            {HEADS.map((h, k) => (
              <div className="ab2-fh-item" key={k}>
                <p className="ab2-title">{h.title}</p>
                {h.desc && <p className="ab2-desc">{h.desc}</p>}
              </div>
            ))}
          </div>
          <div className="ab2-bar ab2-fh-bar"><i /></div>
        </div>

        <div className="ab2-foot" aria-hidden="true">
          <span className="ab2-dots">
            {Array.from({ length: N }, (_, i) => (
              <button type="button" key={i} tabIndex={-1} className={i === active ? 'is-on' : undefined} onClick={() => go(i)} />
            ))}
          </span>
          <span className="ab2-count">{pad(active + 1)} / {pad(N)}</span>
        </div>
      </div>
    </section>
  );
}
