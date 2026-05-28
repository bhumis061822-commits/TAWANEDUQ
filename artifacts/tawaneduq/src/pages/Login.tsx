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
    <div className="min-h-screen flex flex-col bg-[#f8f8f8]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4">
        <motion.div
          className="w-full max-w-md"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="glass-card rounded-2xl p-8 md:p-10">
            <div className="flex flex-col items-center mb-8">
              <div className="w-14 h-14 rounded-2xl bg-[#0a0a0a] flex items-center justify-center text-white font-bold text-2xl mb-4 shadow-sm">
                T
              </div>
              <h1 className="text-3xl font-serif font-bold text-[#0a0a0a]">Welcome Back</h1>
              <p className="text-[#aaa] text-sm mt-1">Sign in to your TAWANEDUQ account</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#aaa] uppercase tracking-widest">Email</label>
                <input
                  type="email" required placeholder="your@email.com"
                  className="clean-input w-full h-11 rounded-xl px-4 text-sm"
                  value={email} onChange={e => setEmail(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#aaa] uppercase tracking-widest">Password</label>
                <input
                  type="password" required placeholder="••••••••"
                  className="clean-input w-full h-11 rounded-xl px-4 text-sm"
                  value={password} onChange={e => setPassword(e.target.value)}
                />
              </div>
              <button
                type="submit" disabled={loginMutation.isPending}
                className="btn-primary w-full h-12 rounded-xl text-base disabled:opacity-50"
              >
                {loginMutation.isPending ? "Signing in..." : "Log In"}
              </button>
            </form>

            <p className="text-center text-sm text-[#aaa] mt-6">
              Don't have an account?{" "}
              <button onClick={() => setLocation("/register")} className="text-[#3b82f6] font-semibold hover:underline">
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
