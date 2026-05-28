import { useState } from "react";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useAuth } from "@/lib/auth";
import { useRegister } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";

export default function Register() {
  const [, setLocation] = useLocation();
  const { setToken } = useAuth();
  const { toast } = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"parent" | "school" | "admin">("parent");
  const registerMutation = useRegister();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const result = await registerMutation.mutateAsync({ data: { name, email, password, role } });
      setToken(result.token);
      toast({ title: "Account created successfully!" });
      setLocation("/");
    } catch {
      toast({ title: "Registration failed", description: "Please check your inputs", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f8f8]">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 py-12">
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
              <h1 className="text-3xl font-serif font-bold text-[#0a0a0a]">Create Account</h1>
              <p className="text-[#aaa] text-sm mt-1">Join TAWANEDUQ to find the right path</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#aaa] uppercase tracking-widest">Full Name</label>
                <input type="text" required placeholder="Your name"
                  className="clean-input w-full h-11 rounded-xl px-4 text-sm"
                  value={name} onChange={e => setName(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#aaa] uppercase tracking-widest">Email</label>
                <input type="email" required placeholder="your@email.com"
                  className="clean-input w-full h-11 rounded-xl px-4 text-sm"
                  value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#aaa] uppercase tracking-widest">Password</label>
                <input type="password" required placeholder="••••••••"
                  className="clean-input w-full h-11 rounded-xl px-4 text-sm"
                  value={password} onChange={e => setPassword(e.target.value)} />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-[#aaa] uppercase tracking-widest">I am a...</label>
                <div className="grid grid-cols-2 gap-3">
                  {(["parent", "school"] as const).map((r) => (
                    <button key={r} type="button" onClick={() => setRole(r)}
                      className="h-11 rounded-xl text-sm font-semibold transition-all border"
                      style={role === r
                        ? { background: "#0a0a0a", color: "#fff", borderColor: "#0a0a0a" }
                        : { background: "#f5f5f5", color: "#888", borderColor: "#e5e5e5" }
                      }
                    >
                      {r === "parent" ? "Parent" : "School"}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" disabled={registerMutation.isPending}
                className="btn-primary w-full h-12 rounded-xl text-base disabled:opacity-50 mt-1">
                {registerMutation.isPending ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="text-center text-sm text-[#aaa] mt-6">
              Already have an account?{" "}
              <button onClick={() => setLocation("/login")} className="text-[#3b82f6] font-semibold hover:underline">
                Log In
              </button>
            </p>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
