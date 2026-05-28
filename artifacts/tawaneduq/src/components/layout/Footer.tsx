import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-primary font-serif font-bold">
                T
              </div>
              <span className="text-xl font-bold font-serif tracking-tight">TAWANEDUQ</span>
            </div>
            <p className="text-primary-foreground/80 max-w-sm">
              Your trusted navigator for school admissions. We combine AI-driven insights with human care to help you find the perfect educational environment for your child.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-secondary">Quick Links</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/"><span className="hover:text-white transition-colors cursor-pointer">Home</span></Link></li>
              <li><Link href="/schools"><span className="hover:text-white transition-colors cursor-pointer">School Directory</span></Link></li>
              <li><Link href="/test"><span className="hover:text-white transition-colors cursor-pointer">AI Career Test</span></Link></li>
              <li><Link href="/about"><span className="hover:text-white transition-colors cursor-pointer">About Us</span></Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4 text-secondary">Support</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li><Link href="/login"><span className="hover:text-white transition-colors cursor-pointer">Parent Login</span></Link></li>
              <li><Link href="/register"><span className="hover:text-white transition-colors cursor-pointer">Create Account</span></Link></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Contact Us</span></li>
              <li><span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} TAWANEDUQ. All rights reserved.</p>
          <p>Built with care for India's future.</p>
        </div>
      </div>
    </footer>
  );
}
