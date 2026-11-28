import { useEffect, useState, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import Stats from './components/Stats.jsx';
import Services from './components/Services.jsx';
import ProjectsSection from './components/ProjectsSection.jsx';
import About from './components/About.jsx';
import Footer from './components/Footer.jsx';
import ContactDock from './components/ContactDock.jsx';
import UploadModal from './components/UploadModal.jsx';
import Lightbox from './components/Lightbox.jsx';
import SectionDivider from './components/SectionDivider.jsx';
import { fetchProjects } from './api/api.js';
import { placeholderProjects } from './data/placeholder.js';
import FirmBanner from './components/FirmBanner.jsx';

export default function App() {
  const [projects, setProjects] = useState(placeholderProjects);
  const [loadState, setLoadState] = useState('loading'); // loading | live | offline
  const [isUploadOpen, setUploadOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null); // { media, index, title, location }

  const loadProjects = useCallback(async () => {
    try {
      const data = await fetchProjects();
      if (data && data.length > 0) {
        setProjects(data);
      }
      setLoadState('live');
    } catch (err) {
      // Backend not configured yet (no MONGODB_URI) — keep showing sample data.
      setLoadState('offline');
    }
  }, []);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  const handleUploaded = (project) => {
    setProjects((prev) => [project, ...prev]);
    setUploadOpen(false);
  };

  const openLightbox = (project, index = 0) => {
    setLightbox({ media: project.media, index, title: project.title, location: project.location });
  };

  return (
    <div className="min-h-screen bg-steel-25 dark:bg-steel-950 text-steel-800 dark:text-steel-100 transition-colors duration-300">
      <Navbar onUploadClick={() => setUploadOpen(true)} />

      <main>
        <Hero onUploadClick={() => setUploadOpen(true)} projectCount={projects.length} />

        <div className="h-16 md:h-24" />
        <SectionDivider index="01" label="WHAT WE BUILD" />
        <Services />

        {/* <div className="h-16 md:h-24" />
        <SectionDivider index="02" label="TRACK RECORD" />
        <Stats /> */}

        <div className="h-16 md:h-24" />
        <SectionDivider index="02" label={`SITE LOG — ${projects.length} ENTRIES`} />
        <ProjectsSection
          projects={projects}
          loadState={loadState}
          onOpenLightbox={openLightbox}
          onUploadClick={() => setUploadOpen(true)}
        />

        <div className="h-16 md:h-24" />
        <SectionDivider index="03" label="ABOUT" />
        <About />
      </main>

      <Footer />

      <ContactDock />

      <UploadModal
        open={isUploadOpen}
        onClose={() => setUploadOpen(false)}
        onUploaded={handleUploaded}
      />

      <Lightbox state={lightbox} onClose={() => setLightbox(null)} />
    </div>
  );
}
