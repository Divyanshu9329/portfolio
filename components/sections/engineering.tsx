import { ArrowDownRight, Binary, Braces, Database, PanelsTopLeft, Server, Wrench } from "lucide-react";
import { principles, toolkit } from "@/data/engineering";
import { education, internship } from "@/data/journey";
import { profile } from "@/data/profile";
import { AboutFigure } from "./about-figure";
import styles from "./engineering.module.css";

const toolkitGroups = [
  { title: "Application stack", categories: ["Frontend", "Backend", "Databases"] },
  { title: "Languages and tools", categories: ["Languages", "Tools", "Fundamentals"] },
] as const;

const toolkitIcons = {
  Frontend: PanelsTopLeft,
  Backend: Server,
  Databases: Database,
  Languages: Braces,
  Tools: Wrench,
  Fundamentals: Binary,
};

export function EngineeringManifesto() {
  return (
    <section id="manifesto" className={`page-container ${styles.section}`} aria-labelledby="manifesto-title">
      <header data-reveal className={styles.intro}>
        <p className={styles.label}>[04 / 08] — Engineering manifesto</p>
        <h2 id="manifesto-title">How I build<span>.</span></h2>
      </header>
      <ol className={styles.principles}>
        {principles.map(({ title, note }, index) => (
          <li key={title} data-reveal>
            <details name="engineering-principle" open={index === 0}>
              <summary>
                <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span>{title}</span>
              </summary>
              <p>{note}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function EngineeringAbout() {
  return (
    <section id="about" className={`page-container ${styles.section}`} aria-labelledby="about-title">
      <header data-reveal className={styles.aboutIntro}>
        <h2 id="about-title">About me<span>.</span></h2>
        <a href="#toolkit">Technical toolkit <ArrowDownRight size={16} aria-hidden="true" /></a>
      </header>
      <div className={styles.aboutProfile}>
        <div data-reveal className={styles.profileStatement}>
          <div className={styles.profileCopy}>
            <p className={styles.profileName}>{profile.name}</p>
            <p className={styles.lede}>I build across the stack and keep coming back to <em>real-time systems.</em></p>
          </div>
          <AboutFigure />
        </div>
        <dl data-reveal className={styles.biography}>
          <div>
            <dt>Education</dt>
            <dd>{education.degree}, {education.institution}.</dd>
          </div>
          <div>
            <dt>Experience</dt>
            <dd>I worked on ERP software at {internship.company} during my <a href="#journey">MERN stack internship</a>.</dd>
          </div>
          <div>
            <dt>Projects</dt>
            <dd>My <a href="#work">selected work</a> spans real-time collaboration, AI tools, and decentralized media.</dd>
          </div>
        </dl>
      </div>
      <section id="toolkit" className={styles.toolkitSection} aria-labelledby="toolkit-title">
        <h3 data-reveal id="toolkit-title" className={styles.toolkitTitle}>Technical toolkit</h3>
        <div className={styles.toolkit}>
          {toolkitGroups.map(({ title, categories }) => (
            <section key={title} data-reveal className={styles.toolkitGroup}>
              <h4>{title}</h4>
              <dl>
                {categories.map((category) => {
                  const entry = toolkit.find(({ name }) => name === category);
                  if (!entry) return null;
                  const Icon = toolkitIcons[category];
                  return (
                    <div key={category}>
                      <dt><Icon size={18} aria-hidden="true" />{category}</dt>
                      <dd><ul>{entry.items.map((item) => <li key={item}>{item}</li>)}</ul></dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          ))}
        </div>
      </section>
    </section>
  );
}
