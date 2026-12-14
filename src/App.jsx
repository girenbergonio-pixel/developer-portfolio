import { useEffect, useState } from "react";
import {
  experienceData,
  profileInfo,
  projectsData,
  skillsData,
} from "./data/portfolioData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillsSection from "./components/SkillsSection";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectModal from "./components/ProjectModal";
import Footer from "./components/Footer";

const THEME_STORAGE_KEY = "portfolio-dark-mode";

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved !== null) return saved === "true";
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  });

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem(THEME_STORAGE_KEY, String(darkMode));
  }, [darkMode]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        darkMode={darkMode}
        onToggleDark={() => setDarkMode((prev) => !prev)}
        profile={profileInfo}
      />

      <main className="flex-1">
        <Hero profile={profileInfo} />
        <SkillsSection skills={skillsData} />
        <ProjectsSection
          projects={projectsData}
          categories={profileInfo.categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSelectProject={setSelectedProject}
        />
        <ExperienceSection items={experienceData} />
      </main>

      <Footer profile={profileInfo} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}