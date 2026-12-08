import { motion } from "framer-motion";
import {
  CheckCircle2,
  Database,
  Globe,
  Lock,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

const PILLARS = [
  {
    number: "01",
    icon: Database,
    title: "Relational Data Modeling",
    desc: "Normalized PostgreSQL/SQLite schemas, foreign-key integrity, and row locking for concurrent requests.",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Automated Test Suites",
    desc: "129 tests in HKHC, 51 pytest tests in MarketScout, and 18 Django tests in Campus Gabaa.",
  },
  {
    number: "03",
    icon: Lock,
    title: "Auth & Security Hygiene",
    desc: "Session/JWT authentication, RBAC permissions, Bleach XSS sanitization, and audit logs.",
  },
  {
    number: "04",
    icon: Globe,
    title: "Low-Bandwidth Efficiency",
    desc: "SSR/HTMX and lightweight static builds tested for fast loading on Ethiopian 3G/4G networks.",
  },
];

function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About &amp; Engineering Standards"
          title="Practical Software Built for Trust"
          subtitle="How I approach backend architecture, testing, and remote engineering collaboration."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative + Pillars */}
          <div className="lg:col-span-8 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
            >
              <Card className="space-y-4 border-l-4 border-l-gold">
                <p className="text-slate-800 text-base sm:text-lg leading-relaxed">
                  I am a third-year B.Sc. Software Engineering student at Haramaya University specializing in{" "}
                  <strong className="text-navy font-semibold">
                    Python and Django backend engineering
                  </strong>
                  , alongside full-stack application delivery with React, Next.js, and Tailwind CSS.
                </p>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  During INSA&apos;s 3-month Summer Software Development Program (2026), I earned an{" "}
                  <strong className="text-burgundy font-semibold">
                    A+ evaluation
                  </strong>{" "}
                  while designing database schemas, role-based access controls, and production deployments. Rather than building throwaway demos, I focus on real problems—campus price transparency, moderated community forums, and automated attendance workflows.
                </p>
              </Card>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.07 }}
                  >
                    <Card className="h-full hover:border-gold/60 group">
                      <div className="flex items-center justify-between mb-3">
                        <div className="w-10 h-10 rounded-xl bg-navy text-gold flex items-center justify-center group-hover:scale-105 transition-transform">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-mono font-bold text-slate-300 group-hover:text-gold-dark transition-colors">
                          {pillar.number}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-slate-900 font-serif mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Quick Facts Manifest Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <Card variant="navy" className="space-y-5 relative overflow-hidden">
              <div
                className="absolute inset-0 bg-navy-grid opacity-55 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative flex items-center justify-between border-b border-white/10 pb-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-gold" />
                  <h3 className="text-xs font-mono uppercase tracking-wider text-gold font-bold">
                    Developer Spec
                  </h3>
                </div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Active</span>
                </span>
              </div>

              <div className="relative space-y-4 text-sm">
                <div className="pb-3 border-b border-white/10">
                  <p className="text-slate-400 text-[11px] font-mono uppercase tracking-wider">
                    Primary Role
                  </p>
                  <p className="text-white font-semibold mt-1">
                    Junior Python / Django Backend Developer
                  </p>
                </div>
                <div className="pb-3 border-b border-white/10">
                  <p className="text-slate-400 text-[11px] font-mono uppercase tracking-wider">
                    Secondary Role
                  </p>
                  <p className="text-white font-semibold mt-1">
                    Junior Full-Stack Developer (Django + React / Next.js)
                  </p>
                </div>
                <div className="pb-3 border-b border-white/10">
                  <p className="text-slate-400 text-[11px] font-mono uppercase tracking-wider">
                    University
                  </p>
                  <p className="text-white font-semibold mt-1">
                    Haramaya University (3rd Year, Expected 2029)
                  </p>
                </div>
                <div className="pb-3 border-b border-white/10">
                  <p className="text-slate-400 text-[11px] font-mono uppercase tracking-wider">
                    Location &amp; Overlap
                  </p>
                  <p className="text-white font-semibold mt-1">
                    Harar, Ethiopia (UTC+3 &bull; EMEA-Aligned)
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-[11px] font-mono uppercase tracking-wider">
                    Languages
                  </p>
                  <p className="text-white font-semibold mt-1">
                    English (Working), Amharic &amp; Wolaitta (Native)
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default About;
