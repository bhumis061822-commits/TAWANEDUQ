import { Link } from "wouter";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useListSchools } from "@workspace/api-client-react";

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 52 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

function ScaleIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

export default function Home() {
  const { data: schools, isLoading } = useListSchools({});

  return (
    <div className="min-h-screen flex flex-col bg-[#060d18]">
      <Navbar />

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden gradient-hero py-24 lg:py-44 min-h-[92vh] flex items-center">
          <div className="grid-bg absolute inset-0" />

          {/* Bubbles */}
          {[1,2,3,4,5,6,7,8,9,10].map(n => (
            <div key={n} className={`bubble bubble-${n}`} />
          ))}

          {/* Glow orbs */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-[rgba(0,212,255,0.04)] blur-3xl" />
            <div className="absolute top-2/3 left-1/4 w-[500px] h-[300px] rounded-full bg-[rgba(0,255,157,0.04)] blur-3xl" />
            <div className="absolute top-1/4 right-1/5 w-[400px] h-[300px] rounded-full bg-[rgba(179,71,255,0.04)] blur-3xl" />
          </div>

          <div className="container px-4 mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(0,212,255,0.08)] text-[#00d4ff] text-sm font-semibold tracking-wide border border-[rgba(0,212,255,0.2)] mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
                AI-Powered School Matching
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-serif font-bold mb-8 max-w-4xl mx-auto leading-tight text-white"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Discover the{" "}
              <span className="gradient-text">Perfect School</span>
              <br />for Your Child's Future
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: "easeOut" }}
            >
              TAWANEDUQ uses advanced AI to understand your child's unique potential and matches them with schools that nurture their talents — not just their grades.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: "easeOut" }}
            >
              <Link href="/test">
                <button className="btn-neon px-10 h-14 rounded-xl text-base font-bold tracking-wide">
                  Take the AI Assessment
                </button>
              </Link>
              <Link href="/schools">
                <button className="btn-neon-outline px-10 h-14 rounded-xl text-base font-semibold tracking-wide">
                  Browse Schools
                </button>
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              className="mt-16 flex flex-col sm:flex-row gap-5 justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
            >
              {[
                { num: "500+", label: "Schools Listed", color: "#00d4ff" },
                { num: "12K+", label: "Families Matched", color: "#00ff9d" },
                { num: "98%", label: "Parent Satisfaction", color: "#b347ff" },
              ].map((s) => (
                <div key={s.label} className="glass-card rounded-2xl px-8 py-4 text-center min-w-[150px]">
                  <p className="text-2xl font-bold" style={{ color: s.color }}>{s.num}</p>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium tracking-wide uppercase">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="py-24 bg-[#060d18] relative">
          <div className="absolute inset-0 grid-bg opacity-50" />
          <div className="container px-4 mx-auto relative z-10">
            <FadeUp>
              <div className="text-center mb-16">
                <span className="text-[#00d4ff] font-semibold text-xs tracking-widest uppercase">Simple Process</span>
                <h2 className="text-4xl font-serif font-bold mt-3 mb-4 text-white">How TAWANEDUQ Works</h2>
                <p className="text-slate-500 max-w-xl mx-auto">A data-driven approach to one of life's most important decisions.</p>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { step: "01", title: "Take the AI Test",        desc: "A brief, engaging assessment designed to uncover your child's innate strengths and professional inclinations.", color: "#00d4ff", glow: "glow-cyan" },
                { step: "02", title: "Discover Professions",    desc: "Our AI analyzes the results and suggests future career paths where your child is most likely to thrive.",           color: "#00ff9d", glow: "glow-green" },
                { step: "03", title: "Find the Right School",   desc: "Get matched with schools that have a proven track record of nurturing those specific talents.",                       color: "#b347ff", glow: "glow-purple" },
              ].map((item, i) => (
                <ScaleIn key={i} delay={i * 0.12}>
                  <div className="glass-card rounded-2xl p-8 text-center card-hover h-full">
                    <div
                      className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold font-serif mx-auto mb-6 ${item.glow}`}
                      style={{ background: `${item.color}18`, color: item.color, border: `1px solid ${item.color}40` }}
                    >
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                    <p className="text-slate-500 leading-relaxed text-sm">{item.desc}</p>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Schools ── */}
        <section className="py-24 bg-[#040b14] relative">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[rgba(0,212,255,0.03)] blur-3xl" />
            <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-[rgba(0,255,157,0.03)] blur-3xl" />
          </div>

          <div className="container px-4 mx-auto relative z-10">
            <FadeUp>
              <div className="flex justify-between items-end mb-12">
                <div>
                  <span className="text-[#00ff9d] font-semibold text-xs tracking-widest uppercase">Top Picks</span>
                  <h2 className="text-4xl font-serif font-bold mt-2 text-white">Featured Schools</h2>
                  <p className="text-slate-500 mt-2 text-sm">Top-rated institutions on our platform</p>
                </div>
                <Link href="/schools">
                  <button className="btn-neon-outline px-5 py-2 rounded-lg text-sm hidden sm:flex items-center gap-1">
                    View all &rarr;
                  </button>
                </Link>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {isLoading
                ? Array(3).fill(0).map((_, i) => (
                    <div key={i} className="h-80 glass-card animate-pulse rounded-2xl" />
                  ))
                : schools?.slice(0, 3).map((school, i) => (
                    <FadeUp key={school.id} delay={i * 0.1}>
                      <Link href={`/schools/${school.id}`}>
                        <div className="glass-card rounded-2xl overflow-hidden card-hover cursor-pointer h-full">
                          <div className="h-28 bg-gradient-to-br from-[rgba(0,212,255,0.12)] to-[rgba(0,255,157,0.08)] flex items-center justify-center p-6 border-b border-[rgba(0,212,255,0.1)]">
                            <h3 className="text-lg font-bold text-white font-serif text-center leading-tight">{school.name}</h3>
                          </div>
                          <div className="p-6">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{school.city}</span>
                              <div className="flex items-center gap-1 text-[#00ff9d] font-bold text-sm">
                                <span className="text-yellow-400">★</span> {school.averageRating.toFixed(1)}
                              </div>
                            </div>
                            <p className="text-sm text-slate-500 line-clamp-3 mb-4 leading-relaxed">{school.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {school.professions.slice(0, 2).map((p) => (
                                <span key={p} className="text-xs px-3 py-1 rounded-full font-semibold" style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff", border: "1px solid rgba(0,212,255,0.2)" }}>
                                  {p}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </Link>
                    </FadeUp>
                  ))}
            </div>
          </div>
        </section>

        {/* ── Leadership ── */}
        <section className="py-24 bg-[#060d18] relative overflow-hidden">
          <div className="grid-bg absolute inset-0 opacity-40" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute bottom-0 left-0 w-96 h-64 rounded-full bg-[rgba(179,71,255,0.04)] blur-3xl" />
            <div className="absolute top-0 right-0 w-80 h-64 rounded-full bg-[rgba(0,212,255,0.04)] blur-3xl" />
          </div>

          <div className="container px-4 mx-auto relative z-10">
            <FadeUp>
              <div className="text-center mb-16">
                <span className="text-[#b347ff] font-semibold text-xs tracking-widest uppercase">Our Visionaries</span>
                <h2 className="text-4xl font-serif font-bold mt-3 mb-4 text-white">Guided by Experience</h2>
                <p className="text-slate-500 max-w-2xl mx-auto italic">
                  "We built TAWANEDUQ because we believe every child deserves an environment that recognizes their unique brilliance."
                </p>
              </div>
            </FadeUp>

            <div className="flex flex-col md:flex-row justify-center gap-14 max-w-3xl mx-auto">
              {[
                { initials: "NS", name: "Neha Sharma",  title: "CEO & Founder",        color: "#00d4ff", glow: "glow-cyan",   quote: "As a mother of two, I realized parents needed a compass, not just a directory." },
                { initials: "MA", name: "Mahek Arora",  title: "Co-Founder & CTO",     color: "#00ff9d", glow: "glow-green",  quote: "Technology should empower human intuition, not replace it." },
              ].map((p, i) => (
                <ScaleIn key={i} delay={i * 0.15}>
                  <div className="flex flex-col items-center text-center group">
                    <div
                      className={`w-36 h-36 rounded-full flex items-center justify-center text-5xl font-display font-semibold italic mb-6 ${p.glow} group-hover:scale-105 transition-transform duration-300`}
                      style={{ background: `${p.color}14`, color: p.color, border: `2px solid ${p.color}35` }}
                    >
                      {p.initials}
                    </div>
                    <h4 className="text-3xl font-display font-semibold italic mb-1" style={{ color: p.color }}>
                      {p.name}
                    </h4>
                    <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">{p.title}</p>
                    <p className="text-slate-500 text-sm italic max-w-xs leading-relaxed border-l-2 pl-4 text-left" style={{ borderColor: `${p.color}50` }}>
                      "{p.quote}"
                    </p>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 bg-[#040b14] relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[rgba(0,212,255,0.06)] blur-3xl" />
          </div>
          <div className="container px-4 mx-auto text-center relative z-10">
            <FadeUp>
              <h2 className="text-4xl font-serif font-bold text-white mb-4">
                Ready to find the right school?
              </h2>
              <p className="text-slate-500 mb-10 max-w-xl mx-auto">
                Take the AI assessment today and unlock school recommendations tailored to your child's strengths.
              </p>
              <Link href="/test">
                <button className="btn-neon px-12 h-14 rounded-xl text-base font-bold tracking-wide">
                  Start for Free
                </button>
              </Link>
            </FadeUp>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
