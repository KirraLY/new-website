import { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';
import { Quote, MousePointer2 } from 'lucide-react';

const vpSubLabels = ["15+ Years Excellence", "Global Network", "Proven Outcomes"];
const vp2Messages = [
  "HLB radically transformed our tax structuring.",
  "Their ESG advisory was second to none.",
  "A partner we implicitly trust.",
  "Strategic clarity when we needed it most."
];

export default function Features() {
  const [shuffleItems, setShuffleItems] = useState(vpSubLabels);
  const [typeText, setTypeText] = useState("");
  const cursorRef = useRef(null);
  const dayCellRef = useRef(null);
  const saveBtnRef = useRef(null);
  const typeMsgIndex = useRef(0);
  const charIndex = useRef(0);

  // TRUST CARDS Variant: Card 1 (Credential Rotator)
  useEffect(() => {
    const id = setInterval(() => {
      setShuffleItems(prev => { const n = [...prev]; n.unshift(n.pop()); return n; });
    }, 4000); // Slower 4s rotation for Trust
    return () => clearInterval(id);
  }, []);

  // TRUST CARDS Variant: Card 2 (Testimonial Typewriter)
  useEffect(() => {
    let timeoutId;
    const typeNextChar = () => {
      const msg = vp2Messages[typeMsgIndex.current];
      if (charIndex.current < msg.length) {
        setTypeText(msg.substring(0, charIndex.current + 1));
        charIndex.current++;
        timeoutId = setTimeout(typeNextChar, 90); // Slower 90ms typing
      } else {
        timeoutId = setTimeout(() => {
          typeMsgIndex.current = (typeMsgIndex.current + 1) % vp2Messages.length;
          charIndex.current = 0;
          setTypeText("");
          typeNextChar();
        }, 3000);
      }
    };
    timeoutId = setTimeout(typeNextChar, 500);
    return () => clearTimeout(timeoutId);
  }, []);

  // TRUST CARDS Variant: Card 3 (Appointment Scheduler)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.5 });
      const cursor = cursorRef.current;
      if(!cursor) return;
      
      gsap.set(cursor, { x: 0, y: 0, opacity: 1 });
      
      tl.to(cursor, { x: 70, y: 35, duration: 0.8, ease: "power2.inOut" })
        .to(dayCellRef.current, { scale: 0.95, duration: 0.1 })
        .to(dayCellRef.current, { scale: 1, backgroundColor: "#2563EB", color: "white", borderColor: "#2563EB", duration: 0.2 })
        .to(cursor, { x: 180, y: 110, duration: 0.6, ease: "power2.inOut" })
        .to(saveBtnRef.current, { scale: 0.95, duration: 0.1 })
        .to(saveBtnRef.current, { scale: 1, backgroundColor: "#1e40af", duration: 0.1 })
        .to(cursor, { opacity: 0, duration: 0.3 })
        .to(dayCellRef.current, { backgroundColor: "transparent", color: "inherit", borderColor: "rgba(15,23,42,0.1)", duration: 0.5 }, "+=0.5")
        .to(saveBtnRef.current, { backgroundColor: "#0F172A", duration: 0.5 }, "<");
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" className="py-24 md:py-32 px-6 md:px-16 container mx-auto">
      <div className="text-center mb-16">
        <h2 className="font-heading text-4xl md:text-5xl font-bold tracking-tight text-primary mb-6">Our Capabilities</h2>
        <p className="text-muted/80 text-lg max-w-2xl mx-auto">Structured, compliance-driven tax and ESG advisory tailored for sustainable growth.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        
        {/* Card 1: Credential Rotator (Trust) */}
        <div className="bg-surface rounded-[2rem] p-8 border border-primary/5 shadow-2xl shadow-slate-200/50 relative overflow-hidden h-96 flex flex-col justify-between group">
          <div>
            <div className="text-xs uppercase tracking-widest font-mono text-muted mb-4 border-b border-primary/10 pb-4">Credentials</div>
            <h3 className="font-heading text-3xl font-bold tracking-tight text-primary mb-2">Proven Track Record</h3>
          </div>
          <div className="relative h-40 flex items-end pb-2">
            {shuffleItems.map((item, i) => (
              <div 
                key={item} 
                className="absolute w-full px-6 py-5 bg-surface border border-primary/10 rounded-2xl shadow-lg flex items-center transition-all duration-500 origin-bottom"
                style={{
                  zIndex: shuffleItems.length - i,
                  transform: `translateY(${i * -16}px) scale(${1 - i * 0.05})`,
                  opacity: 1 - i * 0.15
                }}
              >
                <div className="w-2 h-2 rounded-full bg-accent mr-4"></div>
                <span className="font-semibold text-primary">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Card 2: Testimonial Typewriter (Trust) */}
        <div className="bg-surface rounded-[2rem] p-8 border border-primary/5 shadow-2xl shadow-slate-200/50 h-96 flex flex-col pt-12">
          <div className="flex items-center gap-3 mb-8">
            <Quote className="text-accent/80" size={24} />
            <span className="font-mono text-xs uppercase tracking-widest text-muted">Client Outcomes</span>
          </div>
          <div className="flex-grow flex items-center pr-4">
            <p className="font-heading text-2xl lg:text-3xl leading-relaxed text-primary italic break-words font-semibold tracking-tight">
              "{typeText}"
              <span className="inline-block w-1.5 h-8 bg-accent/40 ml-1 align-middle animate-pulse"></span>
            </p>
          </div>
        </div>

        {/* Card 3: Appointment Scheduler (Trust) */}
        <div className="bg-surface rounded-[2rem] p-8 border border-primary/5 shadow-2xl shadow-slate-200/50 h-96 flex flex-col justify-between relative overflow-hidden">
          <div className="z-10 bg-surface/80 pb-2 backdrop-blur-sm">
            <div className="text-xs uppercase tracking-widest font-mono text-muted mb-4 border-b border-primary/10 pb-4">Consultation</div>
            <h3 className="font-heading text-3xl font-bold tracking-tight text-primary mb-2">Partner With Us</h3>
          </div>
          
          <div className="relative border border-primary/10 rounded-2xl p-6 bg-background z-10 shadow-sm mt-auto">
            <div className="mb-6">
              <div className="text-sm font-semibold text-primary/70 mb-3">Select Availability</div>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3, 4].map(day => (
                  <div key={day} className="h-2 bg-primary/5 rounded w-full"></div>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div ref={dayCellRef} className="px-4 py-2 text-sm border border-primary/10 bg-surface rounded-xl flex items-center transition-colors font-medium text-primary">
                2026 Tax Planning
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <button ref={saveBtnRef} className="px-5 py-2.5 bg-primary text-white rounded-full text-sm font-semibold transition-colors shadow-md w-full text-center">
                Request Appointment
              </button>
            </div>
          </div>
          
          {/* Professional Pointer Icon */}
          <div ref={cursorRef} className="absolute z-20 pointer-events-none drop-shadow-xl" style={{ top: '30%', left: '10%' }}>
             <MousePointer2 className="text-primary fill-white" size={28} />
          </div>
        </div>

      </div>
    </section>
  );
}
