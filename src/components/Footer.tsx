export default function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-12 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2 text-lg font-bold text-white">
          🐾 Pawfect Home
        </div>
        <div className="flex items-center gap-6 text-sm">
          <a href="#hero" className="hover:text-amber-400 transition-colors">Home</a>
          <a href="#dogs" className="hover:text-amber-400 transition-colors">Dogs</a>
          <a href="#adopt" className="hover:text-amber-400 transition-colors">Adopt</a>
          <a href="#about" className="hover:text-amber-400 transition-colors">About</a>
        </div>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} Pawfect Home. Every dog deserves love. 🐶
        </p>
      </div>
    </footer>
  );
}
