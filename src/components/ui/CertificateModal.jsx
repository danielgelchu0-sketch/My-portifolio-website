import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  FileDown,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";
import Badge from "./Badge";

function CertificateModal({ certificate, onClose }) {
  const [copiedId, setCopiedId] = useState(false);

  useEffect(() => {
    if (!certificate) return;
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
  }, [certificate, onClose]);

  const handleCopyCredential = async (idValue) => {
    try {
      await navigator.clipboard.writeText(idValue);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-navy-dark/80 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ type: "spring", stiffness: 280, damping: 25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-white rounded-3xl border border-heritage-200 shadow-2xl"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="sticky top-4 float-right mr-4 mt-4 z-20 p-2 rounded-full bg-white/95 hover:bg-white text-slate-700 hover:text-navy shadow-md border border-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Gallery Canvas */}
            <div className="bg-gradient-to-br from-navy-dark via-navy to-navy-light p-5 sm:p-8 border-b border-gold/25">
              <div className="mx-auto max-w-3xl rounded-2xl bg-white p-2 sm:p-3 shadow-2xl border border-gold/40">
                <picture className="block w-full">
                  {certificate.imageWebp && (
                    <source srcSet={certificate.imageWebp} type="image/webp" />
                  )}
                  <img
                    src={certificate.image}
                    alt={`${certificate.title} — ${certificate.issuer}`}
                    className="block w-full h-auto max-h-[56vh] object-contain rounded-xl mx-auto"
                  />
                </picture>
              </div>
            </div>

            {/* Credential Metadata */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Verified Credential</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-heritage-50 text-heritage-800 border border-heritage-200">
                      <Award className="w-3.5 h-3.5 text-gold-dark" />
                      <span>{certificate.issuer}</span>
                    </span>
                  </div>
                  <h3
                    id="certificate-modal-title"
                    className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-serif"
                  >
                    {certificate.title}
                  </h3>
                  <p className="text-sm font-medium text-burgundy mt-1">
                    {certificate.issuerSubtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={certificate.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs sm:text-sm font-semibold shadow-sm transition-all"
                  >
                    <span>Verify Online</span>
                    <ExternalLink className="w-4 h-4 text-gold" />
                  </a>
                  <a
                    href={certificate.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-heritage-50 hover:bg-heritage-100 text-heritage-800 border border-heritage-200 text-xs sm:text-sm font-semibold transition-all"
                  >
                    <FileDown className="w-4 h-4 text-burgundy" />
                    <span>Open PDF</span>
                  </a>
                </div>
              </div>

              {/* Structured Info Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="flex items-start gap-2.5">
                  <Calendar className="w-4 h-4 text-burgundy shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                      Issue Date
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {certificate.issueDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <UserCheck className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                      Awarded To
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {certificate.recipient}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                  <div>
                    <p className="text-[11px] uppercase tracking-wider font-semibold text-slate-500">
                      Scope
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      {certificate.effort}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {certificate.summary}
              </p>

              {/* Credential ID & Skills */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-4 border-t border-slate-200">
                <div className="flex flex-wrap gap-1.5">
                  {certificate.skills.map((skill) => (
                    <Badge key={skill} variant="comfortable">
                      {skill}
                    </Badge>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => handleCopyCredential(certificate.credentialId)}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-mono text-slate-700 transition-colors cursor-pointer shrink-0 self-start md:self-auto"
                >
                  <span className="truncate max-w-[240px]">
                    ID: {certificate.credentialId}
                  </span>
                  {copiedId ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default CertificateModal;
