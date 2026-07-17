## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Project

This is a **reusable Astro business starter**, demoed as a restaurant website. The restaurant is the demo; the starter is the product — architecture, components, and the design system must stay industry-agnostic. Full spec: [`plan.md`](./plan.md).

## Design system constraints

No arbitrary values, anywhere. If a new value seems needed, extend the system instead of overriding it.

- **Spacing:** only `4 8 12 16 24 32 48 64 96 128` (px). Never invent a value outside this scale.
- **Border radius:** exactly one radius, used everywhere.
- **Color:** one neutral palette + one accent color. No additional accent colors.
- **Typography:** max 2 fonts (1 heading, 1 body). Hierarchy comes from weight/size/spacing, not font count.
- **Shadows:** a small fixed elevation scale (`None/Small/Medium/Large`). No custom one-off shadows.
- **Containers:** fixed width tokens (`Content/Wide/Full`), reused across every page.
- **Motion:** fade, slide, scale, hover, stagger only. No bounce, spin, or heavy parallax.

## Component rules

- `src/components/ui/` and `src/components/sections/` components must accept content as **props** — no hardcoded text, colors, spacing, or business-specific assumptions baked in.
- Semantic HTML and accessibility (keyboard nav, focus states, alt text, heading hierarchy) are required, not optional.
- Astro-first: render on the server, ship zero JS by default, hydrate only components that are genuinely interactive.
- Minimal, sensible-default props — avoid components that need heavy configuration to use.

## Folder structure

```
src/
├── assets/
├── components/
│   ├── ui/        # generic building blocks, no business content
│   ├── sections/  # page sections, configurable via props
│   └── icons/
├── content/       # content collections
├── data/          # structured/business data (testimonials, menu, FAQ, etc.)
├── layouts/
├── lib/
├── pages/
├── styles/
├── types/
└── utils/
```

## Golden rules

1. Build concrete first (the restaurant), extract reusable abstractions only once a pattern repeats — don't design for hypothetical use cases.
2. Content lives in `data/`/`content/`, not hardcoded inside components.
3. JavaScript is opt-in, not default — every dependency and every client-side hydration must earn its place.
4. When something feels inconsistent, fix the design system, not the individual page.
5. When in doubt, choose the simpler solution.
