import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-teal-800 text-white">
      {/* Decorative top wave */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-teal-400/40 to-transparent" />

      <div className="container mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-blue-400 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                T
              </div>
              <span className="text-2xl font-bold font-serif tracking-tight text-white">TAWANEDUQ</span>
            </div>
            <p className="text-blue-200/80 max-w-sm leading-relaxed text-sm">
              Your trusted navigator for school admissions. We combine AI-driven insights with human care to help you find the perfect educational environment for your child.
            </p>
            <div className="flex gap-3 pt-2">
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-teal-300 hover:bg-white/20 cursor-pointer transition-colors text-xs font-bold">in</div>
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-teal-300 hover:bg-white/20 cursor-pointer transition-colors text-xs font-bold">tw</div>
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-teal-300 hover:bg-white/20 cursor-pointer transition-colors text-xs font-bold">fb</div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-5 text-teal-300 text-sm uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-3 text-sm text-blue-200/80">
              <li><Link href="/"><span className="hover:text-teal-300 transition-colors cursor-pointer">Home</span></Link></li>
              <li><Link href="/schools"><span className="hover:text-teal-300 transition-colors cursor-pointer">School Directory</span></Link></li>
              <li><Link href="/test"><span className="hover:text-teal-300 transition-colors cursor-pointer">AI Career Test</span></Link></li>
              <li><Link href="/about"><span className="hover:text-teal-300 transition-colors cursor-pointer">About Us</span></Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-bold mb-5 text-teal-300 text-sm uppercase tracking-widest">Support</h4>
            <ul className="space-y-3 text-sm text-blue-200/80">
              <li><Link href="/login"><span className="hover:text-teal-300 transition-colors cursor-pointer">Parent Login</span></Link></li>
              <li><Link href="/register"><span className="hover:text-teal-300 transition-colors cursor-pointer">Create Account</span></Link></li>
              <li><span className="hover:text-teal-300 transition-colors cursor-pointer">Contact Us</span></li>
              <li><span className="hover:text-teal-300 transition-colors cursor-pointer">Privacy Policy</span></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p className="text-blue-300/70">
            © {new Date().getFullYear()} TAWANEDUQ. All rights reserved.
          </p>
          <p className="text-blue-300/70">Built with care for India's future.</p>
          <p className="font-display italic text-teal-300 font-semibold tracking-wide text-base">
            Designed by Neha &nbsp;·&nbsp; 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
