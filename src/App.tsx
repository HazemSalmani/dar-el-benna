import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AppProvider } from './context/AppContext';
import { FavoritesProvider } from './context/FavoritesContext';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { ChefPicks } from './components/sections/ChefPicks';
import { MenuExplorer } from './components/sections/MenuExplorer';
import { Hours } from './components/sections/Hours';
import { Contact } from './components/sections/Contact';
import { InstagramGallery } from './components/sections/InstagramGallery';
import { FloatingActions } from './components/FloatingActions';
import { IntroLoader } from './components/IntroLoader';

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Short, tasteful reveal; respects users who prefer no motion.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timeout = window.setTimeout(() => setLoading(false), reduce ? 200 : 1100);
    return () => window.clearTimeout(timeout);
  }, []);

  return (
    <AppProvider>
      <FavoritesProvider>
        <AnimatePresence>{loading && <IntroLoader key="intro" />}</AnimatePresence>

        <ScrollProgress />
        <Header />

        <main>
          <Hero />
          <About />
          <ChefPicks />
          <MenuExplorer />
          <Hours />
          <Contact />
          <InstagramGallery />
        </main>

        <Footer />
        <FloatingActions />
      </FavoritesProvider>
    </AppProvider>
  );
}
