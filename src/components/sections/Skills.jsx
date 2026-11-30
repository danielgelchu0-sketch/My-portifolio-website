import { motion } from "framer-motion";
import { Code2, Database, Layers, Server, Wrench } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Badge from "../ui/Badge";

const SKILL_CATEGORIES = [
  {
    category: "Backend & APIs",
    icon: Server,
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
    icon: Code2,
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
    icon: Database,
    skills: [
      { name: "PostgreSQL", status: "comfortable" },
      { name: "SQLite", status: "comfortable" },
      { name: "MySQL", status: "comfortable" },
      { name: "Django ORM", status: "comfortable" },
      { name: "Prisma ORM & SQLAlchemy", status: "comfortable" },
    ],
  },
  {
    category: "Testing, Tools & Cloud",
    icon: Wrench,
    skills: [
      { name: "Git & GitHub", status: "comfortable" },
      { name: "Linux", status: "comfortable" },
      { name: "Django TestCase & Pytest", status: "comfortable" },
      { name: "Render / Vercel / PythonAnywhere", status: "comfortable" },
      { name: "Cloudflare Workers", status: "comfortable" },
    ],
  },
  {
    category: "Foundations & Growing",
    icon: Layers,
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
    <section id="skills" className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Toolkit"
          title="Skills &amp; Technologies"
          subtitle="Clear separation between production-tested backend tools and actively developing skills."
        />

        <div className="flex flex-wrap items-center gap-5 mb-8 text-xs font-medium">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-navy inline-block" />
            <span className="text-slate-700">Practical Project Experience</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-white border border-dashed border-slate-400 inline-block" />
            <span className="text-slate-500">Actively Expanding / Academic</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <Card className="h-full hover:border-gold/60">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-xl bg-heritage-50 border border-heritage-200 text-burgundy flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-slate-900 font-serif">
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <Badge
                        key={skill.name}
                        variant={skill.status === "learning" ? "learning" : "comfortable"}
                      >
                        {skill.name}
                        {skill.status === "learning" && (
                          <span className="ml-1.5 text-[10px] text-burgundy font-sans font-semibold">
                            (growing)
                          </span>
                        )}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Skills;
