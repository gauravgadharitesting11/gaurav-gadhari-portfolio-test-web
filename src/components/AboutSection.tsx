import { ScrollAnimationWrapper } from "./ScrollAnimationWrapper";
import { aboutConfig } from "@/lib/siteConfig";

export const AboutSection = () => {
  return (
    <section className="py-32 bg-black text-white">
      <div className="max-w-4xl mx-auto px-8">
        <ScrollAnimationWrapper>
          <h2 className="text-5xl md:text-7xl font-bold mb-16 text-center">About</h2>
        </ScrollAnimationWrapper>
        
        <div className="space-y-8 text-lg md:text-xl leading-relaxed">
          {aboutConfig.paragraphs.map((paragraph, index) => (
            <ScrollAnimationWrapper key={index} delay={0.2 * (index + 1)}>
              <p>{paragraph}</p>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};