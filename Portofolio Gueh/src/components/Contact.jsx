import { Mail, MessageCircle } from "lucide-react";
import Section from "./Section.jsx";
import { profile } from "../data/profile.js";

export default function Contact() {
  const waLink = `https://wa.me/${profile.whatsappIntl}`;

  return (
    <Section
      id="contact"
      title="Kontak"
      subtitle="Terbuka untuk kolaborasi, diskusi, atau pertanyaan."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <a
          href={`mailto:${profile.email}`}
          className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-surface p-6 transition-all hover:-translate-y-1 hover:border-blue-500/50"
        >
          <span className="rounded-xl bg-blue-500/10 p-4 text-blue-400">
            <Mail size={24} />
          </span>
          <div>
            <p className="text-sm text-slate-400">Email</p>
            <p className="font-medium text-white group-hover:text-blue-400">
              {profile.email}
            </p>
          </div>
        </a>

        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-surface p-6 transition-all hover:-translate-y-1 hover:border-blue-500/50"
        >
          <span className="rounded-xl bg-blue-500/10 p-4 text-blue-400">
            <MessageCircle size={24} />
          </span>
          <div>
            <p className="text-sm text-slate-400">WhatsApp</p>
            <p className="font-medium text-white group-hover:text-blue-400">
              {profile.whatsapp}
            </p>
          </div>
        </a>
      </div>
    </Section>
  );
}
