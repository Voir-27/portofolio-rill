import { profile } from "../data/profile.js";

export default function Footer() {
  return (
    <footer className="border-t border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a
          href="#top"
          className="text-sm text-slate-400 transition-colors hover:text-blue-400"
        >
          Kembali ke atas
        </a>
      </div>
    </footer>
  );
}
