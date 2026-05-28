import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#ebebeb] bg-white/90 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/">
          <div className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-9 h-9 rounded-xl bg-[#0a0a0a] flex items-center justify-center text-white font-bold text-lg shadow-sm group-hover:scale-105 transition-transform">
              T
            </div>
            <span className="text-xl font-bold font-serif tracking-tight text-[#0a0a0a]">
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
                  ? "text-[#3b82f6]"
                  : "text-[#555] hover:text-[#0a0a0a]"
              }`}>
                {label}
                {location === href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#3b82f6] rounded-full" />
                )}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-[#888] hidden sm:inline-block font-medium">
                Hello, {user?.name}
              </span>
              <Button
                variant="outline"
                onClick={logout}
                className="border-[#ddd] text-[#444] bg-transparent hover:bg-[#f5f5f5] text-sm"
              >
                Log Out
              </Button>
              <Link href="/test">
                <button className="btn-primary text-sm h-9 px-5 rounded-lg">
                  Take AI Test
                </button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="hidden sm:inline-flex text-[#444] hover:bg-[#f5f5f5] text-sm">
                  Log In
                </Button>
              </Link>
              <Link href="/register">
                <button className="btn-primary text-sm h-9 px-5 rounded-lg">
                  Get Started
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
