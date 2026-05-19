import AnnouncementBar from '../components/layout/AnnouncementBar';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Toaster } from 'react-hot-toast';

const MainLayout = ({ children }) => (
  <div className="flex flex-col min-h-screen">
    {/* Sticky header: announcement bar + navbar stick to top as user scrolls */}
    <div className="sticky top-0 z-50">
      <AnnouncementBar />
      <Navbar />
    </div>
    {/* No top padding needed — sticky header is in document flow */}
    <main id="main-content" className="flex-1">
      {children}
    </main>
    <Footer />
    <Toaster
      position="bottom-right"
      toastOptions={{
        style: { fontFamily: '"DM Sans", sans-serif', fontSize: '14px', borderRadius: '10px', background: '#1A1208', color: '#F5EFE7' },
        success: { iconTheme: { primary: '#4A7C59', secondary: '#F5EFE7' } },
        error:   { iconTheme: { primary: '#C0392B', secondary: '#F5EFE7' } },
      }}
    />
  </div>
);

export default MainLayout;
