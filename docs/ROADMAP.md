# Portfolio roadmap

## Phase 6 — Project foundation and documentation

- Establish the root-level folder architecture and documentation.
- Review framework settings and Git hygiene.
- Validate the starter baseline with lint, TypeScript, and a production build. See the Phase 6 completion report for the observed results.

## Phase 7 — Design and architecture · Complete

Approved The Editorial Engineer design and the single-page architecture, including inline project case studies. See [DESIGN.md](DESIGN.md) and [REQUIREMENTS.md](REQUIREMENTS.md).

### Pending configuration change

From `next.config.ts`, remove both top-level entries `cacheComponents: true` and `partialPrefetching: true` in the same change. Partial Prefetching requires Cache Components in the installed Next.js version. Remove the `experimental` block because `agentFeedback: true` is its only entry. Keep the existing Tailwind Turbopack rule. The recommendation is pending application.

## Phase 8 — Personal Content and Assets

The supplied profile, portrait, résumé-reported projects, experience, achievements, and skills are recorded in [CONTENT.md](CONTENT.md). The public résumé is available from the hero. Final project verification and concept images are pending.

## Expressive Edition implementation

Steps 1–7 are implemented. The approved Cinematic Identity hero is followed by Selected Work using Concept C, The Interactive Project Index, with three selectable previews, native inline disclosures and homepage anchors. Concept imagery, final project detail verification, and rendered review remain pending. The Journey is implemented as a static timeline. Scroll progression is deferred pending rendered review. The engineering manifesto, technical toolkit and About follow The Journey. Steps 9–11 remain pending.

1. Design tokens, font loading and theme foundation.
2. Shared container, grid and navigation.
3. Hero section.
4. Interactive Project Index and default FlowStateOS preview.
5. QuickAI and YouSpot previews and inline engineering disclosures.
6. The Journey — education, achievements, experience and community leadership.
7. Interactive engineering manifesto, technical toolkit, and About section.
8. Contact and footer — implemented with the verified email and professional profile links.
9. Responsive and visual refinement.
10. Accessibility, performance, SEO and production validation.
11. Deployment.

Review rendered desktop and mobile layouts after the hero and featured project before continuing. Add automated checks as behavior is implemented. Hosting, domain, and production URL are pending decisions. Begin later milestones after owner approval.
