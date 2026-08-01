import { useLocation, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useState, useEffect, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PageTransition from './components/PageTransition';
import ScrollToTop from './components/ScrollToTop';

const Home = lazy(() => import('./pages/Home'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/ToS'));
const TemplatePage = lazy(() => import('./pages/TemplateDays'));

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  
  // This is NOT REAL LIFE LOCATION SHIT
  const location = useLocation();

  useEffect(() => {
    const img = new Image();
    img.src = '/bg.webp';
    img.onload = () => setIsLoaded(true);
    img.onerror = () => setIsLoaded(true);
  }, []);

  return (
    <div 
      className='relative min-h-dvh w-full overflow-x-hidden bg-cover bg-center bg-fixed bg-no-repeat bg-black' 
      style={{backgroundImage:"url('/bg.webp')"}}
    >
      <div className={`fixed inset-0 bg-black/70 transition-opacity duration-1000 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}></div>

      <div className={`relative z-10 flex flex-col items-center justify-start min-h-dvh w-full transition-opacity duration-1000 ease-in-out pt-28 gap-12 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        
        <Navbar />

        <ScrollToTop />

        <div className="grow w-full flex flex-col items-center">
          <Suspense fallback={<div className="text-cyan-400 mt-20 animate-pulse">Loading module...</div>}>
            

            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={
                  <PageTransition>
                    <Home />
                  </PageTransition>
                } />
                
                <Route path="/privacy" element={
                  <PageTransition>
                    <Privacy />
                  </PageTransition>
                } />
                
                <Route path="/terms" element={
                  <PageTransition>
                    <Terms />
                  </PageTransition>
                } />
                <Route path='/:slug' element={
                  <PageTransition>
                    <TemplatePage />
                  </PageTransition>
                }
                />
                <Route 
                  path="*" 
                  element={<Navigate to="/" replace />} 
                />
              </Routes>
                
            </AnimatePresence>

          </Suspense>
        </div>
        
        <Footer />

      </div>
    </div>
  );
}

export default App;