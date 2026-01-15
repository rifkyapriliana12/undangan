import React, { useState, useEffect } from 'react';

const DemoInvitation = ({ onBack }) => {
  const [activeDemo, setActiveDemo] = useState('premium');
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  useEffect(() => {
    setIsInviteOpen(false);
  }, [activeDemo]);

  const demoContent = {
    basic: {
      label: "Basic",
      price: "Gratis",
      desc: "Cocok untuk acara syukuran sederhana.",
      bgClass: "bg-gray-50",
      textClass: "text-gray-800",
      accent: "bg-gray-800",
      font: "font-sans",
      bgImage: "", 
      reviews: [
        { name: "Sari & Budi", text: "Pas banget buat budget mepet. Simpel tapi infonya jelas. Makasih U Undangan!", stars: 4 },
        { name: "Adi", text: "Desainnya bersih, loadnya cepet. Mantap.", stars: 5 }
      ]
    },
    premium: {
      label: "Premium",
      price: "Rp 99.000",
      desc: "Pilihan favorit dengan bunga & musik.",
      bgClass: "bg-rose-50",
      textClass: "text-rose-950",
      accent: "bg-rose-500",
      font: "font-serif",
      bgImage: "https://images.unsplash.com/photo-1490750967868-58cb75069ed6?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      reviews: [
        { name: "Rani & Dimas", text: "Temanya cantik banget! Tamu-tamu pada muji desain bunganya. Suka fiturnya!", stars: 5 },
        { name: "Fika", text: "Musik latarnya bikin suasana jadi romantis. Suka banget!", stars: 5 }
      ]
    },
    exclusive: {
      label: "Exclusive",
      price: "Rp 199.000",
      desc: "Kesan mewah dengan animasi gold.",
      bgClass: "bg-slate-900",
      textClass: "text-amber-50",
      accent: "bg-gradient-to-r from-amber-400 to-amber-600",
      font: "font-serif",
      bgImage: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
      reviews: [
        { name: "Citra & Reza", text: "Worth it banget! Undangan kelihatan mahal dan eksklusif. Pelayanan juga cepet.", stars: 5 },
        { name: "Vina Wedding Org", text: "Selalu saranin klien pake paket ini karena fiturnya paling lengkap & bebas watermark.", stars: 5 }
      ]
    }
  };

  const renderPhoneContent = () => {
    const theme = demoContent[activeDemo];
    
    return (
      <div className={`h-full w-full relative overflow-hidden ${theme.bgClass}`}>
        
        {/* =========================================
            LAYER 1: ISI UNDANGAN (MUNCUL SETELAH DIBUKA)
            Struktur: Intro -> Pasangan -> Acara -> TESTIMONI (Paling Bawah)
           ========================================= */}
        <div className={`absolute inset-0 z-0 flex flex-col pt-20 overflow-y-auto scrollbar-hide transition-opacity duration-1000 ${isInviteOpen ? 'opacity-100' : 'opacity-0'}`}>
          
          {/* 1. Header Isi Undangan */}
          <div className="px-6 text-center mb-8 animate-fade-in-up delay-300">
            <p className={`text-xs italic mb-2 ${theme.textClass} opacity-60`}>"Dan Kami menciptakan kamu berpasang-pasangan."</p>
            <h2 className={`text-3xl ${theme.font} ${theme.textClass} font-bold mt-4`}>Rizky & Anisa</h2>
            <p className={`text-xs mt-2 ${theme.textClass}`}>Putra Bpk. Ahmad & Putri Bpk. Salim</p>
          </div>

          {/* 2. Detail Acara (Contoh Undangan) */}
          <div className="px-4 mb-8 animate-fade-in-up delay-500">
             <div className={`p-4 rounded-xl border border-dashed ${activeDemo === 'exclusive' ? 'border-amber-500/30 bg-white/5' : 'border-current/20 bg-white/40'}`}>
                <div className="text-center mb-4">
                  <h3 className={`font-bold ${theme.textClass}`}>AKAD NIKAH</h3>
                  <p className={`text-sm ${theme.textClass}`}>08:00 WIB - Selesai</p>
                </div>
                <div className="text-center">
                  <h3 className={`font-bold ${theme.textClass}`}>RESEPSI</h3>
                  <p className={`text-sm ${theme.textClass}`}>11:00 WIB - Selesai</p>
                </div>
                <div className={`mt-4 pt-4 border-t ${activeDemo === 'exclusive' ? 'border-amber-500/20' : 'border-gray-300'} text-center`}>
                  <p className={`text-xs font-bold ${theme.textClass}`}>Grand Hotel Ballroom</p>
                  <p className={`text-[10px] ${theme.textClass}`}>Jl. Kebahagiaan No. 1</p>
                </div>
             </div>
          </div>

          {/* 3. Divider Pemisah */}
          <div className="flex items-center justify-center gap-2 px-8 mb-8 opacity-50">
            <div className={`h-[1px] w-full ${theme.bgClass === 'bg-slate-900' ? 'bg-white' : 'bg-black'}`}></div>
            <span className="text-[10px]">Review</span>
            <div className={`h-[1px] w-full ${theme.bgClass === 'bg-slate-900' ? 'bg-white' : 'bg-black'}`}></div>
          </div>

          {/* 4. SECTION TESTIMONI (DI BAGIAN BAWAH) */}
          <div className="px-4 mb-10 pb-10">
            <h3 className={`font-bold mb-4 text-center ${theme.textClass} text-sm flex items-center justify-center gap-2`}>
               Apa Kata Mereka yang Pakai Paket Ini?
            </h3>
            
            <div className="flex flex-col gap-3">
              {theme.reviews.map((review, idx) => (
                <div key={idx} className={`p-3 rounded-xl text-xs relative ${activeDemo === 'exclusive' ? 'bg-gradient-to-r from-gray-800 to-black border border-amber-500/20 text-gray-200' : 'bg-white border border-gray-100 text-gray-600'} shadow-sm`}>
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-bold">{review.name}</span>
                    <div className="flex text-yellow-400 text-[8px]">
                      {[...Array(review.stars)].map((_, i) => <span key={i}>★</span>)}
                    </div>
                  </div>
                  <p className="italic leading-relaxed opacity-90">"{review.text}"</p>
                </div>
              ))}
            </div>
            
            {/* Tombol Reset */}
            <button 
              onClick={() => setIsInviteOpen(false)}
              className={`mt-8 w-full text-xs py-3 rounded-full border border-current opacity-50 hover:opacity-100 transition ${theme.textClass}`}
            >
              Tutup Kembali
            </button>
          </div>

        </div>


        {/* =========================================
            LAYER 2: COVER DEPAN (YANG AKAN DIGESER)
           ========================================= */}
        <div className={`absolute inset-0 z-10 flex flex-col transition-transform duration-1000 ease-in-out ${theme.bgClass} ${isInviteOpen ? '-translate-y-full' : 'translate-y-0'}`}>
          
          {/* Background Image Cover */}
          {theme.bgImage && (
            <div className="absolute inset-0 z-0">
               <img src={theme.bgImage} className={`w-full h-full object-cover ${activeDemo === 'exclusive' ? 'opacity-40' : 'opacity-60'}`} alt="bg" />
               <div className={`absolute inset-0 bg-gradient-to-t ${activeDemo === 'exclusive' ? 'from-slate-900 via-transparent' : 'from-white/80 via-white/40'}`}></div>
            </div>
          )}

          {/* Konten Cover */}
          <div className="relative z-10 flex flex-col items-center justify-center h-full p-6 text-center">
            
            <p className={`text-[10px] tracking-[0.4em] uppercase mb-4 opacity-80 ${theme.textClass}`}>The Wedding Of</p>
            
            <h1 className={`text-4xl md:text-5xl mb-2 ${theme.font} ${theme.textClass} drop-shadow-sm`}>
              Rizky <span className="text-2xl font-light">&</span> Anisa
            </h1>

            <div className={`h-[1px] w-20 mb-4 opacity-50 ${activeDemo === 'exclusive' ? 'bg-amber-500' : 'bg-current'}`}></div>

            <p className={`text-xs font-medium mb-8 ${theme.textClass} opacity-90`}>
              Minggu, 28 Oktober 2026
            </p>
            
            {/* Card Penerima Tamu */}
            <div className={`w-full p-5 rounded-2xl backdrop-blur-md shadow-xl border border-white/20 transform transition hover:scale-105 duration-500
              ${activeDemo === 'exclusive' ? 'bg-black/40' : 'bg-white/60'}
            `}>
              <p className={`text-[10px] mb-2 ${theme.textClass} opacity-70`}>Kepada Yth Bapak/Ibu:</p>
              <h3 className={`text-lg font-bold mb-4 ${theme.textClass}`}>Tamu Undangan</h3>
              
              {/* TOMBOL BUKA UNDANGAN */}
              <button 
                onClick={() => setIsInviteOpen(true)}
                className={`px-6 py-2 rounded-full text-xs font-bold text-white shadow-lg transition-transform active:scale-95 ${theme.accent} animate-pulse`}
              >
                Buka Undangan
              </button>
            </div>
            
            <p className={`mt-8 text-[10px] opacity-60 ${theme.textClass}`}>
               Klik tombol di atas untuk melihat isi & ulasan
            </p>

          </div>
        </div>

      </div>
    );
  };

  return (
    <section className="min-h-screen py-10 flex flex-col items-center justify-center relative px-4 overflow-hidden bg-[#0f172a]">
      
      {/* Background Gradient Ambient */}
      <div className={`absolute top-0 left-0 w-full h-full transition-colors duration-1000 opacity-30 pointer-events-none
        ${activeDemo === 'basic' ? 'bg-gradient-to-br from-gray-700 via-gray-900 to-black' : ''}
        ${activeDemo === 'premium' ? 'bg-gradient-to-br from-rose-900 via-slate-900 to-black' : ''}
        ${activeDemo === 'exclusive' ? 'bg-gradient-to-br from-amber-900 via-slate-900 to-black' : ''}
      `}></div>

      {/* Tombol Kembali */}
      <button 
        onClick={onBack} 
        className="absolute top-8 left-8 text-white/50 hover:text-white flex items-center gap-2 transition z-50 group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">←</span> Kembali
      </button>

      <div className="container max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 h-full z-10">
        
        {/* PANEL KIRI: Menu Seleksi */}
        <div className="flex flex-col gap-5 w-full md:w-1/3">
          <div className="mb-4">
            <h2 className="text-3xl font-bold text-white mb-2">Pilih Style Undangan</h2>
            <p className="text-gray-400 text-sm">Sesuaikan dengan tema dan budget acara Anda.</p>
          </div>
          
          {Object.keys(demoContent).map((key) => (
            <button 
              key={key}
              onClick={() => setActiveDemo(key)}
              className={`relative p-5 rounded-2xl border text-left transition-all duration-300 group overflow-hidden
                ${activeDemo === key 
                  ? 'bg-white/10 border-white/40 shadow-[0_0_30px_rgba(255,255,255,0.1)]' 
                  : 'bg-transparent border-white/5 hover:bg-white/5 hover:border-white/10'
                }
              `}
            >
              <div className={`absolute left-0 top-0 bottom-0 w-1 transition-all duration-300
                ${activeDemo === key ? (key === 'exclusive' ? 'bg-amber-500' : key === 'premium' ? 'bg-rose-500' : 'bg-gray-200') : 'bg-transparent'}
              `}></div>

              <div className="flex justify-between items-start mb-1 pl-3">
                <h3 className={`text-lg font-bold capitalize ${activeDemo === key ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                  {demoContent[key].label}
                </h3>
                <span className={`text-xs font-mono py-1 px-2 rounded bg-black/30 text-gray-300`}>
                  {demoContent[key].price}
                </span>
              </div>
              <p className="text-xs text-gray-500 pl-3">{demoContent[key].desc}</p>
            </button>
          ))}
        </div>

        {/* PANEL KANAN: Mockup HP */}
        <div className="relative w-full md:w-auto flex justify-center items-center perspective-1000">
            
            <div className="absolute -top-6 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] px-3 py-1 rounded-full tracking-widest uppercase font-bold shadow-lg z-40">
              Live Preview
            </div>

            <div className="w-[300px] h-[600px] md:w-[340px] md:h-[680px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl relative overflow-hidden ring-1 ring-white/10 z-30 transition-transform duration-500 hover:scale-[1.01]">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-6 w-24 bg-black rounded-b-xl z-30"></div>
              
              {/* RENDER KONTEN HP */}
              {renderPhoneContent()}

            </div>
            
            <div className={`absolute -inset-10 blur-[80px] -z-10 transition-all duration-1000 opacity-60
               ${activeDemo === 'basic' ? 'bg-gray-500' : ''}
               ${activeDemo === 'premium' ? 'bg-rose-600' : ''}
               ${activeDemo === 'exclusive' ? 'bg-amber-600' : ''}
            `}></div>
        </div>

      </div>
    </section>
  );
};

export default DemoInvitation;