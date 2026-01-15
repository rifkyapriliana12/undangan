// Lokasi: src/sections/templates/exclusive/TemplateExclusiveV1.jsx
import React from 'react';

const TemplateExclusiveV1 = ({ data, themeColors, isInviteOpen, onOpen, onClose }) => {
  const { primary, background, text, accent } = themeColors || {};

  return (
    <div className="w-full h-full relative overflow-hidden font-serif" style={{ backgroundColor: background, color: text }}>
       
       {/* === BACKGROUND GLOBAL (Fixed) === */}
       <div className="absolute inset-0 z-0">
          <img src={data.fotoSampul} className="w-full h-full object-cover opacity-40" alt="bg" />
          <div className="absolute inset-0" style={{background: `linear-gradient(to top, ${background}, transparent)`}}></div>
       </div>

       {/* === LAYER ISI (BELAKANG) - Muncul setelah dibuka === */}
       <div className="absolute inset-0 z-10 w-full h-full overflow-y-auto scrollbar-hide pt-20 pb-10 px-6 text-center">
           <p className="text-xs uppercase tracking-[0.2em] mb-4" style={{color: primary}}>Assalamu'alaikum</p>
           <p className="text-xs leading-relaxed opacity-80 mb-8 font-sans">
              Dengan memohon rahmat dan ridho Allah SWT, kami mengundang Bapak/Ibu/Saudara/i dalam acara pernikahan kami:
           </p>

           {/* Foto Pasangan Bulat */}
           <div className="flex justify-center gap-4 mb-6">
              <img src={data.fotoPria} className="w-20 h-20 rounded-full border-2 p-1 object-cover" style={{borderColor: primary}} />
              <img src={data.fotoWanita} className="w-20 h-20 rounded-full border-2 p-1 object-cover" style={{borderColor: primary}} />
           </div>

           <h2 className="text-2xl font-bold mb-1">{data.pria}</h2>
           <span className="text-lg italic opacity-70">&</span>
           <h2 className="text-2xl font-bold mt-1 mb-8">{data.wanita}</h2>

           {/* Kotak Info */}
           <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8 backdrop-blur-sm">
              <p className="text-lg font-bold mb-1">{data.tanggal}</p>
              <p className="text-xs opacity-70 mb-4 font-sans">Pukul 09.00 WIB - Selesai</p>
              <hr className="border-white/10 mb-4"/>
              <p className="text-sm font-medium mb-4">{data.lokasi}</p>
              <a href={data.mapUrl} target="_blank" rel="noreferrer" 
                 className="inline-block px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest border transition hover:bg-white/10"
                 style={{borderColor: primary, color: primary}}>
                 Google Maps
              </a>
           </div>

           <button onClick={onClose} className="text-[10px] opacity-50 hover:opacity-100 uppercase tracking-widest border-b border-transparent hover:border-white transition">
             Tutup Undangan
           </button>
       </div>

       {/* === LAYER COVER (DEPAN) - Slide Up Animation === */}
       <div className={`absolute inset-0 z-20 flex flex-col transition-transform duration-1000 cubic-bezier(0.77, 0, 0.175, 1)`}
            style={{ 
              backgroundColor: background, 
              transform: isInviteOpen ? 'translateY(-100%)' : 'translateY(0)' 
            }}>
           
           {/* Background Khusus Cover */}
           <div className="absolute inset-0 z-0">
               <img src={data.fotoSampul} className="w-full h-full object-cover opacity-60" />
               <div className="absolute inset-0 bg-black/40"></div>
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/60"></div>
           </div>

           <div className="relative z-10 flex flex-col h-full items-center justify-between py-12 px-6 text-center">
               <div className="tracking-[0.4em] text-[10px] uppercase opacity-90">The Wedding Of</div>
               
               <div className="flex flex-col gap-2">
                   <h1 className="text-4xl font-bold drop-shadow-lg">{data.pria}</h1>
                   <div className="text-3xl italic font-serif" style={{color: primary}}>&</div>
                   <h1 className="text-4xl font-bold drop-shadow-lg">{data.wanita}</h1>
               </div>

               <div className="w-full">
                   <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-2xl shadow-2xl">
                       <p className="text-[10px] mb-2 font-sans opacity-80">Kepada Yth Bapak/Ibu/Saudara/i:</p>
                       <h3 className="font-bold text-lg mb-4">Tamu Undangan</h3>
                       <button onClick={onOpen} 
                               className="w-full py-3 rounded-xl font-bold text-xs uppercase tracking-[0.2em] shadow-lg transition hover:brightness-110 active:scale-95"
                               style={{background: `linear-gradient(to right, ${primary}, ${accent})`, color: background === '#ffffff' ? '#fff' : '#000'}}>
                           Buka Undangan
                       </button>
                   </div>
               </div>
           </div>
       </div>

    </div>
  );
};

export default TemplateExclusiveV1;