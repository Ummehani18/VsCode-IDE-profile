import { useRef, useState, lazy, Suspense } from 'react';
import TitleBar from './components/TitleBar';
import ActivityBar, { SidebarView } from './components/ActivityBar';
import ExplorerSidebar, { PageId } from './components/ExplorerSidebar';
import Hero from './components/Hero';
import StatusBar from './components/StatusBar';

// Lazy-loaded components (below the fold)
const About = lazy(() => import('./components/About'));
const TechStack = lazy(() => import('./components/TechStack'));
const Experience = lazy(() => import('./components/Experience'));
const Education = lazy(() => import('./components/Education'));
const Achievements = lazy(() => import('./components/Achievements'));
const ProjectsGrid = lazy(() => import('./components/ProjectCard'));
const WorkProcess = lazy(() => import('./components/WorkProcess'));
const GitHubCard = lazy(() => import('./components/GitHubCard'));
const ContactCard = lazy(() => import('./components/ContactCard'));
const CurrentWork = lazy(() => import('./components/CurrentWork'));
const AudioPopup = lazy(() => import('./components/AudioPopup'));

export default function App() {
  // Sidebar state
  const [sidebarView, setSidebarView] = useState<SidebarView>(null);
  // Page & section
  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeSection, setActiveSection] = useState('hero');
  // Right panel
  const [showRightPanel, setShowRightPanel] = useState(false);
  // Audio popup
  const [showAudioPopup, setShowAudioPopup] = useState(false);
  // Section refs for scrolling
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const registerRef = (id: string) => (el: HTMLDivElement | null) => {
    sectionRefs.current[id] = el;
  };

  const handleViewClick = (view: SidebarView) => {
    if (sidebarView === view) {
      setSidebarView(null);
    } else {
      setSidebarView(view);
    }
  };

  const handlePageChange = (page: PageId) => {
    setActivePage(page);
    if (page === 'home') {
      setActiveSection('hero');
    } else {
      setActiveSection('work-process');
    }
  };

  const handleSectionNavigate = (sectionId: string) => {
    setActivePage('home');
    setActiveSection(sectionId);
    setTimeout(() => {
      sectionRefs.current[sectionId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const toggleRightPanel = () => {
    setShowRightPanel((prev) => !prev);
  };

  const closeSidebar = () => {
    setSidebarView(null);
  };

  const toggleAudioPopup = () => {
    setShowAudioPopup((prev) => !prev);
  };

  const pageLabel = activePage === 'home' ? 'Home' : 'How I Work';

  return (
    <div className="w-full h-screen flex flex-col bg-editor text-[13px] leading-relaxed text-main overflow-hidden">
      <TitleBar onPlayClick={toggleAudioPopup} />

      <div className="flex flex-1 min-h-0">
        {/* Activity Bar */}
        <ActivityBar
          activeView={sidebarView}
          onViewClick={handleViewClick}
          onProfileClick={toggleRightPanel}
          onPlayClick={toggleAudioPopup}
        />

        {/* Sidebar - overlay on mobile, inline on desktop */}
        {sidebarView === 'explorer' && (
          <ExplorerSidebar
            activePage={activePage}
            activeSection={activeSection}
            onPageChange={handlePageChange}
            onSectionNavigate={handleSectionNavigate}
            onClose={closeSidebar}
          />
        )}

        {/* Main content */}
        <div className="flex-1 min-w-0 overflow-y-auto bg-editor">
          <Suspense fallback={<div className="flex items-center justify-center h-32 text-dim">Loading...</div>}>
          {activePage === 'home' && (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8 space-y-12">
              <div id="hero" ref={registerRef('hero')}>
                <Hero />
              </div>

              <div id="about" ref={registerRef('about')}>
                <About />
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
          )}

          {activePage === 'how-i-work' && (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
              <WorkProcess />
            </div>
          )}
          </Suspense>
        </div>

        {/* Right panel - overlay on mobile, inline on xl+ */}
        <div
          className={`shrink-0 border-l border-border bg-panel overflow-y-auto flex-col gap-4 p-4
            ${showRightPanel
              ? 'fixed inset-0 z-50 w-full flex xl:relative xl:w-[360px]'
              : 'hidden xl:flex xl:w-[360px]'
            }`}
        >
          {/* Mobile close button */}
          <button
            onClick={toggleRightPanel}
            className="xl:hidden self-end text-dim hover:text-main text-[18px] mb-2"
            aria-label="Close panel"
          >
            ✕
          </button>

          <Suspense fallback={<div className="animate-pulse h-32 bg-border rounded-lg" />}>
            <GitHubCard />
            <CurrentWork />
            <ContactCard />
          </Suspense>
        </div>
      </div>

      <StatusBar activePage={pageLabel} activeSection={activeSection} />

      {/* Audio Popup */}
      {showAudioPopup && (
        <Suspense fallback={null}>
          <AudioPopup onClose={() => setShowAudioPopup(false)} />
        </Suspense>
      )}
    </div>
  );
}
