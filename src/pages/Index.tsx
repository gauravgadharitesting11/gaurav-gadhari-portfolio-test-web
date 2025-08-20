import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ContactSection } from "@/components/ContactSection";
import { useLenisScroll } from "@/hooks/useLenisScroll";
import { usePageTransition } from "@/hooks/usePageTransition";

const Index = () => {
  useLenisScroll();
  const containerRef = usePageTransition();

  return (
    <div ref={containerRef} className="min-h-screen bg-white page-container">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
};

export default Index;
