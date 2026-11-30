import { motion } from "framer-motion";
import { CheckCircle2, Database, Globe, Lock, ShieldCheck } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

const PILLARS = [
  {
    icon: Database,
    title: "Relational Data Modeling",
    desc: "Normalized PostgreSQL/SQLite schemas, foreign-key integrity, and row locking for concurrent requests.",
  },
  {
    icon: ShieldCheck,
    title: "Automated Test Suites",
    desc: "129 tests in HKHC, 51 pytest tests in MarketScout, and 18 Django tests in Campus Gabaa.",
  },
  {
    icon: Lock,
    title: "Auth & Security Hygiene",
    desc: "Session/JWT authentication, RBAC permissions, Bleach XSS sanitization, and audit logs.",
  },
  {
    icon: Globe,
    title: "Low-Bandwidth Efficiency",
    desc: "SSR/HTMX and lightweight static builds tested for fast loading on Ethiopian 3G/4G networks.",
  },
];

function About() {
  return (
    <section id="about" className="py-20 bg-heritage-50 border-y border-heritage-200/70">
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
              <Card className="space-y-4">
                <p className="text-slate-800 text-base sm:text-lg leading-relaxed">
                  I am a third-year B.Sc. Software Engineering student at Haramaya University specializing in{" "}
                  <strong className="text-navy font-semibold">Python and Django backend engineering</strong>, alongside full-stack application delivery with React, Next.js, and Tailwind CSS.
                </p>
                <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                  During INSA&apos;s 3-month Summer Software Development Program (2026), I earned an{" "}
                  <strong className="text-burgundy font-semibold">A+ evaluation</strong> while designing database schemas, role-based access controls, and production deployments. Rather than building throwaway demos, I focus on real problems—campus price transparency, moderated community forums, and automated attendance workflows.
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
                    <Card className="h-full hover:border-gold/60">
                      <div className="w-10 h-10 rounded-xl bg-navy text-gold flex items-center justify-center mb-3">
                        <Icon className="w-5 h-5" />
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

          {/* Quick Facts Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-4"
          >
            <Card variant="navy" className="space-y-5">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <h3 className="text-xs font-mono uppercase tracking-wider text-gold font-bold">
                  Developer Profile
                </h3>
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-slate-400 text-xs">Primary Role</p>
                  <p className="text-white font-semibold mt-0.5">
                    Junior Python / Django Backend Developer
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs">Secondary Role</p>
                  <p className="text-white font-semibold mt-0.5">
                    Junior Full-Stack Developer (Django + React / Next.js)
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs">University</p>
                  <p className="text-white font-semibold mt-0.5">
                    Haramaya University (3rd Year, Expected 2029)
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs">Location &amp; Overlap</p>
                  <p className="text-white font-semibold mt-0.5">
                    Harar, Ethiopia (UTC+3 &bull; EMEA-Aligned)
                  </p>
                </div>
                <div>
                  <p className="text-slate-400 text-xs">Languages</p>
                  <p className="text-white font-semibold mt-0.5">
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
