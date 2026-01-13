"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { FaXTwitter } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="w-full bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-700 sticky top-0 z-50">
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Image
              src="/icon.png"
              alt="PEPECARE Logo"
              width={40}
              height={40}
              className="w-8 h-8 md:w-10 md:h-10"
              priority
            />
            <span className="font-bungee text-lg md:text-xl text-black dark:text-zinc-50">
              PEPECARE
            </span>
          </Link>

          {/* Desktop Navigation - Social Icons */}
          <div className="hidden lg:flex items-center gap-4 md:gap-6">
            {/* Social Icons */}
            <div className="text-zinc-600 dark:text-zinc-400">
              <FaXTwitter className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div className="text-zinc-600 dark:text-zinc-400">
              <FaTelegram className="w-5 h-5 md:w-6 md:h-6" />
            </div>

            <Link 
              href="/chat"
              className="font-bungee text-sm md:text-base px-4 md:px-6 py-2 md:py-3 rounded-full bg-[#3B82F6] text-white hover:bg-[#2563EB] hover:scale-105 hover:shadow-lg hover:shadow-[#3B82F6]/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 dark:focus:ring-offset-zinc-900"
            >
              Try Now
            </Link>
          </div>

          {/* Hamburger Menu Button (Mobile & Tablet) */}
          <button
            onClick={toggleMenu}
            className="lg:hidden flex flex-col gap-1.5 p-2 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 rounded-lg"
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-black dark:bg-zinc-50 transition-all duration-300 ${
                isMenuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-black dark:bg-zinc-50 transition-all duration-300 ${
                isMenuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-0.5 bg-black dark:bg-zinc-50 transition-all duration-300 ${
                isMenuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>

        {/* Mobile & Tablet Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-4 py-4 border-t border-zinc-200 dark:border-zinc-700">
            {/* Social Icons - Mobile */}
            <div className="flex items-center gap-4 px-4">
              <div className="text-zinc-600 dark:text-zinc-400">
                <FaXTwitter className="w-6 h-6" />
              </div>
              <div className="text-zinc-600 dark:text-zinc-400">
                <FaTelegram className="w-6 h-6" />
              </div>
            </div>

            <Link
              href="/chat"
              onClick={closeMenu}
              className="font-bungee text-base px-6 py-3 rounded-full bg-[#3B82F6] text-white hover:bg-[#2563EB] hover:scale-105 hover:shadow-lg hover:shadow-[#3B82F6]/50 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:ring-offset-2 dark:focus:ring-offset-zinc-900 w-full mt-2 text-center block"
            >
              Try Now
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}