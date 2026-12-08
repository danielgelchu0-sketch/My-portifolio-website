import { useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  Calendar,
  Check,
  Copy,
  ExternalLink,
  FileDown,
  Maximize2,
  ShieldCheck,
} from "lucide-react";
import SectionHeading from "../ui/SectionHeading";
import Badge from "../ui/Badge";
import CertificateModal from "../ui/CertificateModal";
import { certificates } from "../../data/certificates";

function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyId = async (cert) => {
    try {
      await navigator.clipboard.writeText(cert.credentialId);
      setCopiedId(cert.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback: open verification URL if clipboard is unavailable
      window.open(cert.verifyUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <>
      <section
        id="certificates"
        className="py-20 bg-heritage-50/75 border-y border-heritage-200/80 relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-architectural-grid opacity-55 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <SectionHeading
              eyebrow="Verified Credentials"
              title="Certifications &amp; Completed Programs"
              subtitle="Static, independently verifiable certifications showcasing foundational programming and responsive frontend craftsmanship."
            />

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white border border-heritage-200 shadow-xs self-start lg:self-auto mb-6 lg:mb-10">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-xs font-semibold text-slate-700">
                {certificates.length} Official Credentials &bull; Click any certificate to inspect
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {certificates.map((cert, idx) => {
              const isNavyAccent = cert.accent === "navy";
              return (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col justify-between bg-white rounded-3xl border border-slate-200/90 shadow-card hover:shadow-elevated hover:border-gold/70 overflow-hidden transition-all duration-300"
                >
                  <div>
                    {/* Framed Certificate Gallery Preview */}
                    <div
                      className={`relative p-4 sm:p-5 border-b border-slate-200/80 ${
                        isNavyAccent
                          ? "bg-gradient-to-br from-navy via-navy-light to-slate-900"
                          : "bg-gradient-to-br from-burgundy-dark via-navy to-navy-light"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/12 text-gold-light border border-white/15 backdrop-blur-xs">
                          <Award className="w-3.5 h-3.5 text-gold" />
                          <span>{cert.issuer}</span>
                        </span>

                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-200 border border-emerald-400/30">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                          <span>Verified</span>
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        aria-label={`Inspect ${cert.title} certificate`}
                        className="relative block w-full rounded-2xl bg-white p-1.5 sm:p-2 shadow-xl border border-gold/30 overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-gold focus-visible:outline-offset-2"
                      >
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-slate-50">
                          <picture className="block w-full h-full">
                            {cert.imageWebp && (
                              <source srcSet={cert.imageWebp} type="image/webp" />
                            )}
                            <img
                              src={cert.image}
                              alt={`${cert.title} certificate issued by ${cert.issuer}`}
                              loading="lazy"
                              decoding="async"
                              className="block w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                            />
                          </picture>

                          <div className="
                            absolute inset-0 bg-navy-dark/0 group-hover:bg-navy-dark/30
                            flex items-center justify-center transition-colors duration-300
                          ">
                            <span className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/95 text-navy text-xs font-bold shadow-lg border border-heritage-200">
                              <Maximize2 className="w-3.5 h-3.5 text-burgundy" />
                              <span>Inspect Full Certificate</span>
                            </span>
                          </div>
                        </div>
                      </button>
                    </div>

                    {/* Certificate Details */}
                    <div className="p-6 sm:p-7 space-y-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-mono text-slate-500 mb-2">
                          <span className="inline-flex items-center gap-1.5 text-burgundy font-semibold">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Issued {cert.issueDate}</span>
                          </span>
                          <span>&bull;</span>
                          <span>{cert.effort}</span>
                        </div>

                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-serif leading-snug">
                          {cert.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-500 mt-1">
                          {cert.issuerSubtitle}
                        </p>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed">
                        {cert.summary}
                      </p>

                      {/* Skills Covered */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {cert.skills.map((skill) => (
                          <Badge key={skill} variant="comfortable">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Credential ID & Actions Footer */}
                  <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-slate-100 space-y-3.5 bg-slate-50/50">
                    <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-slate-200/90">
                      <div className="min-w-0">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 block">
                          Credential ID
                        </span>
                        <span className="text-xs font-mono text-slate-800 truncate block">
                          {cert.credentialId}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyId(cert)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer shrink-0"
                        aria-label={`Copy credential ID for ${cert.title}`}
                      >
                        {copiedId === cert.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedCert(cert)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-navy hover:bg-navy-light text-white text-xs font-semibold shadow-xs transition-all cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5 text-gold" />
                        <span>Preview</span>
                      </button>

                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-burgundy hover:bg-burgundy-light text-white text-xs font-semibold shadow-xs transition-all"
                      >
                        <span>Verify Credential</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>

                      <a
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white hover:bg-heritage-50 text-heritage-800 border border-heritage-200 text-xs font-semibold transition-colors ml-auto"
                      >
                        <FileDown className="w-3.5 h-3.5 text-burgundy" />
                        <span>PDF</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </>
  );
}

export default Certificates;
