import Link from "next/link";
import MobileNav from "./MobileNav";

function Header() {
  return (
    <header className="bg-marvel-black/90 border-marvel-red fixed top-0 z-50 w-full border-b-4 shadow-2xl backdrop-blur-md transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <div className="bg-marvel-red font-display transform px-2 py-1 text-2xl font-bold tracking-tighter text-white transition-transform duration-300 group-hover:scale-105">
              MARVEL
            </div>
            <span className="font-display text-xl font-medium tracking-widest text-white/80 transition-colors group-hover:text-white">
              STILLS
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden items-center space-x-8 md:flex">
            <Link
              href="/"
              className="hover:text-marvel-red text-sm font-bold tracking-widest text-white/70 uppercase transition-colors"
            >
              Gallery
            </Link>
            <Link
              href="/"
              className="hover:text-marvel-red text-sm font-bold tracking-widest text-white/70 uppercase transition-colors"
            >
              Collections
            </Link>
          </nav>

          <MobileNav />
        </div>
      </div>
    </header>
  );
}
export default Header;
