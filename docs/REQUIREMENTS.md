# Portfolio requirements

## Purpose and audience

Show how an independent software engineer works, using verified projects and professional experience. The primary audience includes technical recruiters, engineering managers, startup founders, and product-based technology companies.

## Technical scope

- Use the root-level Next.js App Router with strict TypeScript and Tailwind CSS v4.
- Compose the homepage in `app/`, keep reusable UI in `components/`, and keep editable portfolio content in `data/` as it becomes available.
- Present all primary content at `/`. The initial release uses inline case studies on the homepage. Separate project routes are outside that scope.
- Prefer native `<details>` and `<summary>` for case studies. Keep project titles, summaries, and important links visible and provide stable fragment IDs for direct navigation.
- Use native anchor navigation with sticky header offsets. Support System, Light, and Dark, default to the operating system preference, and persist manual selection.
- Prefer static rendering and Server Components where practical. The initial release excludes backend services, databases, and authentication.
- Follow the approved layout, semantic colour tokens, and typography in [DESIGN.md](DESIGN.md). Prefer licensed local WOFF2 fonts for network-independent production builds.
- Support mobile, tablet, and desktop with semantic markup, keyboard access, visible focus, and reduced-motion support. Follow applicable WCAG AA principles.
- Use verified content for page titles, descriptions, and sharing metadata. Configure canonical URLs, sitemap, and robots rules when the production URL is known.

## Expressive Edition milestone

Implement semantic tokens, font loading, the theme foundation, a responsive container and grid, accessible navigation, and the editorial hero with the supplied portrait. Add anchors for available content. Selected Work follows the approved hero with a responsive interactive project index, native inline disclosures, and visible technical metadata. The Journey follows Selected Work and combines education, achievements, professional experience and community leadership in four chronological chapters and an undated leadership interlude. The manifesto, remaining sections, and footer follow in later milestones.

Use the homepage sequence in [DESIGN.md](DESIGN.md) and owner-supplied copy in [CONTENT.md](CONTENT.md). Keep phone information out of the homepage and verify résumé-reported project details before publishing them. Label concept visuals visibly.

## Pending decisions

- **Pending verified content** — Final project implementation details, concept assets, and later section copy.
- **Pending approval** — Hosting, domain, and production URL.

Phase 7 approved the design and single-page architecture. Phase 8 recorded the supplied personal content and portrait. The first implementation milestone is scoped to the design foundation, navigation, and hero.
