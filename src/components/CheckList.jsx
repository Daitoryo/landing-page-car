import { useState, useEffect } from "react";

export default function BuildPlanner() {
  // 1. State untuk teks yang sedang diketik
  const [text, setText] = useState("");

  // 2. State untuk daftar modifikasi (awalnya kosong)
  const [items, setItems] = useState([]);

  // 3. useEffect PERTAMA: ambil data dari localStorage saat halaman dibuka
  //    Tanda [] artinya "hanya jalankan sekali"
  useEffect(() => {
    const saved = localStorage.getItem("gtr-build");
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  // 4. useEffect KEDUA: simpan data ke localStorage setiap kali items berubah
  //    Tanda [items] artinya "jalankan ulang jika items berubah"
  useEffect(() => {
    localStorage.setItem("gtr-build", JSON.stringify(items));
  }, [items]);

  // 5. Fungsi menambah item
  function addItem(e) {
    e.preventDefault(); // cegah halaman refresh saat submit
    if (text === "") return; // jangan tambah kalau input kosong

    setItems([...items, text]); // tambah teks baru ke akhir array
    setText(""); // kosongkan input
  }

  // 6. Fungsi menghapus item berdasarkan urutannya (index)
  function deleteItem(indexToDelete) {
    const newItems = items.filter((_, index) => index !== indexToDelete);
    setItems(newItems);
  }

  return (
    <section className="bg-neutral-900 py-20 px-[5%]">
      <div className="max-w-xl mx-auto">
        {/* Judul */}
        <h2 className="text-3xl font-bold text-white mb-6">
          Build Planner
        </h2>

        {/* Form input */}
        <form onSubmit={addItem} className="flex gap-2 mb-6">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Example: Ecu Reflash"
            className="flex-1 px-4 py-2 rounded-lg text-neutral-900"
          />
          <button
            type="submit"
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg cursor-pointer"
          >
            Add
          </button>
        </form>

        {/* Daftar item */}
        <ul className="space-y-2">
          {items.map((item, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-neutral-800 p-3 rounded-lg"
            >
              <span className="text-white">{item}</span>
              <button
                onClick={() => deleteItem(index)}
                className="text-red-400 hover:text-red-600 text-sm cursor-pointer"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}