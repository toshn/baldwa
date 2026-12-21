// Master progress of the opening scroll journey (Journey.tsx).
//
// One number drives everything: journey.p (0 → 1 across the whole section). Journey.tsx writes it from a scrubbed
// ScrollTrigger and the film and the HTML overlays only ever read it. Every state is a pure function of p, so scrolling
// back restores it exactly. (The real-time 3D journey's stages, camera and world were deleted on 2026-12-21: unused.)

export const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (t: number) => { const x = clamp(t); return x * x * (3 - 2 * x); };
export const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a));

export const journey = { p: 0 };
