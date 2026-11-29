import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

function Education() {
  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading eyebrow="04 / Academic &amp; Training" title="Education &amp; Training" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="space-y-4 border-l-4 border-l-accent">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-xl font-bold text-text-primary">
                Haramaya University
              </h3>
              <p className="text-sm font-medium text-accent mt-0.5">
                B.Sc. in Software Engineering (5-Year Program)
              </p>
            </div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-accent-muted text-accent-hover w-fit">
              2024 – Expected 2029
            </span>
          </div>

          <div className="text-sm text-text-secondary space-y-2 pt-2 border-t border-border/60">
            <p className="flex items-center gap-2">
              <span className="text-text-muted text-xs font-mono">Standing:</span>
              <span className="text-text-primary">3rd-Year Undergraduate (Ethiopia)</span>
            </p>
            <p className="leading-relaxed text-xs sm:text-sm">
              Coursework: Data Structures &amp; Algorithms, Database Management Systems, Software Engineering &amp; SDLC, Web Application Development, and Computer Organization.
            </p>
          </div>
        </Card>

        <Card className="space-y-4 border-l-4 border-l-emerald-500">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-xl font-bold text-text-primary">
                INSA Summer Software Program
              </h3>
              <p className="text-sm font-medium text-emerald-400 mt-0.5">
                Software Development Trainee
              </p>
            </div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-emerald-500/15 text-emerald-300 w-fit">
              Jun – Sep 2026 &bull; A+
            </span>
          </div>

          <div className="text-sm text-text-secondary space-y-2 pt-2 border-t border-border/60">
            <p className="leading-relaxed text-xs sm:text-sm">
              Completed an intensive 3-month software engineering program covering SDLC, Django, REST APIs, and React. Built and delivered Campus Gabaa, SmartClinic, and Smart Sports Attendance with an A+ assessment.
            </p>
          </div>
        </Card>
      </div>
    </section>
  );
}

export default Education;
