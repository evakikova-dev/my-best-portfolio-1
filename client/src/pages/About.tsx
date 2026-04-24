import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Mail, Sparkles, GraduationCap, Target, Award, Globe, Heart } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Divider } from "@/components/Divider";

interface Course {
  name: string;
  date?: string;
}

interface Education {
  institution: string;
  role: string;
  period: string;
  courses: Course[];
}

function FadeInSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        }
      });
    });

    const currentRef = domRef.current;
    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [delay]);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {children}
    </div>
  );
}

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const education: Education[] = [
    {
      institution: "SoftUni Creative",
      role: "User Experience Designer",
      period: "Mar 2024 - Aug 2025",
      courses: [
        { name: "Design Fundamentals" },
        { name: "UI Design Advanced" },
        { name: "UX Design Advanced" }
      ]
    },
    {
      institution: "SoftUni AI",
      role: "AI in Everyday Life and Business",
      period: "Mar 2025 – May 2025",
      courses: [
        { name: "Prompt Engineering" },
        { name: "Vibe Coding", date: "September 2025" }
      ]
    }
  ];

  const skills = [
    "User Interface Design",
    "Visual Design",
    "Wireframing & Prototyping",
    "Design Systems",
    "Product Design",
    "User Experience (UX)",
    "UX Research",
    "Interaction Design",
    "Prompt Engineering",
    "Vibe Coding"
  ];

  const tools = [
    { name: "Figma", icon: "https://www.figma.com/api/mcp/asset/509ca991-9f70-436b-9cb0-e9c0af7669fd" },
    { name: "Photoshop", icon: "https://www.figma.com/api/mcp/asset/76e49e45-62d2-4444-8097-dd046b84eb08" },
    { name: "Illustrator", icon: "https://www.figma.com/api/mcp/asset/aca93ee9-f74a-4aa4-b96c-afe6a2fd12fa" },
    { name: "After Effects", icon: "https://www.figma.com/api/mcp/asset/17e926fb-03be-4612-bcbd-cac4e4f95e3e" },
    { name: "InDesign", icon: "https://www.figma.com/api/mcp/asset/6e276566-26bd-4b64-9c72-712c3ee54c0d" }
  ];

  const languages = [
    { name: "Bulgarian", level: "Native" },
    { name: "English", level: "Professional Proficiency" }
  ];

  const interests = [
    "Photography",
    "Folklore Dance",
    "AI in Creativity"
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10 pointer-events-none" />
      <div className="absolute top-20 right-20 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-40 left-20 w-80 h-80 bg-primary/15 rounded-full blur-[128px] animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />

      <div className="relative max-w-7xl mx-auto px-6 md:px-8 space-y-24">
        <FadeInSection>
          <section className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="space-y-8 order-2 md:order-1">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="text-sm font-medium text-primary">UI/UX Designer | Product Designer</span>
                </div>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight" data-testid="text-about-hello">
                  Hello,
                </h1>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight">
                  I'm{" "}
                  <span className="bg-gradient-to-r from-primary via-primary/80 to-primary bg-clip-text text-transparent" data-testid="text-about-name">
                    Eva Kikova
                  </span>
                </h1>
              </div>

              <div className="space-y-6 text-lg leading-relaxed">
                <p className="text-foreground" data-testid="text-about-intro">
                  I design with precision and creativity, creating interfaces that feel intuitive and natural to use.
                </p>

                <p className="text-muted-foreground">
                  My strength lies in uniting clarity with aesthetics, 
                  turning complex ideas into elegant solutions. By combining visual creativity with a user-centered mindset, 
                  I contribute to digital products that are both functional and inspiring.
                </p>

                <p className="text-muted-foreground">
                  I see every challenge as an opportunity to evolve as a designer, but also as a storyteller who puts people at the heart of creativity. 
                  I am known for my precision in detail, ensuring every 
                  interaction and visual element supports aesthetic harmony. I'm curious and always learning, with a growing 
                  passion for how AI can support creativity and design.
                </p>
              </div>
            </div>

            <div className="order-1 md:order-2 flex justify-center md:justify-end">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-primary/20 to-transparent rounded-full blur-2xl group-hover:blur-3xl transition-all duration-700" />
                <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[420px] lg:h-[420px]">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-transparent rounded-full animate-pulse" />
                  <div className="absolute inset-8 backdrop-blur-sm bg-gradient-to-br from-card/50 to-card/30 rounded-full border border-primary/20 flex items-center justify-center group-hover:scale-105 transition-transform duration-700">
                    <span className="text-9xl font-bold bg-gradient-to-br from-primary to-primary/50 bg-clip-text text-transparent">
                      E
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </FadeInSection>

        <Divider />

        <FadeInSection delay={100}>
          <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="group lg:col-span-2 p-8 hover-elevate border-primary/10 bg-card/80 backdrop-blur-md transition-all duration-500 hover:border-primary/30">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 shadow-lg shadow-primary/20">
                    <GraduationCap className="h-6 w-6 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                  </div>
                  <h2 className="text-2xl font-bold" data-testid="text-education-title">Education</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8">
                  {education.map((edu, index) => (
                    <div key={index} className="space-y-4">
                      <div>
                        <h3 className="text-lg font-bold">{edu.institution}</h3>
                        <p className="text-sm text-muted-foreground font-medium">{edu.role}</p>
                        <p className="text-xs text-muted-foreground mt-1">{edu.period}</p>
                      </div>
                      <div className="space-y-2 pl-4 border-l-2 border-primary/20">
                        {edu.courses.map((course, courseIndex) => (
                          <div key={courseIndex}>
                            <p className="text-sm font-medium">{course.name}</p>
                            {course.date && (
                              <p className="text-xs text-muted-foreground">{course.date}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="group p-8 hover-elevate border-primary/10 bg-card/80 backdrop-blur-md transition-all duration-500 hover:border-primary/30">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 shadow-lg shadow-primary/20">
                    <Globe className="h-6 w-6 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                  </div>
                  <h2 className="text-2xl font-bold">Languages</h2>
                </div>
                <div className="space-y-3">
                  {languages.map((lang, index) => (
                    <div
                      key={index}
                      className="px-4 py-3 rounded-lg bg-accent/5 border border-transparent hover:bg-primary/10 hover:border-primary/20 transition-all duration-300"
                    >
                      <p className="font-semibold text-sm">{lang.name}</p>
                      <p className="text-xs text-muted-foreground">{lang.level}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </section>
        </FadeInSection>

        <FadeInSection delay={200}>
          <section className="grid md:grid-cols-2 gap-8">
            <Card className="group p-8 hover-elevate border-primary/10 bg-card/80 backdrop-blur-md transition-all duration-500 hover:border-primary/30">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 shadow-lg shadow-primary/20">
                    <Target className="h-6 w-6 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                  </div>
                  <h2 className="text-2xl font-bold" data-testid="text-skills-title">Skills</h2>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {skills.map((skill, index) => (
                    <div
                      key={index}
                      className="group/item px-4 py-3 rounded-lg bg-accent/5 hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all duration-300"
                    >
                      <p className="font-medium text-sm group-hover/item:text-primary transition-colors duration-300">
                        {skill}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="group p-8 hover-elevate border-primary/10 bg-card/80 backdrop-blur-md transition-all duration-500 hover:border-primary/30">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 shadow-lg shadow-primary/20">
                    <Heart className="h-6 w-6 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                  </div>
                  <h2 className="text-2xl font-bold">Interests</h2>
                </div>
                <div className="space-y-3">
                  {interests.map((interest, index) => (
                    <div
                      key={index}
                      className="px-4 py-3 rounded-lg bg-accent/5 hover:bg-primary/10 border border-transparent hover:border-primary/20 transition-all duration-300"
                    >
                      <p className="font-medium text-sm">{interest}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </section>
        </FadeInSection>

        <FadeInSection delay={300}>
          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-primary/10 shadow-lg shadow-primary/20">
                <Award className="h-6 w-6 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
              </div>
              <h2 className="text-3xl font-bold" data-testid="text-key-strengths-title">Tools</h2>
            </div>
            <div className="flex flex-wrap gap-8 md:gap-12 items-center justify-center p-8 rounded-2xl bg-gradient-to-br from-card/50 to-transparent border border-primary/10">
              {tools.map((tool, index) => (
                <div
                  key={index}
                  className="group relative"
                  data-testid={`icon-tool-${tool.name.toLowerCase().replace(' ', '-')}`}
                >
                  <div className="absolute inset-0 bg-primary/20 rounded-xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative w-16 h-16 p-3 rounded-xl bg-card border border-primary/10 group-hover:border-primary/30 group-hover:scale-110 transition-all duration-300 hover-elevate">
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </FadeInSection>

        <FadeInSection delay={400}>
          <section>
            <Card className="group p-8 hover-elevate border-primary/10 bg-card/80 backdrop-blur-md transition-all duration-500 hover:border-primary/30">
              <div className="space-y-8">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300 shadow-lg shadow-primary/20">
                    <Mail className="h-6 w-6 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                  </div>
                  <h2 className="text-2xl font-bold" data-testid="text-mission-title">Let's Work Together</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    <p className="text-lg leading-relaxed">
                      I'm always excited to collaborate on projects that challenge me to grow and create meaningful digital experiences.
                    </p>
                    <p className="text-muted-foreground">
                      Whether you're looking for a designer who brings both creative vision and user-centered precision, 
                      I'd love to hear from you.
                    </p>
                  </div>
                  <div className="flex flex-col gap-4 pt-2">
                    <Link href="/contact" data-testid="link-lets-connect">
                      <Button 
                        size="lg" 
                        className="group/btn w-full relative overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center gap-2">
                          <Mail className="h-5 w-5 transition-transform duration-300 group-hover/btn:rotate-12" />
                          Get In Touch
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary-foreground/10 to-primary/0 translate-x-[-100%] group-hover/btn:translate-x-[100%] transition-transform duration-700" />
                      </Button>
                    </Link>
                    <Link href="/projects">
                      <Button 
                        size="lg" 
                        variant="outline"
                        className="w-full"
                      >
                        View My Work
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </section>
        </FadeInSection>
      </div>
    </div>
  );
}
