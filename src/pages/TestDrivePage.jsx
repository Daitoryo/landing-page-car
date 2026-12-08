import { useState } from "react";
import carImage from "../assets/gtrs.jpg";

export default function DemoDrive() {

  const [form, setForm] = useState({
    location: "",
    date: "",
    firstName: "",
    lastName: "",
    email: "",
  });

 
  const [submitted, setSubmitted] = useState(false);


  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }


  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="bg-neutral-900 min-h-screen py-20 px-[5%]">
      <div className="max-w-xl mx-auto">
        {/* Judul */}
        <div className="mb-10">
          <p className="text-red-500 uppercase tracking-[0.3em] text-xs font-semibold mb-2">
            Demo Drive
          </p>
          <h1 className="font-serif text-3xl md:text-4xl font-bold italic text-white">
            Experience the GT-R
          </h1>
          <div className="w-16 h-1 bg-red-600 mt-4"></div>
        </div>

        {submitted ? (
          /* Tampilan sukses */
          <div className="bg-neutral-800 rounded-xl p-8 text-center">
            <p className="text-red-500 text-5xl mb-4">✓</p>
            <h2 className="text-xl font-bold text-white mb-2">
              Demo Drive Booked!
            </h2>
            <p className="text-neutral-400 text-sm">
              Thank you {form.firstName} {form.lastName}.
              <br />
              See you at {form.location} on {form.date}.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="bg-neutral-800 rounded-xl overflow-hidden"
          >
            {/* Gambar mobil */}
            <div
              className="h-56 bg-cover bg-center"
              style={{ backgroundImage: `url('${carImage}')` }}
            ></div>

            <div className="p-6 md:p-8 space-y-6">
              {/* Lokasi & Tanggal */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                    Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="Jakarta"
                    required
                    className="w-full bg-neutral-900 text-white px-4 py-3 rounded-lg border border-neutral-700 focus:border-red-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    className="w-full bg-neutral-900 text-white px-4 py-3 rounded-lg border border-neutral-700 focus:border-red-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Nama Depan & Belakang */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    required
                    className="w-full bg-neutral-900 text-white px-4 py-3 rounded-lg border border-neutral-700 focus:border-red-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    required
                    className="w-full bg-neutral-900 text-white px-4 py-3 rounded-lg border border-neutral-700 focus:border-red-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-neutral-900 text-white px-4 py-3 rounded-lg border border-neutral-700 focus:border-red-600 focus:outline-none"
                />
              </div>

              {/* Tombol submit */}
              <button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition-colors cursor-pointer"
              >
               Confirm Appointment
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}