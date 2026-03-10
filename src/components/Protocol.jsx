import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Protocol() {
  const container = useRef(null);
  const cardsRef = useRef([]);
  const canvas1Ref = useRef(null);
  const canvas2Ref = useRef(null);

  useEffect(() => {
    // Only configure pinning on desktop devices
    const isMobile = window.innerWidth < 768;
    
    const ctx = gsap.context(() => {
      const cards = cardsRef.current;
      
      if (!isMobile) {
        ScrollTrigger.create({
          trigger: container.current,
          start: "top top",
          end: `+=${cards.length * 100}%`,
          pin: true,
          scrub: true,
          animation: gsap.timeline()
            .to(cards[0], { scale: 0.9, opacity: 0.5, filter: "blur(20px)", yPercent: -5 }, 0)
            .fromTo(cards[1], { yPercent: 100 }, { yPercent: 0 }, 0)
            .to(cards[1], { scale: 0.9, opacity: 0.5, filter: "blur(20px)", yPercent: -5 }, 1)
            .fromTo(cards[2], { yPercent: 100 }, { yPercent: 0 }, 1)
        });
      } else {
         gsap.set(cards, { position: 'relative', height: 'auto', opacity: 1, scale: 1, filter: 'none', yPercent: 0 });
      }
    }, container);

    // TRUST CANVAS 1: Clean animated bar chart (stat visualisation)
    let reqId1;
    const ctx1 = canvas1Ref.current?.getContext('2d');
    let phase1 = 0;
    const draw1 = () => {
      if(!ctx1) return;
      ctx1.clearRect(0, 0, 300, 300);
      
      const bars = [40, 70, 50, 90, 60, 110];
      const spacing = 35;
      const startX = 50;
      const baseHeight = 220;
      
      ctx1.fillStyle = "#2563EB"; // Accent blue
      
      for(let i=0; i<bars.length; i++) {
        // Animate each bar up
        const targetHeight = bars[i];
        const currentHeight = Math.min(targetHeight, Math.max(0, phase1 - (i * 20)));
        
        // Shadow
        ctx1.shadowColor = 'rgba(37, 99, 235, 0.2)';
        ctx1.shadowBlur = 15;
        ctx1.shadowOffsetY = 5;
        
        ctx1.beginPath();
        // Rounded top bars
        ctx1.roundRect(startX + (i * spacing), baseHeight - currentHeight, 20, currentHeight, [4, 4, 0, 0]);
        ctx1.fill();
        
        ctx1.shadowBlur = 0; // reset
      }
      
      // Base line
      ctx1.beginPath();
      ctx1.moveTo(30, baseHeight);
      ctx1.lineTo(270, baseHeight);
      ctx1.strokeStyle = "rgba(15, 23, 42, 0.1)"; // Primary/10
      ctx1.lineWidth = 2;
      ctx1.stroke();

      phase1 += 1;
      if(phase1 > 250) phase1 = 0; // Reset loop
      reqId1 = requestAnimationFrame(draw1);
    };
    draw1();

    // TRUST CANVAS 2: Circular progress ring filling 0 -> 100%
    let reqId2;
    const ctx2 = canvas2Ref.current?.getContext('2d');
    let phase2 = 0;
    const draw2 = () => {
      if(!ctx2) return;
      ctx2.clearRect(0, 0, 300, 300);
      
      const cx = 150;
      const cy = 150;
      const radius = 80;
      
      // Background ring
      ctx2.beginPath();
      ctx2.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx2.strokeStyle = "rgba(15, 23, 42, 0.05)";
      ctx2.lineWidth = 12;
      ctx2.stroke();
      
      // Progress ring
      const progress = Math.min(1, phase2 / 180); // 3s at 60fps
      const endAngle = (Math.PI * 2 * progress) - (Math.PI / 2);
      
      ctx2.beginPath();
      ctx2.arc(cx, cy, radius, -Math.PI / 2, endAngle);
      ctx2.strokeStyle = "#2563EB"; // Accent blue
      ctx2.lineWidth = 12;
      ctx2.lineCap = "round";
      ctx2.stroke();
      
      // Center text
      ctx2.fillStyle = "#0F172A";
      ctx2.font = "bold 32px Inter, sans-serif";
      ctx2.textAlign = "center";
      ctx2.textBaseline = "middle";
      ctx2.fillText(`${Math.floor(progress * 100)}%`, cx, cy);

      phase2 += 1;
      if(phase2 > 240) phase2 = 0; // Pause then reset
      reqId2 = requestAnimationFrame(draw2);
    };
    draw2();

    return () => {
      cancelAnimationFrame(reqId1);
      cancelAnimationFrame(reqId2);
      ctx.revert();
    };
  }, []);

  return (
    <section id="protocol" ref={container} className="h-auto md:h-screen w-full relative bg-background md:overflow-hidden flex flex-col md:block">
      {/* Card 1 */}
      <div 
        ref={el => cardsRef.current[0] = el}
        className="absolute inset-0 p-6 md:p-12 lg:p-24 flex items-center justify-center will-change-transform max-md:static max-md:h-[60vh] max-w-7xl mx-auto"
      >
        <div className="w-full h-full max-h-[70vh] bg-surface rounded-[3rem] p-8 md:p-12 lg:p-20 border border-primary/5 shadow-2xl shadow-slate-200/50 flex flex-col md:flex-row items-center gap-8 md:gap-16 relative overflow-hidden">
          <div className="flex-1 z-10 pl-4 md:pl-8">
            <div className="font-mono text-xs md:text-sm tracking-widest text-muted uppercase mb-4 border-l-2 border-accent pl-3">Phase 01</div>
            <h3 className="font-heading text-4xl md:text-5xl lg:text-5xl font-bold text-primary mb-4 md:mb-6 leading-tight tracking-tight">Discovery & Audit</h3>
            <p className="text-lg md:text-xl text-primary/80 leading-relaxed font-medium">In-depth analysis of your financial landscape.</p>
          </div>
          <div className="w-56 h-56 md:w-80 md:h-80 rounded-[2.5rem] bg-background border border-primary/5 shadow-inner flex items-center justify-center z-10 relative overflow-hidden">
             <canvas ref={canvas1Ref} width={300} height={300} className="w-full h-full object-contain p-4"></canvas>
          </div>
        </div>
      </div>

      {/* Card 2 */}
      <div 
        ref={el => cardsRef.current[1] = el}
        className="absolute inset-0 p-6 md:p-12 lg:p-24 flex items-center justify-center will-change-transform max-md:static max-md:h-[60vh] max-w-7xl mx-auto"
      >
         <div className="w-full h-full max-h-[70vh] bg-surface rounded-[3rem] p-8 md:p-12 lg:p-20 border border-primary/5 shadow-2xl shadow-slate-200/50 flex flex-col md:flex-row items-center gap-8 md:gap-16 relative overflow-hidden">
          <div className="flex-1 z-10 pl-4 md:pl-8">
            <div className="font-mono text-xs md:text-sm tracking-widest text-muted uppercase mb-4 border-l-2 border-accent pl-3">Phase 02</div>
            <h3 className="font-heading text-4xl md:text-5xl lg:text-5xl font-bold text-primary mb-4 md:mb-6 leading-tight tracking-tight">Strategy & Structuring</h3>
            <p className="text-lg md:text-xl text-primary/80 leading-relaxed font-medium">Designing compliance frameworks for growth.</p>
          </div>
          <div className="w-56 h-56 md:w-80 md:h-80 rounded-[2.5rem] bg-background border border-primary/5 shadow-inner flex items-center justify-center z-10 relative overflow-hidden">
             <canvas ref={canvas2Ref} width={300} height={300} className="w-full h-full object-contain p-4"></canvas>
          </div>
        </div>
      </div>

      {/* Card 3 (TRUST CANVAS 3: Simple SVG Checkmark) */}
      <div 
        ref={el => cardsRef.current[2] = el}
        className="absolute inset-0 p-6 md:p-12 lg:p-24 flex items-center justify-center will-change-transform max-md:static max-md:h-[60vh] max-md:mb-12 max-w-7xl mx-auto"
      >
         <div className="w-full h-full max-h-[70vh] bg-surface rounded-[3rem] p-8 md:p-12 lg:p-20 border border-primary/5 shadow-2xl shadow-slate-200/50 flex flex-col md:flex-row items-center gap-8 md:gap-16 relative overflow-hidden">
          <div className="flex-1 z-10 pl-4 md:pl-8">
            <div className="font-mono text-xs md:text-sm tracking-widest text-muted uppercase mb-4 border-l-2 border-accent pl-3">Phase 03</div>
            <h3 className="font-heading text-4xl md:text-5xl lg:text-5xl font-bold text-primary mb-4 md:mb-6 leading-tight tracking-tight">Execution & Growth</h3>
            <p className="text-lg md:text-xl text-primary/80 leading-relaxed font-medium">Ongoing advisory to manage risk effectively.</p>
          </div>
          <div className="w-56 h-56 md:w-80 md:h-80 rounded-[2.5rem] bg-background border border-primary/5 shadow-inner flex items-center justify-center z-10 relative overflow-hidden group">
             {/* Trust Canvas 3: Checkmark drawing via stroke-dashoffset */}
             <svg viewBox="0 0 100 100" className="w-32 h-32 md:w-40 md:h-40">
               {/* Background Circle */}
               <circle cx="50" cy="50" r="45" fill="rgba(37,99,235,0.05)" />
               <path 
                 d="M 30 50 L 45 65 L 75 35" 
                 fill="none" 
                 stroke="#2563EB" 
                 strokeWidth="6"
                 strokeLinecap="round"
                 strokeLinejoin="round"
                 className="drop-shadow-sm"
                 style={{ strokeDasharray: 100, strokeDashoffset: 100 }}
               >
                 <animate 
                   attributeName="stroke-dashoffset" 
                   values="100;0;0;100;100" 
                   keyTimes="0;0.3;0.7;0.9;1"
                   dur="4s" 
                   repeatCount="indefinite"
                 />
               </path>
             </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
