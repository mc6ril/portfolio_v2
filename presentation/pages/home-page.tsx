import { ContactSection } from "@/modules/home/sections/contact-section";
import { ExperienceSection } from "@/modules/home/sections/experience-section";
import { HeroSection } from "@/modules/home/sections/hero-section";
import { ProjectsSection } from "@/modules/home/sections/projects-section";
import { TechStackSection } from "@/modules/home/sections/tech-stack-section";
import { ValuePillarsSection } from "@/modules/home/sections/value-pillars-section";
import { SiteFooter } from "@/presentation/layout/site-footer";
import { SiteHeader } from "@/presentation/layout/site-header";

export const HomePage = () => {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <ValuePillarsSection />
        <ProjectsSection />
        <ExperienceSection />
        <TechStackSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  );
};
