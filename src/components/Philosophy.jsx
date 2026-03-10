import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Philosophy() {
  const container = useRef(null);
  const textRefA = useRef(null);
  const textRefB = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Split text A
      const splitTextA = textRefA.current.innerText.split(' ');
      textRefA.current.innerHTML = '';
      splitTextA.forEach(word => {
        textRefA.current.innerHTML += `<span class="inline-block overflow-hidden"><span class="inline-block word-reveal">${word}</span></span> `;
      });

      // Split text B
      const splitTextB = textRefB.current.innerText.split(' ');
      textRefB.current.innerHTML = '';
      splitTextB.forEach(word => {
        const isAccent = word.toLowerCase().includes('maximizing') || word.toLowerCase().includes('sustainable');
        textRefB.current.innerHTML += `<span class="inline-block overflow-hidden pb-4"><span class="inline-block word-reveal ${isAccent ? 'text-accent' : ''}">${word}</span></span> `;
      });

      gsap.fromTo(
        ".word-reveal",
        { y: '115%', opacity: 0 },
        { 
          y: '0%', opacity: 1, stagger: 0.08, ease: "power3.out", duration: 1,
          scrollTrigger: {
            trigger: container.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
      
      gsap.to(".parallax-bg", {
        yPercent: 30,
        ease: "none",
        scrollTrigger: {
          trigger: container.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }, container);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={container} className="relative py-32 md:py-40 px-6 md:px-16 container mx-auto bg-dark text-surface overflow-hidden min-h-screen flex items-center rounded-[3rem] shadow-2xl my-24 border border-dark/20">
      <div className="absolute inset-0 z-0 overflow-hidden rounded-[3rem]">
        <img 
          src="https://images.unsplash.com/photo-1574607383476-f517f260d30b?w=1920&q=80" 
          alt="Professional environment" 
          className="parallax-bg w-full h-[130%] object-cover opacity-10 img-trust origin-top mix-blend-overlay"
        />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto w-full pt-16 text-center">
        <p ref={textRefA} className="text-xl md:text-2xl text-muted/90 font-medium mb-12 max-w-3xl mx-auto leading-relaxed">
          Most accounting firms focus on: simply checking the compliance boxes.
        </p>
        <h2 ref={textRefB} className="text-4xl md:text-6xl lg:text-[76px] font-heading font-bold leading-tight tracking-tight text-surface drop-shadow-sm">
          We focus on: maximizing stakeholder value through sustainable strategies.
        </h2>
      </div>
    </section>
  );
}
