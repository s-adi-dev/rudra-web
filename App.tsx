import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AIConcierge from './components/AIConcierge';
import MobileStickyBar from './components/MobileStickyBar';
import DesktopStickySidebar from './components/DesktopStickySidebar';
import MaintenanceModal from './components/MaintenanceModal';
import { FEATURE_FLAGS } from './constants/featureFlags';
import Home from './pages/Home';
import Projects from './pages/Projects';
import ProjectDetails from './pages/ProjectDetails';
import Contact from './pages/Contact';
import About from './pages/About';
import Founder from './pages/Founder';

const App: React.FC = () => {
  const maintenanceMode = FEATURE_FLAGS.MAINTENANCE_MODE;

  return (
    <Router>
      <ScrollToTop />
      {maintenanceMode && <MaintenanceModal />}
      <div className="flex flex-col min-h-screen font-sans bg-brand-cream selection:bg-brand-gold selection:text-white">
        <Navbar />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetails />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/founder" element={<Founder />} />
          </Routes>
        </main>

        <Footer />
        <AIConcierge />
        <MobileStickyBar />
        <DesktopStickySidebar />
      </div>
    </Router>
  );
};

export default App;
