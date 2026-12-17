import React, { useState, useEffect } from "react";

import IntroLoader from "./components/IntroLoader";
import About from "./components/About";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Project from "./components/Project";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode((prev) => !prev);

  return (
    <div className="bg-white dark:bg-black min-h-screen w-full overflow-x-hidden text-black dark:text-white selection:bg-black selection:text-white dark:selection:bg-white dark:selection:text-black transition-colors duration-300">
      {showIntro && <IntroLoader onFinish={() => setShowIntro(false)} />}

      <Navbar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

      <main>
        <Home />
        <About />
        <Project />
        <Skills />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}

export default App;
