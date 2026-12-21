// The hero film (Journey.tsx): one clip, scrubbed by scroll across the whole opening (title over its first frames),
// under the photo clouds. Everything is a pure function of journey.p (stages.ts).

// Client hero film (client, 2026-11-27: "BALDWA HERO VIDEO (online-video-cutter.com) (1).webm", replacing "BALDWA VIDEO (1).mp4"):
// the same film cut down to 15.8 s: the original played at double speed up to the finished resort (its 0-30.4 s), the aerials
// left out, then the desk (the model and a sketched sheet with a pencil). Re-encoded for scrubbing: 1280 px, 30 fps, a keyframe
// every 10 frames, no audio, faststart, ~4.5 Mbit/s (twice the action per second of the old film). The name "NISHIT" is
// printed on the back of the engineer's hard hat, low on the shell just above the brim, on every frame the hat is seen
// (client, 2026-12-17: hero-2.mp4, made by scripts/hero-nishit/desktop.py from the clean cut; before, hero.mp4, the name sat
// high on the crown, floated, and was missing in the cross-fade and as the man walked away). hero-3.mp4 since 2026-12-18
// (client: the name still moved on the hat as he walked): it follows the hat's tracked position frame by frame, no longer
// smoothed (`win` in desktop.py). Burned into the video, not
// overlaid on the page. poster = its first frame. screens: scroll length; fewer screens play it faster (8 since 2026-11-27, the same pace
// per scene as the previous film's 11; it was 15 at first, then 11 on 2026-11-26: "a little faster, less hero scroll").
// Phones in portrait (client, 2026-12-02) get their own film instead: srcMobile, the client's portrait cut
// ("Drone_shot_of_hotel_construction_c60e3202_1080p", 1080 x 1920, 24 fps, 7.9 s) with the generator's diamond mark (bottom
// right) blurred out, re-encoded for scrubbing (keyframe every 8 frames, no audio, faststart). Chosen once before anything
// downloads (mobileQuery), so a phone fetches only that file; the desktop film is the fallback if it fails. Same scroll
// length and cloud timing; the paper scene after it (HeroZoom) is the desktop one, unchanged. "NISHIT" on the back of the hard
// hat, like the desktop film (client, 2026-12-12): hero-mobile-3.mp4, made by scripts/hero-mobile-nishit/, encoded at a
// higher quality the same day (client: "too degraded" on phones; 15.8 MB); redone like the desktop film on 2026-12-17
// (hero-mobile-4.mp4). New names, so browsers that kept an older file for a day get this one.
export const HERO_FILM = {
  src: '/videos/hero-3.mp4', poster: '/images/hero-poster.webp', screens: 5.5, // 8 until 2026-12-09 (client: "reduce scroll time")
  srcMobile: '/videos/hero-mobile-4.mp4', mobileQuery: '(max-width: 900px) and (orientation: portrait)',
} as { src: string; poster: string; screens: number; srcMobile?: string; mobileQuery?: string };

// Cloud opening of the hero film (client, 2026-11-23: "cloud dispersal on scroll like before", i.e. like the earlier film,
// which opened fully clouded and parted as you scrolled). Photo clouds cover the first frame and part on scroll while the film
// dives through its own clouds. All in master progress p; the film's first `cloudTime` seconds (sky, clouds, the dive to the
// land) are spread over the first `film` of p so they aren't over in a flick, the rest plays on evenly.
// cloudTime 1.5 since 2026-11-27 (the cut film runs at double speed; it was 3 s in the old one).
export const HERO_CLOUDS = { part: [.02, .17], film: .2, cloudTime: 1.5 } as const;
