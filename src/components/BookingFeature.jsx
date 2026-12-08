import { useState, useEffect } from "react";

const VARIANTS = [
  { id: "premium", name: "Premium", price: 2500000000 },
  { id: "skyline", name: "Skyline Edition", price: 2700000000 },
  { id: "tspec", name: "T-spec", price: 2900000000 },
  { id: "nismo", name: "NISMO", price: 4500000000 },
];

export default function BookingFeature() {
  const [name, setName] = useState("");
  const [variantId, setVariantId] = useState("premium");
  const [unit, setUnit] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  // 1. Muat data dari localStorage saat halaman pertama dibuka
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("gtr-booking"));
    if (saved) {
      setName(saved.name || "");
      setVariantId(saved.variantId || "premium");
      setUnit(saved.unit || 1);
    }
  }, []); // [] = hanya sekali

  // 2. Simpan otomatis setiap kali data berubah
  useEffect(() => {
    localStorage.setItem(
      "gtr-booking",
      JSON.stringify({ name, variantId, unit })
    );
  }, [name, variantId, unit]); // jalan saat salah satu berubah

  const variant = VARIANTS.find((v) => v.id === variantId);
  const total = variant.price * unit;

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setName("");
    setVariantId("premium");
    setUnit(1);
    setSubmitted(false);
  }

  return (
    <section id="booking" className="bg-neutral-900 py-20 px-[5%]">
      <div className="max-w-xl mx-auto">
        {/* Judul sejajar kiri dengan form */}
        <div className="mb-10">
          <p className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-2">
            Reservation
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-bold italic text-white">
            Book Your GT-R
          </h2>
          <div className="w-16 h-1 bg-red-600 mt-4"></div>
        </div>

        {submitted ? (
          /* Tampilan setelah submit */
          <div className="bg-neutral-800 rounded-xl p-8 text-center">
            <p className="text-red-500 text-5xl mb-4">✓</p>
            <h3 className="text-xl font-bold text-white mb-2">
              Booking Received!
            </h3>
            <p className="text-neutral-400 text-sm mb-6">
              Thank you {name || "Guest"}. We'll contact you soon.
            </p>
            <button
              onClick={handleReset}
              className="border border-neutral-600 text-neutral-200 px-6 py-2 rounded hover:bg-neutral-100 hover:text-neutral-900 transition-colors cursor-pointer"
            >
              Make Another Booking
            </button>
          </div>
        ) : (
          /* Form booking */
          <form
            onSubmit={handleSubmit}
            className="bg-neutral-800 rounded-xl p-6 md:p-8 space-y-6"
          >
            {/* Nama */}
            <div>
              <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                Your Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-neutral-900 text-white px-4 py-3 rounded-lg border border-neutral-700 focus:border-red-600 focus:outline-none"
                required
              />
            </div>

            {/* Varian */}
            <div>
              <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                Variant
              </label>
              <select
                value={variantId}
                onChange={(e) => setVariantId(e.target.value)}
                className="w-full bg-neutral-900 text-white px-4 py-3 rounded-lg border border-neutral-700 focus:border-red-600 focus:outline-none cursor-pointer"
              >
                {VARIANTS.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Quantity */}
            <div>
              <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                Quantity
              </label>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => setUnit(Math.max(1, unit - 1))}
                  className="w-10 h-10 bg-neutral-700 hover:bg-neutral-600 text-white rounded-lg font-bold text-xl cursor-pointer"
                >
                  −
                </button>
                <span className="text-2xl font-bold text-white min-w-[80px] text-center">
                  {unit}
                </span>
                <button
                  type="button"
                  onClick={() => setUnit(unit + 1)}
                  className="w-10 h-10 bg-red-600 hover:bg-red-700 text-white rounded-lg font-bold text-xl cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="pt-4 border-t border-neutral-700 flex justify-between items-baseline">
              <span className="text-neutral-400 text-sm">
                {variant.name} × {unit}
              </span>
              <span className="text-2xl font-bold text-red-500">
                Rp {total.toLocaleString("id-ID")}
              </span>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors cursor-pointer"
            >
              Confirm Booking
            </button>
          </form>
        )}
      </div>
    </section>
  );
}