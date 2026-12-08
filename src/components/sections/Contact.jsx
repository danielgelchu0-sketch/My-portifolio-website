import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, ExternalLink, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("danielgelchu0@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = "mailto:danielgelchu0@gmail.com";
    }
  };

  return (
    <section
      id="contact"
      className="py-20 bg-heritage-50/60 border-t border-heritage-200/70"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Connect &amp; Collaborate"
          subtitle="Open to international remote junior Python/Django or full-stack roles, internships, and freelance development. Based in Ethiopia (UTC+3)."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Email Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <Card className="h-full flex flex-col justify-between space-y-5 hover:border-gold/65">
              <div className="space-y-2.5">
                <div className="w-11 h-11 rounded-xl bg-burgundy text-gold-light flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-serif">
                  Direct Email
                </h3>
                <p className="text-sm text-slate-600">
                  Best channel for job opportunities, technical screenings, and freelance inquiries.
                </p>
              </div>

              <div className="space-y-2">
                <a
                  href="mailto:danielgelchu0@gmail.com"
                  className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <span className="truncate">danielgelchu0@gmail.com</span>
                  <ExternalLink className="w-4 h-4 shrink-0 ml-2 text-gold" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-heritage-50 hover:bg-heritage-100 text-heritage-800 border border-heritage-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Email Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Email Address</span>
                    </>
                  )}
                </button>
              </div>
            </Card>
          </motion.div>

          {/* GitHub Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.08 }}
          >
            <Card className="h-full flex flex-col justify-between space-y-5 hover:border-gold/65">
              <div className="space-y-2.5">
                <div className="w-11 h-11 rounded-xl bg-navy text-white flex items-center justify-center">
                  <GithubIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-serif">
                  GitHub Repositories
                </h3>
                <p className="text-sm text-slate-600">
                  Inspect my source code, relational schemas, README docs, and automated test suites.
                </p>
              </div>

              <a
                href="https://github.com/danielgelchu0-sketch"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200 text-xs sm:text-sm font-semibold transition-colors"
              >
                <span>danielgelchu0-sketch</span>
                <ExternalLink className="w-4 h-4 shrink-0 ml-2 text-slate-500" />
              </a>
            </Card>
          </motion.div>

          {/* LinkedIn Card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.16 }}
          >
            <Card className="h-full flex flex-col justify-between space-y-5 hover:border-gold/65">
              <div className="space-y-2.5">
                <div className="w-11 h-11 rounded-xl bg-sky-50 text-[#0a66c2] border border-sky-200 flex items-center justify-center">
                  <LinkedinIcon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 font-serif">
                  LinkedIn Profile
                </h3>
                <p className="text-sm text-slate-600">
                  Connect professionally, review academic milestones, and message directly.
                </p>
              </div>

              <a
                href="https://www.linkedin.com/in/daniel-gelchu-30819b452"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 text-xs sm:text-sm font-semibold transition-colors"
              >
                <span className="truncate">in/daniel-gelchu-30819b452</span>
                <ExternalLink className="w-4 h-4 shrink-0 ml-2 text-sky-700" />
              </a>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
