import { Bot, Cloud, Code, Server } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Information Technology Student & Tech Enthusiast
            </h3>

            <p className="text-muted-foreground">
              I am an Information Technology student with a strong passion for
              Full-Stack & Backend engineering, AI agents, and IT infrastructure.
              I focus on building reliable backend systems, intelligent automation, and
              modern web applications.
            </p>

            <p className="text-muted-foreground">
              I enjoy solving complex system challenges, integrating smart AI workflows,
              and managing cloud environments to build robust, end-to-end digital solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
              <a href="#contact" className="cosmic-button">
                Get In Touch
              </a>

              <a
                href="#contact"
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 text-center"
              >
                Download CV
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div className="gradient-border p-5 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <Server className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Backend Engineering</h4>
                  <p className="text-sm text-muted-foreground">
                    Building robust APIs, database architecture, and scalable server-side logic.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-5 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <Bot className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">AI Agents</h4>
                  <p className="text-sm text-muted-foreground">
                    Designing autonomous agents, prompt workflows, and AI-powered automation.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-5 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <Cloud className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">IT Infrastructure</h4>
                  <p className="text-sm text-muted-foreground">
                    Managing cloud environments, server setups, networking, and system reliability.
                  </p>
                </div>
              </div>
            </div>

            <div className="gradient-border p-5 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10 shrink-0">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Full-Stack Development</h4>
                  <p className="text-sm text-muted-foreground">
                    Crafting complete end-to-end web applications with modern frontend and backend tech.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
