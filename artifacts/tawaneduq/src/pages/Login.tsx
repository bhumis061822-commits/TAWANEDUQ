import { useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/lib/auth";
import { useLogin } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Login() {
  const [, setLocation] = useLocation();
  const { setToken } = useAuth();
  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const loginMutation = useLogin();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await loginMutation.mutateAsync({ data: { email, password } });
      setToken(result.token);
      toast({ title: "Welcome back!" });
      setLocation("/");
    } catch {
      toast({ title: "Login failed", description: "Invalid credentials", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#060d18]">
      <Navbar />
      <div className="grid-bg fixed inset-0 pointer-events-none" />

      <main className="flex-1 flex items-center justify-center p-4 relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full bg-[rgba(0,212,255,0.05)] blur-3xl pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[250px] rounded-full bg-[rgba(0,255,157,0.03)] blur-3xl pointer-events-none" />

        <motion.div
          className="w-full max-w-md relative z-10"
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass-card rounded-2xl p-8 md:p-10">
            <div className="flex flex-col items-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00d4ff] to-[#00ff9d] flex items-center justify-center text-[#060d18] font-bold text-2xl glow-cyan mb-4 shadow-lg">
                T
              </div>
              <h1 className="text-3xl font-serif font-bold text-white">Welcome Back</h1>
              <p className="text-slate-500 text-sm mt-2">Sign in to your TAWANEDUQ account</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email</label>
                <input
                  type="email"
                  required
                  placeholder="your@email.com"
                  className="neon-input w-full h-11 rounded-xl px-4 text-sm"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="neon-input w-full h-11 rounded-xl px-4 text-sm"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={loginMutation.isPending}
                className="btn-neon w-full h-12 rounded-xl text-base font-bold tracking-wide mt-1 disabled:opacity-50"
              >
                {loginMutation.isPending ? "Signing in..." : "Log In"}
              </button>
            </form>

            <p className="text-center text-sm text-slate-600 mt-6">
              Don't have an account?{" "}
              <button
                onClick={() => setLocation("/register")}
                className="text-[#00d4ff] font-semibold hover:underline transition-colors"
              >
                Register
              </button>
            </p>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
