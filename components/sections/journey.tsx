import type { ReactNode } from "react";
import { education, internship, journeyChapters, leadership, recognition } from "@/data/journey";
import { projects } from "@/data/projects";
import styles from "./journey.module.css";

function ProjectReference({ id, month, dateTime, showTechnologies = false }: {
  id: string;
  month: string;
  dateTime: string;
  showTechnologies?: boolean;
}) {
  const project = projects.find((entry) => entry.id === id);
  if (!project) return null;

  return (
    <li>
      <a href={`#${project.id}`}>{project.name}</a>
      {showTechnologies && <span> — {project.subtitle}</span>}
      <time dateTime={dateTime}>{month}</time>
      {showTechnologies && <p className={styles.meta}>{project.technologies.join(" · ")}</p>}
    </li>
  );
}

export function Journey() {
  const chapterContent: readonly ReactNode[] = [
    <>
      <p className={styles.lead}>{education.institution}</p>
      <p>{education.degree}</p>
      <p className={styles.meta}>
        <time dateTime={education.start.value}>{education.start.label}</time> –{" "}
        <time dateTime={education.end.value}>{education.end.label}</time>
      </p>
      <h4 className={styles.kicker}>Relevant coursework</h4>
      <ul className={styles.coursework}>
        {education.coursework.map((subject) => <li key={subject}>{subject}</li>)}
      </ul>
    </>,
    <>
      <ul className={styles.recognition}>
        {recognition.map((achievement) => (
          <li key={achievement.event}>
            <span className={styles.rank} aria-hidden="true">{achievement.rank}</span>
            <h4>{achievement.event}</h4>
            <p>{achievement.summary}</p>
          </li>
        ))}
      </ul>
      <ul className={styles.references} aria-label="Project from 2024">
        <ProjectReference id="youspot" month="December 2024" dateTime="2024-12" showTechnologies />
      </ul>
    </>,
    <>
      <p className={styles.lead}>{internship.company}</p>
      <p>{internship.role}</p>
      <p className={styles.meta}>
        <time dateTime={internship.start.value}>{internship.start.label}</time> –{" "}
        <time dateTime={internship.end.value}>{internship.end.label}</time> · {internship.location}
      </p>
      <p>{internship.summary}</p>
      <details className={styles.details}>
        <summary>Technical contributions</summary>
        <ul>
          {internship.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
        </ul>
      </details>
      <ul className={styles.references} aria-label="Projects from 2025">
        <ProjectReference id="quickai" month="September 2025" dateTime="2025-09" />
        <ProjectReference id="flowstateos" month="November 2025" dateTime="2025-11" />
      </ul>
    </>,
    <>
      <p>Completed a {education.degree} in <time dateTime={education.end.value}>{education.end.label}</time>.</p>
      <p>Continuing to explore full-stack engineering, real-time systems and software development.</p>
      <p className={styles.closing}>Still learning. Still exploring. Still building.</p>
    </>,
  ];

  return (
    <section id="journey" aria-labelledby="journey-title" className={`page-container ${styles.journey}`}>
      <header data-reveal className={styles.intro}>
        <p className={styles.kicker}>[03 / 08] — The Journey</p>
        <h2 id="journey-title">Becoming an<br /> engineer<span>.</span></h2>
        <p className={styles.statement}>Progress, not perfection.</p>
      </header>

      <ol className={styles.timeline} aria-label="Journey chapters">
        {journeyChapters.map((chapter, index) => (
          <li data-reveal data-hover key={chapter.year} className={styles.chapter}>
            <div className={styles.chapterDate}>
              <span className={styles.chapterNumber}>Chapter {String(index + 1).padStart(2, "0")}</span>
              <time className={styles.year} dateTime={chapter.year}>{chapter.year}</time>
            </div>
            <div className={styles.chapterContent}>
              <p className={styles.kicker}>{chapter.label}</p>
              <h3>{chapter.title}</h3>
              <div className={styles.copy}>{chapterContent[index]}</div>
            </div>
          </li>
        ))}
      </ol>

      <aside data-reveal data-hover className={styles.interlude} aria-labelledby="leadership-title">
        <span className={styles.count} aria-hidden="true">{leadership.count}</span>
        <div>
          <h3 id="leadership-title">More than code.</h3>
          <p className={styles.lead}>{leadership.role} — {leadership.organization}</p>
          <p>{leadership.summary}</p>
        </div>
      </aside>
    </section>
  );
}
