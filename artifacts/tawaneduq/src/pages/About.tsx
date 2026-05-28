import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 44 }}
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

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-[#060d18]">
      <Navbar />

      {/* Page Header */}
      <section className="relative overflow-hidden gradient-hero py-24">
        <div className="grid-bg absolute inset-0" />
        {[1,2,3,4,5].map(n => <div key={n} className={`bubble bubble-${n}`} />)}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[rgba(0,212,255,0.05)] blur-3xl" />
        </div>
        <div className="container px-4 mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[rgba(0,212,255,0.08)] text-[#00d4ff] text-sm font-semibold tracking-wide border border-[rgba(0,212,255,0.2)] mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
              Our Story
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">
              About <span className="gradient-text">TAWANEDUQ</span>
            </h1>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
              We believe every child has a unique brilliance. Our mission is to help parents find the environment where that brilliance can truly shine.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1">
        {/* Mission */}
        <section className="py-20 bg-[#060d18] relative">
          <div className="grid-bg absolute inset-0 opacity-50" />
          <div className="container px-4 mx-auto max-w-4xl relative z-10">
            <FadeUp>
              <div className="glass-card rounded-2xl p-10 md:p-14">
                <h2 className="text-3xl font-serif font-bold text-white mb-6">
                  The Indian Education Landscape is <span className="gradient-text">Overwhelming</span>
                </h2>
                <p className="text-slate-400 leading-relaxed mb-5">
                  Choosing a school in India is often a stressful process driven by rumors, prestige, and anxiety. Parents want what's best for their children, but "best" is highly subjective. What if your child is a natural artist, but is placed in an environment that only rewards rote memorization?
                </p>
                <p className="text-slate-400 leading-relaxed">
                  TAWANEDUQ was born from a simple realization:{" "}
                  <span className="text-[#00d4ff] font-semibold text-glow-cyan">
                    Education should fit the child, not the other way around.
                  </span>
                </p>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* How we help */}
        <section className="py-16 bg-[#040b14] relative">
          <div className="container px-4 mx-auto max-w-4xl relative z-10">
            <FadeUp>
              <h2 className="text-3xl font-serif font-bold text-white mb-10">How We Make a <span className="gradient-text">Difference</span></h2>
            </FadeUp>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Discover Potential",   desc: "Our engaging assessments uncover innate strengths rather than test acquired knowledge.",                            color: "#00d4ff", glow: "glow-cyan" },
                { title: "Map to the Future",    desc: "We translate your child's strengths into actionable professional inclinations and career paths.",                    color: "#00ff9d", glow: "glow-green" },
                { title: "Curated Matching",     desc: "Schools recommended based on proven track records — backed by real parent reviews, not just prestige.",              color: "#b347ff", glow: "glow-purple" },
              ].map((item, i) => (
                <FadeUp key={i} delay={i * 0.12}>
                  <div className="glass-card rounded-2xl p-6 h-full card-hover">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl font-bold mb-5 ${item.glow}`}
                      style={{ background: `${item.color}14`, color: item.color, border: `1px solid ${item.color}35` }}
                    >
                      ✦
                    </div>
                    <h3 className="font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-24 bg-[#060d18] relative overflow-hidden">
          <div className="grid-bg absolute inset-0 opacity-40" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute bottom-0 left-0 w-96 h-64 rounded-full bg-[rgba(179,71,255,0.05)] blur-3xl" />
            <div className="absolute top-0 right-0 w-80 h-64 rounded-full bg-[rgba(0,212,255,0.05)] blur-3xl" />
          </div>

          <div className="container px-4 mx-auto max-w-4xl relative z-10">
            <FadeUp>
              <div className="text-center mb-16">
                <span className="text-[#b347ff] font-semibold text-xs tracking-widest uppercase">The Team</span>
                <h2 className="text-4xl font-serif font-bold mt-3 text-white">Our <span className="gradient-text">Leadership</span></h2>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                {
                  name: "Neha Sharma",  title: "CEO & Co-Founder",
                  color: "#b347ff",
                  quote: "I don't ask for permission — I build the table, set the rules, and make sure every child in India gets a seat.",
                },
                {
                  name: "Mahek Arora",  title: "Co-Founder & CTO",
                  color: "#4d9fff",
                  quote: "I've rewritten this from zero more times than I can count — because adapting fast and working harder than anyone else is just how I operate.",
                },
              ].map((person, i) => (
                <ScaleIn key={i} delay={i * 0.15}>
                  <div className="flex flex-col items-start text-left group">
                    <div className="mb-3 pl-4" style={{ borderLeft: `3px solid ${person.color}60` }}>
                      <h3 className="text-4xl font-display font-semibold italic" style={{ color: person.color }}>
                        {person.name}
                      </h3>
                      <p className="text-xs font-bold uppercase tracking-widest text-slate-600 mt-1">{person.title}</p>
                    </div>
                    <blockquote className="text-slate-500 italic text-xs pl-4 mt-2">
                      "{person.quote}"
                    </blockquote>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-20 bg-[#040b14] relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-[rgba(179,71,255,0.04)] blur-3xl" />
          </div>
          <div className="container px-4 mx-auto text-center relative z-10">
            <FadeUp>
              <h2 className="text-3xl font-serif font-bold text-white mb-2">Get in Touch</h2>
              <p className="text-slate-500 mb-10 text-sm">Have questions? We're here to help.</p>

              <div className="glass-card rounded-2xl inline-flex flex-col sm:flex-row gap-0 overflow-hidden">
                {/* Email */}
                <motion.div
                  className="flex flex-col items-center px-10 py-8 group cursor-pointer"
                  whileHover={{ backgroundColor: "rgba(179,71,255,0.08)" }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.p
                    className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-2"
                  >
                    Email
                  </motion.p>
                  <motion.p
                    className="font-semibold text-white text-base"
                    animate={{ textShadow: ["0 0 0px #b347ff", "0 0 12px #b347ff", "0 0 0px #b347ff"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  >
                    tawaneduq@gmail.com
                  </motion.p>
                </motion.div>

                {/* Divider */}
                <div className="w-px bg-[rgba(255,255,255,0.06)] self-stretch hidden sm:block" />

                {/* Phone */}
                <motion.div
                  className="flex flex-col items-center px-10 py-8 group cursor-pointer"
                  whileHover={{ backgroundColor: "rgba(77,159,255,0.08)" }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-600 mb-2">Phone</p>
                  <motion.p
                    className="font-semibold text-white text-base"
                    animate={{ textShadow: ["0 0 0px #4d9fff", "0 0 12px #4d9fff", "0 0 0px #4d9fff"] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                  >
                    +91 70416 28441
                  </motion.p>
                </motion.div>
              </div>
            </FadeUp>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
