import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className={`page-container ${styles.footer}`}>
      <div className={styles.contact}>
        <div className={styles.mark} aria-hidden="true">dp<span>.</span></div>
        <div className={styles.details}>
          <h2 id="contact-title">Contact</h2>
          <a className={styles.email} href={`mailto:${profile.email}`}>
            <span>{profile.email}</span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <ul className={styles.links} aria-label="Profiles and repositories">
            <li><a href={profile.github}>GitHub <ArrowUpRight size={15} aria-hidden="true" /></a></li>
            <li><a href={profile.linkedin}>LinkedIn <ArrowUpRight size={15} aria-hidden="true" /></a></li>
            {projects.map(({ id, name, repository }) => repository && (
              <li key={id}><a href={repository}>{name} source <ArrowUpRight size={15} aria-hidden="true" /></a></li>
            ))}
          </ul>
        </div>
      </div>
      <div className={styles.signature}>
        <p>{profile.name}</p>
        <a href="#top">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
