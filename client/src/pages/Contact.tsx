import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Mail, MapPin, Send, Phone, Linkedin, Instagram, Download, Clock, ArrowRight } from "lucide-react";
import { SiBehance } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
import { useToast } from "@/hooks/use-toast";
import { insertContactMessageSchema, type InsertContactMessage } from "@shared/schema";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function Contact() {
  const { toast } = useToast();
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

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-8 relative overflow-hidden">
      {/* Animated gradient orbs */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-primary/20 rounded-full blur-[128px] animate-pulse pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-primary/15 rounded-full blur-[128px] animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />
      
      <div className="max-w-5xl mx-auto relative">
        <div className="mb-12 md:mb-16 space-y-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight" data-testid="text-contact-title">
            Get In Touch
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed" data-testid="text-contact-subtitle">
            Have an idea in mind? I create{" "}
            <span 
              className="italic text-primary inline-block cursor-default"
              style={{ fontFamily: "'Dancing Script', cursive" }}
              data-testid="text-beautiful-contact"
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
                            data-testid="input-name"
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
                            data-testid="input-email"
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
                            data-testid="input-message"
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
                      data-testid="button-submit"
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
              data-testid="link-download-cv"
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
                        data-testid={`link-social-${social.label.toLowerCase().replace(' ', '-')}`}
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
                data-testid="link-email"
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
                data-testid="link-phone"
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
              <Card className="col-span-1 row-span-1 p-4 flex flex-col justify-between gap-2 backdrop-blur-md bg-card/80 border-primary/10 hover-elevate" data-testid="card-contact-location">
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
    </div>
  );
}
