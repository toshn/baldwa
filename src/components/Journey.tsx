'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { gsap, useGSAP } from '@/lib/gsap';
import { prefersReducedMotion } from '@/lib/dom';
import { journey, lerp, range, smooth } from '@/lib/journey/stages';
import { BRAND, HOME } from '@/data/site';
import { HERO_CLOUDS, HERO_FILM } from '@/lib/journey/film';
import { scrubber } from '@/lib/videoScrub';

// Opening scroll journey: the client's hero film, scrubbed by scroll under the photo clouds (lib/journey/film.ts). A tall
// section with a sticky stage; one scrubbed ScrollTrigger writes the master progress (journey.p) and everything else
// follows from that number. Reduced motion: one screen, the film's first frame, no scroll effects.
// (The real-time 3D journey, its no-WebGL 2D version and the earlier two-clip film were deleted on 2026-12-21: unused.)

const IMG = '/images/journey';

// Photo clouds of the hero: cloud banks (cloud-bank.webp, cut out of the client's cloud-on-black
// image) in front of a dense cloud deck. They drift in when the intro curtain lifts and part on scroll.
// x / y: centre, in % of the stage. w: width, in units of max(1vw, 1.6vh), so portrait screens
// stay covered. to: where it travels while parting (xPercent / yPercent of its own size) and
// how much it grows, as if the camera flies through. at: stagger inside the parting (0 → 1).
const PUFFS = [
  { x: 50, y: 18, w: 150, flip: false, to: [0, -60, 1.6],  at: [.05, .8] },  // high bank
  { x: 8,  y: 62, w: 125, flip: true,  to: [-80, 10, 1.7], at: [.12, .9] },  // left
  { x: 94, y: 58, w: 125, flip: false, to: [80, 5, 1.7],   at: [.1, .88] },  // right
  { x: 50, y: 88, w: 175, flip: false, to: [0, 50, 2.4],   at: [0, .7] },    // front, right under the camera
] as const;

export default function Journey() {
  const root = useRef<HTMLElement>(null);
  const clipA = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<'film' | 'still' | null>(null);
  const [filmSrc, setFilmSrc] = useState(HERO_FILM.src); // the phone film on phones in portrait (film.ts)
  const live = mode === 'film';

  useEffect(() => {
    if (prefersReducedMotion()) { setMode('still'); return; }
    if (HERO_FILM.srcMobile && HERO_FILM.mobileQuery && window.matchMedia(HERO_FILM.mobileQuery).matches) setFilmSrc(HERO_FILM.srcMobile);
    setMode('film');
  }, []);

  useGSAP(() => {
    if (!live || !root.current) return;
    const $ = gsap.utils.selector(root);
    const puffs = $('.sky-puff'), deck = $('.sky-deck'), sky = $('.journey-sky');

    // Ambient life, separate from scroll: each bank floats slowly (inner image) and the banks
    // drift in (middle wrapper) as the intro curtain lifts. Neither touches the scroll-driven outer element.
    const floats = $('.sky-puff img').map((img, i) => {
      gsap.set(img, { scaleX: PUFFS[i].flip ? -1 : 1 });
      return gsap.to(img, { x: i % 2 ? -26 : 26, y: i % 2 ? 8 : -8, duration: 7 + i * 1.3, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    });
    const enter = gsap.timeline({ paused: true });
    enter.from($('.film-title-in'), { opacity: 0, y: 34, duration: 1.4, ease: 'expo.out', stagger: .12 }, .5);
    enter.from($('.sky-in'), { opacity: 0, scale: 1.12, y: 50, duration: 2, ease: 'power3.out', stagger: { each: .12, from: 'end' } }, 0);
    // Keep the 20 MB film from competing with the poster, fonts and intro. The logo animation gives
    // us a natural preload window; section/hash arrivals skip the intro and start it immediately.
    // On slow connections the photo clouds (the first thing on screen) are fetched first and the film after them, at most
    // 4 s later (performance, 2026-12-03); the film itself is unchanged.
    const startA = () => {
      const v = clipA.current;
      if (v && v.preload !== 'auto') { v.preload = 'auto'; v.load(); }
    };
    let waitClouds = 0;
    const loadA = () => {
      const imgs = Array.from(root.current?.querySelectorAll<HTMLImageElement>('.sky-deck, .sky-in img') ?? []).filter((im) => !im.complete);
      if (!imgs.length) { startA(); return; }
      let left = imgs.length;
      const one = () => { if (--left <= 0) { clearTimeout(waitClouds); startA(); } };
      imgs.forEach((im) => { im.addEventListener('load', one, { once: true }); im.addEventListener('error', one, { once: true }); });
      waitClouds = window.setTimeout(startA, 4000);
    };
    const html = document.documentElement;
    let mo: MutationObserver | null = null;
    if (html.classList.contains('intro-on')) {
      mo = new MutationObserver(() => {
        if (html.classList.contains('intro-on')) return;
        mo?.disconnect(); mo = null; loadA(); enter.play();
      });
      mo.observe(html, { attributes: true, attributeFilter: ['class'] });
    } else { loadA(); enter.progress(1); }

    // the film, scrubbed
    const a = clipA.current ? scrubber(clipA.current) : null;
    const onMeta = () => apply();
    clipA.current?.addEventListener('loadedmetadata', onMeta);
    // iOS only paints a seeked frame after the video has played once: do that on the first touch
    const unlock = () => { const v = clipA.current; v?.play().then(() => v.pause()).catch(() => {}); };
    window.addEventListener('touchstart', unlock, { once: true, passive: true });

    const setPuffs = (open: number, near: number) => PUFFS.forEach((c, i) => {
      const t = smooth(range(open, c.at[0], c.at[1]));
      gsap.set(puffs[i], {
        xPercent: -50 + c.to[0] * t, yPercent: -50 + c.to[1] * t,
        scale: (1 + .08 * near) * lerp(1, c.to[2], t), opacity: 1 - range(t, .35, .9),
      });
    });

    // Everything on the HTML side, as a function of the master progress.
    // (The logo is not part of it: the preloader in Intro.tsx puts it in the header.)
    const apply = () => {
      const p = journey.p;
      // one film across the whole opening; the title leaves over the first stretch of scroll
      const title = 1 - smooth(range(p, 0, .14));
      gsap.set($('.journey-cue'), { opacity: title });
      gsap.set($('.film-title'), { autoAlpha: title, y: -40 * (1 - title) });
      gsap.set($('.film-scrim'), { autoAlpha: .35 + .65 * title });
      // the photo clouds over the first frame part as you scroll, while the film dives through its own clouds
      const open = range(p, HERO_CLOUDS.part[0], HERO_CLOUDS.part[1]);
      setPuffs(open, 0);
      gsap.set(deck, { scale: 1 + .12 * smooth(open), opacity: 1 - smooth(range(open, .1, .7)) });
      gsap.set(sky, { autoAlpha: open >= 1 ? 0 : 1 });
      // film time: its cloud opening is spread over the first stretch of scroll, the rest plays on evenly
      const d = clipA.current?.duration ?? 0;
      if (Number.isFinite(d) && d > 0) {
        const { film: fp, cloudTime: ct } = HERO_CLOUDS;
        const t = p < fp ? (p / fp) * ct : ct + ((p - fp) / (1 - fp)) * (d - ct);
        a?.set(Math.min(t, .998 * d));
      } else a?.set(0);
    };

    journey.p = 0;
    if (process.env.NODE_ENV !== 'production') (window as unknown as { __journey?: typeof journey }).__journey = journey; // for scroll tests
    gsap.to(journey, {
      p: 1, ease: 'none', onUpdate: apply,
      // Finish the film before the final screen, which holds it behind the incoming projects.
      scrollTrigger: { trigger: root.current, start: 'top top', end: () => `bottom bottom+=${root.current?.querySelector<HTMLElement>('.journey-stage')?.offsetHeight ?? 0}`, scrub: .6, invalidateOnRefresh: true, onRefresh: apply },
    });
    apply();

    return () => {
      mo?.disconnect(); clearTimeout(waitClouds);
      a?.destroy();
      clipA.current?.removeEventListener('loadedmetadata', onMeta);
      window.removeEventListener('touchstart', unlock);
      floats.forEach((f) => f.kill()); enter.kill();
      journey.p = 0;
    };
  }, { scope: root, dependencies: [mode] });

  return (
    <section
      id="home" ref={root} aria-label="From vision to reality"
      className={`journey${live ? ' journey--live journey--film' : ''}`}
      style={{ '--journey-screens': HERO_FILM.screens } as CSSProperties}
    >
      <div className="journey-stage">
        {mode === 'film' && (
          <video className="film-clip" ref={clipA} src={filmSrc} poster={HERO_FILM.poster} muted playsInline preload="none" role="img"
            onError={() => { if (filmSrc !== HERO_FILM.src) setFilmSrc(HERO_FILM.src); }}
            aria-label="Clouds part and the camera dives to a plot on a lake shore; construction rises, the finished building appears, and its model sits on a desk" />
        )}
        {/* eslint-disable @next/next/no-img-element */}
        {mode === 'still' && <img className="journey-still" src={HERO_FILM.poster} alt="Sunlit clouds parting over a lake and hills at dawn" />}
        {live && (
          <div className="journey-sky film-sky" aria-hidden="true">
            <img className="sky-deck" src={`${IMG}/cloud-deck.webp`} alt="" fetchPriority="high" />
            {PUFFS.map((c, i) => (
              <div className="sky-puff" key={i} style={{ left: `${c.x}%`, top: `${c.y}%`, '--w': c.w } as CSSProperties}>
                <div className="sky-in"><img src={`${IMG}/cloud-bank.webp`} alt="" fetchPriority="high" /></div>
              </div>
            ))}
          </div>
        )}
        {/* eslint-enable @next/next/no-img-element */}
        {mode === 'film' && <>
          <div className="film-scrim" aria-hidden="true" />
          {/* hero title (the page's H1 from the SEO brief): large type on the left, small spaced line under it */}
          <div className="film-title">
            <h1 className="film-title-in">{HOME.h1}</h1>
            <p className="film-title-in">{BRAND.name} · Architecture · BIM engineering · PMC</p>
          </div>
        </>}
        <p className="journey-cue" aria-hidden="true">Scroll to begin</p>
      </div>
    </section>
  );
}
