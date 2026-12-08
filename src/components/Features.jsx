const FEATURES = [
  {
    label: "Engine",
    title: "VR38DETT Engine",
    desc: "3.8L twin-turbo V6, hand-assembled by Takumi masters. Over 565 horsepower.",
    image: "/images/gtrengine.jpg",
  },
  {
    label: "Drivetrain",
    title: "ATTESA E-TS AWD",
    desc: "Intelligent all-wheel drive that distributes torque for maximum traction in every turn.",
    image: "/images/awdatessa.jpg",
  },
  {
    label: "Transmission",
    title: "6-Speed DCT",
    desc: "Dual-clutch shifts in milliseconds without interrupting power delivery.",
    image: "/images/gtrdct.jpg",
  },
  {
    label: "Driving Modes",
    title: "Three Modes of Control",
    desc: "R-Mode for track attack, Special-Mode for winding roads, Normal-Mode for daily comfort.",
    image: "/images/drivemode.jpg",
  },
];

export default function Features() {
  return (
    <section id="feature" className="bg-neutral-900 py-20 px-[5%]">
      {/* Judul sejajar kiri dengan kartu */}
      <div className="max-w-6xl mx-auto mb-12">
        <h2 className="font-serif text-3xl md:text-4xl font-bold italic text-white tracking-tight">
          Specification
        </h2>
        <div className="w-16 h-1 bg-red-600 mt-4"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {FEATURES.map((item) => (
          <div
            key={item.title}
            className="bg-neutral-800 rounded-xl overflow-hidden flex flex-col h-[500px]"
          >
            {/* Gambar: 70% tinggi kotak */}
            <div
              className="flex-[7] bg-cover bg-center"
              style={{ backgroundImage: `url('${item.image}')` }}
            ></div>
            {/* Teks: 30% tinggi kotak */}
            <div className="flex-[3] p-5 overflow-hidden">
              <p className="text-red-500 uppercase tracking-[0.3em] text-[10px] font-semibold mb-1">
                {item.label}
              </p>
              <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}