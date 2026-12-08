import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-neutral-900/75 text-white px-4 sm:px-[5%] py-3 sm:py-4 flex justify-between items-center shadow-md border-b border-white/10">
      <Link 
      to ="/" 
      className="inline-block text-lg sm:text-xl md:text-2xl font-serif font-extrabold text-neutral-200 tracking-wider transition-all duration-300 hover:text-red-600 hover:scale-110">
        GT-R
      </Link>
      <nav>
        <ul className="flex gap-3 sm:gap-4 md:gap-6 text-sm sm:text-base">
          <li><Link to="/vehicles" className="inline-block text-white hover:text-red-600 font-medium transition-colors transition-all duration-300 hover:scale-110">Vehicles</Link></li>
          <li><Link to="/reservation" className="inline-block text-white hover:text-red-600 font-medium transition-colors transition-all duration-300 hover:scale-110">Reservation</Link></li>
          <li><Link to="/demo" className="inline-block text-white hover:text-red-600 font-medium transition-colors transtion-all duration-300 hover:scale-110">Demo Drive</Link></li>
        </ul>
      </nav>
    </header>
  );
}