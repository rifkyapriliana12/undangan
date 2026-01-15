// Lokasi: src/sections/templates/premium/TemplatePremiumV1.jsx
import React from 'react';

const TemplatePremiumV1 = ({ data, themeColors, isInviteOpen, onOpen, onClose }) => {
  const { primary, background, text, accent } = themeColors || {};

  return (
    <div className="w-full h-full relative overflow-hidden font-serif bg-white text-gray-800" style={{ backgroundColor: background, color: text }}>
       
       {/* Hiasan Bunga (CSS Shape sederhana sebagai contoh) */}
       <div className="absolute top-[-50px] left-[-50px] w-40 h-40 rounded-full opacity-50 blur-xl" style={{backgroundColor: accent}}></div>
       <div className="absolute bottom-[-20px] right-[-20px] w-52 h-52 rounded-full opacity-40 blur-2xl" style={{backgroundColor: primary}}></div>

       {/* ISI */}
       <div className="absolute inset-0 z-10 overflow-y-auto pt-24 pb-10 px-6 flex flex-col items-center text-center">
            <div className="w-32 h-40 rounded-t-full rounded-b-lg overflow-hidden border-4 shadow-lg mb-6" style={{borderColor: primary}}>
                <img src={data.fotoPria} className="w-full h-full object-cover"/>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900" style={{color: text}}>{data.pria} & {data.wanita}</h1>
            <p className="text-sm mt-4 italic opacity-70">Kami mengundang Anda untuk merayakan cinta kami.</p>
            
            <div className="mt-8 p-6 bg-white/50 border border-gray-200 rounded-lg shadow-sm w-full">
                <p className="font-bold uppercase tracking-widest text-xs mb-2" style={{color: primary}}>Akad & Resepsi</p>
                <p className="text-xl font-bold">{data.tanggal}</p>
                <p className="text-sm mt-2">{data.lokasi}</p>
            </div>
            
            <button onClick={onClose} className="mt-10 text-xs underline opacity-50">Kembali ke Cover</button>
       </div>

       {/* COVER (SLIDE UP) */}
       <div className={`absolute inset-0 z-20 bg-white flex flex-col items-center justify-center text-center px-6 transition-all duration-700 ${isInviteOpen ? 'opacity-0 pointer-events-none scale-110' : 'opacity-100 scale-100'}`}
            style={{backgroundColor: background}}>
            
            <div className="border-2 p-1 rounded-full mb-6" style={{borderColor: primary}}>
                <div className="w-40 h-40 rounded-full overflow-hidden">
                    <img src={data.fotoSampul} className="w-full h-full object-cover" />
                </div>
            </div>

            <h1 className="text-4xl font-bold mb-2" style={{color: text}}>{data.pria}</h1>
            <span className="text-2xl text-gray-400">&</span>
            <h1 className="text-4xl font-bold mb-8" style={{color: text}}>{data.wanita}</h1>

            <button onClick={onOpen} className="px-8 py-3 rounded-full text-white text-xs font-bold uppercase tracking-widest shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
                style={{backgroundColor: primary}}>
                Buka Undangan
            </button>
       </div>
    </div>
  );
};

export default TemplatePremiumV1;