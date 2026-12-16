import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProfileSection from './components/ProfileSection';
import GallerySection from './components/GallerySection';
import RegistrationSection from './components/RegistrationSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProfileSection />
        <GallerySection />
        <RegistrationSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
