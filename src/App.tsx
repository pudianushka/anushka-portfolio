import { MotionConfig } from 'framer-motion';
import CinematicBackground from './components/CinematicBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeDivider from './components/MarqueeDivider';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import CourseworkCarousel from './components/CourseworkCarousel';
import ProjectsSection from './components/ProjectsSection';
import EducationSection from './components/EducationSection';
import CertificationsSection from './components/CertificationsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FFFFFF] text-[#2F4156]">
        {/* Fixed 3D cursor-reactive glass background behind all content (zero waves) */}
        <CinematicBackground />

        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <MarqueeDivider />
            <AboutSection />
            <SkillsSection />
            <CourseworkCarousel />
            <ProjectsSection />
            <EducationSection />
            <CertificationsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}
