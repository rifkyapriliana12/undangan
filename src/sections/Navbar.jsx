import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efek untuk mendeteksi scroll agar navbar berubah warna backgroundnya
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-black/90 py-3 shadow-lg" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center text-white">
        
        {/* LOGO */}
        <div className="flex items-center gap-2 font-bold text-xl cursor-pointer z-50">
          <div className="bg-red-500 w-8 h-8 flex items-center justify-center rounded text-white">
            U
          </div>
          <span>Undangan</span>
        </div>

        {/* MENU DESKTOP (Hilang di HP) */}
        <ul className="hidden md:flex gap-8 font-medium">
          <li><a href="#home" className="hover:text-red-400 transition">Rumah</a></li>
          <li><a href="#features" className="hover:text-red-400 transition">Fitur</a></li>
          <li><a href="#themes" className="hover:text-red-400 transition">Tema</a></li>
          <li><a href="#pricing" className="hover:text-red-400 transition">Harga</a></li>
        </ul>

        {/* ICON USER & TOMBOL HAMBURGER (HP) */}
        <div className="flex items-center gap-4 z-50">
          {/* User Icon */}
          <div className="cursor-pointer hover:text-red-400 transition">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>

          {/* Hamburger Menu Button (Hanya Muncul di HP) */}
          <button 
            className="md:hidden focus:outline-none" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              // Icon Silang (Close)
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              // Icon Garis Tiga (Hamburger)
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>

        {/* MENU MOBILE (Muncul saat tombol diklik) */}
        <div 
          className={`fixed inset-0 bg-black/95 flex flex-col items-center justify-center gap-8 text-2xl font-bold transition-transform duration-300 md:hidden ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <a href="#home" onClick={() => setIsOpen(false)} className="hover:text-red-500 transition">Rumah</a>
          <a href="#features" onClick={() => setIsOpen(false)} className="hover:text-red-500 transition">Fitur</a>
          <a href="#themes" onClick={() => setIsOpen(false)} className="hover:text-red-500 transition">Tema</a>
          <a href="#pricing" onClick={() => setIsOpen(false)} className="hover:text-red-500 transition">Harga</a>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;