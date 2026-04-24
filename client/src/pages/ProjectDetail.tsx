import { useRoute, Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Lightbulb, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import ProjectDetailSkeleton from "@/components/ProjectDetailSkeleton";
import type { Project } from "@shared/schema";
import { useState } from "react";

export default function ProjectDetail() {
  const [, params] = useRoute("/projects/:id");
  const projectId = params?.id;
  const [isFullscreen, setIsFullscreen] = useState(false);

  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const project = projects.find((p) => p.id === projectId);
  const currentIndex = projects.findIndex((p) => p.id === projectId);
  const nextProject = currentIndex >= 0 && currentIndex < projects.length - 1 
    ? projects[currentIndex + 1] 
    : null;

  // Check if this is UX Report (special case with tabs)
  const isUXReport = project?.id === "ux-report-design-project" && 
                     (project.figmaEmbedUrl || project.prototypeEmbedUrl);

  if (isLoading) {
    return <ProjectDetailSkeleton />;
  }

  if (!project) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 md:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects">
            <Button variant="outline">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Projects
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // UX Report with tabs layout
  if (isUXReport) {
    return (
      <div className="min-h-screen pt-32 pb-20 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <Link href="/projects" data-testid="link-back-to-projects">
            <Button variant="ghost" className="mb-8 -ml-4 group">
              <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
              Back to Projects
            </Button>
          </Link>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-3 mb-12" data-testid="tabs-project-navigation">
              <TabsTrigger value="overview" data-testid="tab-trigger-overview">Overview</TabsTrigger>
              <TabsTrigger value="case-study" data-testid="tab-trigger-case-study">Case Study</TabsTrigger>
              <TabsTrigger value="prototype" data-testid="tab-trigger-prototype">Prototype</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-12" data-testid="tab-content-overview">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  data-testid="img-project-hero"
                />
              </div>

              <div className="grid md:grid-cols-3 gap-12">
                <div className="md:col-span-2 space-y-8">
                  <div>
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" data-testid="text-project-title">
                      {project.title}
                    </h1>
                    <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-project-description">
                      {project.description}
                    </p>
                  </div>

                  {project.keyInnovation && (
                    <Card className="p-6 backdrop-blur-md bg-primary/5 border-primary/20 hover-elevate">
                      <div className="flex gap-4">
                        <div className="h-10 w-10 rounded-md bg-primary/20 flex items-center justify-center flex-shrink-0">
                          <Lightbulb className="h-5 w-5 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                        </div>
                        <div className="space-y-2">
                          <h3 className="font-semibold text-sm uppercase tracking-wide text-primary">
                            Key Innovation
                          </h3>
                          <p className="text-foreground leading-relaxed" data-testid="text-key-innovation">
                            {project.keyInnovation}
                          </p>
                        </div>
                      </div>
                    </Card>
                  )}

                  <div className="prose prose-lg max-w-none">
                    <h2 className="text-2xl font-bold mb-4">Project Overview</h2>
                    <p className="text-foreground leading-relaxed" data-testid="text-project-long-description">
                      {project.longDescription}
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {project.role && (
                    <Card className="p-6 space-y-2 hover-elevate">
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Role</h3>
                      <p className="text-lg font-medium" data-testid="text-project-role">{project.role}</p>
                    </Card>
                  )}
                  {project.duration && (
                    <Card className="p-6 space-y-2 hover-elevate">
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Duration</h3>
                      <p className="text-lg font-medium" data-testid="text-project-duration">{project.duration}</p>
                    </Card>
                  )}
                  {project.client && (
                    <Card className="p-6 space-y-2 hover-elevate">
                      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Client</h3>
                      <p className="text-lg font-medium" data-testid="text-project-client">{project.client}</p>
                    </Card>
                  )}
                  <Card className="p-6 space-y-3 hover-elevate">
                    <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="secondary" data-testid={`badge-tech-${tech}`}>
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Case Study Tab - Fullscreen Figma Embed */}
            <TabsContent value="case-study" className="w-full -mx-6 md:-mx-8" data-testid="tab-content-case-study">
              {project.figmaEmbedUrl && (
                <div 
                  className="relative w-screen overflow-y-auto bg-background" 
                  style={{ height: 'calc(100vh - 140px)', marginLeft: 'calc(-50vw + 50%)' }}
                >
                  <iframe
                    src={`${project.figmaEmbedUrl}&hide-ui=1`}
                    className="w-full"
                    style={{ height: '6000px' }}
                    allowFullScreen
                    data-testid="iframe-case-study-embed"
                    title="Project Case Study"
                  />
                </div>
              )}
            </TabsContent>

            {/* Prototype Tab */}
            <TabsContent value="prototype" className="space-y-8" data-testid="tab-content-prototype">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight mb-4">Interactive Prototype</h2>
                  <p className="text-lg text-muted-foreground">
                    Experience the interactive prototype and explore the design in action.
                  </p>
                </div>
                <Dialog open={isFullscreen} onOpenChange={setIsFullscreen}>
                  <DialogTrigger asChild>
                    <Button size="lg" variant="outline" data-testid="button-view-fullscreen">
                      <Maximize2 className="mr-2 h-4 w-4" />
                      View Fullscreen
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-[95vw] max-h-[95vh] w-full h-full p-0">
                    <div className="w-full h-full rounded-lg overflow-hidden">
                      {project.prototypeEmbedUrl && (
                        <iframe
                          src={project.prototypeEmbedUrl}
                          className="w-full h-full"
                          allowFullScreen
                          data-testid="iframe-prototype-fullscreen"
                          title="Prototype Fullscreen"
                        />
                      )}
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {project.prototypeEmbedUrl && (
                <div className="relative">
                  {/* MacBook Frame Mockup */}
                  <div className="relative mx-auto max-w-6xl">
                    {/* MacBook Top (Screen) */}
                    <div className="relative rounded-t-2xl bg-gradient-to-b from-gray-800 to-gray-900 p-2 shadow-2xl">
                      {/* Screen Bezel */}
                      <div className="relative rounded-lg bg-black p-1.5 shadow-inner">
                        {/* Prototype */}
                        <div className="relative aspect-video rounded-md overflow-hidden bg-muted">
                          <iframe
                            src={`${project.prototypeEmbedUrl}&scaling=scale-down-width&hide-ui=1`}
                            className="w-full h-full"
                            allowFullScreen
                            data-testid="iframe-prototype-embed"
                            title="Project Prototype"
                          />
                        </div>
                      </div>
                      {/* Webcam notch */}
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-4 bg-gray-900 rounded-b-xl" />
                    </div>
                    
                    {/* MacBook Bottom (Keyboard base) */}
                    <div className="h-2 bg-gradient-to-b from-gray-700 to-gray-800 rounded-b-xl shadow-lg" />
                    <div className="h-0.5 bg-gray-600 rounded-b-lg mx-6" />
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>

          {nextProject && (
            <section className="mt-20 pt-12 border-t border-border">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground uppercase tracking-wide">Next Project</p>
                  <h3 className="text-2xl md:text-3xl font-bold" data-testid="text-next-project-title">
                    {nextProject.title}
                  </h3>
                </div>
                <Link href={`/projects/${nextProject.id}`} data-testid="link-next-project">
                  <Button size="lg" className="group">
                    View Project
                    <ArrowLeft className="ml-2 h-4 w-4 rotate-180 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </section>
          )}
        </div>
      </div>
    );
  }

  // Default project layout (non-UX Report)
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-8">
      <div className="max-w-6xl mx-auto">
        <Link href="/projects" data-testid="link-back-to-projects">
          <Button variant="ghost" className="mb-8 -ml-4 group">
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            Back to Projects
          </Button>
        </Link>

        <div className="relative aspect-video rounded-2xl overflow-hidden mb-12 bg-muted">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
            data-testid="img-project-hero"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div className="md:col-span-2 space-y-8">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" data-testid="text-project-title">
                {project.title}
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed" data-testid="text-project-description">
                {project.description}
              </p>
            </div>

            <div className="prose prose-lg max-w-none">
              <p className="text-foreground leading-relaxed" data-testid="text-project-long-description">
                {project.longDescription}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {project.role && (
              <Card className="p-6 space-y-2 hover-elevate">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Role</h3>
                <p className="text-lg font-medium" data-testid="text-project-role">{project.role}</p>
              </Card>
            )}
            {project.duration && (
              <Card className="p-6 space-y-2 hover-elevate">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Duration</h3>
                <p className="text-lg font-medium" data-testid="text-project-duration">{project.duration}</p>
              </Card>
            )}
            {project.client && (
              <Card className="p-6 space-y-2 hover-elevate">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Client</h3>
                <p className="text-lg font-medium" data-testid="text-project-client">{project.client}</p>
              </Card>
            )}
            <Card className="p-6 space-y-3 hover-elevate">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <Badge key={index} variant="secondary" data-testid={`badge-tech-${tech}`}>
                    {tech}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {project.figmaEmbedUrl && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-8" data-testid="text-case-study-title">
              Case Study
            </h2>
            <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted border border-border">
              <iframe
                src={project.figmaEmbedUrl}
                className="w-full h-full"
                allowFullScreen
                data-testid="iframe-figma-embed"
                title="Project Case Study"
              />
            </div>
          </section>
        )}

        {nextProject && (
          <section className="mt-20 pt-12 border-t border-border">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground uppercase tracking-wide">Next Project</p>
                <h3 className="text-2xl md:text-3xl font-bold" data-testid="text-next-project-title">
                  {nextProject.title}
                </h3>
              </div>
              <Link href={`/projects/${nextProject.id}`} data-testid="link-next-project">
                <Button size="lg" className="group">
                  View Project
                  <ArrowLeft className="ml-2 h-4 w-4 rotate-180 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
