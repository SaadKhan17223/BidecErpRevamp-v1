# Motion, 3D and transitions

The public site's motion follows the design kit (tasteskill 2.5, copied into `public/assets`). Every page moves in three places and nothing else moves:

1. **The hero's entrance**, once on load: the h1 rises line by line out of word masks, then the lead, buttons and fact line fade up 12px; the product window settles from .98. About 1.1 s, ease-out, transform and opacity only (`assets/motion/motion.js`, triggered by `data-enter` on the hero and the `m-enter` class set in the layout's head).
2. **The dealt moments**, each in its own section and scrubbed to the scrollbar (they run back on the way up):
   - `word-highlight` in the statement section: the sentence rests at half ink and turns to ink word by word, the strong phrase to the accent;
   - `line-carries-colour` in the industries section: the section's new ground is uncovered by a one-pixel accent line climbing through an inset panel; each block fades in whole once the line has passed it.
3. **The hover and press layer** on every button, link and linked card: buttons step 1px on hover and press 1px with scale .985, linked cards lift 2px, arrows move 3px, underlines draw left to right (`assets/motion/motion.css`).

Tech-page extras the kit allows for a software company, one each:

- **One 3D effect:** the Real Estate lifecycle frame. The development-site model (`public/models/development-site.glb`, 26 KB) builds up to the stage of the selected tab and the camera settles on it. Click or arrow keys only, never scroll. Its drawn poster stays underneath, so a failed WebGL context still shows a picture.
- **Card loops** (one per card group, 2.5–4 s, restart when the pointer enters, pause disc on each): the hero's result card, the product window's open booking, the first service card, the sign-off checklist.
- **Diagram cards** (`assets/diagrams`): the migration fan-in and the Odoo hub, held still.

Never: scroll reveals, parallax, scroll-jacking, carousels, timed tabs, an intro or loader. The earlier opening sequence and the scroll-reveal observer were removed for this reason.

## Page transitions

Every internal link is a normal document navigation (`src/components/ui/Link.tsx`), and the browser's cross-document view transition (`@view-transition { navigation: auto }`) cross-fades one page into the next in browsers that support it (Chrome, Edge, Safari 18.2+). Reduced motion turns it off. This keeps the kit's scripts starting cleanly on every page.

## Reduced motion, no script, phones

Under `prefers-reduced-motion` everything shows its finished state: the hero stands as written, moments show their end frame, loops hold, the 3D frame shows its drawn poster. Without JavaScript the page reads completely. Phones run the hero entrance and the two moments; card loops hold their finished picture; the 3D frame waits for the first touch.

## Where it lives

| Piece | Code |
| --- | --- |
| Kit runtime (system, motion, layout, diagrams) | `public/assets/*`, started after hydration by `src/components/kit/KitRuntime.tsx` |
| Kit stylesheets | imported into the `kit` cascade layer in `src/styles/globals.css`; page CSS for the showcase visuals in `src/styles/kit-page.css` |
| Showcase sections | `src/components/kit/KitBlock.tsx` (one component per CMS block) |
| 3D lifecycle | `src/components/kit/KitLifecycle.tsx` → `src/components/experience/LifecycleScene.tsx` |

## Checks

The kit's own checkers run against a production build (see `docs/qa-report.md`):

```bash
node ~/.taste-skill-kit/assets/layout/check.mjs --url http://localhost:3000/ --sizes 1440x900,1024x768,820x1180,768x1024,390x844
node ~/.taste-skill-kit/scripts/consistency.mjs http://localhost:3000/ --page software
node ~/.taste-skill-kit/scripts/gate.mjs http://localhost:3000/
```

Accepted exceptions are listed with their reasons in `.taste-skill/waivers.json`.
