import React, { useState, useEffect } from 'react';

// Perhatikan penambahan { onNavigate } di dalam kurung
const Hero = ({ onNavigate }) => {
  
  // --- LOGIKA SLIDESHOW (TETAP ADA) ---
  const heroImages = [
    "/images/berdua.jpg",
    "/images/gang.jpg"
  ];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    // Ganti gambar setiap 5 detik (5000ms)
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        prevIndex === heroImages.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, []);
  // ------------------------------------

  return (
    <section id="home" className="relative h-screen flex items-center justify-center text-center text-white px-4 overflow-hidden">
      
      {/* Background Slideshow */}
      {heroImages.map((img, index) => (
        <div
          key={img}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            index === currentImageIndex ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url('${img}')` }}
        ></div>
      ))}

      {/* Overlay Gelap (Agar teks terbaca) */}
      <div className="absolute inset-0 bg-black/50 z-10"></div>

      {/* Konten Utama */}
      <div className="relative z-20 max-w-4xl mx-auto flex flex-col items-center">
        <p className="text-sm md:text-base uppercase tracking-widest mb-4 font-medium opacity-90">
          Undangan Digital Premium
        </p>
        
        <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6 drop-shadow-lg">
          Rayakan Momen<br />Spesial Anda
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl drop-shadow-md">
          Ciptakan undangan yang unik, elegan, dan ramah lingkungan hanya dalam hitungan menit.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          {/* TOMBOL UPDATE: Menggunakan onNavigate('create') */}
          <button 
            onClick={() => onNavigate('create')} 
            className="bg-red-500 hover:bg-red-600 text-white px-8 py-3 rounded-full font-medium transition duration-300 shadow-lg hover:shadow-red-500/50"
          >
            Mulai Buat Undangan
          </button>
          
          {/* TOMBOL UPDATE: Menggunakan onNavigate('demo') */}
          <button 
            onClick={() => onNavigate('demo')}
            className="bg-transparent border border-white hover:bg-white hover:text-black text-white px-8 py-3 rounded-full font-medium transition duration-300"
          >
            Lihat Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;