import { useState } from "react";
import { Award, FileText, Image as ImageIcon } from "lucide-react";
import Section from "./Section.jsx";
import CertificateModal from "./CertificateModal.jsx";
import { certificates } from "../data/certificates.js";

export default function Certificates() {
  const [selected, setSelected] = useState(null);

  return (
    <Section
      id="certificates"
      title="Sertifikat"
      subtitle="Kumpulan sertifikat, pelatihan, dan penghargaan. Klik untuk melihat."
    >
      {certificates.length === 0 ? (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-700 bg-surface/50 py-16 text-center">
          <span className="mb-4 rounded-2xl bg-blue-500/10 p-4 text-blue-400">
            <Award size={32} />
          </span>
          <p className="font-medium text-slate-300">Sertifikat segera hadir</p>
          <p className="mt-1 text-sm text-slate-500">
            Aset sertifikat sedang disiapkan.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certificates.map((cert) => (
            <button
              key={cert.id}
              onClick={() => setSelected(cert)}
              className="group overflow-hidden rounded-2xl border border-slate-800 bg-surface text-left transition-all hover:-translate-y-1 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-base">
                {cert.thumbnail ? (
                  <img
                    src={cert.thumbnail}
                    alt={cert.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-slate-600">
                    <FileText size={40} />
                  </div>
                )}
                <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md bg-base/80 px-2 py-1 text-xs text-slate-300 backdrop-blur">
                  {cert.type === "image" ? (
                    <ImageIcon size={14} />
                  ) : (
                    <FileText size={14} />
                  )}
                  {cert.type.toUpperCase()}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-white group-hover:text-blue-400">
                  {cert.title}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {cert.issuer} · {cert.year}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}

      <CertificateModal cert={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
