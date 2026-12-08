import { motion } from "framer-motion";
import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

function Education() {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Academic &amp; Intensive Training"
            title="Education &amp; Program Evaluations"
            subtitle="Formal software engineering degree coursework complemented by intensive project-based engineering training."
          />

          <a
            href="#certificates"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-heritage-50 hover:bg-heritage-100 text-heritage-800 border border-heritage-200 text-xs font-semibold transition-colors self-start lg:self-auto mb-6 lg:mb-10"
          >
            <span>See Verified Online Certificates</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-burgundy" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
          >
            <Card className="h-full border-l-4 border-l-navy space-y-4 hover:border-gold/65">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-navy text-gold flex items-center justify-center shrink-0 mt-0.5">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-serif">
                      Haramaya University
                    </h3>
                    <p className="text-sm font-semibold text-burgundy mt-0.5">
                      B.Sc. in Software Engineering (5-Year Program)
                    </p>
                  </div>
                </div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-navy/5 text-navy border border-navy/15 w-fit shrink-0">
                  2024 – Expected 2029
                </span>
              </div>

              <div className="text-sm text-slate-600 space-y-2 pt-3 border-t border-slate-100">
                <p>
                  <strong className="text-slate-800">Standing:</strong> 3rd-Year Undergraduate (Ethiopia)
                </p>
                <p className="leading-relaxed">
                  Coursework: Data Structures &amp; Algorithms, Database Management Systems, Software Engineering &amp; SDLC, Web Application Development, and Computer Organization.
                </p>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <Card className="h-full border-l-4 border-l-burgundy space-y-4 hover:border-gold/65">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-burgundy text-gold-light flex items-center justify-center shrink-0 mt-0.5">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-serif">
                      INSA Summer Software Program
                    </h3>
                    <p className="text-sm font-semibold text-navy mt-0.5">
                      Software Development Trainee
                    </p>
                  </div>
                </div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 w-fit shrink-0">
                  Jun – Sep 2026 &bull; A+
                </span>
              </div>

              <div className="text-sm text-slate-600 space-y-2 pt-3 border-t border-slate-100">
                <p className="leading-relaxed">
                  Completed an intensive 3-month software engineering program covering SDLC, Django, REST APIs, and React. Independently architected and delivered Campus Gabaa, SmartClinic, and Smart Sports Attendance with an{" "}
                  <strong className="text-slate-900">A+ assessment result</strong>.
                </p>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Education;
