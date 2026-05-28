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
      initial={{ opacity: 0, scale: 0.90 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />

      {/* Page Header */}
      <section className="relative overflow-hidden gradient-hero py-24">
        <div className="grid-bg absolute inset-0 opacity-60" />
        {[1,2,3,4,5].map(n => <div key={n} className={`bubble bubble-${n}`} />)}
        <div className="container px-4 mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white text-[#ec4899] text-sm font-semibold border border-[#fbcfe8] mb-6 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#ec4899] animate-pulse" />
              Our Story
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-[#0a0a0a]">
              About <span className="hl-blue">TAWANEDUQ</span>
            </h1>
            <p className="text-xl text-[#555] max-w-2xl mx-auto leading-relaxed">
              We believe every child has a unique <span className="hl-pink font-semibold">brilliance</span>. Our mission is to help parents find the environment where that brilliance can truly <span className="hl-yellow font-semibold">shine</span>.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1">
        {/* Mission */}
        <section className="py-20 bg-white relative">
          <div className="container px-4 mx-auto max-w-4xl">
            <FadeUp>
              <div className="glass-card rounded-2xl p-10 md:p-14">
                <h2 className="text-3xl font-serif font-bold text-[#0a0a0a] mb-6">
                  The Indian Education Landscape is <span className="hl-red">Overwhelming</span>
                </h2>
                <p className="text-[#666] leading-relaxed mb-5">
                  Choosing a school in India is often a stressful process driven by rumors, prestige, and anxiety. Parents want what's best for their children, but "best" is highly subjective. What if your child is a natural artist, but is placed in an environment that only rewards rote memorization?
                </p>
                <p className="text-[#666] leading-relaxed">
                  TAWANEDUQ was born from a simple realization:{" "}
                  <span className="text-[#3b82f6] font-semibold">
                    Education should fit the child, not the other way around.
                  </span>
                </p>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* How we help */}
        <section className="py-16 bg-[#f8f8f8] relative">
          <div className="container px-4 mx-auto max-w-4xl">
            <FadeUp>
              <h2 className="text-3xl font-serif font-bold text-[#0a0a0a] mb-10">
                How We Make a <span className="hl-pink">Difference</span>
              </h2>
            </FadeUp>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Discover Potential",  desc: "Our engaging assessments uncover innate strengths rather than test acquired knowledge.",                 color: "#3b82f6", bg: "#eff6ff", icon: "★" },
                { title: "Map to the Future",   desc: "We translate your child's strengths into actionable professional inclinations and career paths.",         color: "#ec4899", bg: "#fdf2f8", icon: "◆" },
                { title: "Curated Matching",    desc: "Schools recommended based on proven track records — backed by real parent reviews, not just prestige.",   color: "#f59e0b", bg: "#fffbeb", icon: "▲" },
              ].map((item, i) => (
                <FadeUp key={i} delay={i * 0.12}>
                  <div className="glass-card rounded-2xl p-6 h-full card-hover">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center text-lg font-bold mb-5"
                      style={{ background: item.bg, color: item.color, border: `1.5px solid ${item.color}25` }}>
                      {item.icon}
                    </div>
                    <h3 className="font-bold text-[#0a0a0a] mb-2">{item.title}</h3>
                    <p className="text-[#888] text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-24 bg-white relative">
          <div className="container px-4 mx-auto max-w-4xl">
            <FadeUp>
              <div className="text-center mb-16">
                <span className="text-[#f59e0b] font-semibold text-xs tracking-widest uppercase">The Team</span>
                <h2 className="text-4xl font-serif font-bold mt-3 text-[#0a0a0a]">
                  Our <span className="hl-blue">Leadership</span>
                </h2>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                {
                  name: "Neha Sharma",  title: "CEO & Co-Founder",
                  color: "#ec4899", bg: "#fdf2f8", border: "#fbcfe8",
                  quote: "I don't ask for permission — I build the table, set the rules, and make sure every child in India gets a seat.",
                },
                {
                  name: "Mahek Arora",  title: "Co-Founder & CTO",
                  color: "#3b82f6", bg: "#eff6ff", border: "#dbeafe",
                  quote: "I've rewritten this from zero more times than I can count — because adapting fast and working harder than anyone else is just how I operate.",
                },
              ].map((person, i) => (
                <ScaleIn key={i} delay={i * 0.15}>
                  <div className="glass-card rounded-2xl p-8" style={{ borderColor: person.border }}>
                    <div className="mb-4 pb-4 border-b" style={{ borderColor: person.border }}>
                      <h3 className="text-3xl font-display font-semibold italic" style={{ color: person.color }}>
                        {person.name}
                      </h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-[#bbb] mt-1">{person.title}</p>
                    </div>
                    <blockquote className="text-[#888] italic text-xs leading-relaxed">
                      "{person.quote}"
                    </blockquote>
                  </div>
                </ScaleIn>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-20 bg-[#f8f8f8] relative">
          <div className="container px-4 mx-auto text-center">
            <FadeUp>
              <h2 className="text-3xl font-serif font-bold text-[#0a0a0a] mb-2">
                Get in <span className="hl-pink">Touch</span>
              </h2>
              <p className="text-[#aaa] mb-10 text-sm">Have questions? We're here to help.</p>

              <div className="inline-flex flex-col sm:flex-row gap-0 overflow-hidden rounded-2xl border border-[#e5e5e5] bg-white shadow-sm">
                {/* Email */}
                <motion.div
                  className="flex flex-col items-center px-10 py-8 cursor-pointer"
                  whileHover={{ backgroundColor: "#fdf2f8" }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#ccc] mb-2">Email</p>
                  <motion.p
                    className="font-semibold text-[#0a0a0a] text-base"
                    animate={{ color: ["#0a0a0a", "#ec4899", "#0a0a0a"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    tawaneduq@gmail.com
                  </motion.p>
                </motion.div>

                <div className="w-px bg-[#ebebeb] self-stretch hidden sm:block" />

                {/* Phone */}
                <motion.div
                  className="flex flex-col items-center px-10 py-8 cursor-pointer"
                  whileHover={{ backgroundColor: "#eff6ff" }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="text-[10px] font-bold uppercase tracking-widest text-[#ccc] mb-2">Phone</p>
                  <motion.p
                    className="font-semibold text-[#0a0a0a] text-base"
                    animate={{ color: ["#0a0a0a", "#3b82f6", "#0a0a0a"] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2 }}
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
