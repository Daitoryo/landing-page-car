import { Link } from 'react-router-dom'

const CARS = [
  {
    name: "Premium",
    desc: "The purest expression of the R35 for everyday usability.",
    image: "/images/gtrjade.webp",
    href: "/vehicles/gtr/premium",
  },
  {
    name: "Skyline Edition",
    desc: "Adds refined interior materials, Bose audio, and touring comfort without sacrificing performance.",
    image: "/images/gtrblue.webp",
    href: "/vehicles/gtr/skyline-edition",
  },
  {
    name: "T-Spec",
    desc: "Track focused tuning with NISMO derived components, carbon ceramic brakes, and wider front  fenders.",
    image: "/images/gtrtspec.webp",
    href: "/vehicles/gtr/t-spec",
  },
  {
    name: "NISMO",
    desc: "The pinnacle, 600 hp, aggressive carbon fiber aero, and Nismo Tuned suspension.",
    image: "/images/gtrnismo.webp",
    href: "/vehicles/gtr/nismo",
  },
];

export default function Variants() {
  return (
    <section id="cars" className="bg-neutral-900 py-20 px-[5%]">
      {/* Judul sejajar kiri dengan kartu */}
      <div className="max-w-6xl mx-auto mb-12">
        <p className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-2">
          The Lineup
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold italic text-white tracking-tight">
          Our Cars
        </h2>
        <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-2xl mt-4">
          From the daily drivable Standard to the track ready NISMO, each tuned
          for a different kind of driver.
        </p>
        <div className="w-16 h-1 bg-red-600 mt-4"></div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {CARS.map((car) => (
          <div
            key={car.name}
            className="bg-neutral-800 rounded-xl overflow-hidden flex flex-col"
          >
            {/* Gambar */}
            <div
              className="h-48 bg-cover bg-center"
              style={{ backgroundImage: `url('${car.image}')` }}
            ></div>

            {/* Teks + Tombol */}
            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-lg font-bold text-white mb-2">{car.name}</h3>
              <p className="text-neutral-400 text-xs leading-relaxed mb-4 flex-1">
                {car.desc}
              </p>
              <Link
                to={car.href}
                className="inline-block text-center border border-neutral-600 text-neutral-200 text-sm px-4 py-2 rounded hover:bg-neutral-100 hover:text-neutral-900 transition-colors transition-all duration-300 hover:scale-105"
              >
                Explore
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}