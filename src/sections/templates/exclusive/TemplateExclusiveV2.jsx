// Lokasi: src/sections/templates/exclusive/TemplateExclusiveV2.jsx
import React from 'react';

const TemplateExclusiveV2 = ({ data, themeColors }) => {
  const { primary, background, text } = themeColors || {};

  return (
    <div className="w-full h-full relative overflow-hidden rounded-[2.8rem] font-sans flex flex-col" 
         style={{ backgroundColor: background, color: text }}>
       
       {/* Layout V2: Foto di Atas */}
       <div className="h-1/2 w-full relative">
          {data.fotoSampul ? (
            <img src={data.fotoSampul} className="w-full h-full object-cover" alt="Cover" />
          ) : (
            <div className="w-full h-full bg-gray-700 animate-pulse"></div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
       </div>

       <div className="h-1/2 w-full p-8 flex flex-col items-start justify-center -mt-10 relative z-10">
           <h1 className="text-4xl font-black leading-none mb-1" style={{ color: primary }}>{data.pria || "Pria"}</h1>
           <h1 className="text-4xl font-black leading-none mb-4" style={{ color: text }}>{data.wanita || "Wanita"}</h1>
           
           <div className="h-1 w-20 mb-6" style={{ backgroundColor: primary }}></div>
           
           <p className="text-sm opacity-70">{data.tanggal}</p>
           <p className="text-xs opacity-50 uppercase tracking-widest mt-1">{data.lokasi}</p>
       </div>
    </div>
  );
};

export default TemplateExclusiveV2;