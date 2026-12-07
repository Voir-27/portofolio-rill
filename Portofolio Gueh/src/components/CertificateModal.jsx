import { useEffect } from "react";
import { ExternalLink, FileText, X } from "lucide-react";

export default function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={cert.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-800 bg-surface"
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-800 p-4">
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
              <FileText size={18} />
            </span>
            <div>
              <h3 className="font-semibold text-white">{cert.title}</h3>
              <p className="text-xs text-slate-400">
                {cert.issuer} · {cert.year}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={cert.file}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3 py-2 text-sm text-slate-200 transition-colors hover:border-blue-500 hover:text-blue-400"
            >
              <ExternalLink size={16} />
              <span className="hidden sm:inline">Tab baru</span>
            </a>
            <button
              onClick={onClose}
              aria-label="Tutup"
              className="rounded-lg p-2 text-slate-300 transition-colors hover:bg-slate-800"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-auto bg-base p-3">
          {cert.type === "image" ? (
            <img
              src={cert.file}
              alt={cert.title}
              className="mx-auto max-h-[70vh] rounded-lg object-contain"
            />
          ) : (
            <iframe
              src={cert.file}
              title={cert.title}
              className="h-[70vh] w-full rounded-lg bg-white"
            />
          )}
        </div>
      </div>
    </div>
  );
}
