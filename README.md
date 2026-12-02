# Republic of Sabjiwala — website

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, built from the "ROS Website" Figma file.

```bash
pnpm install
docker compose up -d --wait redis
pnpm dev        # http://localhost:3000
pnpm build
```

The footer shows the cumulative visit count. A first-party cookie identifies the browser, and Redis
counts another visit once 24 hours have passed since that browser's last counted visit. In development
the app uses `redis://127.0.0.1:6379` by default. Set the server-side `REDIS_URL` for production or to
use a different Redis instance. The Docker volume preserves the count between container restarts.

## Pages

| Route            | Figma frame    |
| ---------------- | -------------- |
| `/`              | For the People |
| `/by-the-people` | By the People  |
| `/of-the-people` | Of the People  |

The header tabs switch between them. The shared footer links to `/privacy-policy`, `/terms-of-use`,
and `/cookie-policy`.

The intro (`src/components/intro/`) plays on every full page load. It does not replay when you
switch tabs. The second scene plays the original 9.84-second weight-to-logo animation from Figma
as a video. The closing scene starts when playback ends. The intro has a "Skip intro" button and
uses a still image for the weight scene when reduced motion is enabled.

## Layout notes

- Figma frames are 1440px wide. From the `lg` breakpoint up, the overlapping compositions use
  Figma pixel values through the `u-*` utilities in `globals.css` (`lg:u-l-214` = left 214 Figma px).
  They scale down with the window and never grow past 1440.
- Below `lg` the same markup stacks into a single-column phone layout. Figma only has
  desktop frames, so the phone layout is our own interpretation.
- `.hex` masks any element into the ROS hexagon (path taken from Figma).

## Fonts

- **Montagu Slab**: same font as Figma.
- **CAPUT_TRIAL** (brush capitals): stood in by Permanent Marker.
- **Roquen DEMO** (heavy display capitals): stood in by Outfit 800.

To use the licensed fonts, see `src/app/fonts.ts`. You add the files and change one import per font.

## Assets

Images and vector shapes were exported from Figma into `src/assets/` (WebP and SVG). The CSS mask
shapes are in `public/shapes/`. The footer links to Instagram, LinkedIn, and YouTube.
