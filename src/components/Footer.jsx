import {
  RiGithubFill,
  RiLinkedinBoxFill,
  RiFacebookBoxFill,
  RiTwitterXFill,
} from "@remixicon/react";

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-black transition-colors duration-300 border-t border-black/10 dark:border-white/15 pt-14 pb-8 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-8">
        {/* Left: Brand */}
        <div className="text-center md:text-left space-y-2">
          <h3 className="text-2xl font-black text-black dark:text-white tracking-tight flex items-center justify-center md:justify-start gap-1">
            <span>SURYA</span>
            <span className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white inline-block mt-2" />
          </h3>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm max-w-xs">
            Building digital products, real-time apps, and experiences that matter.
          </p>
        </div>

        {/* Right: Social & Copyright */}
        <div className="flex flex-col items-center md:items-end gap-5">
          <div className="flex gap-3">
            <a
              href="https://github.com/Suryajoshi31"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black border border-black/10 dark:border-white/15 transition-all duration-200"
            >
              <RiGithubFill size={18} />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black border border-black/10 dark:border-white/15 transition-all duration-200"
            >
              <RiLinkedinBoxFill size={18} />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black border border-black/10 dark:border-white/15 transition-all duration-200"
            >
              <RiFacebookBoxFill size={18} />
            </a>
            <a
              href="#"
              aria-label="X"
              className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-950 text-neutral-700 dark:text-neutral-300 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black border border-black/10 dark:border-white/15 transition-all duration-200"
            >
              <RiTwitterXFill size={18} />
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 pt-4 border-t border-black/10 dark:border-white/10">
            <p className="text-neutral-500 dark:text-neutral-400 text-[11px] font-mono font-bold uppercase tracking-widest">
              © {new Date().getFullYear()} Surya Joshi
            </p>
            <span className="hidden sm:inline text-neutral-300 dark:text-neutral-700">
              •
            </span>
            <p className="text-neutral-500 dark:text-neutral-400 text-[11px] font-mono font-bold uppercase tracking-widest">
              All Rights Reserved
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
