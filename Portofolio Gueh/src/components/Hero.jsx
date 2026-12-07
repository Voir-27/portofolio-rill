import { ArrowDown, Mail } from "lucide-react";
import { profile } from "../data/profile.js";
import avatar from "/images/avatar.jpg";;
// Catatan: Ganti dengan import foto asli jika sudah ada di public/images/avatar.jpg
// import avatar from "../../../public/images/avatar.jpg";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-5 pt-24 sm:px-8"
    >
      <div
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"
        aria-hidden="true"
      />
      <div className="grid items-center gap-12 md:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-sm text-blue-300">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Portofolio
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg font-medium text-blue-400 sm:text-xl">
            {profile.role}
          </p>
          <p className="mt-6 max-w-xl text-slate-400">{profile.bio}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-500 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-600"
            >
              Lihat Proyek <ArrowDown size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-6 py-3 font-medium text-slate-200 transition-colors hover:border-blue-500 hover:text-blue-400"
            >
              Kontak Saya <Mail size={18} />
            </a>
          </div>
        </div>

        <div className="justify-self-center md:justify-self-end">
          <div className="relative h-52 w-52 overflow-hidden rounded-full ring-4 ring-blue-500/40 sm:h-64 sm:w-64">
            <img
              src={avatar}
              alt={`Foto ${profile.name}`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
