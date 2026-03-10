export default function Contact() {
  return (
    <div className="pt-40 pb-24 px-6 md:px-16 max-w-3xl mx-auto min-h-[60vh]">
      <div className="font-mono text-xs uppercase tracking-widest text-muted mb-4 border-l-2 border-accent pl-3">Secure Portal</div>
      <h1 className="font-heading text-5xl md:text-7xl font-bold tracking-tight text-primary mb-8">Partner with us.</h1>
      <div className="bg-surface p-10 rounded-[2rem] border border-primary/5 shadow-2xl shadow-slate-200/50">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">Corporate Entity</label>
            <input type="text" className="w-full bg-background border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors" placeholder="Company Name" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-primary mb-2">Advisory Area</label>
            <select className="w-full bg-background border border-primary/10 rounded-xl px-4 py-3 focus:outline-none focus:border-accent transition-colors">
              <option>Tax Structuring</option>
              <option>Audit & Assurance</option>
              <option>ESG Compliance</option>
              <option>General Corporate Advisory</option>
            </select>
          </div>
          <button className="w-full btn-trust bg-primary text-surface px-6 py-4 rounded-xl text-lg font-bold mt-4 shadow-xl hover:bg-primary/90">
            Submit Request
          </button>
        </div>
      </div>
    </div>
  );
}
