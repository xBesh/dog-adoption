export default function About() {
  return (
    <section id="about" className="py-20 px-4 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-stone-900">Why Adopt With Us</h2>
        <p className="mt-3 text-stone-500 max-w-lg mx-auto">
          We&apos;re a non-profit rescue dedicated to finding loving homes for every dog in our care.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: "🏥",
            title: "Full Veterinary Care",
            desc: "Every dog is spayed/neutered, vaccinated, microchipped, and given a complete health check before adoption.",
          },
          {
            icon: "🏠",
            title: "Home Matching",
            desc: "We carefully match dogs to families based on lifestyle, living space, and experience to ensure a perfect fit.",
          },
          {
            icon: "💛",
            title: "Lifetime Support",
            desc: "Adoption is just the start. We offer free training resources, behavior support, and a 24/7 helpline.",
          },
        ].map((c) => (
          <div
            key={c.title}
            className="text-center p-8 rounded-2xl bg-white border border-amber-100 shadow-sm"
          >
            <div className="text-4xl mb-4">{c.icon}</div>
            <h3 className="text-lg font-bold text-stone-900 mb-2">{c.title}</h3>
            <p className="text-sm text-stone-500 leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
