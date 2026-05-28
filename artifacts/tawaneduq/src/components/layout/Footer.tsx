import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#f8f8f8] border-t border-[#ebebeb]">
      <div className="container mx-auto px-4 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#0a0a0a] flex items-center justify-center text-white font-bold text-xl shadow-sm">
                T
              </div>
              <span className="text-2xl font-bold font-serif tracking-tight text-[#0a0a0a]">TAWANEDUQ</span>
            </div>
            <p className="text-[#888] max-w-sm leading-relaxed text-sm">
              Your trusted navigator for school admissions. AI-driven insights combined with human care to find the perfect educational environment for your child.
            </p>
            <div className="flex gap-3 pt-1">
              {[
                { label: "in", color: "#ec4899" },
                { label: "tw", color: "#3b82f6" },
                { label: "fb", color: "#f59e0b" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="w-8 h-8 rounded-lg border border-[#e5e5e5] flex items-center justify-center cursor-pointer hover:border-transparent transition-all text-xs font-bold bg-white hover:bg-[#0a0a0a] hover:text-white"
                  style={{ color: "#666" }}
                >
                  {s.label}
                </div>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-5 text-[#ec4899] text-xs uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3 text-sm text-[#888]">
              <li><Link href="/"><span className="hover:text-[#3b82f6] transition-colors cursor-pointer">Home</span></Link></li>
              <li><Link href="/schools"><span className="hover:text-[#3b82f6] transition-colors cursor-pointer">School Directory</span></Link></li>
              <li><Link href="/test"><span className="hover:text-[#3b82f6] transition-colors cursor-pointer">AI Career Test</span></Link></li>
              <li><Link href="/about"><span className="hover:text-[#3b82f6] transition-colors cursor-pointer">About Us</span></Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-5 text-[#3b82f6] text-xs uppercase tracking-widest">Support</h4>
            <ul className="space-y-3 text-sm text-[#888]">
              <li><Link href="/login"><span className="hover:text-[#f59e0b] transition-colors cursor-pointer">Parent Login</span></Link></li>
              <li><Link href="/register"><span className="hover:text-[#f59e0b] transition-colors cursor-pointer">Create Account</span></Link></li>
              <li><span className="hover:text-[#f59e0b] transition-colors cursor-pointer">Contact Us</span></li>
              <li><span className="hover:text-[#f59e0b] transition-colors cursor-pointer">Privacy Policy</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-[#e8e8e8] flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-[#bbb]">© {new Date().getFullYear()} TAWANEDUQ. All rights reserved.</p>
          <p className="text-[#bbb]">Built with care for India's future.</p>
          <p className="font-display italic font-semibold tracking-wide text-base" style={{ color: "#ec4899" }}>
            Designed by Neha &nbsp;·&nbsp; 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
