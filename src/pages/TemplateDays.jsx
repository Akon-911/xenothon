// src/pages/TemplatePage.jsx
import { Link, useParams, Navigate } from 'react-router-dom';
import { pageData } from '../components/Daydata';
import { FaDiscord, FaWpforms } from 'react-icons/fa';

export default function TemplateDays() {

  const { slug } = useParams();
  const content = pageData[slug];

  // 404 Fallback: If someone types a random URL, send them home
  if (!content) {
    return <Navigate to="/" replace />;
  }

  // 4. Render the Template!
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 text-left pb-16">
      <div className="relative z-10 bg-black/60 p-8 md:p-12 rounded-2xl shadow-2xl border border-white/10 w-full backdrop-blur-md">
        
        <Link 
          to="/" 
          className="inline-flex items-center gap-3 text-cyan-300 hover:text-white transition-all duration-500 mb-10 px-6 py-3 text-sm font-semibold tracking-widest uppercase group bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/20 hover:border-cyan-400/60 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] hover:-translate-y-1"
        >
          <svg className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Return Home
        </Link>

        <h1 className="text-4xl font-bold bg-linear-to-br from-purple-300 via-indigo-500 to-purple-800 drop-shadow-sm drop-shadow-purple-900 bg-clip-text text-transparent mb-8 text-center md:text-left">
          {content.title}
        </h1>

        <div className="w-full flex justify-center mb-8">
          <img 
            src={content.image} 
            alt={content.title} 
            className="w-full max-w-2xl rounded-xl border border-white/10 shadow-2xl"
          />
        </div>
        {content.discord && (
            <div className="w-full flex justify-center mb-10">
                <a 
                href={content.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center w-full md:w-auto px-8 py-4 rounded-xl border border-cyan-500/30 bg-cyan-900/20 text-cyan-300 font-bold tracking-widest uppercase transition-all duration-300 hover:bg-cyan-500/40 hover:border-cyan-300 hover:text-white hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] group-hover:-translate-y-1 overflow-hidden"
                >
                < FaDiscord /> <p className="pl-2">Link for Submission! [Discord Channel] </p>
                </a>
          </div>
        )}
        
        {content.fear && (
            <div className="w-full flex justify-center mb-10">
                <a 
                href={content.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex items-center justify-center w-full md:w-auto px-8 py-4 rounded-xl border border-cyan-500/30 bg-cyan-900/20 text-cyan-300 font-bold tracking-widest uppercase transition-all duration-300 hover:bg-cyan-500/40 hover:border-cyan-300 hover:text-white hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] group-hover:-translate-y-1 overflow-hidden"
                >
                < FaWpforms /> <p className="pl-2">Link for Submission! [Google Form]</p>
                </a>
          </div>
        )}

        {content.fear && (<p
        className="font-bold bg-linear-to-br from-red-800 to-red-300 drop-shadow-sm drop-shadow-purple-900 bg-clip-text text-transparent text-xl md:text-3xl self-center text-center leading-relaxed font-mono"
        >FEAR</p>)}
        <p className="font-bold bg-linear-to-r from-purple-800 via-indigo-500 to-purple-200 drop-shadow-sm drop-shadow-purple-900 bg-clip-text text-transparent text-lg md:text-xl leading-relaxed font-mono">
          {content.description}
        </p>

      </div>
    </div>
  );
}