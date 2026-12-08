export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 py-12 px-[5%] flex flex-col md:flex-row justify-between items-start gap-8 border-t border-neutral-800">
      {/* Kiri: Logo */}
      <div className="flex-1 min-w-[250px]">
        <div className="font-serif text-2xl font-bold text-neutral-200 tracking-tight">
          GT-R 
        </div>
        <div className="w-12 h-1 bg-red-600 mt-1"></div>
      </div>

      {/* Middle Copyright Section */}
      <div className="flex-1 min-w-[250px] text-left md:text-center md:pt-2">
        <p className="text-sm text-neutral-400 leading-relaxed">
          © 2026 GT-R. All rights reserved.
        </p>
        <p className="text-xs text-neutral-600 mt-1">
          A tribute project. Not affiliated with Nissan Motor Co.
        </p>
      </div>

      {/* Right Section: Contact Adress */}
      <div className="flex-1 min-w-[250px] md:text-right">
        <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-3">
          Contact
        </h4>
        <ul className="space-y-1 text-sm text-neutral-400">
          <li>Email: hello@gtrexample.jp</li>
          <li>Phone: +81 455-235-523 </li>
          <li className="pt-2 text-neutral-600 text-xs leading-relaxed">
            Nissan Motor Co., Ltd.
            <br />
            1-1 Takashima 1-chome, Nishi-ku,
            <br />
            Yokohama, Kanagawa 220-8686, Japan
          </li>
        </ul>
      </div>
    </footer>
  );
}