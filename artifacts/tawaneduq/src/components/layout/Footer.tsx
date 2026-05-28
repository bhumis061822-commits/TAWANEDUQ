import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#040b14] border-t border-[rgba(0,212,255,0.1)]">
      {/* Neon top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00d4ff]/50 to-transparent" />

      {/* Ambient glow blobs */}
      <div className="absolute bottom-0 left-1/4 w-72 h-40 rounded-full bg-[rgba(0,212,255,0.04)] blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-60 h-36 rounded-full bg-[rgba(0,255,157,0.04)] blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#00ff9d] flex items-center justify-center text-[#060d18] font-bold text-xl glow-cyan shadow-lg">
                T
              </div>
              <span className="text-2xl font-bold font-serif tracking-tight gradient-text">TAWANEDUQ</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed text-sm">
              Your trusted navigator for school admissions. AI-driven insights combined with human care to find the perfect educational environment for your child.
            </p>
            <div className="flex gap-3 pt-1">
              {["in", "tw", "fb"].map((s) => (
                <div key={s} className="w-8 h-8 rounded-lg border border-[rgba(0,212,255,0.2)] flex items-center justify-center text-[#00d4ff] hover:border-[rgba(0,212,255,0.5)] hover:glow-cyan cursor-pointer transition-all text-xs font-bold">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-5 text-[#00d4ff] text-xs uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/"><span className="hover:text-[#00d4ff] transition-colors cursor-pointer">Home</span></Link></li>
              <li><Link href="/schools"><span className="hover:text-[#00d4ff] transition-colors cursor-pointer">School Directory</span></Link></li>
              <li><Link href="/test"><span className="hover:text-[#00d4ff] transition-colors cursor-pointer">AI Career Test</span></Link></li>
              <li><Link href="/about"><span className="hover:text-[#00d4ff] transition-colors cursor-pointer">About Us</span></Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-5 text-[#00ff9d] text-xs uppercase tracking-widest">Support</h4>
            <ul className="space-y-3 text-sm text-slate-500">
              <li><Link href="/login"><span className="hover:text-[#00ff9d] transition-colors cursor-pointer">Parent Login</span></Link></li>
              <li><Link href="/register"><span className="hover:text-[#00ff9d] transition-colors cursor-pointer">Create Account</span></Link></li>
              <li><span className="hover:text-[#00ff9d] transition-colors cursor-pointer">Contact Us</span></li>
              <li><span className="hover:text-[#00ff9d] transition-colors cursor-pointer">Privacy Policy</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[rgba(0,212,255,0.08)] flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-slate-600">© {new Date().getFullYear()} TAWANEDUQ. All rights reserved.</p>
          <p className="text-slate-600">Built with care for India's future.</p>
          <p className="font-display italic text-[#00d4ff] font-semibold tracking-wide text-base text-glow-cyan">
            Designed by Neha &nbsp;·&nbsp; 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
