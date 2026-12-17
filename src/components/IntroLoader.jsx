import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const FIRST_NAME = "SURYA".split("");
const LAST_NAME = "JOSHI".split("");

const IntroLoader = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const step = prev < 70 ? 4 : 3;
        return Math.min(prev + step, 100);
      });
    }, 50);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => {
        setIsExiting(true);
      }, 380);
      return () => clearTimeout(timer);
    }
  }, [progress]);

  const handleSkip = () => {
    setProgress(100);
    setIsExiting(true);
  };

  const statusText =
    progress < 40
      ? "INITIALIZING INTERFACE"
      : progress < 85
      ? "LOADING PORTFOLIO"
      : "WELCOME";

  return (
    <AnimatePresence
      onExitComplete={() => {
        document.body.style.overflow = "";
        onFinish();
      }}
    >
      {!isExiting && (
        <motion.div
          key="intro-loader"
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] bg-black text-white flex flex-col justify-between px-6 sm:px-10 py-8 select-none overflow-hidden"
        >
          {/* Subtle architectural dot grid */}
          <div
            className="absolute inset-0 opacity-[0.07] pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(circle, #ffffff 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between text-xs font-mono tracking-[0.2em] text-neutral-400">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>PORTFOLIO // {new Date().getFullYear()}</span>
            </div>
            <button
              onClick={handleSkip}
              className="px-3 py-1.5 rounded-full border border-white/20 text-neutral-300 hover:bg-white hover:text-black transition-colors duration-200 cursor-pointer"
            >
              SKIP
            </button>
          </div>

          {/* Center Kinetic Name Reveal */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-xs sm:text-sm font-mono tracking-[0.35em] text-neutral-400 mb-6 uppercase"
            >
              {statusText}
            </motion.p>

            <h1
              aria-label="Surya Joshi"
              className="flex flex-wrap items-center justify-center gap-x-5 sm:gap-x-8 gap-y-2 text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-[0.12em] leading-none"
            >
              <span className="inline-flex overflow-hidden py-2">
                {FIRST_NAME.map((char, idx) => (
                  <motion.span
                    key={`first-${idx}`}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.08 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>

              <span className="inline-flex overflow-hidden py-2">
                {LAST_NAME.map((char, idx) => (
                  <motion.span
                    key={`last-${idx}`}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.45 + 0.08 * idx,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block text-neutral-400"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            </h1>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.85 }}
              className="mt-6 flex items-center gap-3 text-xs sm:text-sm font-mono tracking-[0.25em] text-neutral-400 uppercase"
            >
              <span>MERN Stack Developer</span>
              <span className="text-neutral-600">•</span>
              <span>Computer Engineering</span>
            </motion.div>
          </div>

          {/* Bottom Progress Bar */}
          <div className="relative z-10 w-full max-w-2xl mx-auto space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-neutral-400 tracking-widest">
              <span>SURYA JOSHI</span>
              <span className="text-white font-bold tabular-nums">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
            <div className="w-full h-[2px] bg-white/15 overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ ease: "linear", duration: 0.08 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroLoader;
