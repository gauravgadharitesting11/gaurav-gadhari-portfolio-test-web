import { motion } from "framer-motion";
import { ScrollAnimationWrapper } from "./ScrollAnimationWrapper";
import { useNavigate } from "react-router-dom";
import { getAllProjects } from "@/lib/siteConfig";

export const ProjectsSection = () => {
  const navigate = useNavigate();
  const projects = getAllProjects();

  const handleProjectClick = (path: string) => {
    navigate(path);
  };

  return (
    <section className="py-32 bg-black text-white">
      <div className="max-w-6xl mx-auto px-8">
        <ScrollAnimationWrapper>
          <h2 className="text-5xl md:text-7xl font-bold mb-16 text-center">Projects</h2>
        </ScrollAnimationWrapper>
        
        <div className="grid md:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <ScrollAnimationWrapper key={project.title} delay={index * 0.2}>
              <motion.div 
                className="group cursor-pointer project-card"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                onClick={() => handleProjectClick(project.path)}
              >
                <div className="aspect-video bg-white mb-6 overflow-hidden">
                  <motion.img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover filter grayscale blur-sm group-hover:blur-none transition-all duration-500 project-image"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  />
                </div>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-gray-300 transition-colors">
                  {project.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>
              </motion.div>
            </ScrollAnimationWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};