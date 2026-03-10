import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar({ heroRef }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = ({ isActive }) =>
    `transition-colors duration-300 ${isActive ? 'text-accent font-semibold' : 'text-primary hover:text-accent font-medium'}`;

  return (
    <>
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between px-8 py-4 transition-all duration-300 w-[90%] max-w-5xl rounded-full ${isScrolled ? 'bg-white/90 backdrop-blur-xl border border-primary/5 shadow-xl shadow-slate-200/50' : 'bg-transparent border border-transparent'}`}>
        <Link to="/" className="font-heading font-bold text-2xl tracking-tight text-primary">HLB Zambia</Link>
        <div className="hidden md:flex gap-8 text-[15px]">
          <NavLink to="/" className={navClass}>Home</NavLink>
          <NavLink to="/about" className={navClass}>Our Firm</NavLink>
          <NavLink to="/services" className={navClass}>Services</NavLink>
          <NavLink to="/contact" className={navClass}>Contact</NavLink>
        </div>
        <div className="hidden md:block">
          <Link to="/contact" className="btn-trust bg-primary text-surface px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90">
            Client Portal
          </Link>
        </div>
        <button onClick={() => setIsOpen(true)} className="md:hidden p-2 text-primary">
          <Menu size={24} />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-surface z-[100] transition-transform duration-500 flex flex-col p-8 ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button onClick={() => setIsOpen(false)} className="self-end p-2 mb-8 text-primary">
          <X size={32} />
        </button>
        <div className="flex flex-col gap-6 text-4xl font-heading font-bold text-primary text-center">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>Our Firm</Link>
          <Link to="/services" onClick={() => setIsOpen(false)}>Services</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-accent mt-4">Contact</Link>
        </div>
      </div>
    </>
  );
}
