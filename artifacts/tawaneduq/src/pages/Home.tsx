import { Link } from "wouter";
import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useListSchools } from "@workspace/api-client-react";

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 52 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function ScaleIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.88 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const { data: schools, isLoading } = useListSchools({});

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        {/* ── Hero Section with motion gradient + bubbles ── */}
        <section className="relative overflow-hidden gradient-hero py-24 lg:py-40 min-h-[92vh] flex items-center">
          {/* Floating bubbles */}
          {[1,2,3,4,5,6,7,8,9,10].map(n => (
            <div key={n} className={`bubble bubble-${n}`} />
          ))}

          {/* Soft radial glow */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-blue-400/10 blur-3xl" />
            <div className="absolute top-2/3 left-1/4 w-[400px] h-[400px] rounded-full bg-teal-400/10 blur-3xl" />
            <div className="absolute top-1/4 right-1/4 w-[350px] h-[350px] rounded-full bg-green-400/8 blur-3xl" />
          </div>

          <div className="container px-4 mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/60 text-blue-700 text-sm font-semibold tracking-wide backdrop-blur-sm border border-blue-100 mb-8 shadow-sm">
                AI-Powered School Matching
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl font-serif font-bold mb-8 max-w-4xl mx-auto leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            >
              Discover the{" "}
              <span className="gradient-text">Perfect School</span>
              <br />for Your Child's Future
            </motion.h1>

            <motion.p
              className="text-lg md:text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25, ease: "easeOut" }}
            >
              TAWANEDUQ uses advanced AI to understand your child's unique potential and matches them with schools that nurture their talents — not just their grades.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4, ease: "easeOut" }}
            >
              <Link href="/test">
                <Button
                  size="lg"
                  className="w-full sm:w-auto text-base h-14 px-10 bg-gradient-to-r from-blue-600 to-teal-500 text-white border-0 hover:opacity-90 shadow-lg shadow-blue-500/25 font-semibold"
                >
                  Take the AI Assessment
                </Button>
              </Link>
              <Link href="/schools">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto text-base h-14 px-10 border-2 border-blue-300 text-blue-700 hover:bg-blue-50/60 bg-white/60 backdrop-blur-sm font-semibold"
                >
                  Browse Schools
                </Button>
              </Link>
            </motion.div>

            {/* Stats bar */}
            <motion.div
              className="mt-16 flex flex-col sm:flex-row gap-6 justify-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              {[
                { num: "500+", label: "Schools Listed" },
                { num: "12K+", label: "Families Matched" },
                { num: "98%", label: "Parent Satisfaction" },
              ].map((s) => (
                <div key={s.label} className="glass-card rounded-2xl px-8 py-4 text-center">
                  <p className="text-2xl font-bold gradient-text">{s.num}</p>
                  <p className="text-sm text-slate-500 mt-0.5">{s.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <FadeUp>
              <div className="text-center mb-16">
                <span className="text-teal-600 font-semibold text-sm tracking-widest uppercase">Simple Process</span>
                <h2 className="text-4xl font-serif font-bold mt-3 mb-4 text-blue-900">How TAWANEDUQ Works</h2>
                <p className="text-slate-500 max-w-xl mx-auto">A data-driven approach to one of life's most important decisions.</p>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "01",
                  title: "Take the AI Test",
                  desc: "A brief, engaging assessment designed to uncover your child's innate strengths and professional inclinations.",
                  color: "from-blue-500 to-blue-600",
                  bg: "bg-blue-50",
                },
                {
                  step: "02",
                  title: "Discover Professions",
                  desc: "Our AI analyzes the results and suggests future career paths where your child is most likely to thrive.",
                  color: "from-teal-500 to-teal-600",
                  bg: "bg-teal-50",
                },
                {
                  step: "03",
                  title: "Find the Right School",
                  desc: "Get matched with schools in your city that have a proven track record of nurturing those specific talents.",
                  color: "from-green-500 to-green-600",
                  bg: "bg-green-50",
                },
              ].map((item, i) => (
                <ScaleIn key={i} delay={i * 0.12}>
                  <Card className={`border-none shadow-md ${item.bg} text-center p-2 card-hover cursor-default`}>
                    <CardContent className="pt-8 pb-6">
                      <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} text-white flex items-center justify-center text-xl font-bold font-serif mx-auto mb-6 shadow-md`}>
                        {item.step}
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-blue-900">{item.title}</h3>
                      <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Schools ── */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 gradient-hero opacity-60" />
          <div className="container px-4 mx-auto relative z-10">
            <FadeUp>
              <div className="flex justify-between items-end mb-12">
                <div>
                  <span className="text-teal-600 font-semibold text-sm tracking-widest uppercase">Top Picks</span>
                  <h2 className="text-4xl font-serif font-bold mt-2 text-blue-900">Featured Schools</h2>
                  <p className="text-slate-500 mt-2">Top-rated institutions on our platform</p>
                </div>
                <Link href="/schools">
                  <Button variant="link" className="text-blue-700 hidden sm:flex font-semibold">
                    View all schools &rarr;
                  </Button>
                </Link>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {isLoading
                ? Array(3).fill(0).map((_, i) => (
                    <div key={i} className="h-80 bg-white/60 animate-pulse rounded-2xl" />
                  ))
                : schools?.slice(0, 3).map((school, i) => (
                    <FadeUp key={school.id} delay={i * 0.1}>
                      <Link href={`/schools/${school.id}`}>
                        <Card className="h-full cursor-pointer glass-card hover:shadow-xl transition-all rounded-2xl overflow-hidden card-hover border-0">
                          <div className="h-28 bg-gradient-to-br from-blue-600 to-teal-500 flex items-center justify-center p-6">
                            <h3 className="text-lg font-bold text-white font-serif text-center leading-tight">
                              {school.name}
                            </h3>
                          </div>
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between mb-3">
                              <span className="text-sm font-medium text-slate-500">{school.city}</span>
                              <div className="flex items-center gap-1 text-teal-600 font-bold text-sm">
                                <span className="text-yellow-400">★</span> {school.averageRating.toFixed(1)}
                              </div>
                            </div>
                            <p className="text-sm text-slate-500 line-clamp-3 mb-4 leading-relaxed">
                              {school.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {school.professions.slice(0, 2).map((p) => (
                                <span
                                  key={p}
                                  className="text-xs px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-semibold border border-blue-100"
                                >
                                  {p}
                                </span>
                              ))}
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </FadeUp>
                  ))}
            </div>
          </div>
        </section>

        {/* ── Leadership Section ── */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-teal-100/60 blur-3xl" />
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-blue-100/60 blur-3xl" />
          </div>

          <div className="container px-4 mx-auto relative z-10">
            <FadeUp>
              <div className="text-center mb-16">
                <span className="text-teal-600 font-semibold text-sm tracking-widest uppercase">Our Visionaries</span>
                <h2 className="text-4xl font-serif font-bold mt-3 mb-4 text-blue-900">Guided by Experience</h2>
                <p className="text-slate-500 max-w-2xl mx-auto italic">
                  "We built TAWANEDUQ because we believe every child deserves an environment that recognizes their unique brilliance."
                </p>
              </div>
            </FadeUp>

            <div className="flex flex-col md:flex-row justify-center gap-14 max-w-3xl mx-auto">
              {[
                {
                  initials: "NS",
                  name: "Neha Sharma",
                  title: "CEO & Founder",
                  quote: "As a mother of two, I realized parents needed a compass, not just a directory.",
                  gradient: "from-blue-500 to-blue-700",
                  ring: "ring-blue-200",
                },
                {
                  initials: "MA",
                  name: "Mahek Arora",
                  title: "Co-Founder & CTO",
                  quote: "Technology should empower human intuition, not replace it.",
                  gradient: "from-teal-500 to-green-600",
                  ring: "ring-teal-200",
                },
              ].map((person, i) => (
                <ScaleIn key={i} delay={i * 0.15}>
                  <div className="flex flex-col items-center text-center group">
                    <div className={`w-36 h-36 rounded-full bg-gradient-to-br ${person.gradient} flex items-center justify-center text-white text-4xl font-display font-semibold italic shadow-xl ring-4 ${person.ring} mb-6 group-hover:scale-105 transition-transform`}>
                      {person.initials}
                    </div>
                    <h4 className="text-3xl font-display font-semibold italic text-blue-900 mb-1">
                      {person.name}
                    </h4>
                    <p className="text-teal-600 font-semibold text-sm tracking-wide uppercase mb-4">
                      {person.title}
                    </p>
                    <p className="text-slate-500 text-sm italic max-w-xs leading-relaxed">
                      "{person.quote}"
                    </p>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* ── CTA Banner ── */}
        <section className="py-20 bg-gradient-to-r from-blue-700 via-blue-600 to-teal-600 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-16 w-32 h-32 rounded-full bg-white blur-2xl" />
            <div className="absolute bottom-4 right-24 w-24 h-24 rounded-full bg-teal-300 blur-2xl" />
          </div>
          <div className="container px-4 mx-auto text-center relative z-10">
            <FadeUp>
              <h2 className="text-4xl font-serif font-bold text-white mb-4">
                Ready to find the right school?
              </h2>
              <p className="text-blue-100 mb-10 max-w-xl mx-auto">
                Take the AI assessment today and unlock school recommendations tailored to your child's strengths.
              </p>
              <Link href="/test">
                <Button
                  size="lg"
                  className="bg-white text-blue-700 hover:bg-blue-50 h-14 px-12 text-base font-bold shadow-xl"
                >
                  Start for Free
                </Button>
              </Link>
            </FadeUp>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
