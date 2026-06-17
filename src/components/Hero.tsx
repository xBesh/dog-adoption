export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex flex-col items-center justify-center text-center px-4 py-24 md:py-36 bg-gradient-to-b from-amber-50 to-white"
    >
      <div className="max-w-3xl">
        <span className="inline-block mb-4 rounded-full bg-amber-100 px-4 py-1.5 text-sm font-medium text-amber-700">
          🐶 Find Your Perfect Companion
        </span>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-stone-900 leading-tight">
          Give a Dog Their{" "}
          <span className="text-amber-500">Forever Home</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-stone-600 max-w-xl mx-auto leading-relaxed">
          Every dog deserves a loving family. Browse our adoptable dogs, fill out a simple form,
          and bring home your new best friend today.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#dogs"
            className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-8 py-3.5 text-base font-semibold text-white hover:bg-amber-600 transition-all shadow-lg shadow-amber-200 hover:shadow-amber-300"
          >
            See Our Dogs
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </a>
          <a
            href="#adopt"
            className="inline-flex items-center gap-2 rounded-full border-2 border-amber-500 px-8 py-3.5 text-base font-semibold text-amber-600 hover:bg-amber-50 transition-colors"
          >
            Start Adoption
          </a>
        </div>
      </div>

      <div className="mt-16 grid grid-cols-3 gap-8 sm:gap-16 text-center">
        {[
          { n: "200+", label: "Dogs Adopted" },
          { n: "50+", label: "Available Now" },
          { n: "14", label: "Years of Care" },
        ].map((s) => (
          <div key={s.label}>
            <div className="text-3xl md:text-4xl font-extrabold text-amber-500">{s.n}</div>
            <div className="text-sm text-stone-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
