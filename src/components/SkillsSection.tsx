import { motion } from "framer-motion";
import { ScrollAnimationWrapper } from "./ScrollAnimationWrapper";
import { useState } from "react";
import { SkillDetail } from "./SkillDetail";
import { getAllSkills } from "@/lib/siteConfig";

export const SkillsSection = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const skills = getAllSkills();

  if (selectedSkill) {
    return <SkillDetail skillName={selectedSkill} onBack={() => setSelectedSkill(null)} />;
  }

  return (
    <section className="py-32 bg-white text-black">
      <div className="max-w-6xl mx-auto px-8">
        <ScrollAnimationWrapper>
          <h2 className="text-5xl md:text-7xl font-bold mb-16 text-center">Skills</h2>
        </ScrollAnimationWrapper>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <ScrollAnimationWrapper key={skill.name} delay={index * 0.1}>
              <motion.div 
                className="text-center p-6 border border-black hover:bg-black hover:text-white transition-all duration-300 cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedSkill(skill.name)}
              >
                <skill.icon className="w-12 h-12 mx-auto mb-4" />
                <p className="font-medium text-sm md:text-base">{skill.name}</p>
              </motion.div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};