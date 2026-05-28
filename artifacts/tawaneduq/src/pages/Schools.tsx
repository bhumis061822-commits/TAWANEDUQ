import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useListSchools } from "@workspace/api-client-react";
import { Link } from "wouter";

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

const PROFESSIONS = ["Doctor", "Engineer", "Lawyer", "Artist", "Civil Services", "Entrepreneur"];

export default function Schools() {
  const [city, setCity] = useState("");
  const [profession, setProfession] = useState("");

  const { data: schools, isLoading } = useListSchools({
    query: { queryKey: ["schools", city, profession] }
  });

  const filtered = schools?.filter(s => {
    const cityOk = !city || s.city.toLowerCase().includes(city.toLowerCase());
    const profOk = !profession || s.professions.some(p => p.toLowerCase().includes(profession.toLowerCase()));
    return cityOk && profOk;
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#060d18]">
      <Navbar />
      <div className="grid-bg fixed inset-0 pointer-events-none opacity-50" />

      {/* Header */}
      <section className="relative overflow-hidden gradient-hero py-20">
        {[1,2,3,4].map(n => <div key={n} className={`bubble bubble-${n}`} />)}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[rgba(0,212,255,0.05)] blur-3xl" />
        </div>
        <div className="container px-4 mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(0,212,255,0.08)] text-[#00d4ff] text-sm font-semibold border border-[rgba(0,212,255,0.2)] mb-5">
              <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
              Browse & Discover
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-white mb-4">
              School <span className="gradient-text">Directory</span>
            </h1>
            <p className="text-slate-400 max-w-xl mx-auto">Browse our curated list of partner schools and find the perfect match for your child's future.</p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 relative z-10">
        <div className="container px-4 mx-auto">

          {/* Filters */}
          <FadeUp>
            <div className="glass-card rounded-2xl p-6 mb-10 flex flex-col md:flex-row gap-4">
              <div className="flex-1 space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">City</label>
                <input
                  type="text"
                  placeholder="e.g. Mumbai, Delhi, Bengaluru"
                  className="neon-input w-full h-11 rounded-xl px-4 text-sm"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                />
              </div>
              <div className="flex-1 space-y-1.5">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Profession Focus</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setProfession("")}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                    style={!profession
                      ? { background: "rgba(0,212,255,0.15)", color: "#00d4ff", border: "1.5px solid rgba(0,212,255,0.45)" }
                      : { background: "rgba(13,25,48,0.8)", color: "#556070", border: "1px solid rgba(0,212,255,0.12)" }
                    }
                  >
                    All
                  </button>
                  {PROFESSIONS.map(p => (
                    <button
                      key={p}
                      onClick={() => setProfession(p === profession ? "" : p)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
                      style={profession === p
                        ? { background: "rgba(0,212,255,0.15)", color: "#00d4ff", border: "1.5px solid rgba(0,212,255,0.45)" }
                        : { background: "rgba(13,25,48,0.8)", color: "#556070", border: "1px solid rgba(0,212,255,0.12)" }
                      }
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Results */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array(6).fill(0).map((_, i) => (
                <div key={i} className="h-80 glass-card animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : filtered?.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-5xl mb-4">—</p>
              <h3 className="text-xl font-bold text-white mb-2">No schools found</h3>
              <p className="text-slate-500">Try adjusting your filters to see more results.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filtered?.map((school, i) => (
                <FadeUp key={school.id} delay={(i % 3) * 0.08}>
                  <Link href={`/schools/${school.id}`}>
                    <div className="glass-card rounded-2xl overflow-hidden card-hover cursor-pointer h-full">
                      <div className="h-28 bg-gradient-to-br from-[rgba(0,212,255,0.1)] to-[rgba(0,255,157,0.06)] flex items-center justify-center p-6 border-b border-[rgba(0,212,255,0.08)]">
                        <h3 className="text-lg font-bold text-white font-serif text-center leading-tight">{school.name}</h3>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">{school.city}</span>
                          <div className="flex items-center gap-1 font-bold text-sm" style={{ color: "#00ff9d" }}>
                            <span className="text-yellow-400">★</span>
                            {school.averageRating.toFixed(1)}
                            <span className="text-slate-600 text-xs font-normal ml-0.5">({school.reviewCount})</span>
                          </div>
                        </div>
                        <p className="text-sm text-slate-500 line-clamp-3 mb-4 leading-relaxed">{school.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {school.professions.slice(0, 3).map(p => (
                            <span key={p} className="text-xs px-3 py-1 rounded-full font-semibold"
                              style={{ background: "rgba(0,212,255,0.08)", color: "#00d4ff", border: "1px solid rgba(0,212,255,0.18)" }}>
                              {p}
                            </span>
                          ))}
                          {school.professions.length > 3 && (
                            <span className="text-xs px-3 py-1 rounded-full font-semibold"
                              style={{ background: "rgba(255,255,255,0.04)", color: "#556070", border: "1px solid rgba(255,255,255,0.08)" }}>
                              +{school.professions.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </FadeUp>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
