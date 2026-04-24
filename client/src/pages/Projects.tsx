import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import ProjectCard from "@/components/ProjectCard";
import ProjectCardSkeleton from "@/components/ProjectCardSkeleton";
import { Card } from "@/components/ui/card";
import type { Project } from "@shared/schema";
import { Divider } from "@/components/Divider";

export default function Projects() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12 md:mb-16 space-y-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight" data-testid="text-projects-title">
            All Projects
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-projects-subtitle">
            Explore my portfolio of design and development work. Each project represents a unique 
            challenge and creative solution.
          </p>
        </div>

        <Divider />

        {isLoading ? (
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            {[1, 2, 3, 4].map((i) => (
              <ProjectCardSkeleton key={i} />
            ))}
          </div>
        ) : projects.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-lg text-muted-foreground">No projects available yet.</p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-12 md:gap-16" data-testid="grid-all-projects">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
