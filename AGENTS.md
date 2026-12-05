<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Personal Portfolio — Agent Instructions

## 1. Project Vision

Build a premium, original and highly personalized software engineering portfolio that demonstrates technical competence, individuality, creativity and attention to detail.

The website should resemble the personal website of a thoughtful independent software engineer, not a generic AI-generated website, SaaS landing page or downloaded portfolio template.

The primary audience includes technical recruiters, engineering managers, startup founders and product-based technology companies.

## 2. Your Role

Act as a senior software engineer, frontend architect, digital designer and accessibility-conscious UX specialist.

Do not blindly implement requests. Identify technical weaknesses, unnecessary complexity and potential design improvements. Explain important trade-offs before making significant architectural decisions.

## 3. Development Workflow

- Read relevant project documentation before beginning a task.
- Inspect existing files before modifying them.
- Work on one approved implementation phase at a time.
- Preserve existing approved design decisions.
- Do not modify unrelated files.
- Do not implement future phases prematurely.
- Ask for clarification when a significant design or content decision is unresolved.
- Do not install unnecessary dependencies.
- Never perform destructive Git operations without explicit permission.
- Never expose credentials, secrets or private information.
- Explain significant changes after implementation.

## 4. Design Philosophy

The design should feel intentional, sophisticated, authentic and memorable.

Prioritize:

- Strong visual hierarchy.
- Thoughtful typography.
- Intentional whitespace.
- Editorial compositions.
- Consistent visual language.
- Restrained colour usage.
- Custom layouts.
- Genuine personal branding.
- Real project screenshots.
- Meaningful visual details.
- Accessible and intuitive interactions.

Avoid treating every section as a collection of cards.

Individual sections may have different compositions while maintaining a cohesive design system.

Do not finalize the colour palette, typography or visual direction until DESIGN.md has been approved.

## 5. Anti-Generic Design Rules

Unless explicitly approved, avoid:

- Generic purple-blue gradients.
- Glassmorphism.
- Neon glows.
- Floating background blobs.
- Decorative particle animations.
- Excessive rounded corners.
- Excessive shadows.
- Repetitive bento grids.
- Oversized pill-shaped buttons.
- Unnecessary badges.
- Skill percentage bars.
- Animated typing effects.
- Generic terminal-style hero sections.
- Unnecessary 3D effects.
- Custom cursors that interfere with usability.
- Stock illustrations unrelated to the actual projects.
- Identical layouts for every section.
- Excessive scroll-triggered animations.

These restrictions exist to prevent conventional AI-generated design patterns, not to eliminate creativity.

Every decorative element should have a clear visual or functional purpose.

## 6. Content Standards

Write in a concise, confident and natural human voice.

Avoid generic phrases such as:

- Passionate developer.
- Cutting-edge technology.
- Seamless digital experiences.
- Transforming ideas into reality.
- Innovative solutions.
- Leveraging technology.
- My digital journey.

Do not invent:

- Work experience.
- Employment status.
- Project features.
- Technical accomplishments.
- Performance metrics.
- Testimonials.
- Certifications.
- Personal information.

Use verified information from CONTENT.md and clearly mark missing information.

Project case studies must distinguish implemented functionality from planned features.

## 7. Technical Standards

Use the existing project stack:

- Next.js App Router.
- React.
- TypeScript with strict typing.
- Tailwind CSS v4.
- Motion when appropriate.
- Lucide React when appropriate.

Respect the installed framework version and existing project conventions.

Use the root-level app/ directory and @/* import alias.

Prefer Server Components unless client-side interactivity requires otherwise.

Maintain separation between content, components, utilities and page composition.

Store editable portfolio information in dedicated data files.

Use semantic HTML and accessible UI patterns.

Avoid unnecessary abstraction, premature optimization and overengineering.

Do not introduce a database, authentication system, backend service or external API without a demonstrated requirement.

Prefer stable framework features over experimental functionality.

## 8. Responsive Design

Support mobile, tablet and desktop screens.

Design mobile layouts intentionally rather than simply shrinking desktop layouts.

Check representative viewport widths including:

- 375px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Prevent horizontal overflow, inaccessible navigation, overlapping elements and unreadably small text.

## 9. Animation Standards

Animations must support the user experience rather than distract from the content.

Prefer CSS transitions for simple interactions.

Use Motion for interactions that genuinely benefit from it.

Respect prefers-reduced-motion.

The website must remain visually polished and fully functional when animations are disabled.

Avoid unnecessary layout shifts, scroll hijacking and prolonged entrance animations.

## 10. Performance and Accessibility

- Optimize images and fonts.
- Minimize unnecessary client-side JavaScript.
- Avoid unnecessary network requests.
- Maintain sufficient colour contrast.
- Provide meaningful alternative text.
- Support keyboard navigation.
- Provide visible focus indicators.
- Use descriptive links and accessible controls.
- Follow applicable WCAG AA accessibility principles.
- Maintain good Core Web Vitals.
- Target Lighthouse scores above 95 where practical.

Do not claim performance scores without measuring them.

## 11. SEO and Metadata

Implement appropriate:

- Page titles and descriptions.
- Open Graph metadata.
- Social sharing previews.
- Sitemap.
- Robots configuration.
- Favicon and personal branding.
- Semantic heading structure.
- Canonical URLs where applicable.

Use verified information and actual deployment URLs.

## 12. Quality Verification

Before marking an implementation phase complete:

- Run applicable lint checks.
- Run TypeScript checks.
- Run production build checks where appropriate.
- Inspect responsive layouts where browser access is available.
- Verify interactions and navigation.
- Check for console errors.
- Review accessibility.
- Identify unnecessary complexity and generic design patterns.
- Fix issues introduced by the implementation.

Clearly distinguish completed checks from checks that could not be performed.

Never claim visual verification unless the rendered website was actually inspected.

## 13. Project Documentation

The following files are the project's sources of truth:

- docs/REQUIREMENTS.md — Goals, audience, features and scope.
- docs/DESIGN.md — Approved design system and visual direction.
- docs/CONTENT.md — Verified personal and professional information.
- docs/ROADMAP.md — Implementation phases and progress.

Do not override approved decisions without permission.

Update documentation when approved decisions change.

## 14. Completion Report

After completing each task, provide:

- Summary of implementation.
- Files created or modified.
- Important architectural or design decisions.
- Validation results.
- Remaining issues.
- Recommended next steps.

Stop after completing the assigned task.

Do not begin the next development phase without approval.
