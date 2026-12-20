import { useCallback, useEffect, useState } from 'react';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactFooter } from './components/ContactFooter';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { HeroBento } from './components/HeroBento';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { RoleLensBar } from './components/RoleLensBar';
import { SkillsMatrix } from './components/SkillsMatrix';
import { Toast } from './components/Toast';
import { RoleLensId } from './data/portfolioData';

export function App() {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('mac-portfolio-theme') === 'dark';
    } catch {
      return false;
    }
  });

  const [activeLens, setActiveLens] = useState<RoleLensId>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      try {
        localStorage.setItem('mac-portfolio-theme', 'dark');
      } catch {
        // ignore storage errors
      }
    } else {
      root.classList.remove('dark');
      try {
        localStorage.setItem('mac-portfolio-theme', 'light');
      } catch {
        // ignore storage errors
      }
    }
  }, [isDark]);

  const handleCopy = useCallback((value: string, label: string) => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setToastMessage(`${label} copied to clipboard (${value})`);
    window.setTimeout(() => {
      setToastMessage((prev) =>
        prev === `${label} copied to clipboard (${value})` ? null : prev
      );
    }, 2600);
  }, []);

  return (
    <div className="min-h-screen bg-[#F8F9FB] text-[#0F172A] transition-colors duration-200 dark:bg-[#070B14] dark:text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#0F172A] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />

      <main id="main-content">
        <HeroBento activeLens={activeLens} onCopy={handleCopy} />

        <RoleLensBar activeLens={activeLens} onSelectLens={setActiveLens} />

        <ExperienceTimeline activeLens={activeLens} />

        <ProjectsSection activeLens={activeLens} />

        <SkillsMatrix activeLens={activeLens} />

        <AchievementsSection />
      </main>

      <ContactFooter onCopy={handleCopy} />

      <Toast message={toastMessage} />
    </div>
  );
}

export default App;
