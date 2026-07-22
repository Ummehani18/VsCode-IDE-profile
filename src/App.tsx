import { useRef, useState } from 'react';
import TitleBar from './components/TitleBar';
import ActivityBar from './components/ActivityBar';
import ExplorerSidebar from './components/ExplorerSidebar';
import Hero from './components/Hero';
import TechStack from './components/TechStack';
import Experience from './components/Experience';
import Education from './components/Education';
import Achievements from './components/Achievements';
import ProjectsGrid from './components/ProjectCard';
import GitHubCard from './components/GitHubCard';
import ContactCard from './components/ContactCard';
import CurrentWork from './components/CurrentWork';
import StatusBar from './components/StatusBar';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showRightPanel, setShowRightPanel] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const registerRef = (id: string) => (el: HTMLDivElement | null) => {
    sectionRefs.current[id] = el;
  };

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    sectionRefs.current[sectionId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleRightPanel = () => {
    setShowRightPanel((prev) => !prev);
  };

  return (
    <div className="w-full h-screen flex flex-col bg-editor text-[13px] leading-relaxed text-main">
      <TitleBar />

      <div className="flex flex-1 min-h-0">
        <ActivityBar onProfileClick={toggleRightPanel} />
        <ExplorerSidebar activeSection={activeSection} onNavigate={handleNavigate} />

        {/* Main editor / content column */}
        <div className="flex-1 min-w-0 overflow-y-auto bg-editor">
          <div className="max-w-5xl mx-auto px-8 py-8">
            <div className="text-accentGreen text-[13px] mb-6">
              hani@portfolio:~$ <span className="caret" />
            </div>

            <div id="hero" ref={registerRef('hero')}>
              <Hero />
            </div>

            <div className="mt-8 rounded-lg border border-border p-4 text-[12px] bg-panel">
              <span className="text-accentGreen">hani@portfolio:~$</span> whoami
              <br />
              <span className="text-dim">&gt;</span>{' '}
              <span className="text-accentBlue">Backend Developer</span> |{' '}
              <span className="text-accentPurple">DevOps-minded</span> |{' '}
              <span className="text-accentRed">Lifelong Learner</span>
            </div>

            <div id="skills" ref={registerRef('skills')}>
              <TechStack />
            </div>

            <div id="experience" ref={registerRef('experience')}>
              <Experience />
            </div>

            <div id="education" ref={registerRef('education')}>
              <Education />
            </div>

            <div id="achievements" ref={registerRef('achievements')}>
              <Achievements />
            </div>

            <div id="projects" ref={registerRef('projects')}>
              <ProjectsGrid />
            </div>
          </div>
        </div>

        {/* Right panel - always visible on xl+, toggled via profile icon on mobile */}
        <div
          className={`w-[360px] shrink-0 border-l border-border bg-panel overflow-y-auto flex-col gap-4 p-4
            ${showRightPanel ? 'fixed inset-0 z-50 w-full flex xl:relative xl:w-[360px]' : 'hidden xl:flex'}`}
        >
          {/* Mobile close button */}
          <button
            onClick={toggleRightPanel}
            className="xl:hidden self-end text-dim hover:text-main text-[18px] mb-2"
            aria-label="Close panel"
          >
            ✕
          </button>

          <div id="github" ref={registerRef('github')}>
            <GitHubCard />
          </div>
          <div id="contact" ref={registerRef('contact')}>
            <ContactCard />
          </div>
          <div id="current-work" ref={registerRef('current-work')}>
            <CurrentWork />
          </div>
        </div>
      </div>

      <StatusBar />
    </div>
  );
}
