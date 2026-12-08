import { Link } from 'react-router-dom'

const VEHICLES = [
  // === Hakosuka & Kenmeri ===
  {
    id: "hakosuka",
    name: "Skyline 2000 GT-R (Hakosuka)",
    year: "1969 – 1972",
    price: "Rp 3.360.000.000",
    image: "/gtr-hakosuka.jpg",
    href: "/vehicles/hakosuka",
  },
  {
    id: "kenmeri",
    name: "Skyline 2000 GT-R (Kenmeri)",
    year: "1973",
    price: "Rp 2.820.000.000",
    image: "/gtr-kenmeri.jpg",
    href: "/vehicles/kenmeri",
  },

  // === R30 & R31 ===
  {
    id: "r30",
    name: "Skyline 2000 RS (R30)",
    year: "1981 – 1985",
    price: "Rp 275.000.000",
    image: "/gtr-r30.jpg",
    href: "/vehicles/r30",
  },
  {
    id: "r31",
    name: "Skyline GTS-R (R31)",
    year: "1987 – 1989",
    price: "Rp 400.000.000",
    image: "/gtr-r31.jpg",
    href: "/vehicles/r31",
  },

  // === R32 Family ===
  {
    id: "r32",
    name: "Skyline GT-R (R32)",
    year: "1989 – 1994",
    price: "Rp 816.000.000",
    image: "/gtr-r32.jpg",
    href: "/vehicles/r32",
  },
  {
    id: "r32-nismo",
    name: "Skyline GT-R Nismo (R32)",
    year: "1990",
    price: "Rp 1.600.000.000",
    image: "/gtr-r32-nismo.jpg",
    href: "/vehicles/r32-nismo",
  },
  {
    id: "r32-vspec2",
    name: "Skyline GT-R V-Spec II (R32)",
    year: "1994",
    price: "Rp 1.360.000.000",
    image: "/gtr-r32-vspec2.jpg",
    href: "/vehicles/r32-vspec2",
  },

  // === R33 Family ===
  {
    id: "r33",
    name: "Skyline GT-R (R33)",
    year: "1995 – 1998",
    price: "Rp 1.040.000.000",
    image: "/gtr-r33.jpg",
    href: "/vehicles/r33",
  },
  {
    id: "r33-vspec",
    name: "Skyline GT-R V-Spec (R33)",
    year: "1996",
    price: "Rp 1.200.000.000",
    image: "/gtr-r33-vspec.jpg",
    href: "/vehicles/r33-vspec",
  },
  {
    id: "r33-400r",
    name: "Skyline GT-R 400R (R33)",
    year: "1997",
    price: "Rp 4.800.000.000",
    image: "/gtr-r33-400r.jpg",
    href: "/vehicles/r33-400r",
  },

  // === R34 Family ===
  {
    id: "r34",
    name: "Skyline GT-R (R34)",
    year: "1999 – 2002",
    price: "Rp 1.920.000.000",
    image: "/gtr-r34.jpg",
    href: "/vehicles/r34",
  },
  {
    id: "r34-vspec2-nur",
    name: "Skyline GT-R V-Spec II Nür (R34)",
    year: "2002",
    price: "Rp 3.200.000.000",
    image: "/gtr-r34-vspec2-nur.jpg",
    href: "/vehicles/r34-vspec2-nur",
  },
  {
    id: "r34-z-tune",
    name: "Skyline GT-R Nismo Z-Tune (R34)",
    year: "2005",
    price: "Rp 8.000.000.000",
    image: "/gtr-r34-z-tune.jpg",
    href: "/vehicles/r34-z-tune",
  },

  // === R35 Family ===
  {
    id: "r35",
    name: "Nissan GT-R (R35)",
    year: "2007 – 2025",
    price: "Rp 1.920.000.000",
    image: "/gtr-r35.jpg",
    href: "/vehicles/r35",
  },
  {
    id: "r35-tspec",
    name: "Nissan GT-R T-Spec (R35)",
    year: "2021 – 2025",
    price: "Rp 2.300.000.000",
    image: "/gtr-r35-tspec.jpg",
    href: "/vehicles/r35-tspec",
  },
  {
    id: "r35-nismo",
    name: "Nissan GT-R Nismo (R35)",
    year: "2020 – 2025",
    price: "Rp 3.500.000.000",
    image: "/gtr-r35-nismo.jpg",
    href: "/vehicles/r35-nismo",
  },
];

export default function Vehicles() {
  return (
    <section id="vehicles" className="bg-neutral-900 py-20 px-[5%]">
      {/* Judul sejajar kiri */}
      <div className="max-w-6xl mx-auto mb-12">
        <p className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-2">
          The Heritage
        </p>
        <h2 className="font-serif text-3xl md:text-4xl font-bold italic text-white tracking-tight">
          Every Generation
        </h2>
        <p className="text-neutral-400 text-sm md:text-base leading-relaxed max-w-2xl mt-4">
          From the Hakosuka that started it all to the R35 that defined a new
          era — six decades of the GT-R legacy, one legendary bloodline.
        </p>
        <div className="w-16 h-1 bg-red-600 mt-4"></div>
      </div>

      {/* Grid Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {VEHICLES.map((car) => (
          <div
            key={car.id}
            className="bg-neutral-800 rounded-xl overflow-hidden flex flex-col"
          >
            {/* Gambar */}
            <div
              className="h-48 bg-cover bg-center"
              style={{ backgroundImage: `url('${car.image}')` }}
            ></div>

            {/* Info & Tombol */}
            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-base font-bold text-white mb-1 leading-snug">
                {car.name}
              </h3>
              <p className="text-neutral-500 text-xs mb-3">{car.year}</p>
              <p className="text-red-400 font-semibold text-sm mb-4 flex-1">
                {car.price}
              </p>
              <Link 
                to={car.href}
                className="inline-block text-center border border-neutral-600 text-neutral-200 text-xs px-4 py-2 rounded hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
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