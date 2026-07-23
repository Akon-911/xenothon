import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom'; // Import Router tools
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Privacy from './pages/Privacy';
import ToS from './pages/ToS';
function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div 
      className='relative min-h-dvh w-full overflow-x-hidden bg-cover bg-center bg-fixed bg-no-repeat bg-black' 
      style={{backgroundImage:"url('/bg.webp')"}}
    >
      <div className={`fixed inset-0 bg-black/70 transition-opacity duration-1000 ease-in-out ${isLoaded ? 'opacity-100' : 'opacity-0'}`}></div>

      <div className={`relative z-10 flex flex-col items-center justify-start min-h-dvh w-full transition-opacity duration-1000 ease-in-out pt-32 gap-12 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
        
        <Navbar />

        <div className="grow w-full flex flex-col items-center">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<ToS />} />
          </Routes>
        </div>
        
        <Footer />

      </div>
    </div>
  );
}

export default App;