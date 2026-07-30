// Links to add

// Youtube, Twitch, Instagram, Discord
import { useState, useRef, useEffect } from 'react';
import {FaInstagram, FaTwitch, FaDiscord, FaYoutube} from "react-icons/fa";
import Timer from "../components/Timer"; 

function Navbar() {
    const [isPlaying, setIsPlaying] = useState(false);
  
    // Reference to the hidden <audio> tag
    const audioRef = useRef(null);

    // Set the default volume to 30% so it's ambient, not deafening
    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.volume = 0.2;
        }
    }, []);

    const toggleMusic = () => {
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };


    return (
    
    <nav className="fixed top-1 w-fit p-4 z-50 backdrop-blur-sm border-b border-white/20 rounded-2xl">
        <audio ref={audioRef} src="/Raindrops-by-MBlue-George-Cookse.mp3" loop />
        <div className="max-w-vw mx-auto flex items-center justify-between gap-6 text-white text-2xl">

            {/* Here will be all the icons in the middle */}
            
            <a
            href="https://www.youtube.com/@XenoMatter_wcp"
            target="_blank"
            rel="noreferrer noopener"
            className="text-red-600 hover:text-3xl hover:text-purple-700 transition-all duration-200"
            >
                < FaYoutube/>
            </a>

            <a 
            href="https://instagram.com/matter_xeno" 
            target="_blank"
            rel="noreferrer noopener"
            className="text-pink-400 hover:text-3xl hover:text-purple-700 transition-all duration-200"
            >
                < FaInstagram/>
            </a>
            <a 
            href="https://twitch.tv/xenomatter1204"
            rel="noreferrer noopener"
            target="_blank"
            className="text-purple-400 hover:text-3xl hover:text-purple-700 transition-all duration-200"
            >
                < FaTwitch/>
            </a>

            <a 
            href="https://discord.gg/ganwjqN3DE"
            target="_blank"
            rel="noreferrer noopener"
            className="text-indigo-500 hover:text-3xl hover:text-purple-700 transition-all duration-200"
            >
                < FaDiscord/>
            </a>

            <Timer />

            <button 
          onClick={toggleMusic} 
          className="text-cyan-400/70 hover:text-cyan-400 transition-colors duration-300 focus:outline-none flex items-center justify-center p-2 rounded-full hover:bg-white/5"
          aria-label="Toggle Background Music"
        >
        {isPlaying ? (
            // Playing Icon (Volume Up)
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
            </svg>
          ) : (
            // Muted Icon (Volume Off)
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
            </svg>
          )}
        </button>


        </div>

       
    </nav>);
}

export default Navbar;