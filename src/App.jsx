import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ResearchPage from './pages/ResearchPage';

export default function App() {
  const normalizedPath = window.location.pathname.replace(/\/+$/, '') || '/';
  const Page = normalizedPath === '/research' ? ResearchPage : HomePage;

  return (
    <div className="min-h-screen bg-parchment font-sans text-charcoal selection:bg-gold selection:text-charcoal">
      <Navbar />
      <main>
        <Page />
      </main>
      <Footer />
      <Analytics />
    </div>
  );
}
