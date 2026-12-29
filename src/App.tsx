import { useEffect, useRef, useState, lazy, Suspense } from 'react';
import TitleBar from './components/TitleBar';
import ActivityBar, { SidebarView } from './components/ActivityBar';
import ExplorerSidebar, { PageId, homeSections } from './components/ExplorerSidebar';
import Hero from './components/Hero';
import StatusBar from './components/StatusBar';
import MobileNav from './components/MobileNav';

// Lazy-loaded components (below the fold)
const About = lazy(() => import('./components/About'));
const TechStack = lazy(() => import('./components/TechStack'));
const Experience = lazy(() => import('./components/Experience'));
const Education = lazy(() => import('./components/Education'));
const Achievements = lazy(() => import('./components/Achievements'));
const WorkPreview = lazy(() => import('./components/WorkPreview'));
const MyWork = lazy(() => import('./components/MyWork'));
const WorkProcess = lazy(() => import('./components/WorkProcess'));
const GitHubCard = lazy(() => import('./components/GitHubCard'));
const ContactCard = lazy(() => import('./components/ContactCard'));
const CurrentWork = lazy(() => import('./components/CurrentWork'));
const AudioPopup = lazy(() => import('./components/AudioPopup'));

// Below this width the Explorer is an overlay and starts closed.
const DESKTOP_MIN_WIDTH = 768;
// Section is "active" once its top passes this offset (px) from the scroll container top.
const SCROLL_SPY_OFFSET = 80;

export default function App() {
  // Sidebar state: open by default on tablet/desktop, closed on mobile
  const [sidebarView, setSidebarView] = useState<SidebarView>(() =>
    typeof window !== 'undefined' && window.innerWidth >= DESKTOP_MIN_WIDTH ? 'explorer' : null
  );
  // Page & section
  const [activePage, setActivePage] = useState<PageId>('home');
  const [activeSection, setActiveSection] = useState('hero');
  // Right panel
  const [showRightPanel, setShowRightPanel] = useState(false);
  // Audio popup
  const [showAudioPopup, setShowAudioPopup] = useState(false);
  // Section refs for scrolling
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  // Scroll container, a section waiting for its (lazy-loaded) element, and a
  // short window after a programmatic scroll during which scroll-spy is paused.
  const mainRef = useRef<HTMLDivElement | null>(null);
  const pendingScroll = useRef<string | null>(null);
  const scrollLockUntil = useRef(0);

  const scrollToSection = (el: HTMLElement) => {
    scrollLockUntil.current = Date.now() + 800;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // When a section element mounts (including after lazy chunks resolve), scroll
  // to it if a navigation request is waiting for it.
  const registerRef = (id: string) => (el: HTMLDivElement | null) => {
    sectionRefs.current[id] = el;
    if (el && pendingScroll.current === id) {
      pendingScroll.current = null;
      scrollToSection(el);
    }
  };

  // Scroll-spy: keep the active section in sync with the scroll position.
  useEffect(() => {
    if (activePage !== 'home') return;
    const container = mainRef.current;
    if (!container) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      if (Date.now() < scrollLockUntil.current) return;

      const containerTop = container.getBoundingClientRect().top;
      let current = 'hero';
      let last: string | null = null;
      for (const s of homeSections) {
        const el = sectionRefs.current[s.id];
        if (!el) continue;
        last = s.id;
        if (el.getBoundingClientRect().top - containerTop <= SCROLL_SPY_OFFSET) current = s.id;
      }
      // Short final sections can never reach the top, so treat the bottom as the last one.
      const atBottom = container.scrollTop + container.clientHeight >= container.scrollHeight - 4;
      if (atBottom && container.scrollTop > 0 && last) current = last;

      setActiveSection((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    container.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      container.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [activePage]);

  const handleViewClick = (view: SidebarView) => {
    if (sidebarView === view) {
      setSidebarView(null);
    } else {
      setSidebarView(view);
    }
  };

  const handlePageChange = (page: PageId) => {
    setActivePage(page);
    pendingScroll.current = null;
    mainRef.current?.scrollTo({ top: 0 });
    if (page === 'home') {
      setActiveSection('hero');
    } else {
      setActiveSection(page === 'my-work' ? 'my-work' : 'work-process');
    }
  };

  const handleSectionNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const el = sectionRefs.current[sectionId];
    if (activePage === 'home' && el) {
      scrollToSection(el);
    } else {
      // Home isn't mounted yet (coming from another page, or lazy chunks still
      // loading): scroll from registerRef once the element exists.
      pendingScroll.current = sectionId;
      setActivePage('home');
    }
  };

  // Open the My Work page scrolled to one category (used by the Home previews).
  const handleOpenWorkSection = (workSectionId: string) => {
    const key = `work-${workSectionId}`;
    setActiveSection('my-work');
    const el = sectionRefs.current[key];
    if (activePage === 'my-work' && el) {
      scrollToSection(el);
    } else {
      // The page (or its lazy chunk) isn't mounted yet: scroll from registerRef once the section exists.
      pendingScroll.current = key;
      setActivePage('my-work');
    }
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

  const pageLabels: Record<PageId, string> = {
    home: 'Home',
    'my-work': 'My Work',
    'how-i-work': 'How I Work',
  };
  const pageLabel = pageLabels[activePage];

  return (
    <div className="app-root w-full h-screen flex flex-col bg-editor text-[13px] leading-relaxed text-main overflow-hidden">
      <TitleBar
        onPlayClick={toggleAudioPopup}
        onExplorerClick={() => handleViewClick('explorer')}
        explorerOpen={sidebarView === 'explorer'}
      />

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
        <div
          ref={mainRef}
          className="flex-1 min-w-0 overflow-y-auto bg-editor pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0"
        >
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
                <WorkPreview onOpenSection={handleOpenWorkSection} />
              </div>
            </div>
          )}

          {activePage === 'my-work' && (
            <div className="max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
              <MyWork registerRef={registerRef} />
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

      {/* Mobile bottom navigation (hidden from md upwards) */}
      <MobileNav
        activePage={activePage}
        onPageChange={handlePageChange}
        onIntroClick={toggleAudioPopup}
        onContactClick={toggleRightPanel}
        contactOpen={showRightPanel}
      />

      {/* Audio Popup */}
      {showAudioPopup && (
        <Suspense fallback={null}>
          <AudioPopup onClose={() => setShowAudioPopup(false)} />
        </Suspense>
      )}
    </div>
  );
}
