# Design system

The storefront aims for a restrained, editorial look: warm neutral surfaces, dark charcoal type,
one accent colour for actions, tight corners and very few shadows. Tokens are defined once in
`client/src/styles/index.css` (Tailwind `@theme`) and used as utilities such as `bg-canvas` or `text-ink-muted`.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `canvas` | `#F5F2EC` | Page background (warm off-white) |
| `surface` | `#FFFFFF` | Inputs, editorial bands, light sidebars |
| `sunken` | `#ECE7DF` | Image wells, footer, hover backgrounds |
| `ink` | `#1D1C1A` | Headings, primary text, admin sidebar |
| `ink-soft` | `#4A4641` | Body copy |
| `ink-muted` | `#6B655E` | Metadata, captions, hints |
| `line` / `line-strong` | `#DDD7CD` / `#C4BCAF` | Dividers / input borders |
| `accent` | `#1F4A3A` | Primary buttons, active states, seller band (pine green) |
| `accent-soft` | `#E2EBE5` | Accent backgrounds (seller monograms, labels) |
| `signal` / `signal-soft` | `#9E4227` / `#F4E3DB` | Low-stock and "not built yet" notices only |

All text colours meet WCAG AA (≥ 4.5:1) on `canvas`, `surface` and `sunken`.
Rules: no gradients as decoration, at most one accent-coloured button per view, clay `signal` never used for actions.

## Typography

- **Display:** Newsreader (variable serif, self-hosted via `@fontsource-variable`) — `h1`–`h3`, logo, category names. Weight 500.
- **Interface:** Schibsted Grotesk (variable sans) — body, navigation, buttons, prices.

| Role | Classes |
| --- | --- |
| Hero headline (homepage only) | `text-4xl sm:text-5xl xl:text-[3.5rem]` |
| Page title | `text-3xl sm:text-4xl` |
| Section title | `text-2xl sm:text-3xl` |
| Body | `text-base` (16px), `text-ink-soft` for long passages |
| Small / meta | `text-sm`, `text-xs text-ink-muted` |
| Eyebrow label | `.eyebrow` (12px, uppercase, tracked) |

## Spacing and layout

- Content width: `max-w-page` (1280px) through the `Container` component, gutters `px-4 / sm:px-6 / lg:px-8`.
- Homepage sections are separated by `mt-20 lg:mt-28`; sections begin with a 1px `ink` rule (`SectionHeader`).
- Product grids: 2 columns → 3 at `md` → 4 at `lg`. Image ratio 4:5 for products and categories.
- Corners: `rounded-md` = 4px for controls; images are square-cornered.
- Breakpoints: Tailwind defaults (`sm` 640, `md` 768, `lg` 1024, `xl` 1280).

## Components

| Component | Location | Notes |
| --- | --- | --- |
| `Button` | `components/ui` | Variants `primary`, `secondary`, `inverse`, `quiet`; sizes `sm/md/lg`; `to` renders a link |
| `TextField` | `components/ui` | Label, input and optional hint wired together for accessibility |
| `Container`, `SectionHeader` | `components/ui` | Page width and section headings |
| `PagePlaceholder`, `EmptyState` | `components/common` | Honest stand-ins for unbuilt pages and empty lists |
| `ProductCard`, `ProductGrid` | `features/products/components` | Whole card is clickable via a stretched link |
