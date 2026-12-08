import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  Layers,
  Radio,
  Server,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Badge from "../ui/Badge";
import ProjectModal from "../ui/ProjectModal";
import { GithubIcon } from "../ui/SocialIcons";
import { projects } from "../../data/projects";

const FILTERS = [
  { id: "all", label: "All Systems", count: projects.length },
  {
    id: "backend",
    label: "Python & Django",
    count: projects.filter((p) => p.category === "backend").length,
  },
  {
    id: "fullstack",
    label: "Full-Stack & Next.js",
    count: projects.filter((p) => p.category === "fullstack").length,
  },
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
      {/* Live Production Spotlight Strip */}
      <section className="bg-gradient-to-r from-burgundy-dark via-navy-dark to-navy text-white py-6 border-b border-gold/25">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-400/35 flex items-center justify-center shrink-0">
              <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold font-serif">
                Inspect Live Production Deployments
              </h3>
              <p className="text-xs sm:text-sm text-slate-300">
                Explore working Django &amp; PostgreSQL platforms running live in production today.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <a
              href="https://campus-gabaa.onrender.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-navy hover:bg-heritage-50 font-bold text-xs shadow-lg transition-all hover:scale-[1.03]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Campus Gabaa Live</span>
              <ArrowRight className="w-3.5 h-3.5 text-burgundy" />
            </a>
            <a
              href="https://hkhc.pythonanywhere.com/discussions/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold text-navy-dark hover:bg-gold-light font-bold text-xs shadow-lg transition-all hover:scale-[1.03]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-700" />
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
              subtitle="Production-minded builds backed by source code, relational schemas, automated test suites, and live deployments."
            />

            <div className="inline-flex flex-wrap items-center p-1.5 rounded-2xl bg-slate-100 border border-slate-200/90 self-start lg:self-auto mb-6 lg:mb-10">
              {FILTERS.map((tab) => {
                const active = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                      active ? "text-white" : "text-slate-600 hover:text-navy"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="projectFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 28,
                        }}
                        className="absolute inset-0 rounded-xl bg-navy shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                    <span
                      className={`relative z-10 text-[11px] font-mono px-1.5 py-0.5 rounded-md ${
                        active
                          ? "bg-white/15 text-gold-light"
                          : "bg-slate-200/80 text-slate-600"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project, idx) => {
                const isLive = project.status === "Live Production";
                return (
                  <motion.article
                    layout
                    key={project.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    whileHover={{ y: -4 }}
                    className="flex flex-col justify-between bg-white rounded-3xl border border-slate-200/90 shadow-card hover:shadow-elevated hover:border-gold/65 overflow-hidden transition-all duration-300"
                  >
                    <div>
                      {project.image ? (
                        <div className="relative border-b border-slate-200 bg-slate-100 group">
                          {/* Mini Browser Bar */}
                          <div className="flex items-center justify-between px-3.5 py-2 bg-slate-50 border-b border-slate-200/80">
                            <div className="flex items-center gap-1.5">
                              <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                            </div>
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                                isLive
                                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                                  : "bg-white text-navy border-slate-200"
                              }`}
                            >
                              {isLive && (
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                              )}
                              <span>{project.status}</span>
                            </span>
                          </div>

                          <div className="relative h-44 w-full overflow-hidden">
                            <picture className="block w-full h-full">
                              {project.imageWebp && (
                                <source
                                  srcSet={project.imageWebp}
                                  type="image/webp"
                                />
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
                            <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-navy-dark/45 to-transparent pointer-events-none" />
                          </div>
                        </div>
                      ) : (
                        <div className="relative h-[210px] w-full bg-gradient-to-br from-navy via-navy-light to-burgundy-dark p-5 flex flex-col justify-between border-b border-gold/25 overflow-hidden">
                          <div
                            className="absolute inset-0 bg-navy-grid opacity-70 pointer-events-none"
                            aria-hidden="true"
                          />
                          <div className="relative flex items-center justify-between">
                            <div className="w-10 h-10 rounded-xl bg-white/10 border border-gold/30 flex items-center justify-center text-gold">
                              <Server className="w-5 h-5" />
                            </div>
                            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-white/10 text-gold-light border border-white/15">
                              {project.status}
                            </span>
                          </div>
                          <div className="relative">
                            <p className="text-[11px] font-mono uppercase tracking-wider text-gold">
                              Backend / System Architecture
                            </p>
                            <p className="text-lg font-bold text-white font-serif mt-0.5">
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

                        <ul className="space-y-1.5 text-xs text-slate-600">
                          {project.features.slice(0, 2).map((feat, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-gold-dark font-bold mt-0.5">
                                &bull;
                              </span>
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-slate-100 space-y-4 bg-slate-50/40">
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
                );
              })}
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
