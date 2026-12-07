import { GraduationCap, MapPin, Sparkles } from "lucide-react";
import Section from "./Section.jsx";
import { profile } from "../data/profile.js";

const cards = [
  {
    icon: GraduationCap,
    title: "Pendidikan",
    text: `${profile.major} — ${profile.university}`,
  },
  {
    icon: Sparkles,
    title: "Minat",
    text: "Pengembangan web, media pembelajaran digital, teknologi pendidikan.",
  },
  {
    icon: MapPin,
    title: "Lokasi",
    text: "Surabaya, Jawa Timur, Indonesia.",
  },
];

export default function About() {
  return (
    <Section id="about" title="Tentang Saya" subtitle={profile.bio}>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="rounded-2xl border border-slate-800 bg-surface p-6 transition-colors hover:border-blue-500/50 hover:bg-elevated"
          >
            <span className="mb-4 inline-flex rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <Icon size={22} />
            </span>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="mt-2 text-sm text-slate-400">{text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
