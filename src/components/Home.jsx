import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import {
  RiArrowDownLine,
  RiDownloadLine,
  RiArrowRightUpLine,
  RiMapPinLine,
} from "@remixicon/react";

const HIGHLIGHTS = [
  { label: "Core Stack", value: "MERN & PostgreSQL" },
  { label: "Real-Time", value: "Socket.IO & REST APIs" },
  { label: "Education", value: "B.E. Computer Eng. (TU)" },
];

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center pt-28 pb-20 overflow-hidden bg-white dark:bg-black transition-colors duration-300"
    >
      {/* Subtle monochrome dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06] dark:opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Radial vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,white_85%)] dark:bg-[radial-gradient(circle_at_center,transparent_20%,black_85%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-10 relative z-10 w-full text-center flex flex-col items-center space-y-8">
        {/* Status & Location Pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex flex-wrap items-center justify-center gap-3 px-4 py-2 rounded-full border border-black/15 dark:border-white/20 bg-neutral-100/80 dark:bg-neutral-900/80 backdrop-blur-sm"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.18em] text-neutral-800 dark:text-neutral-200">
            <span className="w-2 h-2 rounded-full bg-black dark:bg-white animate-pulse" />
            Open to MERN Stack Roles
          </span>
          <span className="text-neutral-400 dark:text-neutral-600 hidden sm:inline">
            |
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-mono text-neutral-600 dark:text-neutral-400">
            <RiMapPinLine size={13} />
            Bhaktapur, Nepal
          </span>
        </motion.div>

        {/* Main Introduction Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black text-black dark:text-white leading-[1.05] tracking-tight"
        >
          Hi, I&apos;m{" "}
          <span className="underline decoration-2 underline-offset-8 decoration-black/30 dark:decoration-white/30">
            Surya Joshi
          </span>
        </motion.h1>

        {/* Typewriter Role */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl sm:text-2xl md:text-3xl font-mono text-neutral-700 dark:text-neutral-300 min-h-[42px]"
        >
          <span className="text-black dark:text-white font-semibold">
            <Typewriter
              words={[
                "MERN Stack Developer",
                "Computer Engineering Student",
                "Real-Time Web & API Builder",
              ]}
              loop={true}
              cursor
              cursorStyle="_"
              typeSpeed={70}
              deleteSpeed={45}
              delaySpeed={1800}
            />
          </span>
        </motion.div>

        {/* Crisp Introduction Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-neutral-600 dark:text-neutral-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed"
        >
          Enthusiastic Computer Engineering student with a strong foundation in
          MongoDB, Express.js, React.js, Node.js, PostgreSQL, and Socket.IO.
          Passionate about building real-world web applications and contributing
          to innovative engineering teams.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 w-full sm:w-auto"
        >
          <a
            href="#contact"
            className="w-full sm:w-auto group inline-flex items-center justify-center gap-2 bg-black dark:bg-white text-white dark:text-black py-4 px-9 rounded-full font-bold hover:opacity-85 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <span>Hire Me</span>
            <RiArrowRightUpLine
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <a
            href="/Surya_joshi_Resume.pdf"
            download="Surya_Joshi_Resume.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-transparent text-black dark:text-white border border-black/25 dark:border-white/25 py-4 px-9 rounded-full font-bold hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <RiDownloadLine size={18} />
            <span>Download CV</span>
          </a>
        </motion.div>

        {/* Minimalist Highlights Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8 w-full max-w-3xl"
        >
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="px-5 py-4 rounded-2xl border border-black/10 dark:border-white/15 bg-neutral-50/80 dark:bg-neutral-950/80 text-center"
            >
              <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400 mb-1">
                {item.label}
              </p>
              <p className="text-sm font-bold text-black dark:text-white">
                {item.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 text-xs font-mono uppercase tracking-[0.25em] text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <RiArrowDownLine size={16} />
        </motion.span>
      </motion.a>
    </section>
  );
};

export default Home;
