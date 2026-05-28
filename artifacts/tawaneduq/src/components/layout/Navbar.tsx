import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[rgba(0,212,255,0.12)] bg-[rgba(6,13,24,0.85)] backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/">
          <div className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00d4ff] to-[#00ff9d] flex items-center justify-center text-[#060d18] font-bold text-lg shadow-md glow-cyan group-hover:scale-105 transition-transform">
              T
            </div>
            <span className="text-xl font-bold font-serif tracking-tight gradient-text">
              TAWANEDUQ
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {[
            { href: "/", label: "Home" },
            { href: "/schools", label: "Schools" },
            { href: "/about", label: "About Us" },
            ...(isAuthenticated ? [{ href: "/history", label: "History" }] : []),
          ].map(({ href, label }) => (
            <Link key={href} href={href}>
              <span className={`text-sm font-semibold transition-all cursor-pointer relative ${
                location === href
                  ? "text-[#00d4ff] text-glow-cyan"
                  : "text-slate-400 hover:text-[#00d4ff]"
              }`}>
                {label}
                {location === href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-[#00d4ff] to-[#00ff9d] rounded-full glow-cyan" />
                )}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-slate-400 hidden sm:inline-block font-medium">
                Hello, {user?.name}
              </span>
              <Button
                variant="outline"
                onClick={logout}
                className="border-[rgba(0,212,255,0.3)] text-[#00d4ff] bg-transparent hover:bg-[rgba(0,212,255,0.08)] text-sm"
              >
                Log Out
              </Button>
              <Link href="/test">
                <Button className="btn-neon text-sm h-9 px-5 rounded-lg">
                  Take AI Test
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="hidden sm:inline-flex text-[#00d4ff] hover:bg-[rgba(0,212,255,0.08)] text-sm">
                  Log In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="btn-neon text-sm h-9 px-5 rounded-lg">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
