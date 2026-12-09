import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutAndCurriculumSection } from './components/AboutAndCurriculumSection';
import { AdmissionsHub } from './components/AdmissionsHub';
import { ScheduleAndFeesSection } from './components/ScheduleAndFeesSection';
import { CampusAndContactSection } from './components/CampusAndContactSection';
import { ParentPortalModal } from './components/ParentPortalModal';
import { Footer } from './components/Footer';
import { SavedApplication, SEEDED_APPLICATIONS } from './data/madrasaData';

const STORAGE_KEY = 'misbaudeen_ganmo_applications_v3';

function loadApplications(): SavedApplication[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEEDED_APPLICATIONS;
    const parsed = JSON.parse(raw) as SavedApplication[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SEEDED_APPLICATIONS;
  } catch {
    return SEEDED_APPLICATIONS;
  }
}

export default function App() {
  const [savedApplications, setSavedApplications] = useState<SavedApplication[]>(loadApplications);
  const [selectedEntryId, setSelectedEntryId] = useState<string>('ibtidaiyyah');
  const [portalOpen, setPortalOpen] = useState<boolean>(false);
  const formSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedApplications));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedApplications]);

  function handleSelectApply(entryId = 'ibtidaiyyah') {
    setSelectedEntryId(entryId);
    formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function handleSubmitApplication(newApp: SavedApplication) {
    setSavedApplications((prev) => [newApp, ...prev]);
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#11241C]">
      <Header
        onSelectApply={handleSelectApply}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <main className="flex-1">
        <HeroSection onSelectApply={handleSelectApply} />

        <AboutAndCurriculumSection />

        <AdmissionsHub
          selectedEntryId={selectedEntryId}
          onSelectEntry={setSelectedEntryId}
          onSubmitApplication={handleSubmitApplication}
          formSectionRef={formSectionRef}
        />

        <ScheduleAndFeesSection onSelectApply={handleSelectApply} />

        <CampusAndContactSection />
      </main>

      <Footer
        onSelectApply={handleSelectApply}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <ParentPortalModal
        isOpen={portalOpen}
        onClose={() => setPortalOpen(false)}
        savedApplications={savedApplications}
      />
    </div>
  );
}
