import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Badge from "../ui/Badge";

const SKILL_CATEGORIES = [
  {
    category: "Backend & APIs",
    skills: [
      { name: "Python", status: "comfortable" },
      { name: "Django", status: "comfortable" },
      { name: "Django REST Framework", status: "comfortable" },
      { name: "Flask", status: "comfortable" },
      { name: "Session & JWT Auth / RBAC", status: "comfortable" },
      { name: "FastAPI", status: "learning" },
    ],
  },
  {
    category: "Frontend Development",
    skills: [
      { name: "HTML5 & CSS3", status: "comfortable" },
      { name: "JavaScript (ES6+)", status: "comfortable" },
      { name: "Tailwind CSS", status: "comfortable" },
      { name: "Next.js", status: "comfortable" },
      { name: "HTMX & Bootstrap 5", status: "comfortable" },
      { name: "React & TypeScript", status: "learning" },
    ],
  },
  {
    category: "Databases & ORMs",
    skills: [
      { name: "PostgreSQL", status: "comfortable" },
      { name: "SQLite", status: "comfortable" },
      { name: "MySQL", status: "comfortable" },
      { name: "Django ORM", status: "comfortable" },
      { name: "Prisma ORM & SQLAlchemy", status: "comfortable" },
    ],
  },
  {
    category: "Testing, Tools & Deployment",
    skills: [
      { name: "Git & GitHub", status: "comfortable" },
      { name: "Linux", status: "comfortable" },
      { name: "Django TestCase & Pytest", status: "comfortable" },
      { name: "Render / Vercel / PythonAnywhere", status: "comfortable" },
      { name: "Cloudflare Workers", status: "comfortable" },
    ],
  },
  {
    category: "CS Foundations & Growing Skills",
    skills: [
      { name: "Data Structures & Algorithms", status: "comfortable" },
      { name: "Database Schema Design", status: "comfortable" },
      { name: "SDLC & Clean Code", status: "comfortable" },
      { name: "Java OOP", status: "learning" },
      { name: "Django Channels (WebSockets)", status: "learning" },
    ],
  },
];

function Skills() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      <SectionHeading
        eyebrow="03 / Technical Toolkit"
        title="Skills &amp; Technologies"
        subtitle="Clear distinction between production-tested backend tools and actively developing skills."
      />

      {/* Legend / Status note */}
      <div className="flex flex-wrap items-center gap-4 mb-8 text-xs font-mono">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded bg-accent inline-block" />
          <span className="text-text-primary">Practical Experience</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded bg-surface-hover border border-border inline-block" />
          <span className="text-text-secondary">Actively Expanding / Academic</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SKILL_CATEGORIES.map((group) => (
          <Card key={group.category} className="space-y-4">
            <h3 className="text-base font-semibold text-text-primary">
              {group.category}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <div key={skill.name} className="flex items-center gap-1">
                  <Badge
                    variant={skill.status === "learning" ? "learning" : "comfortable"}
                    className={
                      skill.status === "learning"
                        ? "border-dashed border-border text-text-secondary"
                        : ""
                    }
                  >
                    {skill.name}
                    {skill.status === "learning" && (
                      <span className="ml-1 text-[10px] text-accent font-sans">
                        (growing)
                      </span>
                    )}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default Skills;
