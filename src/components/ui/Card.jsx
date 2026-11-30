function Card({ children, variant = "light", className = "" }) {
  const base =
    variant === "navy"
      ? "bg-navy text-white border border-gold/30"
      : "bg-white text-slate-900 border border-slate-200/90";

  return (
    <div
      className={`${base} rounded-2xl p-6 shadow-card transition-all duration-300 ${className}`}
    >
      {children}
    </div>
  );
}

export default Card;
