import { 
  Camera, 
  Edit3, 
  Target, 
  Search, 
  MessageCircle, 
  Monitor, 
  Zap, 
  Mic, 
  Users, 
  TrendingUp,
  Lightbulb,
  Heart,
  Calendar,
  Play,
  BookOpen,
  Youtube,
  Instagram,
  Twitter,
  Linkedin,
  Mail
} from "lucide-react";

// Import project images
import techReviewImage from "../assets/tech-review.jpg";
import behindScenesImage from "../assets/behind-scenes.jpg";
import collaborationImage from "../assets/collaboration.jpg";
import educationalImage from "../assets/educational.jpg";
import videoEditingImage from "../assets/video-editing.jpg";

// Site metadata
export const siteMetadata = {
  title: "Gaurav Gadhari - YouTuber & Content Creator",
  description: "Creating videos that inspire, entertain, and connect. Professional YouTuber specializing in tech reviews, educational content, and behind-the-scenes storytelling.",
  author: "Gaurav Gadhari",
  siteUrl: "https://gauravgadhari.com",
  image: "/og-image.jpg",
  twitterHandle: "@gauravgadhari",
  email: "gaurav@example.com"
};

// Hero section configuration
export const heroConfig = {
  name: "Gaurav Gadhari T11",
  title: "YouTuber",
  tagline: "Creating videos that inspire, entertain, and connect.",
  typingSpeed: 50
};

// About section content
export const aboutConfig = {
  paragraphs: [
    "My journey into YouTube began with a simple passion for storytelling and connecting with people. What started as a creative outlet has evolved into a platform where I share my experiences, insights, and perspectives with a growing community of viewers who inspire me every day.",
    "I create content that spans various topics, always with the goal of adding value to my audience's lives. Whether it's through educational content, entertainment, or behind-the-scenes glimpses into my creative process, every video is crafted with intention and care.",
    "My passion lies in the art of visual storytelling and the incredible potential of digital platforms to bring people together. Through my content, I aim to inspire creativity, foster meaningful conversations, and build a community where everyone feels heard and valued."
  ]
};

// Skills configuration
export const skillsConfig = {
  skills: [
    { 
      name: "Video Editing", 
      icon: Edit3,
      hasDetail: true,
      detailComponent: "VideoEditingSkillDetail"
    },
    { 
      name: "Scriptwriting", 
      icon: MessageCircle,
      hasDetail: true,
      detailComponent: "ScriptwritingSkillDetail"
    },
    { name: "Content Strategy", icon: Target },
    { name: "SEO Optimization", icon: Search },
    { name: "Storytelling", icon: Lightbulb },
    { name: "Premiere Pro", icon: Monitor },
    { name: "After Effects", icon: Zap },
    { name: "Public Speaking", icon: Mic },
    { name: "Community Building", icon: Users },
    { name: "Analytics", icon: TrendingUp },
    { name: "Creative Direction", icon: Camera },
    { name: "Audience Engagement", icon: Heart }
  ]
};

// Projects configuration
export const projectsConfig = {
  projects: [
    {
      id: "video-editing",
      title: "Video Editing Mastery Tutorial",
      description: "A comprehensive series diving deep into professional video editing techniques, workflows, and creative storytelling methods.",
      image: videoEditingImage,
      path: "/project/video-editing",
      stats: [
        { icon: Calendar, label: "2024", value: "2024" },
        { icon: Users, label: "Views", value: "100K+" },
        { icon: Play, label: "Episodes", value: "15" }
      ],
      overview: "A comprehensive series diving deep into professional video editing techniques, workflows, and creative storytelling methods that have transformed my content creation process.",
      achievements: [
        "Mastered advanced editing techniques",
        "Improved workflow efficiency by 40%",
        "Created signature editing style",
        "Trained 500+ aspiring editors"
      ],
      technologies: ["Adobe Premiere Pro", "After Effects", "DaVinci Resolve", "Motion Graphics"],
      challenges: [
        "Learning complex software interfaces",
        "Optimizing workflow for efficiency",
        "Developing unique visual style",
        "Balancing quality with deadlines"
      ],
      solutions: [
        "Created custom workspace layouts",
        "Developed reusable templates and presets",
        "Established consistent brand guidelines",
        "Implemented time management systems"
      ]
    },
    {
      id: "tech-review",
      title: "Tech Review Series",
      description: "In-depth reviews of the latest gadgets and technology, helping viewers make informed purchasing decisions.",
      image: techReviewImage,
      path: "/project/tech-review",
      stats: [
        { icon: Calendar, label: "2023-2024", value: "2023-2024" },
        { icon: Users, label: "Views", value: "500K+" },
        { icon: Play, label: "Reviews", value: "25+" },
        { icon: Heart, label: "Satisfaction", value: "98%" }
      ],
      overview: "This series focuses on in-depth analysis of consumer electronics, from smartphones to laptops, smart home devices, and emerging technologies. Each review includes hands-on testing, performance benchmarks, and practical usage scenarios.",
      achievements: [
        "Helped 10,000+ viewers make purchase decisions",
        "Featured by major tech publications",
        "Partnership with leading tech brands",
        "98% viewer satisfaction rate"
      ],
      technologies: ["4K Camera Equipment", "Testing Software", "Analytics Tools", "Editing Suite"],
      challenges: [
        "Staying current with rapid tech changes",
        "Providing unbiased, honest reviews",
        "Managing relationships with brands",
        "Creating engaging content consistently"
      ],
      solutions: [
        "Established rigorous testing protocols",
        "Maintained editorial independence",
        "Built transparent brand relationships",
        "Developed content calendar system"
      ]
    },
    {
      id: "behind-scenes",
      title: "Behind the Scenes",
      description: "A documentary-style series showcasing the creative process behind content creation and the YouTuber journey.",
      image: behindScenesImage,
      path: "/project/behind-scenes",
      stats: [
        { icon: Calendar, label: "2023-2024", value: "2023-2024" },
        { icon: Users, label: "Views", value: "300K+" },
        { icon: Play, label: "Episodes", value: "12" },
        { icon: Heart, label: "Engagement", value: "95%" }
      ],
      overview: "An intimate documentary-style series that pulls back the curtain on content creation, revealing the challenges, triumphs, and authentic moments behind every video.",
      achievements: [
        "95% audience engagement rate",
        "Featured in YouTube Creator Spotlight",
        "Inspired 100+ new creators",
        "Built authentic community connection"
      ],
      technologies: ["Documentary Equipment", "Storytelling Tools", "Community Platforms", "Analytics"],
      challenges: [
        "Balancing transparency with privacy",
        "Maintaining authenticity in content",
        "Managing community expectations",
        "Creating compelling narratives"
      ],
      solutions: [
        "Established clear boundaries",
        "Developed authentic storytelling approach",
        "Built supportive community guidelines",
        "Created narrative arc planning system"
      ]
    },
    {
      id: "collaboration",
      title: "Collaboration Special",
      description: "A unique collaboration project bringing together multiple creators for a meaningful cause and community impact.",
      image: collaborationImage,
      path: "/project/collaboration",
      stats: [
        { icon: Calendar, label: "2024", value: "2024" },
        { icon: Users, label: "Reach", value: "1M+" },
        { icon: Play, label: "Videos", value: "8" },
        { icon: Heart, label: "Impact", value: "$50K" }
      ],
      overview: "This special series united creators from different niches - tech, lifestyle, education, and entertainment - to produce collaborative content that transcended individual audiences and created a broader impact.",
      achievements: [
        "Reached 1M+ combined audience",
        "Raised $50K for charity",
        "Featured on YouTube's trending page",
        "Created lasting creator partnerships"
      ],
      technologies: ["Collaboration Tools", "Project Management", "Multi-platform Publishing", "Analytics"],
      challenges: [
        "Coordinating multiple creators",
        "Aligning different content styles",
        "Managing project timelines",
        "Ensuring consistent quality"
      ],
      solutions: [
        "Established clear communication protocols",
        "Created unified brand guidelines",
        "Implemented project management system",
        "Developed quality assurance processes"
      ]
    },
    {
      id: "educational",
      title: "Educational Content",
      description: "Comprehensive tutorials and educational videos designed to teach valuable skills to the YouTube community.",
      image: educationalImage,
      path: "/project/educational",
      stats: [
        { icon: Calendar, label: "2022-2024", value: "2022-2024" },
        { icon: Users, label: "Views", value: "750K+" },
        { icon: Play, label: "Tutorials", value: "50+" },
        { icon: BookOpen, label: "Skills", value: "20+" }
      ],
      overview: "A comprehensive educational series designed to teach valuable skills to the YouTube community, from content creation fundamentals to advanced techniques and strategies.",
      achievements: [
        "Created 50+ comprehensive tutorials",
        "Taught 20+ different skills",
        "Built engaged learning community",
        "Achieved 95% completion rate"
      ],
      technologies: ["Screen Recording", "Educational Platforms", "Interactive Tools", "Assessment Systems"],
      challenges: [
        "Making complex topics accessible",
        "Engaging diverse learning styles",
        "Measuring learning outcomes",
        "Scaling educational content"
      ],
      solutions: [
        "Developed progressive learning paths",
        "Created multi-format content",
        "Implemented feedback systems",
        "Built scalable content framework"
      ]
    }
  ]
};

// Contact configuration
export const contactConfig = {
  title: "Let's Collaborate",
  subtitle: "Ready to create something amazing together? Let's connect.",
  email: "gaurav@example.com",
  socialLinks: [
    { name: "YouTube", icon: Youtube, url: "#", color: "#FF0000" },
    { name: "Instagram", icon: Instagram, url: "#", color: "#E4405F" },
    { name: "Twitter", icon: Twitter, url: "#", color: "#1DA1F2" },
    { name: "LinkedIn", icon: Linkedin, url: "#", color: "#0077B5" }
  ]
};

// Navigation configuration
export const navigationConfig = {
  sections: [
    { id: "home", label: "Home", path: "/" },
    { id: "about", label: "About", path: "/#about" },
    { id: "skills", label: "Skills", path: "/#skills" },
    { id: "projects", label: "Projects", path: "/#projects" },
    { id: "contact", label: "Contact", path: "/#contact" }
  ]
};

// Animation configuration
export const animationConfig = {
  scrollAnimation: {
    duration: 0.6,
    easing: [0.25, 0.46, 0.45, 0.94],
    viewport: {
      once: true,
      margin: "-100px 0px -100px 0px",
      amount: 0.3
    }
  },
  hoverAnimation: {
    scale: 1.05,
    duration: 0.3
  }
};

// Utility functions
export const getProjectById = (id: string) => {
  return projectsConfig.projects.find(project => project.id === id);
};

export const getAllProjects = () => {
  return projectsConfig.projects;
};

export const getSkillByName = (name: string) => {
  return skillsConfig.skills.find(skill => skill.name === name);
};

export const getAllSkills = () => {
  return skillsConfig.skills;
};
