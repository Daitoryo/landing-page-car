import heroCar from "../assets/gtr-hero.webp"
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section
      id="about"
      className="relative min-h-screen flex items-center justify-start text-left px-[5%] bg-cover bg-center"
      style={{ backgroundImage: `url('${heroCar}')` }}
    >
      {/* Overlay gradien: gelap di kiri, terang di kanan */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

      {/* Konten teks di kiri */}
      <div className="relative max-w-xl">
        <h1 className="font-serif text-3xl md:text-4xl font-semibold text-white leading-tight mb-4">
         GT-R
        </h1>
        <p className="font-serif text-sm sm:text-base text-neutral-200 leading-relaxed">
          The Nissan GT-R. Legendary sport car known
          worldwide by the nickname "Godzilla"
        </p>
           <Link
          to="/vehicles/gtr/"
          className="inline-block border border-neutral-300 text-neutral-100 px-6 py-2 mt-4 text-sm tracking-wide font-medium hover:bg-neutral-100 hover:text-neutral-900 transition-colors transition-all duration-300 hover:scale-110"
        >
          Explore
        </Link>
      </div>
    </section>
  );
}