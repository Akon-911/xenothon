export default function Privacy() {
  return (
    <div className="flex flex-col items-center w-full max-w-4xl mx-auto px-4 text-left">
      <div className="relative z-10 bg-black/60 p-8 md:p-12 rounded-2xl shadow-2xl border border-white/10 w-full backdrop-blur-md text-gray-300">
        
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