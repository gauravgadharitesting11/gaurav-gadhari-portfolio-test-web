import { motion } from "framer-motion";
import { ScrollAnimationWrapper } from "./ScrollAnimationWrapper";
import { ArrowLeft, CheckCircle, Target, Zap, Users, TrendingUp } from "lucide-react";
import { getSkillByName } from "@/lib/siteConfig";

interface SkillDetailProps {
  skillName: string;
  onBack: () => void;
}

export const SkillDetail = ({ skillName, onBack }: SkillDetailProps) => {
  const skill = getSkillByName(skillName);

  if (!skill) {
    return (
      <div className="min-h-screen bg-white text-black py-16">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Skill Not Found</h1>
            <p className="text-gray-600 mb-8">The skill you're looking for doesn't exist.</p>
            <button
              onClick={onBack}
              className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Skill-specific data
  const skillData = {
    "Video Editing": {
      description: "Professional video editing expertise with advanced techniques and creative storytelling.",
      expertise: [
        "Adobe Premiere Pro Mastery",
        "After Effects Animation",
        "Color Grading & Correction",
        "Motion Graphics Design",
        "Video Compression & Optimization",
        "Multi-camera Editing"
      ],
      tools: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Final Cut Pro"],
      experience: "5+ years",
      projects: "100+ videos edited"
    },
    "Scriptwriting": {
      description: "Compelling scriptwriting that engages audiences and tells powerful stories.",
      expertise: [
        "Story Structure & Narrative Arc",
        "Character Development",
        "Dialogue Writing",
        "Pacing & Timing",
        "Genre-specific Writing",
        "Collaborative Script Development"
      ],
      tools: ["Final Draft", "Celtx", "Google Docs", "Storyboarding Tools"],
      experience: "4+ years",
      projects: "200+ scripts written"
    }
  };

  const data = skillData[skillName as keyof typeof skillData];

  return (
    <section className="min-h-screen bg-white text-black py-16">
      <div className="max-w-6xl mx-auto px-8">
        {/* Back Button */}
        <ScrollAnimationWrapper>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-black transition-colors mb-12 back-button"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Skills
          </button>
        </ScrollAnimationWrapper>

        {/* Hero Section */}
        <ScrollAnimationWrapper delay={0.1}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-black text-white rounded-full mb-8">
              <skill.icon className="w-12 h-12" />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">{skill.name}</h1>
            {data && (
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {data.description}
              </p>
            )}
          </div>
        </ScrollAnimationWrapper>

        {data && (
          <div className="space-y-16">
            {/* Expertise */}
            <ScrollAnimationWrapper delay={0.2}>
              <div className="bg-gradient-to-r from-gray-50 to-white p-8 rounded-2xl">
                <h2 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Target className="w-8 h-8 text-blue-600" />
                  Areas of Expertise
                </h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {data.expertise.map((item, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <p className="text-gray-700">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimationWrapper>

            {/* Tools & Experience */}
            <ScrollAnimationWrapper delay={0.3}>
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Tools */}
                <div className="bg-blue-50 p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold mb-4 text-blue-800 flex items-center gap-3">
                    <Zap className="w-6 h-6" />
                    Tools & Software
                  </h3>
                  <div className="flex flex-wrap gap-3">
                    {data.tools.map((tool, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Experience */}
                <div className="bg-green-50 p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold mb-4 text-green-800 flex items-center gap-3">
                    <TrendingUp className="w-6 h-6" />
                    Experience
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Users className="w-5 h-5 text-green-600" />
                      <span className="text-green-700">{data.experience} of experience</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span className="text-green-700">{data.projects} completed</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>

            {/* Call to Action */}
            <ScrollAnimationWrapper delay={0.4}>
              <div className="text-center bg-black text-white p-12 rounded-2xl">
                <h2 className="text-3xl font-bold mb-4">Ready to Collaborate?</h2>
                <p className="text-xl text-gray-300 mb-8">
                  Let's work together to create amazing content.
                </p>
                <div className="flex justify-center gap-4">
                  <button className="bg-white text-black px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                    Get In Touch
                  </button>
                  <button className="border border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition-colors">
                    View Projects
                  </button>
                </div>
              </div>
            </ScrollAnimationWrapper>
          </div>
        )}
      </div>
    </section>
  );
};
