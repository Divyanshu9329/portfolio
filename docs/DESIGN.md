# Portfolio Design System

## Status

Approved in Phase 7 and refined for the Expressive Edition. The current milestone adds the engineering manifesto, technical toolkit and About.

## 1. Creative Concept

Name: The Editorial Engineer — Expressive Edition

Create a premium, sophisticated, personal software engineering portfolio combining editorial design, technical credibility and authentic storytelling.

The website must feel intentionally handcrafted rather than template-generated.

Primary audience: technical recruiters, engineering managers, founders and product-based technology companies.

Desired impression: a balanced combination of technical competence and creative ability.

## 2. Creative Reference

[With Honey](https://www.withhoney.com/)

The Phase 7 text review observed a short opening headline split across lines, brief section labels, and a sequence of short statements, longer explanations, and imagery. The supplied stills show large wordmarks, high-contrast bands, asymmetric image placement, and numbered editorial sequences. They establish visual direction from still frames. Live responsive behaviour and animation remain unverified.

Draw on these content hierarchy principles while creating original layouts, copy, branding, and assets.

## 3. Visual Identity

- Editorial minimalism.
- Oversized and expressive typography.
- Restrained colours.
- Authentic photography.
- Asymmetric compositions.
- Intentional whitespace.
- Subtle technical details.
- Consistent alignment.
- Clearly labelled illustrative previews when using concept imagery.
- Selectively expressive interactions, layered storytelling, and full-width contact typography. Use section numbers where they communicate sequence.

Avoid generic SaaS landing-page aesthetics.

## 4. Colour Tokens

### Light Theme

- Background: #F5F3ED
- Surface: #EAE8E0
- Primary text: #20231F
- Secondary text: #62665D
- Accent: #355C46
- Border: #D7D9D0

### Dark Theme

- Background: #171916
- Surface: #222520
- Primary text: #F1F0E9
- Secondary text: #ABADA4
- Accent: #A6C39A
- Border: #373C34

Define colours using semantic CSS custom properties.

Integrate semantic tokens into the Tailwind CSS v4 theme configuration where appropriate.

Avoid hardcoding colour values throughout components.

Support System, Light, and Dark. Default to the operating system preference. Persist a manual Light or Dark selection and let System restore automatic tracking.

Prevent visible theme flashing during initial page load.

Verify accessibility contrast in both themes. Use stronger semantic tokens for visible focus and interactive boundaries that require more contrast than the decorative border provides.

## 5. Typography

### Font Families

- Editorial statements: Instrument Serif.
- Bold identity and primary text: Geist.
- Technical metadata: Geist Mono.

Prefer licensed local WOFF2 files with `next/font/local` so production builds can run without fetching fonts.

### Hierarchy

Desktop:

- Hero: 88–112px.
- Section headings: 48–64px.
- Project headings: 28–36px.
- Body: 16–18px.
- Navigation: 14px.
- Metadata: 12px.

Mobile:

- Hero: 44–56px.
- Section headings: 34–42px.
- Project headings: 24–28px.
- Body: 16px.

Use fluid typography with CSS clamp().

Maintain comfortable reading widths, appropriate line heights and deliberate letter spacing.

Use italic serif text selectively for editorial emphasis.

## 6. Layout System

- Single-page portfolio architecture.
- Maximum inner content width: 1320px, with responsive outer page gutters.
- Desktop grid: 12 columns.
- Mobile grid: 4 columns.
- Desktop outer gutters: 48–80px.
- Mobile outer gutters: 20–24px.
- Desktop section spacing: 96–144px.
- Mobile section spacing: 64–80px.
- Border radius: generally 0–6px.
- Consistent spacing scale based on multiples of 4px and 8px.

Prefer varied editorial compositions over repetitive card grids.

Maintain intentional alignment across sections.

Avoid unnecessary containers and decorative borders.

## 7. Homepage Structure

1. Navigation.
2. Hero and personal introduction.
3. Selected projects.
4. The Journey — education, achievements, experience and leadership.
5. Interactive engineering manifesto.
6. Technical toolkit and personal About.
7. Oversized contact section.
8. Footer.

All primary portfolio content is on the homepage at `/`.

Use native section anchors and account for sticky header offsets.

## 8. Navigation

Use a minimal navigation bar.

Navigation elements:

- Lowercase `dp.` monogram.
- Work.
- Journey.
- About.
- Contact.
- Theme switcher.

Use a compact accessible mobile navigation menu.

Avoid overcrowding.

## 9. Hero Direction — Cinematic Identity

Concept B is approved for the Expressive Edition. Center the monochrome portrait within the desktop composition and use foreground and background typography to build depth. Set DIVYANSHU and PANDEY. on two oversized, tightly spaced lines. Keep type clear of the face, and use the forest-green accent sparingly. Offset the editorial statement, introduction, and links around the composition.

Use a separate mobile composition with identity first, a centered portrait, then statement and supporting content in reading order. Keep the approved Geist, Instrument Serif, and Geist Mono roles.

Use the supplied layered portrait at `public/images/profile/portrait-layered.webp` when available. Until then use the supplied monochrome PNG at its original proportions. Keep headings as live text. In light mode, use a synchronized cream surname layer clipped to the portrait frame. Keep one accessible heading, and use the unlayered wordmark on smaller screens.

Use a CSS entrance of about 1.2 seconds: metadata, portrait clip reveal, staggered name lines, supporting copy, then the Explore Work link. Respect reduced motion and keep the content usable without JavaScript.

Explore Work and the Work navigation link both target the Selected Work section. Navigation retains the dp. monogram and uses a compact native System, Light, and Dark selector.

View and download links for the public résumé sit beside Explore Work in the hero, where recruiting visitors can find them immediately.
## 10. Project Presentation — Concept C: The Interactive Project Index

The current preview for review replaces project switching with three visible case studies. FlowStateOS leads in a full-width split composition, with QuickAI and YouSpot alongside each other below it on desktop. All three stack on mobile. Labeled concept illustrations use the existing palette while project imagery is pending. The preview retains project anchors and native engineering disclosures.

Present projects as editorial case studies rather than generic cards.

Use a numbered five-column index beside a seven-column preview on desktop. On mobile, stack the index above the preview. FlowStateOS is the default. Native radio inputs provide keyboard and touch selection, and the project panels support direct fragments. Pointer previews stay in place as the pointer leaves the index. Use a restrained 450 ms preview transition with a reduced-motion fallback. Use a consistent landscape frame and typographic placeholders while concept imagery is pending.

Use inline disclosures for case studies, preferably native `<details>` and `<summary>` for keyboard operation and accessible expanded state. Keep titles, summaries, and important links visible outside the disclosures. Give each project a stable fragment ID on its visible section so direct navigation works when the disclosure is closed. Separate case-study routes are outside the initial release scope.

Each project may include:

- Supplied concept images with the visible label “Illustrative concept preview”.
- Project name.
- Concise description.
- Technology stack.
- Problem and solution.
- Individual contributions.
- Technical decisions.
- Challenges.
- Implemented features.
- Lessons learned.
- Repository and live demo links, where available.

Distinguish completed features from planned functionality.

Do not fabricate screenshots, metrics or project results.

## The Journey — Concept B

The Journey follows Selected Work as section 03. Use an editorial timeline with large years, a thin vertical rule, and four numbered chapters from technical education to graduation. Use a separate undated interlude for community leadership. Desktop pairs a narrow year rail with a wider content column. Mobile places each year above its chapter. Keep the internship overview visible and use a native disclosure for technical contributions. Project references link to the existing project fragments.

Keep the timeline readable as static HTML. As each chapter enters the viewport, its rail segment draws downward, the milestone marker pulses once, and the year and chapter text enter in sequence. Reduced-motion visitors see the original static rail and markers.

## Engineering manifesto and About

Section 04 presents five engineering principles as numbered native disclosures with a single open entry. Section 05 pairs a forest-green profile statement with a short biography organized around education, experience, and projects. The technical toolkit groups application technologies separately from languages, tools, and fundamentals, with an icon for each category. The groups stack on small screens. The About navigation link targets the profile, and its toolkit link jumps to the skills index.

The illustrated profile figure eases between three supplied transparent poses. It waves once as the profile enters view and returns to its standing pose. The Say hi button replays the wave. With reduced motion, the button switches to a still waving pose.

## Contact and footer

Close the homepage with an oversized dp. monogram beside the published email address. Place GitHub, LinkedIn, and verified repository links on a single row beneath it where space allows. The monogram and contact details stack on smaller screens. A signature row links back to the top, and the header’s Contact link targets the footer.

## 11. Photography

Use authentic personal photography.

Preferred direction:

- Natural lighting.
- Neutral background.
- Relaxed, professional appearance.
- Rectangular editorial framing.
- Minimal retouching.

Avoid circular avatar presentation and artificial AI-generated headshots.

Use the supplied monochrome portrait at its original proportions and preserve its appearance.

## 12. Animation System

Use balanced, understated motion selectively.

Suggested timing:

- Button hover: 180ms.
- Link underline: 220ms.
- Project image hover: 400ms.
- Section entrance: 450–550ms.
- Theme transition: 250ms.
- Mobile menu: 300ms.

Prefer CSS transitions and animations.

Use Motion only where it provides a meaningful benefit.

Use subtle opacity and transform animations.

Respect prefers-reduced-motion.

Avoid scroll hijacking, excessive parallax, prolonged loading animations and animation-dependent content visibility.

On page entry, show a brief decorative 00–100 count with the dp. monogram. It clears in 800 ms, independently of network loading, and yields immediately to fragment navigation or keyboard focus. A thin header rule tracks page scroll in browsers with CSS scroll timelines. Content groups rise and fade once when they first enter the viewport. Project visuals, Journey chapters, and toolkit groups lift slightly on hover. Open disclosures reveal their content with a short entrance. The portrait tilts gently on mouse input, and the cursor flashlight follows the mouse automatically in dark theme. These effects respect reduced-motion preferences. Touch visitors see the static portrait and standard theme controls.

## 13. Component Style

Buttons:

- Simple rectangular shapes.
- Minimal corner rounding.
- Clear primary and secondary treatments.
- Visible focus and hover states.

Links:

- Restrained underline animations.
- Small directional arrows where meaningful.
- Descriptive accessible labels.

Icons:

- Consistent Lucide icons.
- Avoid excessive icon usage.
- Icon-only buttons require accessible labels.

Cards:

- Use only where content requires grouping.
- Avoid repetitive identical cards.
- Prefer flat surfaces, subtle contrast and thin borders.

## 14. Personal Branding

Approved monogram: lowercase `dp.`.

Use typography-based personal branding.

Create a simple matching favicon.

Avoid complex logos and unnecessary decorative branding elements.

## 15. Responsive Behaviour

Design and verify representative viewports:

- 375px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Mobile layouts must be independently considered.

Maintain readable typography, natural content order, appropriate touch targets and consistent spacing.

Prevent horizontal overflow and overlapping elements.

## 16. Accessibility and Performance

- Follow applicable WCAG AA principles.
- Support keyboard navigation.
- Maintain visible focus indicators.
- Use semantic HTML.
- Provide meaningful alternative text.
- Respect reduced motion.
- Optimize images and fonts.
- Minimize unnecessary client-side JavaScript.
- Avoid layout shifts.
- Measure performance before reporting scores.

## 17. Prohibited Patterns

Do not introduce:

- Generic purple-blue gradients.
- Glassmorphism.
- Neon glows.
- Floating decorative blobs.
- Excessive rounded cards.
- Decorative particles.
- Skill percentage bars.
- Fake statistics.
- Fake testimonials.
- Generic marketing language.
- Unnecessary 3D effects.
- Repetitive bento grids.
- Excessive pill-shaped elements.
- Custom cursors that reduce usability.

Exceptions require explicit approval.

## 18. Implementation Workflow

Implement the design incrementally.

First establish design tokens, local font loading, and the theme foundation.

Then build the foundational layout and navigation.

Implement the hero and selected work sections individually.

Review rendered desktop and mobile screenshots before continuing to other sections.

Do not implement the entire website in a single uncontrolled task.

Follow AGENTS.md throughout development.
