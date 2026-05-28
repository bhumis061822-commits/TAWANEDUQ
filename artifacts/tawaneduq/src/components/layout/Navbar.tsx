import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/40 bg-white/80 backdrop-blur-md shadow-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/">
          <div className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center text-white font-bold text-lg shadow-md group-hover:shadow-lg transition-shadow">
              T
            </div>
            <span className="text-xl font-bold font-serif tracking-tight bg-gradient-to-r from-blue-700 via-teal-600 to-green-600 bg-clip-text text-transparent">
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
              <span className={`text-sm font-semibold transition-colors cursor-pointer relative ${
                location === href
                  ? "text-blue-700"
                  : "text-slate-500 hover:text-blue-600"
              }`}>
                {label}
                {location === href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-teal-500 rounded-full" />
                )}
              </span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-slate-500 hidden sm:inline-block font-medium">
                Hello, {user?.name}
              </span>
              <Button
                variant="outline"
                onClick={logout}
                className="border-blue-200 text-blue-700 hover:bg-blue-50"
              >
                Log Out
              </Button>
              <Link href="/test">
                <Button className="bg-gradient-to-r from-blue-600 to-teal-500 text-white border-0 hover:opacity-90 shadow-md">
                  Take AI Test
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="hidden sm:inline-flex text-blue-700 hover:bg-blue-50">
                  Log In
                </Button>
              </Link>
              <Link href="/register">
                <Button className="bg-gradient-to-r from-blue-600 to-teal-500 text-white border-0 hover:opacity-90 shadow-md">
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
