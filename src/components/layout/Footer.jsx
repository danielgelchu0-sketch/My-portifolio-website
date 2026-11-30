import { Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-300 border-t-2 border-gold/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="w-10 h-10 rounded-xl bg-navy-light text-gold flex items-center justify-center font-serif font-extrabold text-sm border border-gold/40">
              DG
            </div>
            <div>
              <p className="text-base font-bold text-white font-serif">
                Daniel Gelchu
              </p>
              <p className="text-xs text-slate-400 flex items-center justify-center md:justify-start gap-1.5 mt-0.5">
                <MapPin className="w-3 h-3 text-gold" />
                <span>Harar, Ethiopia (UTC+3) &bull; Python / Django &amp; Full-Stack Developer</span>
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-400">
            &copy; {currentYear} Daniel Gelchu. Built with React, Tailwind CSS &amp; Framer Motion.
          </p>

          <div className="flex items-center gap-3">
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
      </div>
    </footer>
  );
}

export default Footer;
