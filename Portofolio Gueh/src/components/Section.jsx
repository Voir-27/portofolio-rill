import { useScrollReveal } from "../hooks/useScrollReveal.js";

export default function Section({ id, title, subtitle, children }) {
  const ref = useScrollReveal();
  return (
    <section
      id={id}
      ref={ref}
      className="reveal relative mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24"
    >
      {title && (
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-white sm:text-3xl">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-2 max-w-2xl text-slate-400">{subtitle}</p>
          )}
          <span className="mt-4 block h-1 w-16 rounded-full bg-blue-500" />
        </div>
      )}
      {children}
    </section>
  );
}
