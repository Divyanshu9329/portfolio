# Divyanshu Pandey’s portfolio

This is my personal site. It brings together the projects I’ve worked on and what I learned along the way, from building ERP software during my internship to exploring real-time collaboration in FlowStateOS.

The site is a single page built with Next.js, TypeScript, and Tailwind CSS. In dark mode, a flashlight follows your cursor. There’s also a little illustrated version of me in the About section. Press **Say hi** and it waves.

## Run it locally

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Use `npm run lint` and `npm run build` to check changes before deploying.

## Updating the site

- [`data/profile.ts`](data/profile.ts) holds my introduction and contact links.
- [`data/projects.ts`](data/projects.ts) holds the project summaries, technologies, and repository links.
- Replace [`public/resume.pdf`](public/resume.pdf) with the latest public résumé and redeploy. The view and download links use the same address.
