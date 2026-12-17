import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import {
  RiTerminalBoxLine,
  RiCodeSSlashLine,
  RiDatabase2Line,
  RiGraduationCapLine,
} from "@remixicon/react";

const COMMAND_RESPONSES = {
  whoami: [
    "Name      : Surya Joshi",
    "Role      : MERN Stack Developer | Computer Engineer",
    "Location  : Lokanthali, Bhaktapur, Nepal",
    "Portfolio : suryajoshi.com.np",
  ],
  focus: [
    "→ MERN Stack Development (MongoDB, Express.js, React.js, Node.js)",
    "→ Real-Time Systems & WebSockets (Socket.IO)",
    "→ Relational & NoSQL Databases (PostgreSQL, MongoDB)",
    "→ Open Source Contribution, AI/ML & Problem Solving",
  ],
  education: [
    "[2079–2083] B.E. Computer Engineering",
    "            Advanced College of Engineering & Management (ACEM), TU",
    "[2076–2078] +2 Higher Secondary Education (Science)",
    "            Liverpool International College — NEB",
    "[2075]      Secondary Education Examination (SEE)",
    "            Ratna Rajya Secondary School",
  ],
  realtime: [
    "Socket.IO & Real-Time Engineering:",
    "Built Pulse Chat with JWT auth, 1-to-1 instant messaging,",
    "online/offline presence detection, and live typing indicators.",
  ],
  languages: [
    "Spoken    : Nepali, English, Hindi",
    "Code      : JavaScript, C, C++, Python, SQL",
  ],
  contact: [
    "Email     : suryajoshi180@gmail.com",
    "Phone     : +977 9865460356",
    "Location  : Lokanthali, Bhaktapur, Nepal",
  ],
  help: [
    "Available commands:",
    "  whoami     — Quick profile overview",
    "  focus      — Current engineering focus areas",
    "  education  — Academic timeline",
    "  realtime   — Real-time & Socket.IO experience",
    "  languages  — Spoken & programming languages",
    "  contact    — Direct contact info",
    "  clear      — Clear terminal output",
  ],
};

const QUICK_COMMANDS = [
  "whoami",
  "focus",
  "education",
  "realtime",
  "languages",
  "help",
];

const EDUCATION_LIST = [
  {
    degree: "B.E. in Computer Engineering",
    institution:
      "Advanced College of Engineering and Management (ACEM), Kathmandu — Tribhuvan University",
    period: "2079 – 2083",
  },
  {
    degree: "+2 / Higher Secondary Education (Science)",
    institution: "Liverpool International College — NEB",
    period: "2076 – 2078",
  },
  {
    degree: "Secondary Education Examination (SEE)",
    institution: "Ratna Rajya Secondary School",
    period: "2075",
  },
];

const About = () => {
  const [history, setHistory] = useState([
    {
      cmd: "whoami",
      output: COMMAND_RESPONSES.whoami,
    },
  ]);
  const [input, setInput] = useState("");
  const terminalBodyRef = useRef(null);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      return;
    }

    const response = COMMAND_RESPONSES[cmd] || [
      `Command not found: "${cmd}". Type "help" to see available commands.`,
    ];

    setHistory((prev) => [...prev, { cmd, output: response }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput("");
  };

  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-white dark:bg-black transition-colors duration-300 relative border-t border-black/10 dark:border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 relative z-10 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Editorial Intro & Focus Cards */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <span className="text-xs font-mono font-bold tracking-[0.25em] uppercase text-neutral-500 dark:text-neutral-400">
                01 // About Me
              </span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-black dark:text-white leading-[1.08] tracking-tight">
                Driven by Curiosity &amp; Craft.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="space-y-5 text-neutral-600 dark:text-neutral-400 text-base md:text-lg leading-relaxed"
            >
              <p className="text-xl md:text-2xl font-semibold text-black dark:text-white leading-snug">
                Hello! I&apos;m Surya Joshi, a Computer Engineer and MERN Stack
                Developer based in Bhaktapur, Nepal.
              </p>

              <p>
                I build real-world full-stack web applications using MongoDB,
                Express.js, React.js, Node.js, PostgreSQL, and Socket.IO. I
                enjoy designing clean REST APIs, real-time user experiences, and
                intuitive interfaces while continuously exploring AI/ML,
                open-source contribution, and problem solving.
              </p>
            </motion.div>

            {/* Focus Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="group p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-black/10 dark:border-white/15 hover:border-black dark:hover:border-white transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                  <RiCodeSSlashLine size={20} />
                </div>
                <h3 className="text-black dark:text-white font-bold text-lg mb-2">
                  MERN &amp; Real-Time Web
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                  Engineering responsive React interfaces, secure JWT backends,
                  and low-latency Socket.IO features.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="group p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-black/10 dark:border-white/15 hover:border-black dark:hover:border-white transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-xl bg-black dark:bg-white text-white dark:text-black flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300">
                  <RiDatabase2Line size={20} />
                </div>
                <h3 className="text-black dark:text-white font-bold text-lg mb-2">
                  APIs &amp; Databases
                </h3>
                <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
                  Designing scalable RESTful APIs backed by both MongoDB and
                  PostgreSQL with clean data modeling.
                </p>
              </motion.div>
            </div>
          </div>

          {/* Right Column: Unique Interactive Bio Terminal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 w-full"
          >
            <div className="rounded-2xl border border-black/15 dark:border-white/20 bg-neutral-50 dark:bg-neutral-950 overflow-hidden shadow-xl shadow-black/5 dark:shadow-white/[0.02]">
              {/* Terminal Window Bar */}
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-black/10 dark:border-white/15 bg-white dark:bg-black">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-black/25 dark:bg-white/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-black/25 dark:bg-white/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-black/25 dark:bg-white/30" />
                  <span className="ml-2 text-xs font-mono text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
                    <RiTerminalBoxLine size={14} />
                    surya@portfolio:~
                  </span>
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full border border-black/15 dark:border-white/20 text-neutral-600 dark:text-neutral-300">
                  Interactive
                </span>
              </div>

              {/* Quick Command Pills */}
              <div className="flex flex-wrap items-center gap-2 px-5 py-3 border-b border-black/10 dark:border-white/10 bg-neutral-100/70 dark:bg-neutral-900/60">
                <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400 mr-1">
                  Try:
                </span>
                {QUICK_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="px-2.5 py-1 text-xs font-mono rounded-md border border-black/15 dark:border-white/15 bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors cursor-pointer"
                  >
                    {cmd}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => runCommand("clear")}
                  className="ml-auto px-2.5 py-1 text-xs font-mono rounded-md text-neutral-500 dark:text-neutral-400 hover:text-black dark:hover:text-white transition-colors cursor-pointer"
                >
                  clear
                </button>
              </div>

              {/* Terminal Output History */}
              <div
                ref={terminalBodyRef}
                className="p-5 font-mono text-xs sm:text-sm h-72 sm:h-80 overflow-y-auto space-y-4"
              >
                {history.length === 0 ? (
                  <p className="text-neutral-500 dark:text-neutral-500">
                    Terminal cleared. Click a command above or type &quot;help&quot;.
                  </p>
                ) : (
                  history.map((entry, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-1.5"
                    >
                      <div className="flex items-center gap-2 text-black dark:text-white font-bold">
                        <span className="text-neutral-400 dark:text-neutral-500">
                          $
                        </span>
                        <span>{entry.cmd}</span>
                      </div>
                      <div className="pl-4 space-y-1 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                        {entry.output.map((line, lineIdx) => (
                          <p key={lineIdx} className="whitespace-pre-wrap">
                            {line}
                          </p>
                        ))}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Live Command Input */}
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-2 px-5 py-3.5 border-t border-black/10 dark:border-white/15 bg-white dark:bg-black"
              >
                <span className="font-mono text-sm font-bold text-black dark:text-white">
                  $
                </span>
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type a command (e.g. education, focus, help)..."
                  aria-label="Terminal command input"
                  className="w-full bg-transparent font-mono text-xs sm:text-sm text-black dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-600 outline-none"
                />
                <button
                  type="submit"
                  className="text-xs font-mono px-3 py-1 rounded-md bg-black dark:bg-white text-white dark:text-black font-semibold hover:opacity-80 transition-opacity cursor-pointer"
                >
                  Run
                </button>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="pt-8 border-t border-black/10 dark:border-white/10"
        >
          <div className="flex items-center gap-2.5 mb-8">
            <RiGraduationCapLine size={20} className="text-black dark:text-white" />
            <h3 className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-neutral-600 dark:text-neutral-400">
              Education Background
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {EDUCATION_LIST.map((edu, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-black/10 dark:border-white/15 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <span className="inline-block text-[11px] font-mono font-bold px-2.5 py-1 rounded-full border border-black/15 dark:border-white/20 text-black dark:text-white">
                    {edu.period}
                  </span>
                  <h4 className="font-bold text-black dark:text-white text-lg leading-snug pt-1">
                    {edu.degree}
                  </h4>
                </div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {edu.institution}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
