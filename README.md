# Stanley & Marie — Remotion Recreation

Recreation of the 30–60s AI-ops/quality product teaser (1280×720, 25fps, 912 frames / 36.48s)
built with Remotion + React + TypeScript.

## IMPORTANT — status of this build

This was written directly against the actual reference video (frame-by-frame inspection via
ffmpeg), but **it has never been rendered or visually verified**, because the sandbox this was
built in has no network access and can't `npm install` Remotion or download a headless Chrome
binary. Treat this as a strong first draft that needs one render-and-compare pass against the
reference video before it's final. See "Known rough edges" below for where to look first.

## Setup

```bash
npm install
```

This pulls Remotion 4.0.507, React 18.3.1, and `@remotion/google-fonts` (version-pinned to match
Remotion — a mismatch here silently breaks font loading).

## Preview in Remotion Studio

```bash
npx remotion studio src/index.ts
```

Composition id is `StanleyMarie`.

## Render the final video

```bash
npx remotion render src/index.ts StanleyMarie out/stanley-marie-final.mp4
```

If Remotion's Chrome download is blocked by your network/firewall, you can point at any existing
Chrome/Chromium or a cached Puppeteer `chrome-headless-shell` binary instead:

```bash
npx remotion render src/index.ts StanleyMarie out/stanley-marie-final.mp4 \
  --browser-executable="/path/to/chrome-headless-shell"
```

## Project structure

```
src/
  template.tsx              Main composition — assembles the full timeline
  palette.ts                COLORS / FONTS / EASE / VIDEO / TIMELINE constants
  fonts.ts                  Loads Poppins / Inter / Archivo Narrow via @remotion/google-fonts
  icons.tsx                 Hand-drawn line icons (flask, people, inventory, chart+search,
                             clipboard, warning) — dark-navy stroke on white badge
  data/personas.ts          Stanley & Marie content (name, subtitle, narrative, 3 feature nodes)
  components/
    Background.tsx          Orange + blue-grey glow blobs, slow drift, vignette
    TypewriterText.tsx      Shared letter-by-letter reveal (used for intro words + wordmarks)
    IntroWord.tsx            "operations" / "agentic AI copilots" opening phrases
    ParticleField.tsx        SingleParticle, ConvergingParticles, MergedCircle (bezier comet trails)
    RectangleFrames.tsx      Nested rect outlines, loading dots, 3 cycling typewriter phrases,
                             3D tilt + collapse into a point
    PersonaScene.tsx         Hub circle (pop-in + ring), wordmark, narrative, node orchestration,
                             and the Stanley→Marie transition (same-hub retype, old nodes lag-fade)
    ConnectorNode.tsx        One satellite feature node: line draw, icon badge pop, title/description
    TypewriterWords.tsx      Word-by-word fade-in for the corner narrative copy
  Root.tsx                  Registers the "StanleyMarie" composition, 1280×720, 25fps, 912 frames
  index.ts                  Entry point
```

## Timeline reference (frames @ 25fps, from the source video)

| Frames | Time | Content |
|---|---|---|
| 0–35 | 0–1.4s | "operations" types in, holds, fades |
| 35–72 | 1.4–2.9s | Single particle streaks across upper-center |
| 67–105 | 2.7–4.4s | "agentic AI copilots" types in, "AI" in orange |
| 120–190 | 4.8–7.6s | ~6 particles converge with comet trails |
| 182–192 | 7.3–7.7s | Solid dot forms at center |
| 190–297 | 7.6–11.9s | Nested rectangles, loading dots, 3 cycling phrases, 3D tilt + collapse |
| 292–555 | 11.7–22.2s | Stanley scene: hub pop, narrative, 3 nodes stagger in |
| ~555 | 22.2s | Same-hub retype to Marie; old nodes lag-fade ~0.5s |
| 555–912 | 22.2–36.48s | Marie scene: same layout, holds to end |

Colors, exact narrative copy, and node titles/descriptions are in `palette.ts` and
`data/personas.ts`.

## Known rough edges to check first on a real render

1. **RectangleFrames 3D tilt** (frames ~275–297) — `rotateX`/`rotateY`/collapse-scale values are
   estimates; compare against the reference and retune `rotateX`/`rotateY` end values and the
   `collapseScale` curve in `RectangleCycle`.
2. **Particle paths** in `ParticleField.tsx` — the 6 converging particles' start positions/control
   points are hand-picked to roughly match the reference layout, not pixel-measured. Nudge
   `PARTICLES` array if trails don't match.
3. **Connector node offsets** (`OFFSETS` in `ConnectorNode.tsx`) — positions for top-right/
   bottom-right/left satellites are estimated from the reference; check against real frames,
   especially whether the "left" node sits exactly level with hub center.
4. **Font substitutes** — Poppins/Inter/Archivo Narrow are best-guess matches for the wordmark,
   body, and narrative type; the reference fonts weren't exactly identifiable.
5. **Transition timing** at frame ~555 — old Stanley nodes fade over 13 frames (~0.5s) while the
   new wordmark types in; check this reads as simultaneous/overlapping rather than sequential.
6. **LoadingDots crash guard** — `Math.max(5, duration - 6)` in `RectangleFrames.tsx` prevents a
   non-monotonic `interpolate()` range crash when the loading-dots duration is short. Leave this in
   place if you resize that duration.

## Colophon

Design tokens (background `#03090f`, orange glow `#f5893f`, accent orange `#ea7424`, greys
`#9aa0a6`/`#5b6268`, stroke opacities 0.35/0.16) were sampled directly from reference video pixels.
