import Features from '../components/Features';

export default function Services() {
  return (
    <div className="pt-24 min-h-[60vh]">
      <div className="px-6 md:px-16 max-w-5xl mx-auto pt-16">
        <div className="font-mono text-xs uppercase tracking-widest text-muted mb-4 border-l-2 border-accent pl-3">Specialist Advisory</div>
        <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-primary mb-8">Structured for Growth.</h1>
      </div>
      <Features />
    </div>
  );
}
