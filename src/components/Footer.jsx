import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-primary text-surface rounded-t-[4rem] px-6 md:px-16 lg:px-24 py-24 mt-24 w-full relative z-20 overflow-hidden">
      {/* Subtle architecture watermark in footer */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,100 L100,0 L100,100 Z" fill="#FFFFFF" />
        </svg>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 max-w-7xl mx-auto relative z-10">
        
        <div className="flex flex-col gap-6 lg:col-span-1 border-r-0 lg:border-r border-surface/10 pr-8">
          <h2 className="font-heading font-bold text-4xl mb-2 text-surface tracking-tight">HLB Zambia</h2>
          <p className="text-surface/60 text-sm font-medium leading-relaxed max-w-xs">
            Together we make it happen. Professional audit, tax, and advisory.
          </p>
          <div className="mt-8 lg:mt-auto pt-8 flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="font-mono text-xs uppercase tracking-widest text-surface/50 font-medium">System Operational</span>
          </div>
        </div>

        <div className="flex flex-col gap-5 pl-0 lg:pl-8">
          <h4 className="font-mono text-xs uppercase tracking-widest text-surface/40 mb-2 font-semibold">Advisory</h4>
          <Link to="/services" className="text-surface/80 hover:text-white transition-colors text-sm font-medium w-fit">Audit & Assurance</Link>
          <Link to="/services" className="text-surface/80 hover:text-white transition-colors text-sm font-medium w-fit">Tax Services</Link>
          <Link to="/services" className="text-surface/80 hover:text-white transition-colors text-sm font-medium w-fit">Business Advisory</Link>
          <Link to="/services" className="text-surface/80 hover:text-white transition-colors text-sm font-medium w-fit">ESG Structuring</Link>
        </div>

        <div className="flex flex-col gap-5">
          <h4 className="font-mono text-xs uppercase tracking-widest text-surface/40 mb-2 font-semibold">Firm</h4>
          <Link to="/about" className="text-surface/80 hover:text-white transition-colors text-sm font-medium w-fit">About Us</Link>
          <Link to="/services" className="text-surface/80 hover:text-white transition-colors text-sm font-medium w-fit">Our Protocol</Link>
          <Link to="/" className="text-surface/80 hover:text-white transition-colors text-sm font-medium w-fit">Insights</Link>
          <a href="https://hlbzambia.hlb.network" target="_blank" rel="noopener noreferrer" className="text-surface/80 hover:text-white transition-colors text-sm font-medium w-fit">Global Network</a>
        </div>

        <div className="flex flex-col gap-5">
          <h4 className="font-mono text-xs uppercase tracking-widest text-surface/40 mb-2 font-semibold">Location</h4>
          <p className="text-surface/80 text-sm font-medium leading-relaxed">
            Lusaka, Zambia<br/>
            Central Business District
          </p>
          <a href="mailto:info@hlb.co.zm" className="text-accent hover:text-white transition-colors text-sm font-semibold mt-4 w-fit bg-surface/10 px-4 py-2 rounded-lg backdrop-blur-sm">info@hlb.co.zm</a>
        </div>

      </div>
      
      <div className="flex flex-col md:flex-row items-center justify-between border-t border-surface/10 mt-20 pt-8 max-w-7xl mx-auto text-xs text-surface/40 font-medium relative z-10">
        <p>© {new Date().getFullYear()} HLB Zambia. All rights reserved.</p>
        <div className="flex gap-8 mt-6 md:mt-0">
          <Link to="/" className="hover:text-surface transition-colors">Privacy Policy</Link>
          <Link to="/" className="hover:text-surface transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
