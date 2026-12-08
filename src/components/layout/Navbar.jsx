import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Mail, MapPin, Award } from "lucide-react";

const NAV_LINKS = [
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Certificates", href: "#certificates", id: "certificates", badge: "2" },
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Education", href: "#education", id: "education" },
  { label: "Contact", href: "#contact", id: "contact" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      const sections = ["hero", ...NAV_LINKS.map((l) => l.id)];
      let current = "hero";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
        scrolled
          ? "border-slate-200/90 bg-white/90 backdrop-blur-xl shadow-sm"
          : "border-slate-200/60 bg-white/80 backdrop-blur-md"
      }`}
    >
      {/* Top Scroll Progress Accent */}
      <div
        className="h-[2.5px] bg-gradient-to-r from-navy via-gold to-burgundy transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-[74px]">
        {/* Monogram Emblem & Identity */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-navy text-gold flex items-center justify-center font-serif font-extrabold text-sm tracking-tight border-2 border-gold/50 shadow-gold group-hover:scale-105 transition-transform">
            DG
          </div>
          <div className="flex flex-col">
            <span className="text-base sm:text-lg font-bold tracking-tight text-navy group-hover:text-burgundy transition-colors font-serif leading-tight">
              Daniel Gelchu
            </span>
            <span className="text-[11px] text-slate-500 font-medium tracking-wide">
              Python / Django &amp; Full-Stack Engineer
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden lg:flex items-center gap-1 p-1 rounded-xl bg-slate-100/75 border border-slate-200/70"
          aria-label="Main Navigation"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-sm font-medium rounded-lg transition-colors inline-flex items-center gap-1.5 ${
                  isActive
                    ? "text-navy font-semibold"
                    : "text-slate-600 hover:text-burgundy"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbarActivePill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-xs border border-slate-200/80"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
                {link.badge && (
                  <span className="relative z-10 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-full bg-burgundy/10 text-burgundy">
                    {link.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-heritage-50 border border-heritage-200 text-xs font-medium text-heritage-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <MapPin className="w-3.5 h-3.5 text-gold-dark" />
            <span>UTC+3</span>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white bg-navy hover:bg-navy-light border border-navy rounded-xl shadow-sm transition-all hover:scale-[1.02]"
          >
            <Mail className="w-3.5 h-3.5 text-gold" />
            <span>Get In Touch</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-xl text-slate-700 hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-colors cursor-pointer"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden border-t border-slate-200 bg-white"
          >
            <nav className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMenu}
                    className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-heritage-50 text-burgundy font-semibold border border-heritage-200"
                        : "text-slate-700 hover:text-burgundy hover:bg-heritage-50"
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-mono font-bold rounded-full bg-burgundy/10 text-burgundy">
                        <Award className="w-3 h-3" />
                        {link.badge}
                      </span>
                    )}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={closeMenu}
                className="mt-2 block text-center px-4 py-2.5 rounded-xl bg-navy text-white text-sm font-semibold"
              >
                Get In Touch
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
