import { useState } from "react";
import {
  RiHtml5Fill,
  RiCss3Fill,
  RiJavascriptFill,
  RiTailwindCssFill,
  RiReactjsFill,
  RiGithubFill,
  RiDatabase2Fill,
} from "@remixicon/react";
import { motion, AnimatePresence } from "framer-motion";
import { FaNodeJs, FaPython } from "react-icons/fa";
import {
  SiExpress,
  SiSocketdotio,
  SiPostgresql,
  SiC,
  SiCplusplus,
  SiGit,
} from "react-icons/si";

const skillList = [
  { name: "HTML5", category: "Frontend", icon: <RiHtml5Fill className="text-orange-500" /> },
  { name: "CSS3", category: "Frontend", icon: <RiCss3Fill className="text-blue-500" /> },
  { name: "JavaScript", category: "Frontend", icon: <RiJavascriptFill className="text-yellow-500" /> },
  { name: "React.js", category: "Frontend", icon: <RiReactjsFill className="text-cyan-500" /> },
  { name: "Tailwind CSS", category: "Frontend", icon: <RiTailwindCssFill className="text-sky-500" /> },
  { name: "Node.js", category: "Backend", icon: <FaNodeJs className="text-green-600" /> },
  { name: "Express.js", category: "Backend", icon: <SiExpress className="text-black dark:text-white" /> },
  { name: "Socket.IO", category: "Backend", icon: <SiSocketdotio className="text-black dark:text-white" /> },
  { name: "MongoDB", category: "Database", icon: <RiDatabase2Fill className="text-emerald-500" /> },
  { name: "PostgreSQL", category: "Database", icon: <SiPostgresql className="text-sky-600 dark:text-sky-400" /> },
  { name: "C", category: "Languages", icon: <SiC className="text-blue-600 dark:text-blue-400" /> },
  { name: "C++", category: "Languages", icon: <SiCplusplus className="text-blue-500" /> },
  { name: "Python", category: "Languages", icon: <FaPython className="text-yellow-500" /> },
  { name: "Git", category: "Tools", icon: <SiGit className="text-orange-600" /> },
  { name: "GitHub", category: "Tools", icon: <RiGithubFill className="text-black dark:text-white" /> },
];

const CATEGORIES = ["All", "Frontend", "Backend", "Database", "Languages", "Tools"];

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredSkills =
    activeCategory === "All"
      ? skillList
      : skillList.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      className="py-24 md:py-32 bg-white dark:bg-black relative transition-colors duration-300 border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-12 space-y-3"
        >
          <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 dark:text-neutral-400">
            03 // Technical Skills
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black dark:text-white tracking-tight">
            SKILLS
          </h2>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm md:text-base">
            Technologies, databases, and programming languages I use to ship
            full-stack and real-time software.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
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

        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                key={skill.name}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.25 }}
                className="group bg-neutral-50 dark:bg-neutral-950 rounded-2xl p-7 border border-black/10 dark:border-white/15 hover:border-black dark:hover:border-white hover:-translate-y-1 transition-all duration-300 relative overflow-hidden"
              >
                <div className="relative z-10 flex flex-col items-center text-center space-y-4">
                  <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                    {skill.icon}
                  </div>

                  <div>
                    <h3 className="font-bold text-black dark:text-white text-base tracking-tight">
                      {skill.name}
                    </h3>
                    <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">
                      {skill.category}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
