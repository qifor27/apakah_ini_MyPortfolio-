export const projectCategories = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "vibecoded", label: "Vibecoded" },
];

export const categoryStyles = {
  frontend: "border-sky-500/40 text-sky-500",
  backend: "border-emerald-500/40 text-emerald-500",
  vibecoded: "border-fuchsia-500/40 text-fuchsia-500",
};

export const projects = [
  {
    slug: "laundry-dfour-smart-system",
    title: "Laundry D'four's Smart System",
    category: "backend",
    featured: true,
    summary:
      "A website for Laundry D'four's Smart System using Laravel and Tailwind.",
    image: "/projects/dfour.jpeg",
    tags: ["PHP", "Laravel", "TailwindCSS", "MySQL"],
    githubUrl: "https://github.com/qifor27/laundry-D-four-system",
    year: 2025,
    role: "Backend Developer",
  },
  {
    slug: "portfolio-website",
    title: "Roficool Portfolio",
    category: "frontend",
    featured: true,
    summary: "Personal portfolio built with React, Vite, and Tailwind CSS v4.",
    image: "/projects/project1.png",
    tags: ["React", "Vite", "TailwindCSS"],
    githubUrl: "https://github.com/qifor27",
    year: 2025,
    role: "Frontend Developer",
    overview:
      "A personal portfolio showcasing my work, skills, and background as an IT student.",
    features: [
      "Dark and light themes",
      "Animated star and meteor background",
      "Responsive portfolio sections",
    ],
  },
];

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug);
