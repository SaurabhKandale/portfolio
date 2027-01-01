import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { CareerConsole } from './components/CareerConsole';
import { CommandPalette } from './components/CommandPalette';
import { ContactPanel } from './components/ContactPanel';
import { CredentialsStrip } from './components/CredentialsStrip';
import { Footer } from './components/Footer';
import { HeroBento } from './components/HeroBento';
import { Navbar } from './components/Navbar';
import { ProjectStage } from './components/ProjectStage';
import { ResumeModal } from './components/ResumeModal';
import { StackMatrix } from './components/StackMatrix';
import { EXPERIENCES, PROFILE, PROJECTS } from './data/profile';
import { useClipboard } from './hooks/useClipboard';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const { copied, copy } = useClipboard();
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeProjectId, setActiveProjectId] = useState<string>(PROJECTS[0].id);
  const [activeCompanyId, setActiveCompanyId] = useState<string>(EXPERIENCES[0].id);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main
        id="main-content"
        className="no-print mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8"
      >
        <HeroBento />
        <ProjectStage
          activeProjectId={activeProjectId}
          onSelectProject={setActiveProjectId}
        />
        <CareerConsole
          activeCompanyId={activeCompanyId}
          onSelectCompany={setActiveCompanyId}
        />
        <StackMatrix />
        <CredentialsStrip />
        <ContactPanel />
      </main>

      <Footer theme={theme} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenResume={() => setResumeOpen(true)}
        onSelectProject={setActiveProjectId}
        onSelectCompany={setActiveCompanyId}
        onCopyEmail={() => copy(PROFILE.email)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      {/* Tactile Toast for Command Palette Email Copy */}
      <AnimatePresence>
        {copied && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.18 }}
            className="no-print fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-xl border border-[var(--line-strong)] bg-[var(--surface)] px-4 py-2.5 font-mono text-[12px] font-semibold text-[var(--ink)] shadow-[var(--shadow-module)]"
          >
            <Check className="h-4 w-4 text-[var(--status-ok)]" aria-hidden="true" />
            <span>Copied {PROFILE.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
