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
const PILL_COLORS = ["#3b82f6", "#ec4899", "#f59e0b", "#ef4444", "#3b82f6", "#ec4899"];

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
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Header */}
      <section className="relative overflow-hidden gradient-hero py-20">
        <div className="grid-bg absolute inset-0 opacity-60" />
        {[1,2,3,4].map(n => <div key={n} className={`bubble bubble-${n}`} />)}
        <div className="container px-4 mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#3b82f6] text-sm font-semibold border border-[#dbeafe] mb-5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#3b82f6] animate-pulse" />
              Browse & Discover
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold text-[#0a0a0a] mb-4">
              School <span className="hl-pink">Directory</span>
            </h1>
            <p className="text-[#888] max-w-xl mx-auto">Browse our curated list of partner schools and find the perfect match for your child's future.</p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1 py-16 bg-[#f8f8f8]">
        <div className="container px-4 mx-auto">
          {/* Filters */}
          <FadeUp>
            <div className="glass-card rounded-2xl p-6 mb-10 flex flex-col md:flex-row gap-4">
              <div className="flex-1 space-y-1.5">
                <label className="text-xs font-bold text-[#aaa] uppercase tracking-widest">City</label>
                <input
                  type="text"
                  placeholder="e.g. Mumbai, Delhi, Bengaluru"
                  className="clean-input w-full h-11 rounded-xl px-4 text-sm"
                  value={city}
                  onChange={e => setCity(e.target.value)}
                />
              </div>
              <div className="flex-1 space-y-1.5">
                <label className="text-xs font-bold text-[#aaa] uppercase tracking-widest">Profession Focus</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setProfession("")}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border"
                    style={!profession
                      ? { background: "#0a0a0a", color: "#fff", borderColor: "#0a0a0a" }
                      : { background: "#fff", color: "#888", borderColor: "#e5e5e5" }
                    }
                  >
                    All
                  </button>
                  {PROFESSIONS.map((p, pi) => (
                    <button
                      key={p}
                      onClick={() => setProfession(p === profession ? "" : p)}
                      className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all border"
                      style={profession === p
                        ? { background: PILL_COLORS[pi % PILL_COLORS.length], color: "#fff", borderColor: PILL_COLORS[pi % PILL_COLORS.length] }
                        : { background: "#fff", color: "#888", borderColor: "#e5e5e5" }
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
                <div key={i} className="h-80 bg-[#f0f0f0] animate-pulse rounded-2xl" />
              ))}
            </div>
          ) : filtered?.length === 0 ? (
            <div className="text-center py-24">
              <h3 className="text-xl font-bold text-[#0a0a0a] mb-2">No schools found</h3>
              <p className="text-[#aaa]">Try adjusting your filters to see more results.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filtered?.map((school, i) => (
                <FadeUp key={school.id} delay={(i % 3) * 0.08}>
                  <Link href={`/schools/${school.id}`}>
                    <div className="glass-card rounded-2xl overflow-hidden card-hover cursor-pointer h-full">
                      <div
                        className="h-28 flex items-center justify-center p-6 border-b border-[#ebebeb]"
                        style={{ background: ["#eff6ff", "#fdf2f8", "#fffbeb", "#fef2f2"][i % 4] }}
                      >
                        <h3 className="text-lg font-bold text-[#0a0a0a] font-serif text-center leading-tight">{school.name}</h3>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-xs font-bold text-[#bbb] uppercase tracking-wide">{school.city}</span>
                          <div className="flex items-center gap-1 font-bold text-sm text-[#f59e0b]">
                            <span>★</span>
                            {school.averageRating.toFixed(1)}
                            <span className="text-[#ccc] text-xs font-normal ml-0.5">({school.reviewCount})</span>
                          </div>
                        </div>
                        <p className="text-sm text-[#888] line-clamp-3 mb-4 leading-relaxed">{school.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {school.professions.slice(0, 3).map((p, pi) => (
                            <span key={p} className="text-xs px-3 py-1 rounded-full font-semibold"
                              style={pi % 3 === 0
                                ? { background: "#eff6ff", color: "#3b82f6", border: "1px solid #dbeafe" }
                                : pi % 3 === 1
                                ? { background: "#fdf2f8", color: "#ec4899", border: "1px solid #fbcfe8" }
                                : { background: "#fffbeb", color: "#f59e0b", border: "1px solid #fde68a" }
                              }>
                              {p}
                            </span>
                          ))}
                          {school.professions.length > 3 && (
                            <span className="text-xs px-3 py-1 rounded-full font-semibold bg-[#f5f5f5] text-[#aaa] border border-[#ebebeb]">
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
