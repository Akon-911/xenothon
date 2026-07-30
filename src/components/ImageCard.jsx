export default function ImageCard({ src, alt, href }) {
  const cardContent = (
    <div className="group relative block w-full max-w-md rounded-2xl overflow-hidden border border-white/10 bg-black transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.4)] hover:border-cyan-400/50 cursor-pointer">
      <img 
        src={src} 
        alt={alt || ""} 
        className="w-full h-auto object-cover transition-all duration-700 ease-out md:grayscale md:opacity-70 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjMDAwIiBmaWxsLW9wYWNpdHk9IjAuMSIvPgo8L3N2Zz4=')] opacity-50 transition-opacity duration-500 group-hover:opacity-20 mix-blend-overlay pointer-events-none"></div>
    </div>
  );

  // If an href was passed, wrap the card in a clickable link
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block w-full max-w-md">
        {cardContent}
      </a>
    );
  }

  // Otherwise, just render the standard card
  return cardContent;
}