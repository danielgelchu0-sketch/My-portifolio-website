import { motion } from "framer-motion";
import { Award, Code2, Globe, ShieldCheck } from "lucide-react";

const STATS = [
  {
    icon: Code2,
    value: "6+",
    label: "Full-Stack & Backend Systems",
  },
  {
    icon: Globe,
    value: "3",
    label: "Live Deployed Applications",
  },
  {
    icon: ShieldCheck,
    value: "198+",
    label: "Verified Automated Tests",
  },
  {
    icon: Award,
    value: "A+",
    label: "INSA Program Evaluation",
  },
];

function StatsBanner() {
  return (
    <section
      aria-label="Engineering Highlights"
      className="bg-navy text-white py-12 border-y border-gold/25 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-navy-light via-navy to-navy-dark opacity-95" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 text-center">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -3 }}
                className="p-4 sm:p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs hover:border-gold/40 transition-colors"
              >
                <div className="flex justify-center mb-2">
                  <Icon className="w-6 h-6 text-gold" />
                </div>
                <p className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
                  {stat.value}
                </p>
                <p className="text-[11px] sm:text-xs text-gold uppercase tracking-wider font-semibold mt-1.5">
                  {stat.label}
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
