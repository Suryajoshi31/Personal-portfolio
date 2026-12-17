import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { RiCloseLine, RiMenu2Line, RiMoonFill, RiSunFill } from "@remixicon/react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = ({ isDarkMode, toggleTheme }) => {
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenu(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/85 dark:bg-black/85 backdrop-blur-xl border-b border-black/10 dark:border-white/15 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-10">
        {/* Logo */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="relative text-2xl font-black tracking-tighter cursor-pointer text-black dark:text-white group flex items-center gap-1"
        >
          <span>SURYA</span>
          <span className="w-1.5 h-1.5 rounded-full bg-black dark:bg-white inline-block mt-2" />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                className="text-sm font-semibold text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white transition-colors relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-black dark:bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Theme Toggle (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full text-black dark:text-white border border-black/15 dark:border-white/20 hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-200 cursor-pointer"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? <RiSunFill size={18} /> : <RiMoonFill size={18} />}
          </button>
        </div>

        {/* Mobile Menu Icon & Theme Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 text-black dark:text-white bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-full border border-black/15 dark:border-white/20 transition cursor-pointer"
            aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDarkMode ? <RiSunFill size={18} /> : <RiMoonFill size={18} />}
          </button>
          <button
            onClick={() => setMenu(!menu)}
            className="p-2 text-black dark:text-white bg-white/80 dark:bg-black/80 backdrop-blur-md rounded-full border border-black/15 dark:border-white/20 transition cursor-pointer"
            aria-label="Toggle menu"
          >
            {menu ? <RiCloseLine size={22} /> : <RiMenu2Line size={22} />}
          </button>
        </div>
      </div>

      {/* Scroll Progress Line */}
      <div
        className="absolute bottom-0 left-0 h-[1.5px] bg-black dark:bg-white transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 dark:bg-black/95 backdrop-blur-2xl border-b border-black/10 dark:border-white/15 overflow-hidden"
          >
            <ul className="flex flex-col items-center py-8 gap-6">
              {navLinks.map((link, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="text-xl font-bold text-black dark:text-white hover:opacity-60 transition-opacity"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
