# Republic of Sabjiwala — website (UI only)

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, built from the "ROS Website" Figma file.

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build
```

## Pages

| Route            | Figma frame    |
| ---------------- | -------------- |
| `/`              | For the People |
| `/by-the-people` | By the People  |
| `/of-the-people` | Of the People  |

The header tabs switch between them. The intro (`src/components/intro/`) plays on every full page
load. It does not replay when you switch tabs. It runs for about 8.6 seconds and has a "Skip intro" button.
Timings are CSS variables at the top of `intro.css`.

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
shapes are in `public/shapes/`. Social and policy links point to `#` for now.
