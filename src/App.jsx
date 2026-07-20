import { useState, useEffect } from 'react';
import Navbar from './components/Navbar'
import CountdownTimer from './components/Timer';
// import Details from './components/Details';
import Unreleased from './components/Unreleased';

function App() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true)
    }, 200)
    return () => clearTimeout(timer)
  }, [])

  return (
    // 1. MAIN CONTAINER: Changed to min-h-dvh. Added 'bg-fixed' so the image doesn't scroll.
// App.jsx (Main Container)
    <div 
      className='relative min-h-dvh w-full overflow-x-hidden bg-cover bg-center bg-fixed bg-no-repeat bg-black' 
      style={{backgroundImage:"url('/bg.png')"}}
    >

      {/* 2. THE OVERLAY: Made 'fixed' so it covers the screen even when scrolling down. */}
      <div 
        className={`fixed inset-0 bg-black/70 transition-opacity duration-1000 ease-in-out w-full ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      ></div>

      {/* 3. CONTENT WRAPPER: Removed absolute/inset/h-dvh. 
          Added pt-32 (padding-top) so content isn't hidden behind the Navbar. */}
      <div 
        className={`relative z-10 flex flex-col items-center justify-start min-h-dvh w-full transition-opacity duration-1000 ease-in-out pt-32 pb-16 gap-12 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Navbar />
        
        <CountdownTimer />
        
        {/* <Details /> */}

        <Unreleased />

      </div>
    </div>
  )
}

export default App;