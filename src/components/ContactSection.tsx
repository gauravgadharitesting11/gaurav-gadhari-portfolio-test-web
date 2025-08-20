import { motion } from "framer-motion";
import { ScrollAnimationWrapper } from "./ScrollAnimationWrapper";
import { contactConfig } from "@/lib/siteConfig";
import { Mail } from "lucide-react";

export const ContactSection = () => {
  return (
    <section className="py-32 bg-white text-black">
      <div className="max-w-4xl mx-auto px-8 text-center">
        <ScrollAnimationWrapper>
          <h2 className="text-5xl md:text-7xl font-bold mb-8">{contactConfig.title}</h2>
        </ScrollAnimationWrapper>
        
        <ScrollAnimationWrapper delay={0.2}>
          <p className="text-xl md:text-2xl mb-12 text-gray-600">
            {contactConfig.subtitle}
          </p>
        </ScrollAnimationWrapper>
        
        <ScrollAnimationWrapper delay={0.4}>
          <motion.a 
            href={`mailto:${contactConfig.email}`}
            className="inline-flex items-center gap-3 bg-black text-white px-8 py-4 text-lg font-medium hover:bg-gray-800 transition-colors mb-12"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Mail className="w-5 h-5" />
            Get In Touch
          </motion.a>
        </ScrollAnimationWrapper>
        
        <ScrollAnimationWrapper delay={0.6}>
          <div className="flex justify-center space-x-8">
            {contactConfig.socialLinks.map((social, index) => (
              <motion.a
                key={social.name}
                href={social.url}
                className="w-12 h-12 border border-black flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                style={{ '--hover-color': social.color } as React.CSSProperties}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.6 }}
                viewport={{ once: true }}
              >
                <social.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </div>
        </ScrollAnimationWrapper>
      </div>
    </section>
  );
};