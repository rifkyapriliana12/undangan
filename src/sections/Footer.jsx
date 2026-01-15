import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-2 font-bold text-xl">
          <div className="bg-red-500 w-8 h-8 flex items-center justify-center rounded text-white">
            U
          </div>
          <span>Undangan</span>
        </div>

        {/* Links */}
        <div className="flex gap-6 text-sm text-gray-400">
          <a href="#" className="hover:text-white transition">Tentang Kami</a>
          <a href="#" className="hover:text-white transition">Syarat & Ketentuan</a>
          <a href="#" className="hover:text-white transition">Privasi</a>
        </div>

        {/* Copyright */}
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} U Undangan. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;