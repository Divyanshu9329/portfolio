import { ThemeSelect } from "@/components/ui/theme-select";

function SectionLinks() {
  return (
    <ul className="section-links">
      <li><a href="#work">Work</a></li>
      <li><a href="#journey">Journey</a></li>
      <li><a href="#about">About</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  );
}

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <a className="monogram" href="#top" aria-label="Divyanshu Pandey, back to top">dp.</a>
        <nav aria-label="Main navigation">
          <div className="desktop-navigation"><SectionLinks /></div>
          <details className="mobile-navigation">
            <summary>Menu</summary>
            <SectionLinks />
          </details>
        </nav>
        <ThemeSelect />
      </div>
    </header>
  );
}
