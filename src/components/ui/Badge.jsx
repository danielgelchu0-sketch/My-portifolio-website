function Badge({ children, variant = "default", className = "" }) {
  const variants = {
    default: "bg-slate-100 text-slate-700 border border-slate-200",
    comfortable: "bg-navy/5 text-navy border border-navy/15 font-medium",
    gold: "bg-heritage-50 text-heritage-800 border border-heritage-200 font-medium",
    learning: "bg-white text-slate-500 border border-dashed border-slate-300",
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-mono transition-colors ${variants[variant] || variants.default} ${className}`}
    >
      {children}
    </span>
  );
}

export default Badge;
