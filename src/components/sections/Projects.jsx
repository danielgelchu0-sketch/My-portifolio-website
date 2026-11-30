import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, ExternalLink, Layers, Radio, Server } from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Badge from "../ui/Badge";
import ProjectModal from "../ui/ProjectModal";
import { GithubIcon } from "../ui/SocialIcons";
import { projects } from "../../data/projects";

const FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "backend", label: "Python & Django" },
  { id: "fullstack", label: "Full-Stack & Next.js" },
];

function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const visibleProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <>
      <section className="bg-gradient-to-r from-burgundy-dark via-slate-900 to-navy text-white py-7 border-b border-gold/20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-12 h-12 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center shrink-0">
              <Radio className="w-6 h-6 text-gold animate-pulse" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold font-serif">
                Inspect Live Production Deployments
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Test working Django &amp; PostgreSQL platforms running live in production today.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="https://campus-gabaa.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-navy hover:bg-heritage-50 font-bold text-xs shadow-lg transition-all hover:scale-105"
            >
              <span>Campus Gabaa Live</span>
              <ArrowRight className="w-3.5 h-3.5 text-burgundy" />
            </a>
            <a
              href="https://hkhc.pythonanywhere.com/discussions/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold text-navy-dark hover:bg-gold-light font-bold text-xs shadow-lg transition-all hover:scale-105"
            >
              <span>HKHC Forum Live</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section id="projects" className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Selected Engineering Work"
              title="Featured Systems &amp; Applications"
              subtitle="Real projects backed by source code, relational schemas, automated tests, and production deployments."
            />

            <div className="inline-flex items-center p-1.5 rounded-xl bg-slate-100 border border-slate-200 self-start lg:self-auto mb-6 lg:mb-10">
              {FILTERS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      active ? "text-white" : "text-slate-600 hover:text-navy"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{ type: "spring", stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-navy shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between bg-white rounded-2xl border border-slate-200 shadow-card hover:shadow-xl hover:border-gold/60 overflow-hidden transition-all"
                >
                  <div>
                    {project.image ? (
                      <div className="relative h-48 w-full overflow-hidden bg-slate-100 border-b border-slate-200 group">
                        <picture className="block w-full h-full">
                          {project.imageWebp && (
                            <source srcSet={project.imageWebp} type="image/webp" />
                          )}
                          <img
                            src={project.image}
                            alt={`${project.title} preview`}
                            width={720}
                            height={518}
                            loading="eager"
                            decoding="async"
                            className="block w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          />
                        </picture>
                        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-dark/55 to-transparent pointer-events-none" />
                        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/95 text-navy shadow-sm border border-heritage-200">
                          {project.status}
                        </span>
                      </div>
                    ) : (
                      <div className="relative h-48 w-full bg-gradient-to-br from-navy via-navy-light to-burgundy-dark p-5 flex flex-col justify-between border-b border-gold/20">
                        <div className="flex items-center justify-between">
                          <div className="w-10 h-10 rounded-xl bg-white/10 border border-gold/30 flex items-center justify-center text-gold">
                            <Server className="w-5 h-5" />
                          </div>
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/10 text-gold-light border border-white/15">
                            {project.status}
                          </span>
                        </div>
                        <div>
                          <p className="text-[11px] font-mono uppercase tracking-wider text-gold">
                            Backend / System Architecture
                          </p>
                          <p className="text-base font-bold text-white font-serif mt-0.5">
                            {project.accentLabel}
                          </p>
                        </div>
                      </div>
                    )}

                    <div className="p-6">
                      <p className="text-xs font-semibold text-burgundy mb-1.5">
                        {project.role}
                      </p>
                      <h3 className="text-xl font-bold text-slate-900 font-serif mb-2.5">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed mb-4">
                        {project.summary}
                      </p>

                      <ul className="space-y-1.5 text-xs text-slate-600 mb-4">
                        {project.features.slice(0, 2).map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="text-gold-dark font-bold mt-0.5">&bull;</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-4 border-t border-slate-100 space-y-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <Badge key={tech} variant="comfortable">
                          {tech}
                        </Badge>
                      ))}
                      {project.techStack.length > 4 && (
                        <Badge variant="default">
                          +{project.techStack.length - 4}
                        </Badge>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-burgundy hover:bg-burgundy-light text-white text-xs font-semibold transition-colors"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-semibold transition-colors"
                        >
                          <GithubIcon className="w-3.5 h-3.5" />
                          <span>Code</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-heritage-50 hover:bg-heritage-100 text-heritage-800 border border-heritage-200 text-xs font-semibold transition-colors cursor-pointer ml-auto"
                      >
                        <Layers className="w-3.5 h-3.5 text-gold-dark" />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}

export default Projects;
