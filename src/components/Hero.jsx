import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Link } from 'react-router-dom';

export default function Hero({ heroRef }) {
  const container = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-anim",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, ease: "power3.out", duration: 0.9, delay: 0.2 }
      );
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={(el) => { container.current = el; if(heroRef) heroRef.current = el; }} className="relative h-[100dvh] w-full overflow-hidden bg-background flex items-center justify-center text-center px-6 md:px-16 lg:px-24">
      {/* Background Image Trust Corporate Style */}
      <div className="absolute inset-0 z-0 bg-background">
        <img 
          src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&q=80" 
          alt="Professional glass architecture" 
          className="w-full h-full object-cover img-trust"
        />
        {/* Required gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-background/10"></div>
      </div>

      <div className="relative z-10 max-w-4xl pt-32 mx-auto flex flex-col items-center">
        <h1 className="hero-anim text-5xl md:text-7xl lg:text-[80px] font-heading font-bold leading-none tracking-tight mb-6 text-primary drop-shadow-sm">
          Unwavering advisory.
        </h1>
        <h2 className="hero-anim text-2xl md:text-4xl lg:text-5xl font-sans font-bold leading-tight tracking-tight mb-8 text-primary">
          Built for Zambia's leading businesses.
        </h2>
        <p className="hero-anim max-w-2xl text-lg md:text-xl text-primary/80 font-medium mb-12">
          Global expertise merged with deep local market insights to structure tailored tax, audit, and ESG strategies.
        </p>
        <div className="hero-anim">
          <Link to="/contact" className="btn-trust inline-flex items-center justify-center px-10 py-5 rounded-full bg-accent text-surface text-lg font-bold shadow-2xl shadow-accent/20 hover:shadow-accent/40">
            Request Appointment
          </Link>
        </div>
      </div>
    </section>
  );
}
