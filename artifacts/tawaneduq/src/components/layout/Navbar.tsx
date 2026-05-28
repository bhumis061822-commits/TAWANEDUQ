import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export function Navbar() {
  const { isAuthenticated, logout, user } = useAuth();
  const [location] = useLocation();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-serif font-bold">
              T
            </div>
            <span className="text-xl font-bold font-serif text-primary tracking-tight">TAWANEDUQ</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/"><span className={`text-sm font-medium transition-colors hover:text-primary ${location === "/" ? "text-primary" : "text-muted-foreground"} cursor-pointer`}>Home</span></Link>
          <Link href="/schools"><span className={`text-sm font-medium transition-colors hover:text-primary ${location === "/schools" ? "text-primary" : "text-muted-foreground"} cursor-pointer`}>Schools</span></Link>
          <Link href="/about"><span className={`text-sm font-medium transition-colors hover:text-primary ${location === "/about" ? "text-primary" : "text-muted-foreground"} cursor-pointer`}>About Us</span></Link>
          {isAuthenticated && (
            <Link href="/history"><span className={`text-sm font-medium transition-colors hover:text-primary ${location === "/history" ? "text-primary" : "text-muted-foreground"} cursor-pointer`}>History</span></Link>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-muted-foreground hidden sm:inline-block">
                Hello, {user?.name}
              </span>
              <Button variant="outline" onClick={logout}>
                Log Out
              </Button>
              <Link href="/test">
                <Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">Take AI Test</Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" className="hidden sm:inline-flex">Log In</Button>
              </Link>
              <Link href="/register">
                <Button>Get Started</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
