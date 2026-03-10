export default function CTA() {
  return (
    <section id="contact" className="py-32 px-6 md:px-16 container mx-auto text-center flex flex-col items-center">
      <div className="font-mono text-sm tracking-widest text-muted uppercase mb-8 border border-muted/30 px-4 py-2 rounded-full inline-block">Initiate Protocol</div>
      <h2 className="text-7xl md:text-8xl lg:text-[140px] font-drama italic tracking-tight text-primary mb-12 leading-none max-w-5xl">
        Let's <span className="text-accent underline decoration-1 underline-offset-8">partner.</span>
      </h2>
      <a href="mailto:info@hlb.co.zm" className="btn-magnetic inline-flex items-center justify-center px-10 py-5 rounded-full bg-primary text-surface text-xl font-medium group overflow-hidden shadow-2xl hover:shadow-accent/20 transition-shadow">
        <span className="btn-bg bg-accent"></span>
        <span className="relative z-10 transition-colors">Start the conversation</span>
      </a>
    </section>
  );
}
