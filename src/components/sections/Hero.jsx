import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Mail,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";
import portraitJpg from "../../assets/images/daniel-gelchu.jpg";
import portraitWebp from "../../assets/images/daniel-gelchu.webp";

function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative overflow-hidden bg-gradient-to-b from-white via-heritage-50/45 to-[#faf9f6] pt-12 pb-16 lg:py-24"
    >
      <div
        className="absolute inset-0 bg-architectural-grid opacity-60 pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[380px] bg-gradient-to-tr from-amber-100/50 via-rose-100/25 to-slate-200/35 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Text Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-heritage-200 text-heritage-800 text-xs font-semibold tracking-wide shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>
                Haramaya University &bull; 3rd-Year Software Engineering &bull; UTC+3
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-slate-900 leading-[1.12] font-serif">
              Engineering{" "}
              <span className="text-navy underline decoration-gold/75 decoration-4 underline-offset-8">
                Reliable Backend Systems
              </span>{" "}
              &amp; Polished Web Apps.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              I&apos;m{" "}
              <strong className="text-slate-900 font-semibold">
                Daniel Gelchu
              </strong>
              , a Python &amp; Django backend engineer and full-stack developer from Ethiopia. I design normalized PostgreSQL schemas, tested REST APIs, and responsive React/Next.js interfaces built for real-world reliability.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="#projects"
                className="px-6 py-3.5 rounded-xl bg-navy hover:bg-navy-light text-white font-bold text-sm shadow-md hover:shadow-lg transition-all inline-flex items-center gap-2 hover:scale-[1.02]"
              >
                <Terminal className="w-4 h-4 text-gold" />
                <span>Explore Featured Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#certificates"
                className="px-5 py-3.5 rounded-xl bg-white hover:bg-heritage-50 text-navy border border-heritage-300 font-bold text-sm shadow-xs transition-all inline-flex items-center gap-2 hover:border-gold"
              >
                <Award className="w-4 h-4 text-burgundy" />
                <span>View Certificates</span>
                <span className="px-1.5 py-0.5 text-[10px] font-mono rounded-md bg-burgundy/10 text-burgundy">
                  2
                </span>
              </a>

              <a
                href="#contact"
                className="px-5 py-3.5 rounded-xl bg-burgundy hover:bg-burgundy-light text-white font-semibold text-sm shadow-md transition-all inline-flex items-center gap-2 hover:scale-[1.02]"
              >
                <Mail className="w-4 h-4 text-gold-light" />
                <span>Contact</span>
              </a>
            </div>

            {/* Social & Verification Strip */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs font-semibold">
              <a
                href="https://github.com/danielgelchu0-sketch"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white text-slate-800 hover:bg-slate-50 border border-slate-200 hover:border-slate-300 transition-colors shadow-2xs"
              >
                <GithubIcon className="w-4 h-4 text-navy" />
                <span>github.com/danielgelchu0-sketch</span>
              </a>

              <a
                href="https://www.linkedin.com/in/daniel-gelchu-30819b452"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sky-50/90 text-sky-900 hover:bg-sky-100 border border-sky-200 transition-colors shadow-2xs"
              >
                <LinkedinIcon className="w-4 h-4 text-sky-700" />
                <span>LinkedIn</span>
              </a>

              <a
                href="#certificates"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-800 hover:bg-emerald-100 border border-emerald-200 transition-colors shadow-2xs"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>freeCodeCamp &amp; Udacity Certified</span>
              </a>
            </div>
          </motion.div>

          {/* Right Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center justify-center relative"
          >
            <div className="relative p-4 sm:p-5 rounded-3xl bg-white border border-heritage-200 shadow-elevated max-w-sm w-full">
              {/* Architectural Top Bar */}
              <div className="flex items-center justify-between px-1 pb-3 text-[11px] font-mono text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-navy" />
                  <span className="font-semibold text-navy">SYS.ENG // HARAMAYA</span>
                </span>
                <span className="text-burgundy font-semibold">CLASS &apos;29</span>
              </div>

              <div className="relative w-full h-[300px] sm:h-[340px] overflow-hidden rounded-2xl bg-navy border border-gold/40">
                <picture className="block w-full h-full">
                  <source srcSet={portraitWebp} type="image/webp" />
                  <img
                    src={portraitJpg}
                    alt="Daniel Gelchu — Software Engineer"
                    width={600}
                    height={600}
                    loading="eager"
                    decoding="async"
                    className="block w-full h-full object-cover object-top"
                  />
                </picture>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/55 to-transparent p-4 text-white">
                  <p className="font-serif font-bold text-base">Daniel Gelchu</p>
                  <p className="text-xs text-gold-light">
                    Open to Remote Junior Roles &amp; Internships
                  </p>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.45 }}
                className="mt-3 sm:mt-0 sm:absolute sm:-top-4 sm:-left-6 px-3.5 py-2 rounded-xl bg-white border border-heritage-200 shadow-lg flex items-center gap-2.5 animate-float-slow"
              >
                <div className="w-8 h-8 rounded-lg bg-burgundy/10 text-burgundy flex items-center justify-center shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">
                    INSA Summer Program
                  </p>
                  <p className="text-[11px] text-slate-500">
                    A+ Assessment (2026)
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.45 }}
                className="mt-2 sm:mt-0 sm:absolute sm:-bottom-4 sm:-right-4 px-3.5 py-2 rounded-xl bg-navy text-white border border-gold/40 shadow-xl flex items-center gap-2.5"
              >
                <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
                <span className="text-xs font-semibold">
                  198+ Automated Tests &bull; Live Apps
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
