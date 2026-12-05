import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { EngineeringAbout, EngineeringManifesto } from "@/components/sections/engineering";
import { Hero } from "@/components/sections/hero";
import { Journey } from "@/components/sections/journey";
import { SelectedWork } from "@/components/sections/selected-work";
import { Flashlight } from "@/components/ui/flashlight";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export default function Home() {
  return (
    <div id="top">
      <div className="opening-count" aria-hidden="true"><span>dp.</span></div>
      <Flashlight />
      <ScrollReveal />
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <SelectedWork />
        <Journey />
        <EngineeringManifesto />
        <EngineeringAbout />
      </main>
      <SiteFooter />
    </div>
  );
}
