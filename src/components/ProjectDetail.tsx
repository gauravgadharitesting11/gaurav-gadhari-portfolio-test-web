import { motion, useScroll, useTransform } from "framer-motion";
import { ScrollAnimationWrapper } from "./ScrollAnimationWrapper";
import { ArrowLeft, ExternalLink, Calendar, Users, Play, Heart, BookOpen, CheckCircle, Target, Zap, ChevronDown } from "lucide-react";
import { getProjectById } from "@/lib/siteConfig";
import { useEffect, useRef } from "react";

interface ProjectDetailProps {
  projectId: string;
  onBack: () => void;
}

export const ProjectDetail = ({ projectId, onBack }: ProjectDetailProps) => {
  const project = getProjectById(projectId);
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.6]);

  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <div className="min-h-screen bg-white text-black py-16">
        <div className="max-w-6xl mx-auto px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
            <p className="text-gray-600 mb-8">The project you're looking for doesn't exist.</p>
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

  return (
    <div ref={containerRef} className="relative min-h-screen bg-white overflow-hidden">
      {/* Parallax Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: `url(${project.image})`,
            filter: 'grayscale(100%) brightness(0.3)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/60 to-white/80" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center relative">
          <div className="max-w-7xl mx-auto px-8 text-center">
            {/* Back Button */}
            <motion.button
              onClick={onBack}
              className="absolute top-8 left-8 inline-flex items-center gap-2 text-black hover:text-gray-600 transition-colors back-button z-20"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back</span>
            </motion.button>

            {/* Project Title */}
            <motion.h1 
              className="text-8xl md:text-9xl font-black mb-8 tracking-tight text-black"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              {project.title}
            </motion.h1>

            {/* Project Description */}
            <motion.p 
              className="text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto mb-12 leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            >
              {project.overview}
            </motion.p>

            {/* Stats Grid */}
            <motion.div 
              className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-16"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            >
              {project.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-black mb-1">{stat.value}</p>
                  <p className="text-sm text-gray-600 uppercase tracking-wide">{stat.label}</p>
                </div>
              ))}
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div 
              className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.2 }}
            >
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-black"
              >
                <ChevronDown className="w-6 h-6" />
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Project Details */}
        <section className="bg-white py-32">
          <div className="max-w-6xl mx-auto px-8">
            {/* Achievements */}
            <ScrollAnimationWrapper delay={0.2}>
              <div className="mb-32">
                <h2 className="text-6xl font-black text-black mb-16 text-center">Achievements</h2>
                <div className="grid md:grid-cols-2 gap-8">
                  {project.achievements.map((achievement, index) => (
                    <motion.div 
                      key={index} 
                      className="border-l-4 border-black pl-8 py-4"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      viewport={{ once: true }}
                    >
                      <p className="text-xl text-gray-800 leading-relaxed">{achievement}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </ScrollAnimationWrapper>

            {/* Technologies */}
            <ScrollAnimationWrapper delay={0.3}>
              <div className="mb-32">
                <h2 className="text-6xl font-black text-black mb-16 text-center">Technologies</h2>
                <div className="flex flex-wrap justify-center gap-4">
                  {project.technologies.map((tech, index) => (
                    <motion.span
                      key={index}
                      className="px-6 py-3 bg-black text-white rounded-full text-lg font-medium"
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.05 }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </ScrollAnimationWrapper>

            {/* Challenges & Solutions */}
            <ScrollAnimationWrapper delay={0.4}>
              <div className="grid lg:grid-cols-2 gap-16 mb-32">
                {/* Challenges */}
                <div>
                  <h3 className="text-4xl font-black text-black mb-8">Challenges</h3>
                  <div className="space-y-6">
                    {project.challenges.map((challenge, index) => (
                      <motion.div 
                        key={index} 
                        className="bg-gray-50 p-6 rounded-lg border-l-4 border-red-500"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <p className="text-gray-800">{challenge}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Solutions */}
                <div>
                  <h3 className="text-4xl font-black text-black mb-8">Solutions</h3>
                  <div className="space-y-6">
                    {project.solutions.map((solution, index) => (
                      <motion.div 
                        key={index} 
                        className="bg-black text-white p-6 rounded-lg border-l-4 border-green-500"
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <p className="text-white">{solution}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollAnimationWrapper>

            {/* Call to Action */}
            <ScrollAnimationWrapper delay={0.5}>
              <div className="text-center bg-black text-white p-20 rounded-3xl">
                <h2 className="text-5xl font-black mb-6">Ready to Collaborate?</h2>
                <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
                  Let's work together to create something extraordinary.
                </p>
                <div className="flex justify-center gap-6">
                  <motion.button 
                    className="bg-white text-black px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Get In Touch
                  </motion.button>
                  <motion.button 
                    className="border-2 border-white text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-white hover:text-black transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View More Projects
                  </motion.button>
                </div>
              </div>
            </ScrollAnimationWrapper>
          </div>
        </section>
      </div>
    </div>
  );
};
