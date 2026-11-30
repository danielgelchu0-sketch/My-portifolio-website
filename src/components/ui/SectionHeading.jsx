import { motion } from "framer-motion";

function SectionHeading({ eyebrow, title, subtitle, align = "left" }) {
  const centered = align === "center";
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45 }}
      className={`mb-10 ${centered ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}`}
    >
      {eyebrow && (
        <span className="inline-block text-xs font-bold uppercase tracking-wider text-burgundy bg-rose-50 px-3 py-1 rounded-full border border-rose-200">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-3 font-serif tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-slate-600 mt-2.5 leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default SectionHeading;
