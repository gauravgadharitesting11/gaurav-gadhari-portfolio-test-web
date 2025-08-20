import { ProjectDetail } from "@/components/ProjectDetail";
import { useLenisScroll } from "@/hooks/useLenisScroll";
import { usePageTransition } from "@/hooks/usePageTransition";
import { useNavigate, useParams } from "react-router-dom";
import NotFound from "./NotFound";
import { useEffect } from "react";

const ProjectPage = () => {
  useLenisScroll();
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const containerRef = usePageTransition();

  // Scroll to top when project changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [projectId]);

  const handleBack = () => {
    navigate('/');
  };

  if (!projectId) {
    return <NotFound />;
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-white page-container">
      <ProjectDetail projectId={projectId} onBack={handleBack} />
    </div>
  );
};

export default ProjectPage;
