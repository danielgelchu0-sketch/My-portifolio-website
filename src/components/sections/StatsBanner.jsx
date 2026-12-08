import { motion } from "framer-motion";
import { Award, Code2, Globe, ShieldCheck } from "lucide-react";

const STATS = [
  {
    icon: Code2,
    value: "6+",
    label: "Engineered Systems",
    sub: "Django, DRF, Next.js & FastAPI",
  },
  {
    icon: Globe,
    value: "3",
    label: "Live Deployments",
    sub: "Production Web Platforms",
  },
  {
    icon: ShieldCheck,
    value: "198+",
    label: "Automated Tests",
    sub: "Django TestCase & Pytest",
  },
  {
    icon: Award,
    value: "2 + A+",
    label: "Verified Credentials",
    sub: "freeCodeCamp, Udacity & INSA",
  },
];

function StatsBanner() {
  return (
    <section
      aria-label="Engineering Highlights"
      className="bg-navy text-white py-12 border-y border-gold/30 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-navy-grid opacity-80 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="p-5 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xs hover:border-gold/45 transition-all text-center"
              >
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gold/15 border border-gold/30 mb-3">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <p className="text-3xl sm:text-4xl font-extrabold text-white font-serif tracking-tight">
                  {stat.value}
                </p>
                <p className="text-xs text-gold uppercase tracking-wider font-bold mt-1.5">
                  {stat.label}
                </p>
                <p className="text-[11px] text-slate-400 font-mono mt-1">
                  {stat.sub}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default StatsBanner;
