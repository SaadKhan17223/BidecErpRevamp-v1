# Opening sequence, 3D and motion

Everything here is progressive enhancement. The page's content is server-rendered HTML; scenes add depth but never carry words, never block access and never decide the Core Web Vitals.

## Opening sequence

`src/components/experience/Opening.tsx` + the boot script in the locale layout.

- CSS-only: drafting grid draws, the supplied white logo is revealed (clip-path, never altered), a champagne rule underlines it, the overlay lifts. 2.4 s maximum.
- Once per browser session (`sessionStorage`). Any key, click, scroll or touch ends it at once.
- `pointer-events: none`: clicks reach the page beneath; the HTML is fully rendered underneath from the first byte.
- Hidden for `prefers-reduced-motion`.

## Scenes

| Scene | Where | What it shows | Drawn fallback |
| --- | --- | --- | --- |
| `HeroSculpture` | Home hero | Six department floors rise into one structure on columns, joined by data pathways; camera moves from plan view to elevation; pointer parallax | `HeroPoster` |
| `Fragmented` | Home, "From fragmented to connected" | Seven scattered, misaligned slabs align into one stack as you scroll; pathways then draw in | `FragmentedPoster` |
| `Lifecycle` | Home, Real Estate ERP explorer | GLB development site built up by stage; selecting a module moves the camera to its stage | `LifecyclePoster` |

The platforms constellation and service-specific scenes follow with their pages in Phase 6.

## Model pipeline

`pnpm build:models` generates `public/models/development-site.glb` from parameters (`scripts/build-models.ts`): named parts per lifecycle stage, welded, deduplicated, quantised and meshopt-compressed. Current size: 26 KB (budget 150 KB, enforced by `tests/unit/model.spec.ts`).

## Performance rules (enforced in code)

- **Quality tiers** (`quality.ts`): `poster` for reduced motion, no WebGL2, Save-Data or under 2 GB memory; `lite` for small screens or modest hardware (fewer pulses, pixel ratio ≤ 1.25); `full` otherwise.
- **Lazy loading**: three.js and React Three Fiber live in `CanvasHost`, imported only when a scene approaches the viewport (hero: immediately after hydration).
- **Paused off-screen**: rendering stops when a scene leaves the viewport or the tab is hidden.
- **No layout shift**: every scene has a fixed aspect box with its SVG poster in place before WebGL loads.
- **Scroll**: GSAP ScrollTrigger maps scroll to scene progress; the scene eases toward it so fast scrolling stays smooth. Layout uses CSS `position: sticky`, not JS pinning.

## Measured (production build, 12 Dec 2026)

| Device profile | LCP | CLS | INP | LCP element |
| --- | --- | --- | --- | --- |
| Mobile 390 px, 4× CPU slowdown, 1.6 Mbps, 150 ms latency | 0.94–0.96 s | 0–0.001 | 56 ms | Hero headline |
| Desktop 1366 px, unthrottled | 0.18 s | 0 | < 16 ms | Hero headline |

Lab measurements with Playwright + Chrome; field data will come from analytics after launch.

## Accessibility

- Canvases are `aria-hidden`; each scene's meaning is in nearby HTML (headings, steps, module panels, and a text alternative for the scroll story).
- The module explorer is a WAI-ARIA tablist (arrow keys, Home, End); every module's panel is in the HTML.
- Scroll story steps keep AA contrast in every state; the active step is marked with `aria-current="step"` and a drawn rule.
