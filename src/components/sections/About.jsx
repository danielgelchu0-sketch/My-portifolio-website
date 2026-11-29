import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading eyebrow="01 / About Me" title="Background &amp; Focus" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2 space-y-4">
          <p className="text-text-primary text-base sm:text-lg leading-relaxed">
            I am a third-year B.Sc. Software Engineering student at Haramaya University focused on Python and Django backend engineering alongside full-stack web development with React, Next.js, and Tailwind CSS.
          </p>
          <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
            During INSA&apos;s 3-month Summer Software Development Program (2026), I achieved an A+ assessment while designing relational schemas, authentication and RBAC flows, and deployed web applications. I prioritize clean architecture, verifiable automated tests, and reliable performance on low-bandwidth connections.
          </p>
        </Card>

        <Card className="space-y-4 flex flex-col justify-center">
          <h3 className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
            Quick Facts
          </h3>
          <div className="space-y-3 text-sm">
            <div>
              <p className="text-text-muted text-xs">Primary Focus</p>
              <p className="text-text-primary font-medium">Python / Django Backend &amp; Full-Stack</p>
            </div>
            <div>
              <p className="text-text-muted text-xs">Institution</p>
              <p className="text-text-primary font-medium">Haramaya University (3rd Year)</p>
            </div>
            <div>
              <p className="text-text-muted text-xs">Location &amp; Timezone</p>
              <p className="text-text-primary font-medium">Harar, Ethiopia (UTC+3)</p>
            </div>
            <div>
              <p className="text-text-muted text-xs">Availability</p>
              <p className="text-text-primary font-medium">Remote Junior Roles, Internships &amp; Freelance</p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}

export default About;
