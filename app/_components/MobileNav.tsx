"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function MobileNav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="hover:text-marvel-red text-white transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {/* Added top-20 (80px) and left-0 so it positions correctly directly under the header */}
      {isMenuOpen && (
        <div className="bg-marvel-black absolute top-20 left-0 w-full border-t border-white/10 md:hidden">
          <div className="space-y-2 px-4 pt-2 pb-6">
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="hover:border-marvel-red block border-l-4 border-transparent px-3 py-4 text-base font-bold tracking-widest text-white uppercase transition-all hover:bg-white/5"
            >
              Gallery
            </Link>
            <Link
              href="/"
              onClick={() => setIsMenuOpen(false)}
              className="hover:border-marvel-red block border-l-4 border-transparent px-3 py-4 text-base font-bold tracking-widest text-white uppercase transition-all hover:bg-white/5"
            >
              Collections
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
