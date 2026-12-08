import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle2, Layers } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import Badge from "./Badge";

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-dark/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl border border-heritage-200 shadow-2xl"
          >
            {project.image && (
              <div className="relative h-52 sm:h-64 w-full overflow-hidden bg-navy">
                <picture className="block w-full h-full">
                  {project.imageWebp && (
                    <source srcSet={project.imageWebp} type="image/webp" />
                  )}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="block w-full h-full object-cover object-top"
                  />
                </picture>
                <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/20 to-transparent pointer-events-none" />
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 p-2 rounded-full bg-white/95 hover:bg-white text-slate-700 hover:text-navy shadow-md border border-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-heritage-50 text-heritage-800 border border-heritage-200">
                    {project.status}
                  </span>
                  <span className="text-xs font-mono text-slate-500">
                    {project.role}
                  </span>
                </div>
                <h3
                  id="modal-title"
                  className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif"
                >
                  {project.title}
                </h3>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {project.summary}
              </p>

              <div className="p-4 rounded-2xl bg-heritage-50/80 border border-heritage-200 space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-heritage-800">
                  <Layers className="w-4 h-4 text-gold-dark" />
                  <span>Architecture &amp; Engineering Decision</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {project.architecture}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                  Key Capabilities
                </h4>
                <ul className="space-y-2.5">
                  {project.features.map((feat, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Technology Stack
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <Badge key={tech} variant="comfortable">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-slate-200">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-burgundy hover:bg-burgundy-light text-white text-sm font-semibold shadow-sm transition-all"
                  >
                    <span>Open Live Site</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-sm font-semibold shadow-sm transition-all"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Inspect Source Code</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectModal;
