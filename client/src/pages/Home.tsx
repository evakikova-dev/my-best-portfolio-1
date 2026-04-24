import { Link } from "wouter";
import { ArrowRight, Palette, Sparkles, Target, Users, Layout, Rocket, Package, Eye, CheckCircle, Mail, MapPin, Send, Phone, Linkedin, Instagram, Download, Clock } from "lucide-react";
import { SiBehance } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import ProjectCard from "@/components/ProjectCard";
import ProjectCardSkeleton from "@/components/ProjectCardSkeleton";
import CursorGlow from "@/components/CursorGlow";
import { Divider } from "@/components/Divider";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useToast } from "@/hooks/use-toast";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";
import type { Project } from "@shared/schema";

export default function Home() {
  const { toast } = useToast();
  const { data: projects = [], isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const featuredProjects = projects.slice(0, 5);

  // Contact form
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const form = useForm<InsertContactMessage>({
    resolver: zodResolver(insertContactMessageSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertContactMessage) => {
      return await apiRequest("POST", "/api/contact", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/contact"] });
      setIsSubmitted(true);
      form.reset();
      toast({
        title: "Message sent!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertContactMessage) => {
    mutation.mutate(data);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "eva.kikova@gmail.com",
      href: "mailto:eva.kikova@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+359 898 868 022",
      href: "tel:0898868022",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Plovdiv, Bulgaria",
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/eva-kikova-5135b3311",
    },
    {
      icon: SiBehance,
      label: "Behance Portfolio",
      href: "https://www.behance.net/evakikova",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/eva_kikova/",
    },
  ];

  // Stagger entrance animation
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && visibleCards.length === 0) {
            // Trigger stagger animation
            for (let i = 0; i < 8; i++) {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, i]);
              }, i * 100); // 100ms delay between each card
            }
          }
        });
      },
      { threshold: 0.1 }
    );

    if (skillsRef.current) {
      observer.observe(skillsRef.current);
    }

    return () => observer.disconnect();
  }, [visibleCards.length]);

  const skills = [
    // Колона 1: малка (2 реда) + голяма (3 реда) = 5 реда
    { name: "Design Systems", icon: Sparkles, gridColumn: 1, gridRow: "1 / 3" },
    { name: "Product Design", icon: Package, gridColumn: 1, gridRow: "3 / 6" },
    
    // Колона 2: голяма (3 реда) + малка (2 реда) = 5 реда
    { name: "Prototyping", icon: Rocket, gridColumn: 2, gridRow: "1 / 4" },
    { name: "Wireframing", icon: Layout, gridColumn: 2, gridRow: "4 / 6" },
    
    // Колона 3: 2 + 2 + 1 = 5 реда
    { name: "UX Research", icon: Target, gridColumn: 3, gridRow: "1 / 3" },
    { name: "Visual Design", icon: Eye, gridColumn: 3, gridRow: "3 / 5" },
    { name: "User Testing", icon: CheckCircle, gridColumn: 3, gridRow: "5 / 6" },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden">
      <CursorGlow />
      {/* Animated gradient orbs for depth */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/30 rounded-full blur-[128px] animate-pulse" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse" style={{ animationDelay: '1s' }} />
      
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-5 gap-12 md:gap-16 items-start">
            {/* Left: Hero Text (60%) */}
            <div className="md:col-span-3 space-y-8">
              <div className="space-y-6">
                <Badge variant="secondary" className="mb-2" data-testid="badge-greeting">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Available for Work
                </Badge>
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-tight" data-testid="text-hero-title">
                  UI/UX Designer &{" "}
                  <span className="bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                    Product Designer
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-hero-subtitle">
                  I combine precision with creativity to craft interfaces that feel intuitive and natural to use.
                </p>
              </div>
              <div className="pt-2">
                <Link href="/projects" data-testid="link-view-projects">
                  <Button size="lg" className="group">
                    View Projects
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Right: Bento Grid (40%) */}
            <div className="md:col-span-2 mt-16" ref={skillsRef}>
              <div className="grid grid-cols-3 grid-rows-5 gap-2 auto-rows-[60px] w-full">
                {skills.map((skill, index) => {
                  const Icon = skill.icon;
                  const isVisible = visibleCards.includes(index);
                  
                  return (
                    <Card 
                      key={skill.name}
                      className={`
                        p-3 flex flex-col justify-between
                        skill-card-3d backdrop-blur-md bg-card/80 border-primary/10
                        transition-all duration-500 group
                        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}
                      `}
                      style={{
                        gridColumn: skill.gridColumn,
                        gridRow: skill.gridRow,
                        transitionDelay: `${index * 75}ms`,
                      }}
                    >
                      <div className="h-6 w-6 rounded-md bg-primary/20 flex items-center justify-center shadow-lg shadow-primary/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-primary/30">
                        <Icon className="h-3.5 w-3.5 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)] group-hover:drop-shadow-[0_0_12px_rgba(92,99,200,0.7)]" />
                      </div>
                      <h3 className="font-semibold text-xs leading-tight">
                        {skill.name}
                      </h3>
                    </Card>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      <section className="py-20 md:py-32 px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight" data-testid="text-about-title">
                About Me
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                My goal is to create digital experiences that are intuitive, engaging and emotionally resonant. 
                Design for me is a form of storytelling. I love transforming ideas into visual narratives that 
                connect users to a product in meaningful ways. Every choice of button, color and layout is an 
                opportunity for and solving real problems. Beyond design, I am a curious soul.
              </p>
              <div className="pt-2">
                <Link href="/about" data-testid="link-view-more-about">
                  <Button size="lg" className="group">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10 rounded-2xl blur-3xl animate-pulse" />
              <Card className="relative p-8 space-y-6 hover-elevate backdrop-blur-md bg-card/80 border-primary/10">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center shadow-lg shadow-primary/30">
                      <Sparkles className="h-6 w-6 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                    </div>
                    <h3 className="text-xl font-bold">Eva Kikova</h3>
                  </div>
                  <p className="text-muted-foreground">
                    UI/UX Designer | Product Designer
                  </p>
                  <div className="pt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      <span>10+ Professional Skills</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      <span>SoftUni Creative & AI Training</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="h-2 w-2 rounded-full bg-primary" />
                      <span>Based in Plovdiv, Bulgaria</span>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      <section className="py-20 md:py-32 px-6 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4" data-testid="text-featured-title">
                Featured Projects
              </h2>
              <p className="text-lg text-muted-foreground">
                A selection of my recent UX/UI design work and case studies
              </p>
            </div>
            <Link href="/projects" data-testid="link-all-projects">
              <Button variant="outline" className="group">
                View All
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-6 auto-rows-[minmax(280px,auto)]">
              {[1, 2, 3, 4, 5].map((i) => (
                <ProjectCardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6 grid-rows-[repeat(6,240px)]" data-testid="grid-featured-projects">
              {featuredProjects.map((project, index) => {
                // Hero-style Bento Grid layout (2 cols x 6 rows)
                // Varied heights like Hero: large (3 rows), medium (2 rows)
                let gridClass = "";
                
                if (index === 0) {
                  // UXReport: column 1, rows 1-3 (LARGE - 3 rows)
                  gridClass = "row-start-1 row-end-4 col-start-1";
                } else if (index === 1) {
                  // Water Go: column 2, rows 1-2 (MEDIUM - 2 rows)
                  gridClass = "row-start-1 row-end-3 col-start-2";
                } else if (index === 2) {
                  // Gemini: column 2, rows 3-4 (MEDIUM - 2 rows)
                  gridClass = "row-start-3 row-end-5 col-start-2";
                } else if (index === 3) {
                  // Narisuvai: column 1, rows 4-6 (LARGE - 3 rows)
                  gridClass = "row-start-4 row-end-7 col-start-1";
                } else if (index === 4) {
                  // Graphic Design: column 2, rows 5-6 (MEDIUM - 2 rows)
                  gridClass = "row-start-5 row-end-7 col-start-2";
                }
                
                return (
                  <div key={project.id} className={`${gridClass} h-full`}>
                    <ProjectCard project={project} isTall={index === 0 || index === 3} />
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <Divider />

      {/* Contact Section */}
      <section className="py-20 md:py-32 px-6 md:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 md:mb-16 space-y-4 text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight" data-testid="text-contact-home-title">
              Get In Touch
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Have an idea in mind? I create{" "}
              <span 
                className="italic text-primary inline-block cursor-default"
                style={{ fontFamily: "'Dancing Script', cursive" }}
                data-testid="text-beautiful-home"
                onMouseEnter={(e) => {
                  const letters = e.currentTarget.querySelectorAll('.wave-letter');
                  letters.forEach((letter, index) => {
                    setTimeout(() => {
                      letter.classList.add('animate-wave');
                      setTimeout(() => {
                        letter.classList.remove('animate-wave');
                      }, 600);
                    }, index * 50);
                  });
                }}
              >
                {"beautiful".split("").map((letter, index) => (
                  <span
                    key={index}
                    className="inline-block wave-letter"
                  >
                    {letter}
                  </span>
                ))}
              </span>{" "}
              experiences -<br />let's build one together.
            </p>
          </div>
          
          <div className="grid md:grid-cols-5 gap-6 items-stretch">
            {/* Left: Contact Form (60%) */}
            <div className="md:col-span-3 flex flex-col gap-3">
              <Card className="p-8 backdrop-blur-md bg-card/80 border-primary/10">
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Name</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Your name" 
                              {...field} 
                              data-testid="input-name-home"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="your.email@example.com" 
                              {...field}
                              data-testid="input-email-home"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Tell me about your project or just say hello..."
                              className="min-h-[150px] resize-none"
                              {...field}
                              data-testid="input-message-home"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <div className="pt-2">
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full group" 
                        disabled={mutation.isPending}
                        data-testid="button-submit-home"
                      >
                        {mutation.isPending ? (
                          "Sending..."
                        ) : (
                          <>
                            Send Message
                            <Send className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </Button>
                    </div>
                  </form>
                </Form>
              </Card>

              {/* Resume - под формата */}
              <a 
                href="https://u.pcloud.link/publink/show?code=XZMoHU0ZS0qTKB63JIBbjPO4wE79N48qbWdy"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-download-cv-home"
              >
                <Card className="p-4 flex items-center justify-between hover-elevate backdrop-blur-md bg-card/80 border-primary/10 transition-all group">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-md bg-primary/20 flex items-center justify-center shadow-lg shadow-primary/20">
                      <Download className="h-5 w-5 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Resume</p>
                      <p className="font-medium text-sm">Download CV</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                </Card>
              </a>
            </div>

            {/* Right: Bento Grid (40%) - компактен квадрат */}
            <div className="md:col-span-2 h-full">
              <div className="grid grid-cols-2 gap-3 auto-rows-[minmax(80px,auto)] h-full">
                {/* Follow Me - social icons (2 cols, 2 rows) */}
                <Card className="col-span-2 row-span-2 p-6 backdrop-blur-md bg-card/80 border-primary/10 flex flex-col justify-between hover-elevate" data-testid="card-social-links">
                  <p className="text-sm text-muted-foreground mb-4">Follow Me</p>
                  <div className="flex gap-4 justify-center">
                    {socialLinks.map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={index}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-12 w-12 rounded-md bg-primary/20 flex items-center justify-center hover-elevate transition-all"
                          aria-label={social.label}
                          data-testid={`link-social-home-${social.label.toLowerCase().replace(' ', '-')}`}
                        >
                          <Icon className="h-6 w-6 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                        </a>
                      );
                    })}
                  </div>
                </Card>

                {/* Email (2 cols, 1 row) */}
                <a 
                  href="mailto:eva.kikova@gmail.com"
                  className="col-span-2 row-span-1"
                  data-testid="link-home-email"
                >
                  <Card className="p-4 h-full flex items-center gap-4 hover-elevate backdrop-blur-md bg-card/80 border-primary/10 transition-all">
                    <div className="h-10 w-10 rounded-md bg-primary/20 flex items-center justify-center shadow-lg shadow-primary/20 flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Email</p>
                      <p className="font-medium text-sm">eva.kikova@gmail.com</p>
                    </div>
                  </Card>
                </a>

                {/* Phone - compact */}
                <a 
                  href="tel:0898868022"
                  className="col-span-1 row-span-1"
                  data-testid="link-home-phone"
                >
                  <Card className="p-4 h-full flex flex-col justify-between gap-2 hover-elevate backdrop-blur-md bg-card/80 border-primary/10 transition-all">
                    <div className="h-8 w-8 rounded-md bg-primary/20 flex items-center justify-center shadow-lg shadow-primary/20">
                      <Phone className="h-4 w-4 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-0.5">Phone</p>
                      <p className="font-medium text-xs">+359 898 868 022</p>
                    </div>
                  </Card>
                </a>

                {/* Location - compact */}
                <Card className="col-span-1 row-span-1 p-4 flex flex-col justify-between gap-2 backdrop-blur-md bg-card/80 border-primary/10 hover-elevate" data-testid="card-contact-home-location">
                  <div className="h-8 w-8 rounded-md bg-primary/20 flex items-center justify-center shadow-lg shadow-primary/20">
                    <MapPin className="h-4 w-4 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">Location</p>
                    <p className="font-medium text-xs">Plovdiv, Bulgaria</p>
                  </div>
                </Card>

                {/* Response Time - wide (2 cols) */}
                <Card className="col-span-2 row-span-1 p-4 flex items-center gap-4 backdrop-blur-md bg-card/80 border-primary/10 hover-elevate" data-testid="card-response-time">
                  <div className="h-10 w-10 rounded-md bg-primary/20 flex items-center justify-center shadow-lg shadow-primary/20 flex-shrink-0">
                    <Clock className="h-5 w-5 text-primary drop-shadow-[0_0_8px_rgba(92,99,200,0.5)]" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground mb-0.5">Response Time</p>
                    <p className="font-medium text-sm">I typically respond within 24–48 hours.<br />Looking forward to connecting with you!</p>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
