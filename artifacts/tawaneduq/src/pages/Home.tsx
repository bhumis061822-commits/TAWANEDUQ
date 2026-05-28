import { Link } from "wouter";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useListSchools } from "@workspace/api-client-react";

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 48 }}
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
      initial={{ opacity: 0, scale: 0.90 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

export default function Home() {
  const { data: schools, isLoading } = useListSchools({});

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative overflow-hidden gradient-hero py-24 lg:py-44 min-h-[92vh] flex items-center">
          <div className="grid-bg absolute inset-0 opacity-60" />
          {[1,2,3,4,5,6,7,8,9,10].map(n => (
            <div key={n} className={`bubble bubble-${n}`} />
          ))}

          <div className="container px-4 mx-auto text-center relative z-10">
            <motion.div initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#3b82f6] text-sm font-semibold tracking-wide border border-[#dbeafe] mb-8 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#3b82f6] animate-pulse" />
                AI-Powered School Matching
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-serif font-bold mb-8 max-w-4xl mx-auto leading-tight text-[#0a0a0a]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Discover the{" "}
              <span className="hl-pink">Perfect</span>{" "}
              <span className="hl-blue">School</span>
              <br />for Your Child's <span className="hl-yellow">Future</span>
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-[#555] mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.22, ease: "easeOut" }}
            >
              TAWANEDUQ uses advanced <span className="hl-blue font-semibold">AI</span> to understand your child's unique potential and matches them with schools that nurture their <span className="hl-pink font-semibold">talents</span> — not just their grades.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.38, ease: "easeOut" }}
            >
              <Link href="/test">
                <button className="btn-primary px-10 h-14 rounded-xl text-base">
                  Take the AI Assessment
                </button>
              </Link>
              <Link href="/schools">
                <button className="btn-outline px-10 h-14 rounded-xl text-base">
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
                { num: "500+", label: "Schools Listed",    color: "#3b82f6" },
                { num: "12K+", label: "Families Matched",  color: "#ec4899" },
                { num: "98%",  label: "Parent Satisfaction", color: "#f59e0b" },
              ].map((s) => (
                <div key={s.label} className="glass-card rounded-2xl px-8 py-4 text-center min-w-[150px]">
                  <p className="text-2xl font-bold" style={{ color: s.color }}>{s.num}</p>
                  <p className="text-xs text-[#aaa] mt-0.5 font-medium tracking-wide uppercase">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="py-24 bg-white relative">
          <div className="container px-4 mx-auto">
            <FadeUp>
              <div className="text-center mb-16">
                <span className="text-[#ec4899] font-semibold text-xs tracking-widest uppercase">Simple Process</span>
                <h2 className="text-4xl font-serif font-bold mt-3 mb-4 text-[#0a0a0a]">
                  How <span className="hl-blue">TAWANEDUQ</span> Works
                </h2>
                <p className="text-[#888] max-w-xl mx-auto">A data-driven approach to one of life's most important decisions.</p>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { step: "01", title: "Take the AI Test",      desc: "A brief, engaging assessment designed to uncover your child's innate strengths and professional inclinations.", color: "#3b82f6", bg: "#eff6ff" },
                { step: "02", title: "Discover Professions",  desc: "Our AI analyzes the results and suggests future career paths where your child is most likely to thrive.",         color: "#ec4899", bg: "#fdf2f8" },
                { step: "03", title: "Find the Right School", desc: "Get matched with schools that have a proven track record of nurturing those specific talents.",                     color: "#f59e0b", bg: "#fffbeb" },
              ].map((item, i) => (
                <ScaleIn key={i} delay={i * 0.12}>
                  <div className="glass-card rounded-2xl p-8 text-center card-hover h-full">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold font-serif mx-auto mb-6"
                      style={{ background: item.bg, color: item.color, border: `1.5px solid ${item.color}30` }}
                    >
                      {item.step}
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-[#0a0a0a]">{item.title}</h3>
                    <p className="text-[#888] leading-relaxed text-sm">{item.desc}</p>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Schools ── */}
        <section className="py-24 bg-[#f8f8f8] relative">
          <div className="container px-4 mx-auto">
            <FadeUp>
              <div className="flex justify-between items-end mb-12">
                <div>
                  <span className="text-[#f59e0b] font-semibold text-xs tracking-widest uppercase">Top Picks</span>
                  <h2 className="text-4xl font-serif font-bold mt-2 text-[#0a0a0a]">
                    Featured <span className="hl-red">Schools</span>
                  </h2>
                  <p className="text-[#888] mt-2 text-sm">Top-rated institutions on our platform</p>
                </div>
                <Link href="/schools">
                  <button className="btn-outline px-5 py-2 rounded-lg text-sm hidden sm:flex items-center gap-1">
                    View all &rarr;
                  </button>
                </Link>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {isLoading
                ? Array(3).fill(0).map((_, i) => (
                    <div key={i} className="h-80 bg-[#f0f0f0] animate-pulse rounded-2xl" />
                  ))
                : schools?.slice(0, 3).map((school, i) => (
                    <FadeUp key={school.id} delay={i * 0.1}>
                      <Link href={`/schools/${school.id}`}>
                        <div className="glass-card rounded-2xl overflow-hidden card-hover cursor-pointer h-full">
                          <div
                            className="h-28 flex items-center justify-center p-6 border-b border-[#ebebeb]"
                            style={{ background: ["#eff6ff", "#fdf2f8", "#fffbeb"][i % 3] }}
                          >
                            <h3 className="text-lg font-bold text-[#0a0a0a] font-serif text-center leading-tight">{school.name}</h3>
                          </div>
                          <div className="p-6">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-xs font-bold text-[#aaa] uppercase tracking-wide">{school.city}</span>
                              <div className="flex items-center gap-1 font-bold text-sm text-[#f59e0b]">
                                <span>★</span> {school.averageRating.toFixed(1)}
                              </div>
                            </div>
                            <p className="text-sm text-[#888] line-clamp-3 mb-4 leading-relaxed">{school.description}</p>
                            <div className="flex flex-wrap gap-2">
                              {school.professions.slice(0, 2).map((p, pi) => (
                                <span key={p} className="text-xs px-3 py-1 rounded-full font-semibold"
                                  style={pi % 2 === 0
                                    ? { background: "#eff6ff", color: "#3b82f6", border: "1px solid #dbeafe" }
                                    : { background: "#fdf2f8", color: "#ec4899", border: "1px solid #fbcfe8" }
                                  }>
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
        <section className="py-20 bg-white relative">
          <div className="container px-4 mx-auto relative z-10">
            <FadeUp>
              <div className="text-center mb-10">
                <span className="text-[#3b82f6] font-semibold text-xs tracking-widest uppercase">Our Visionaries</span>
                <h2 className="text-3xl font-serif font-bold mt-2 text-[#0a0a0a]">Guided by Experience</h2>
              </div>
            </FadeUp>

            <div className="flex flex-col items-center gap-2">
              {[
                { name: "Neha Sharma", title: "CEO & Founder",     color: "#ec4899" },
                { name: "Mahek Arora", title: "Co-Founder & CTO",  color: "#3b82f6" },
              ].map((p, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.5 }}
                >
                  <span className="text-lg font-display font-semibold italic" style={{ color: p.color }}>{p.name}</span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#bbb]">{p.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA ── */}
        <section className="py-20 bg-[#0a0a0a] relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none grid-bg opacity-10" />
          <div className="container px-4 mx-auto text-center relative z-10">
            <FadeUp>
              <h2 className="text-4xl font-serif font-bold text-white mb-4">
                Ready to find the <span className="hl-yellow">right school?</span>
              </h2>
              <p className="text-[#888] mb-10 max-w-xl mx-auto">
                Take the AI assessment today and unlock school recommendations tailored to your child's strengths.
              </p>
              <Link href="/test">
                <button className="bg-white text-[#0a0a0a] font-bold px-12 h-14 rounded-xl text-base hover:bg-[#f5f5f5] transition-colors">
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
