import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Button from "../ui/Button";

function Contact() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="05 / Get In Touch"
        title="Connect &amp; Collaborate"
        subtitle="Open to international remote junior Python/Django or full-stack roles, internships, and freelance projects. Based in Ethiopia (UTC+3)."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Email Card */}
        <Card className="flex flex-col justify-between space-y-4 hover:border-accent/40 transition-all">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center text-accent mb-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-text-primary">Email</h3>
            <p className="text-xs sm:text-sm text-text-secondary">
              Best channel for job opportunities, technical interviews, and project inquiries.
            </p>
          </div>
          <Button
            href="mailto:danielgelchu0@gmail.com"
            variant="primary"
            className="w-full justify-between mt-4"
          >
            <span className="truncate">danielgelchu0@gmail.com</span>
            <svg className="w-4 h-4 shrink-0 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Button>
        </Card>

        {/* GitHub Card */}
        <Card className="flex flex-col justify-between space-y-4 hover:border-accent/40 transition-all">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center text-text-primary mb-3">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-text-primary">GitHub</h3>
            <p className="text-xs sm:text-sm text-text-secondary">
              Inspect source code, database schemas, and automated test suites.
            </p>
          </div>
          <Button
            href="https://github.com/danielgelchu0-sketch"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="w-full justify-between mt-4"
          >
            <span>danielgelchu0-sketch</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Button>
        </Card>

        {/* LinkedIn Card */}
        <Card className="flex flex-col justify-between space-y-4 hover:border-accent/40 transition-all">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-lg bg-surface-hover flex items-center justify-center text-[#0a66c2] mb-3">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76c.97 0 1.76-.79 1.76-1.76a1.76 1.76 0 0 0-3.52 0c0 .97.79 1.76 1.76 1.76m1.39 9.74v-8.37H5.07v8.37h2.78z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-text-primary">LinkedIn</h3>
            <p className="text-xs sm:text-sm text-text-secondary">
              Connect professionally and view academic &amp; training milestones.
            </p>
          </div>
          <Button
            href="https://www.linkedin.com/in/danswe"
            target="_blank"
            rel="noopener noreferrer"
            variant="outline"
            className="w-full justify-between mt-4"
          >
            <span>in/danswe</span>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </Button>
        </Card>
      </div>
    </section>
  );
}

export default Contact;
