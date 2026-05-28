import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />

      {/* Page Header */}
      <section className="relative overflow-hidden gradient-hero py-20">
        {[1,2,3,4,5].map(n => <div key={n} className={`bubble bubble-${n}`} />)}
        <div className="container px-4 mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/60 text-blue-700 text-sm font-semibold tracking-wide backdrop-blur-sm border border-blue-100 mb-6">
              Our Story
            </span>
            <h1 className="text-5xl md:text-6xl font-serif font-bold mb-6 text-blue-900">
              About <span className="gradient-text">TAWANEDUQ</span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
              We believe every child has a unique brilliance. Our mission is to help parents find the environment where that brilliance can truly shine.
            </p>
          </motion.div>
        </div>
      </section>

      <main className="flex-1">
        {/* Mission */}
        <section className="py-20 bg-white">
          <div className="container px-4 mx-auto max-w-4xl">
            <FadeUp>
              <div className="prose prose-lg max-w-none text-slate-500 mb-0">
                <h2 className="text-3xl font-serif font-bold text-blue-900 mb-4">
                  The Indian Education Landscape is Overwhelming
                </h2>
                <p className="leading-relaxed">
                  Choosing a school in India is often a stressful process driven by rumors, prestige, and anxiety. Parents want what's best for their children, but "best" is highly subjective. What if your child is a natural artist, but is placed in an environment that only rewards rote memorization?
                </p>
                <p className="leading-relaxed">
                  TAWANEDUQ was born from a simple realization: <strong className="text-blue-800">Education should fit the child, not the other way around.</strong>
                </p>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* How we help */}
        <section className="py-16 relative overflow-hidden">
          <div className="absolute inset-0 gradient-hero opacity-60" />
          <div className="container px-4 mx-auto max-w-4xl relative z-10">
            <FadeUp>
              <h2 className="text-3xl font-serif font-bold text-blue-900 mb-10">How We Make a Difference</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    icon: "✦",
                    title: "Discover Potential",
                    desc: "Our engaging assessments uncover innate strengths rather than test acquired knowledge.",
                    color: "from-blue-500 to-blue-600",
                    bg: "bg-blue-50",
                  },
                  {
                    icon: "✦",
                    title: "Map to the Future",
                    desc: "We translate your child's strengths into actionable professional inclinations.",
                    color: "from-teal-500 to-teal-600",
                    bg: "bg-teal-50",
                  },
                  {
                    icon: "✦",
                    title: "Curated Matching",
                    desc: "Schools recommended based on proven track records, not just prestige — backed by real parent reviews.",
                    color: "from-green-500 to-green-600",
                    bg: "bg-green-50",
                  },
                ].map((item, i) => (
                  <FadeUp key={i} delay={i * 0.12}>
                    <div className={`${item.bg} rounded-2xl p-6 h-full border border-white shadow-sm`}>
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white text-lg font-bold mb-4 shadow-md`}>
                        {item.icon}
                      </div>
                      <h3 className="font-bold text-blue-900 mb-2">{item.title}</h3>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </FadeUp>
          </div>
        </section>

        {/* Leadership */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-teal-100/50 blur-3xl" />
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-blue-100/50 blur-3xl" />
          </div>

          <div className="container px-4 mx-auto max-w-4xl relative z-10">
            <FadeUp>
              <div className="text-center mb-16">
                <span className="text-teal-600 font-semibold text-sm tracking-widest uppercase">The Team</span>
                <h2 className="text-4xl font-serif font-bold mt-3 text-blue-900">Our Leadership</h2>
              </div>
            </FadeUp>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                {
                  initials: "NS",
                  name: "Neha Sharma",
                  title: "CEO & Co-Founder",
                  quote: "As a mother of two, I spent months agonizing over school admissions. I realized parents needed a compass, not just a directory. TAWANEDUQ is the tool I wished I had.",
                  gradient: "from-blue-500 to-blue-700",
                  ring: "ring-blue-200",
                  textGrad: "from-blue-700 to-blue-500",
                },
                {
                  initials: "MA",
                  name: "Mahek Arora",
                  title: "Co-Founder & CTO",
                  quote: "We use technology not to replace human intuition, but to empower it with data. Our AI helps parents see the paths they might have missed.",
                  gradient: "from-teal-500 to-green-600",
                  ring: "ring-teal-200",
                  textGrad: "from-teal-600 to-green-600",
                },
              ].map((person, i) => (
                <FadeUp key={i} delay={i * 0.15}>
                  <div className="flex flex-col items-center text-center group">
                    <div className={`w-44 h-44 rounded-full bg-gradient-to-br ${person.gradient} flex items-center justify-center text-5xl font-display font-semibold italic text-white shadow-2xl ring-4 ${person.ring} mb-8 group-hover:scale-105 transition-transform duration-300`}>
                      {person.initials}
                    </div>

                    {/* Name with Cormorant Garamond — elegant serif */}
                    <h3 className={`text-4xl font-display font-semibold italic bg-gradient-to-r ${person.textGrad} bg-clip-text text-transparent mb-2`}>
                      {person.name}
                    </h3>

                    <p className="text-teal-600 font-bold text-xs tracking-widest uppercase mb-6">
                      {person.title}
                    </p>

                    <blockquote className="text-slate-500 italic leading-relaxed max-w-sm text-base border-l-2 border-teal-300 pl-4 text-left">
                      "{person.quote}"
                    </blockquote>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-20 bg-gradient-to-r from-blue-700 via-blue-600 to-teal-600">
          <FadeUp>
            <div className="container px-4 mx-auto text-center">
              <h2 className="text-3xl font-serif font-bold text-white mb-3">Get in Touch</h2>
              <p className="text-blue-100 mb-6">Have questions? We're here to help.</p>
              <p className="font-bold text-white text-lg">hello@tawaneduq.in</p>
              <p className="font-bold text-white text-lg">+91 98765 43210</p>
            </div>
          </FadeUp>
        </section>
      </main>

      <Footer />
    </div>
  );
}
