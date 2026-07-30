import { Link } from 'react-router-dom'; // 1. Import Link

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-6 mt-auto border-t border-white/10 bg-black/40 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
                
        <div className="flex items-center gap-6">
          <Link 
            to="/privacy" 
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            Privacy Policy
          </Link>
          <Link 
            to="/terms" 
            className="hover:text-cyan-400 transition-colors duration-300"
          >
            Terms of Service
          </Link>
        </div>

       <Link 
          to="/" 
          className="hover:text-cyan-400 transition-colors duration-300"
        >
          Main Page
       </Link>

      <p>
        Song: Raindrops by MBlue & George-Cookse
      </p>

      </div>
    </footer>
  );
}