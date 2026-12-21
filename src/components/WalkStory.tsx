'use client';
// Featured projects (client, 2026-12-05; after the hero, coming up on the page the sheet turns into in TableDrop.tsx): a grid of six
// 16:9 cards (src/data/featuredCards.ts). Card 1, the Three-storey Residence, draws the house from scratch in a loop: its
// floor plan in pen on a sheet in soft window light, the sheet tilting back like a drawing on a desk, the house sketched
// standing on it from the ground up, the colour house, the photo with its sky and garden, which grows to fill the card;
// then back to a blank sheet. Card 6, the industrial plant, is drawn the same way from its own site plan and photo (client,
// 2026-12-07), starting a little later so the two don't move in step. Cards 2 and 4 play the Poolside Villa and Virtual
// Binz (PMC) films in a loop. Card 3 shows six interiors as strips, one open wide, opening in turn (after the client's
// reference recording). Card 5, Thailand Poshtel, plays its reel (scripts/poshtel-reel/make_reel.py). They run while the
// section is on screen (paused when scrolled away). Reduced motion: the pictures, still.
// Styles: walk-story.css.
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion, useNearViewport } from '@/lib/dom';
import { FEATURED_CARDS, type FeaturedCard } from '@/data/featuredCards';
import { PLAN_W, PLAN_H } from '@/data/housePlan';
import '@/styles/walk-story.css';

// the drawn cards' beats (s; client, 2026-12-05: "should be fast"): the plan drawn, the sheet tilting back, the building's
// pen lines and its shading from the ground up, the colour, the photo, the photo growing to fill the card, a hold, back to paper
const I = { plan: [.15, 1.75], tilt: [1.6, 2.4], lines: [2.1, 3.7], shade: [2.3, 3.9], color: [3.7, 4.5], photo: [4.4, 5],
  fill: [5, 5.8], out: [8, 8.6] };
const SKETCH = '/images/walk';
type Drawn = Extract<FeaturedCard, { kind: 'drawn' }>;
const DRAWN = FEATURED_CARDS.filter((c): c is Drawn => c.kind === 'drawn');
// card 3: how long a picture stays open, and the strips' move (s; client, 2026-12-07: faster, from 2.2 and .9)
const STRIP_HOLD = 1.3, STRIP_MOVE = .6;
// pen widths in the card: the plan is drawn at about a quarter of its size there, so the fine lines are thickened
const penWidth = (w: number) => (w >= 6 ? w : Math.max(3, w * 2.2));

// Pen drawing: each path draws itself (stroke-dashoffset, pathLength 1) in turn as `p` goes from 0 to 1, `span` of the
// way each; a bubble's letter fades in with its circle. Only what changed is written.
type Pen = { el: SVGPathElement; txt: SVGTextElement | null; f: number }[];
const penOf = (svg: Element | undefined): Pen =>
  svg ? [...svg.querySelectorAll('path')].map((el) => ({ el, txt: el.nextElementSibling instanceof SVGTextElement ? el.nextElementSibling : null, f: -1 })) : [];
const pen = (items: Pen, p: number, span: number) => {
  const n = items.length;
  items.forEach((it, i) => {
    const s = n > 1 ? i / (n - 1) * (1 - span) : 0;
    const f = Math.min(1, Math.max(0, (p - s) / span));
    if (f === it.f) return;
    it.f = f;
    it.el.style.strokeDashoffset = String(1 - f);
    it.el.style.visibility = f > 0 ? 'visible' : 'hidden';
    if (it.txt) it.txt.style.opacity = String(f);
  });
};

/* eslint-disable @next/next/no-img-element */
export default function WalkStory() {
  const root = useRef<HTMLElement>(null);
  const near = useNearViewport(root, '1200px'); // the drawings' pictures and the films load only when the section is close
  const [lines, setLines] = useState<Record<string, number[][]>>({}); // each drawn card's pen lines (<sketch>-lines.json)
  const drawnState = useRef<Record<string, 'loading' | 'ready' | 'failed'>>({});
  const onIntro = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (!near || prefersReducedMotion()) return;
    let alive = true;
    const img = (src: string) => { const i = new Image(); i.src = src; return i.decode(); };
    // each drawn card: its pen lines and every picture it shows, before its loop starts
    const parts = (c: Drawn) => [`${SKETCH}/${c.sketch}-shade.webp`, `${SKETCH}/${c.sketch}-cut.webp`, c.poster];
    DRAWN.forEach((c) => {
      if (drawnState.current[c.key]) return;
      drawnState.current[c.key] = 'loading';
      Promise.all([
        fetch(`${SKETCH}/${c.sketch}-lines.json`).then((r) => r.json() as Promise<{ lines: number[][] }>),
        ...parts(c).map(img),
      ]).then(([j]) => {
        if (!alive) return;
        setLines((l) => ({ ...l, [c.key]: j.lines }));
        requestAnimationFrame(() => { drawnState.current[c.key] = 'ready'; onIntro.current?.(); }); // once the lines are drawn in
      }).catch(() => { if (alive) { drawnState.current[c.key] = 'failed'; onIntro.current?.(); } });
    });
    return () => {
      alive = false;
      DRAWN.forEach((c) => { if (drawnState.current[c.key] === 'loading') delete drawnState.current[c.key]; });
    };
  }, [near]);

  useGSAP(() => {
    const sec = root.current;
    if (!sec) return;
    if (prefersReducedMotion()) { sec.classList.add('ws--still'); return; }
    const q = gsap.utils.selector(sec);
    const stacked = window.matchMedia('(max-width: 900px), (max-height: 560px)').matches;
    const films = q('video.ws-video') as HTMLVideoElement[];

    // the drawn cards (1 and 6): the building drawn from scratch, looping. The pen lines are drawn from `draw` (a pure
    // function of the timeline's time). It starts on plain paper (the veil), which clears to the blank sheet, and ends on it
    // again, so the loop is seamless.
    const at = (k: keyof typeof I) => I[k][0], len = (k: keyof typeof I) => I[k][1] - I[k][0];
    const drawn = DRAWN.map((c) => {
      const card = q(`[data-area=${c.area}]`)[0];
      const cq = gsap.utils.selector(card);
      const draw = { plan: 0, lines: 0 };
      let planPen: Pen = [], linePen: Pen = [];
      const redraw = () => {
        if (!planPen.length) planPen = penOf(cq('.wi-plan')[0]);
        if (!linePen.length) linePen = penOf(cq('.wi-lines')[0]);
        pen(planPen, draw.plan, .1);
        pen(linePen, draw.lines, .05);
      };
      const [frame, sheet, light, fill, shade, cut, photo, lineSvg, veil] =
        ['.wi-frame', '.wi-sheet', '.wi-light', '.wi-fill', '.wi-shade', '.wi-cut', '.wi-photo', '.wi-lines', '.wi-veil'].map((k) => cq(k)[0]);
      // the starting state, set at once: the timeline's fromTo starts are rendered lazily, and on the second card they were
      // sometimes not applied before its first loop (the photo showed over the sheet from the start)
      gsap.set(veil, { autoAlpha: 1 });
      gsap.set(sheet, { rotateX: 0, autoAlpha: 1 });
      gsap.set([fill, shade, cut], { '--rev': 0 });
      gsap.set(lineSvg, { autoAlpha: 1 });
      gsap.set(photo, { autoAlpha: 0 });
      gsap.set(frame, { scale: 1 });
      const tl = gsap.timeline({ paused: true, repeat: -1, defaults: { lazy: false } });
      tl.fromTo(veil, { autoAlpha: 1 }, { autoAlpha: 0, duration: .35, ease: 'power1.out' }, 0)
        .fromTo(draw, { plan: 0 }, { plan: 1, duration: len('plan'), ease: 'none', onUpdate: redraw }, at('plan'))
        .fromTo(light, { backgroundPosition: '0px 0px' }, { backgroundPosition: '-90px 0px', duration: I.out[1], ease: 'none' }, 0)
        .fromTo(sheet, { rotateX: 0, autoAlpha: 1 }, { rotateX: 62, duration: len('tilt'), ease: 'power2.inOut' }, at('tilt'))
        .fromTo(draw, { lines: 0 }, { lines: 1, duration: len('lines'), ease: 'power1.inOut', onUpdate: redraw }, at('lines'))
        .fromTo([fill, shade], { '--rev': 0 }, { '--rev': 1, duration: len('shade'), ease: 'none' }, at('shade'))
        .fromTo(cut, { '--rev': 0 }, { '--rev': 1, duration: len('color'), ease: 'power1.inOut' }, at('color'))
        .fromTo(lineSvg, { autoAlpha: 1 }, { autoAlpha: 0, duration: .4 }, I.color[1] - .2)
        .fromTo(photo, { autoAlpha: 0 }, { autoAlpha: 1, duration: len('photo'), ease: 'power1.inOut' }, at('photo'))
        .to(sheet, { autoAlpha: 0, duration: len('photo') * .8 }, at('photo'))
        // the 4:3 photo grows to fill the 16:9 card (the frame is the card's height, three quarters of its width)
        .fromTo(frame, { scale: 1 }, { scale: 4 / 3, duration: len('fill'), ease: 'power2.inOut' }, at('fill'))
        .to(veil, { autoAlpha: 1, duration: len('out'), ease: 'power1.inOut' }, at('out'));
      redraw();
      return { key: c.key, card, tl, redraw };
    });

    // card 3: the interiors as strips, one open wide. Every panel's flex-grow is tweened together towards 1 for the one
    // opening and 0 for the rest, so they always add up to 1 and the strips stay in place. The next opens every HOLD
    // seconds, always by itself (client, 2026-12-05: "automatically running"; the pointer doesn't stop or steer it).
    const strips = q('.ws-strip');
    let open = 0;
    const openStrip = (i: number) => {
      open = i;
      strips.forEach((el, k) => gsap.to(el, { flexGrow: k === i ? 1 : 0, duration: STRIP_MOVE, ease: 'power3.inOut', overwrite: true }));
    };
    const turn = gsap.delayedCall(STRIP_HOLD, function next() { openStrip((open + 1) % strips.length); turn.restart(true); }).pause();
    const stripsOn = () => { if (strips.length && turn.paused()) turn.restart(true); };

    // everything (films, strips, drawings) starts together, at once, as soon as half the board is on screen (client,
    // 2026-12-07: "when the half is visible ... all start, no time delay"; it scrolls up
    // after TableDrop.tsx), and pauses when less than half is.
    // Stacked layout: the board can be taller than the screen, so there it runs while the section is on screen.
    let on = false;
    const go = () => {
      if (!on) return;
      films.forEach((v) => v.play().catch(() => { }));
      stripsOn();
      drawn.forEach((d) => {
        const state = drawnState.current[d.key];
        if (state === 'failed') d.card.classList.add('is-still'); // the photo, still
        else if (state === 'ready') d.tl.play(); // otherwise onIntro calls back once its pictures are in
      });
    };
    const stop = () => { drawn.forEach((d) => d.tl.pause()); turn.pause(); films.forEach((v) => v.pause()); };
    // films keep running (client, 2026-12-07: card 4 "stuck sometimes"): while the board is on screen, a film that is paused,
    // or whose time hasn't moved for a second and a half though it should be playing, is started again (Chrome can sit in
    // 'waiting' with the data already buffered after a slow patch; re-setting the time and playing wakes it)
    const lastT = new Map<HTMLVideoElement, [number, number]>();
    const keepAlive = window.setInterval(() => {
      if (!on || document.hidden) return;
      const now = performance.now();
      films.forEach((v) => {
        if (!v.currentSrc) return;
        if (v.paused) { v.play().catch(() => { }); return; }
        const [t, since] = lastT.get(v) ?? [-1, now];
        if (v.currentTime !== t) { lastT.set(v, [v.currentTime, now]); return; }
        if (now - since > 1500) { v.currentTime = v.currentTime + .001; v.play().catch(() => { }); lastT.set(v, [v.currentTime, now]); }
      });
    }, 500);
    const toggle = (now: boolean) => { if (now === on) return; on = now; if (on) go(); else stop(); };
    onIntro.current = go;
    let st: ScrollTrigger | null = null, io: IntersectionObserver | null = null;
    if (stacked) st = ScrollTrigger.create({ trigger: sec, start: 'top 80%', end: 'bottom 20%', onToggle: (self) => toggle(self.isActive) });
    else {
      io = new IntersectionObserver(([e]) => toggle(e.intersectionRatio >= .5), { threshold: [0, .5, 1] });
      io.observe(q('.ws-board')[0]);
    }
    if (location.search.includes('debug')) (window as unknown as { __walk?: unknown }).__walk = { tl: drawn[0]?.tl, redraw: drawn[0]?.redraw, drawn }; // dev: seek the drawings
    return () => {
      window.clearInterval(keepAlive); st?.kill(); io?.disconnect(); drawn.forEach((d) => d.tl.kill()); turn.kill(); films.forEach((v) => v.pause()); onIntro.current = null;
    };
  }, { scope: root });

  // A very little gap before the Interactive layout (client, 2026-12-16): the board is centred in a one-screen stage, which
  // left 80-100 px of empty page under "View all projects" before the next section. The section after it is pulled up by
  // that space less TAIL (--ws-pull on the parent, .ws + .plan in walk-story.css), measured before every refresh so the triggers below
  // see the new layout.
  useEffect(() => {
    const sec = root.current;
    const next = sec?.nextElementSibling as HTMLElement | null;
    if (!sec || !next?.matches('.plan')) return;
    const TAIL = 24; // px left between the link and the next section
    const measure = () => {
      const stage = sec.querySelector<HTMLElement>('.ws-stage'), foot = sec.querySelector<HTMLElement>('.ws-foot');
      if (!stage || !foot) return;
      const used = foot.getBoundingClientRect().bottom - stage.getBoundingClientRect().top;
      sec.parentElement?.style.setProperty('--ws-pull', `${Math.max(0, Math.round(stage.offsetHeight - used - TAIL))}px`);
    };
    measure();
    ScrollTrigger.addEventListener('refreshInit', measure);
    ScrollTrigger.refresh();
    return () => { ScrollTrigger.removeEventListener('refreshInit', measure); sec.parentElement?.style.removeProperty('--ws-pull'); };
  }, []);

  // Coming in from the right (client, 2026-12-15): after the services notebook on the hero's paper, the label, the board and
  // its link slide in from the right while the section rises, scrubbed by the scroll (the label a little ahead of the board).
  // The stage clips them (overflow hidden), so nothing widens the page.
  useGSAP(() => {
    const sec = root.current;
    if (!sec || prefersReducedMotion() || !sec.previousElementSibling?.matches('.philo--paper')) return;
    const q = gsap.utils.selector(sec);
    const st = { trigger: sec, start: 'top bottom', end: 'top 15%', scrub: .4, invalidateOnRefresh: true };
    gsap.fromTo(q('.ws-label'), { x: () => window.innerWidth }, { x: 0, ease: 'power2.out', scrollTrigger: { ...st, end: 'top 35%' } });
    gsap.fromTo(q('.ws-board, .ws-foot'), { x: () => window.innerWidth }, { x: 0, ease: 'power2.out', scrollTrigger: st });
  }, { scope: root });

  return (
    <section id="featured" className="ws" ref={root} aria-labelledby="ws-title">
      <div className="ws-stage">
        <h2 id="ws-title" className="eyebrow sec-label ws-label">Featured projects</h2>
        <div className="ws-board">
          <div className="ws-cards">
            {FEATURED_CARDS.map((c) => {
              const name = <span className="ws-name">{c.name}</span>;
              if (c.kind === 'strips') {
                return (
                  <Link key={c.key} href="/projects" className="ws-card ws-strips" data-area={c.area} aria-label={`${c.name}: see all projects`}>
                    {c.images.map((im, i) => (
                      <span key={im.src} className="ws-strip" style={{ flexGrow: i === 0 ? 1 : 0 }}>
                        <img src={near ? im.src : undefined} alt={im.alt} decoding="async" />
                      </span>
                    ))}
                    {name}
                  </Link>
                );
              }
              return (
                <Link key={c.key} href="/projects" className={`ws-card ws-${c.kind}`} data-area={c.area} aria-label={`${c.name}: see all projects`}>
                  <img className="ws-poster" src={c.poster} alt={c.alt} loading="lazy" decoding="async" />
                  {c.kind === 'film' && (
                    <video className="ws-video" src={near ? c.src : undefined} poster={near ? c.poster : undefined} muted loop playsInline preload="auto" tabIndex={-1} aria-hidden="true"
                      style={c.hideTop ? { transform: `scale(${1 / (1 - c.hideTop)})`, transformOrigin: '50% 100%' } : undefined} />
                  )}
                  {c.kind === 'drawn' && (
                    // the building drawn from scratch: one 4:3 frame the shape of the photo, the card's height, centred; in it
                    // the sheet (the plan) tilting back about the building's foot, the building on it, then the photo
                    <div className="ws-intro" aria-hidden="true">
                      <div className="wi-frame">
                        <div className="wi-sheet">
                          <svg className="wi-plan" viewBox={`0 0 ${PLAN_W} ${PLAN_H}`}>
                            {c.plan.map((it, i) => (
                              <g key={i}>
                                <path d={it.d} pathLength={1} strokeWidth={penWidth(it.w)} strokeOpacity={it.o ?? 1} />
                                {it.label && <text x={it.label.x} y={it.label.y}>{it.label.t}</text>}
                              </g>
                            ))}
                          </svg>
                          <span className="wi-light" />
                        </div>
                        <div className="wi-house">
                          <img className="wi-fill" src={near ? `${SKETCH}/${c.sketch}-cut.webp` : undefined} alt="" />
                          <img className="wi-shade" src={near ? `${SKETCH}/${c.sketch}-shade.webp` : undefined} alt="" />
                          <svg className="wi-lines" viewBox={`0 0 ${PLAN_W} ${PLAN_H}`}>
                            {(lines[c.key] ?? []).map(([x1, y1, x2, y2], i) => <path key={i} d={`M${x1} ${y1}L${x2} ${y2}`} pathLength={1} />)}
                          </svg>
                          <img className="wi-cut" src={near ? `${SKETCH}/${c.sketch}-cut.webp` : undefined} alt="" />
                        </div>
                        <img className="wi-photo" src={near ? c.poster : undefined} alt="" />
                      </div>
                      <span className="wi-veil" />
                    </div>
                  )}
                  {name}
                </Link>
              );
            })}
          </div>
        </div>
        <div className="ws-foot">
          <Link href="/projects" className="ws-more">View all projects</Link>
        </div>
      </div>
    </section>
  );
}
