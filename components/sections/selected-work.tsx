import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import styles from "./selected-work.module.css";

const diagrams: Record<string, { steps: string[]; label: string }> = {
  flowstateos: { steps: ["Code", "Notes", "Tasks"], label: "Real-time collaboration" },
  quickai: { steps: ["Request", "AI processing", "Result"], label: "Generation workflow" },
  youspot: { steps: ["Publish", "Smart contracts", "IPFS"], label: "Decentralized publishing" },
};

function ProjectPreview({ project, index }: { project: Project; index: number }) {
  const titleId = `${project.id}-title`;
  const diagram = diagrams[project.id];

  return (
    <article id={project.id} data-project={project.id} aria-labelledby={titleId} className={styles.preview}>
      <header data-reveal className={styles.projectHeader}>
        <p className={styles.metadata}><span>{String(index + 1).padStart(2, "0")} / {project.category}</span><time>{project.year}</time></p>
        <h3 id={titleId}>{project.name}</h3>
        <p className={styles.subtitle}>{project.subtitle}</p>
      </header>
      {(project.preview || diagram) && <figure data-reveal data-hover className={styles.visual}>
        {project.preview ? (
          <>
            <div className={styles.imageFrame}>
              <Image
                src={project.preview.src}
                width={project.preview.width}
                height={project.preview.height}
                alt={project.preview.alt}
                sizes="(min-width: 1480px) 860px, (min-width: 900px) 58vw, 92vw"
              />
            </div>
            <figcaption className={styles.caption}>Illustrative concept preview</figcaption>
          </>
        ) : diagram && (
          <>
            <div className={styles.diagram}>
              <p>{diagram.label}</p>
              <ul aria-label="Concepts shown">
                {diagram.steps.map((step) => <li key={step}>{step}</li>)}
              </ul>
            </div>
            <figcaption className={styles.caption}>Concept illustration</figcaption>
          </>
        )}
      </figure>}
      <div data-reveal className={styles.projectDetails}>
        <p className={styles.description}>{project.summary}</p>
        <ul className={styles.technologies} aria-label="Technologies">
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        {project.repository && (
          <a className={styles.link} href={project.repository}>View {project.name} on GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
        )}
        <details className={styles.details}>
          <summary>Explore the engineering<span className="sr-only"> for {project.name}</span></summary>
          <p>Résumé-reported details pending final verification.</p>
          <ul>
            {project.topics.map((topic) => <li key={topic}>{topic}</li>)}
          </ul>
        </details>
      </div>
    </article>
  );
}

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className={`page-container ${styles.work}`}>
      <header data-reveal className={styles.intro}>
        <h2 id="work-title">Selected Work<span>.</span></h2>
        <nav aria-label="Jump to a project" className={styles.projectLinks}>
          <ul>
            {projects.map(({ id, name }) => (
              <li key={id}><a href={`#${id}`}>{name} <ArrowDownRight size={14} aria-hidden="true" /></a></li>
            ))}
          </ul>
        </nav>
      </header>
      <div className={styles.projects}>
        {projects.map((project, index) => <ProjectPreview key={project.id} project={project} index={index} />)}
      </div>
      <div data-reveal className={styles.closing}>
        <a className={styles.link} href={profile.github}>More on GitHub</a>
      </div>
    </section>
  );
}
