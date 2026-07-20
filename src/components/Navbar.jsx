// Links to add

// Youtube, Twitch, Instagram, Discord

import {FaInstagram, FaTwitch, FaDiscord, FaYoutube} from "react-icons/fa";

function Navbar() {
    return (
    <nav className="fixed top-1 w-fit p-4 z-50 backdrop-blur-sm border-b border-white/20 rounded-2xl">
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

        </div>
    </nav>);
}

export default Navbar;