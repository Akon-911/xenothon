import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 text-left">
      <div className="relative z-10 bg-black/60 p-8 md:p-12 rounded-2xl shadow-2xl border border-white/10 w-full backdrop-blur-md text-gray-300">
      <Link 
          to="/" 
          className="inline-flex items-center gap-3 text-cyan-300 hover:text-white transition-all duration-500 mb-10 px-6 py-3 text-sm font-semibold tracking-widest uppercase group bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/20 hover:border-cyan-400/60 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:-translate-y-1"
        >
          <svg 
            className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1.5" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2.5" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </Link>
        <h1 className="text-4xl font-bold text-white mb-6">Privacy Policy</h1>
        <p className="mb-4">Last updated: July 2026</p>
        
        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">1. Information We Collect</h2>
        <p className="mb-4">
          This website does not actively collect personal data, tracking cookies, or analytics from its users. 
        </p>

        <h2 className="text-2xl font-semibold text-white mt-8 mb-4">2. Hosting and Server Logs</h2>
        <p className="mb-4">
          This website is hosted on Vercel. By default, Vercel may collect standard, anonymized server access logs (such as IP addresses and browser types) for security, routing, and infrastructure monitoring purposes.
        </p>

      </div>
    </div>
  );
}