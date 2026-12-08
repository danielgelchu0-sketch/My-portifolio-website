import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";

const FOOTER_LINKS = [
  { label: "Projects", href: "#projects" },
  { label: "Certificates", href: "#certificates" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-dark text-slate-300 border-t-2 border-gold/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-8 border-b border-white/10">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-11 h-11 rounded-xl bg-navy-light text-gold flex items-center justify-center font-serif font-extrabold text-sm border border-gold/40 shadow-gold">
              DG
            </div>
            <div>
              <p className="text-base font-bold text-white font-serif">
                Daniel Gelchu
              </p>
              <p className="text-xs text-slate-400 flex items-center justify-center sm:justify-start gap-1.5 mt-0.5">
                <MapPin className="w-3 h-3 text-gold" />
                <span>
                  Harar, Ethiopia (UTC+3) &bull; Python / Django &amp; Full-Stack Engineer
                </span>
              </p>
            </div>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs font-medium text-slate-400 hover:text-gold transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="mailto:danielgelchu0@gmail.com"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-gold border border-white/10 transition-colors"
              aria-label="Email Daniel Gelchu"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/danielgelchu0-sketch"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-gold border border-white/10 transition-colors"
              aria-label="GitHub Profile"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/daniel-gelchu-30819b452"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-gold border border-white/10 transition-colors"
              aria-label="LinkedIn Profile"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {currentYear} Daniel Gelchu. Engineered with React, Tailwind CSS &amp; Framer Motion.
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1 text-slate-400 hover:text-gold transition-colors font-mono"
          >
            <span>Back to top</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
