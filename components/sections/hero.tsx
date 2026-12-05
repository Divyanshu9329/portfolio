import Image from "next/image";
import { Download } from "lucide-react";
import portrait from "@/public/images/profile/Monochrome Corporate Portrait.png";
import { profile } from "@/data/profile";
import { PortraitTilt } from "@/components/ui/portrait-tilt";

export function Hero() {
  const surname = <>Pandey<span className="hero-period">.</span></>;

  return (
    <section className="page-container hero" aria-labelledby="hero-title">
      <div className="hero-masthead metadata">
        <p><span className="hero-index" aria-hidden="true">01 / </span>{profile.title}</p>
      </div>

      <div className="editorial-grid hero-grid">
        <h1 id="hero-title" className="hero-title">
          <span className="identity-first"><span>Divyanshu</span></span>{" "}
          <span className="identity-last"><span className="identity-glyphs">{surname}</span></span>
        </h1>

        <PortraitTilt>
          <figure className="portrait">
            <Image
              src={portrait}
              alt="Monochrome portrait of Divyanshu Pandey"
              sizes="(min-width: 1440px) 420px, (min-width: 900px) 34vw, (min-width: 520px) 340px, 78vw"
              preload
            />
          </figure>
          <div className="portrait-contrast" aria-hidden="true">
            <span className="identity-last identity-last-overlay">
              <span className="identity-glyphs">{surname}</span>
            </span>
          </div>
        </PortraitTilt>

        <p className="hero-statement">
          {profile.statement[0]}<br />
          <em>{profile.statement[1]}</em>
        </p>

        <div className="hero-about">
          <p className="hero-intro">{profile.introduction}</p>
        </div>

        <div className="hero-actions">
          <div className="hero-primary">
            <a className="explore-work" href="#work">Explore work</a>
            <a className="resume-link" href={profile.resume}>View résumé</a>
            <a className="resume-link" href={profile.resume} download="Divyanshu-Pandey-Resume.pdf" aria-label="Download résumé PDF">
              <Download size={16} aria-hidden="true" /> Download
            </a>
          </div>
          <ul className="hero-links" aria-label="Professional and contact links">
            <li><a href={profile.github}>GitHub</a></li>
            <li><a href={profile.linkedin}>LinkedIn</a></li>
            <li><a href={`mailto:${profile.email}`}>Email</a></li>
          </ul>
        </div>
      </div>
    </section>
  );
}
