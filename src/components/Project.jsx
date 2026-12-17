import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiGithubFill,
  RiExternalLinkLine,
  RiMessage3Line,
  RiArticleLine,
  RiCalendarEventLine,
  RiRestaurantLine,
  RiUploadCloud2Line,
  RiCheckLine,
} from "@remixicon/react";

const projectsList = [
  {
    id: "01",
    title: "Real-Time Chat Application",
    subtitle: "Pulse Chat",
    category: "Real-Time",
    description:
      "A full-stack real-time chat application built with the MERN stack, featuring secure JWT authentication, one-to-one messaging, online/offline presence, typing indicators, and instant Socket.IO-powered message delivery.",
    highlights: [
      "Secure JWT authentication & protected sessions",
      "Real-time 1-to-1 messaging with Socket.IO",
      "Live online/offline status & typing indicators",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "Socket.IO"],
    githubLink: "https://github.com/Suryajoshi31",
    liveLink: "https://real-time-chat-application-sigma-one.vercel.app/",
    liveLabel: "Pulse Chat",
    icon: RiMessage3Line,
  },
  {
    id: "02",
    title: "Blogsite Platform",
    subtitle: "Full-Stack Publishing App",
    category: "Full-Stack",
    description:
      "A full-stack blog platform where users can create, edit, delete, and browse articles by categories. Built with RESTful APIs, relational PostgreSQL integration, and a clean responsive reading interface.",
    highlights: [
      "Complete blog CRUD with category-based browsing",
      "RESTful Node.js & Express API architecture",
      "Structured PostgreSQL database integration",
    ],
    tags: ["React.js", "Node.js", "Express.js", "PostgreSQL"],
    githubLink: "https://github.com/Suryajoshi31",
    liveLink: "https://personal-blogsite-eela.vercel.app/",
    liveLabel: "Live Demo",
    icon: RiArticleLine,
  },
  {
    id: "03",
    title: "Event Management System",
    subtitle: "Unified Event Platform",
    category: "Full-Stack",
    description:
      "A full-stack web application that enables users to create, manage, discover, and participate in events seamlessly from one centralized platform.",
    highlights: [
      "Create, organize, and manage events end-to-end",
      "Discover upcoming events & participate effortlessly",
      "Scalable MERN stack backend with MongoDB",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubLink: "https://github.com/Suryajoshi31",
    liveLink: "https://event-management-system-rouge-six.vercel.app/",
    liveLabel: "Live Demo",
    icon: RiCalendarEventLine,
  },
  {
    id: "04",
    title: "Recipe Application",
    subtitle: "Smart Recipe Explorer",
    category: "Frontend",
    description:
      "A full-featured recipe browsing and management app where users can search dishes, explore step-by-step instructions, and save their favourite recipes in a clean, intuitive UI.",
    highlights: [
      "Instant recipe search powered by TheMealDB API",
      "Save & manage favourite recipes locally",
      "Clean, mobile-first Tailwind CSS interface",
    ],
    tags: ["React.js", "Tailwind CSS", "TheMealDB API"],
    githubLink: "https://github.com/Suryajoshi31/Recipe-app",
    liveLink: "https://food-recipe-omega-six.vercel.app/",
    liveLabel: "Live Demo",
    icon: RiRestaurantLine,
  },
  {
    id: "05",
    title: "File Sharing Application",
    subtitle: "Fast & Secure File Transfers",
    category: "Full-Stack",
    description:
      "A web-based file sharing application enabling users to upload, manage, and share files effortlessly through clean shareable links with a responsive interface.",
    highlights: [
      "Simple file upload & instant link generation",
      "Reliable backend file handling & routing",
      "Clean, responsive user interface",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
    githubLink: "https://github.com/Suryajoshi31/File-sharing",
    liveLink: null,
    liveLabel: "Source Code",
    icon: RiUploadCloud2Line,
  },
];

const CATEGORIES = ["All", "Real-Time", "Full-Stack", "Frontend"];

const Project = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projectsList
      : projectsList.filter((p) => p.category === activeCategory);

  return (
    <section
      id="projects"
      className="py-24 md:py-32 bg-white dark:bg-black relative transition-colors duration-300 border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 dark:text-neutral-400">
              02 // Selected Work
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black dark:text-white tracking-tight">
              PROJECTS
            </h2>
            <p className="text-neutral-600 dark:text-neutral-400 max-w-xl text-sm md:text-base">
              Real-world full-stack and real-time applications built with the
              MERN stack, PostgreSQL, Socket.IO, and modern frontend tooling.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-mono font-bold uppercase tracking-wider border transition-all duration-200 cursor-pointer ${
                  activeCategory === category
                    ? "bg-black text-white border-black dark:bg-white dark:text-black dark:border-white"
                    : "bg-transparent text-neutral-600 dark:text-neutral-400 border-black/15 dark:border-white/15 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-7 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const IconComponent = project.icon;
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="group flex flex-col bg-neutral-50 dark:bg-neutral-950 rounded-2xl p-7 md:p-8 border border-black/10 dark:border-white/15 hover:border-black dark:hover:border-white transition-all duration-300"
                >
                  {/* Top Meta Bar */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                        <IconComponent size={22} />
                      </div>
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 block">
                          Project {project.id} • {project.category}
                        </span>
                        <span className="text-xs font-mono font-semibold text-black dark:text-white">
                          {project.subtitle}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-full border border-black/15 dark:border-white/15 text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors"
                          title="GitHub"
                          aria-label={`GitHub for ${project.title}`}
                        >
                          <RiGithubFill size={18} />
                        </a>
                      )}
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2.5 rounded-full bg-black dark:bg-white text-white dark:text-black hover:opacity-80 transition-opacity"
                          title="Live Preview"
                          aria-label={`Live demo for ${project.title}`}
                        >
                          <RiExternalLinkLine size={18} />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-black text-black dark:text-white text-2xl mb-3 tracking-tight">
                    {project.title}
                  </h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  <ul className="space-y-2 mb-7 border-t border-black/10 dark:border-white/10 pt-5">
                    {project.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300"
                      >
                        <RiCheckLine
                          size={16}
                          className="shrink-0 mt-0.5 text-black dark:text-white"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Footer: Tags + Live CTA */}
                  <div className="mt-auto space-y-5">
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 text-xs font-mono font-medium bg-white dark:bg-black text-black dark:text-white rounded-full border border-black/15 dark:border-white/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-black dark:text-white hover:opacity-70 transition-opacity"
                      >
                        <span>Visit Live Site</span>
                        <RiExternalLinkLine size={15} />
                      </a>
                    ) : (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-widest text-neutral-600 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
                      >
                        <span>Explore {project.liveLabel} on GitHub</span>
                        <RiExternalLinkLine size={15} />
                      </a>
                    )}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Project;
