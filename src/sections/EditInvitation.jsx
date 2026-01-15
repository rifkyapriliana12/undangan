import React, { useState, useRef, useEffect } from 'react';
import { TEMPLATES, COLOR_PALETTES } from './templateDefinitions';

// Import semua variasi layout
import TemplateExclusiveV1 from './templates/exclusive/TemplateExclusiveV1';
import TemplateExclusiveV2 from './templates/exclusive/TemplateExclusiveV2';
import TemplatePremiumV1 from './templates/premium/TemplatePremiumV1'; // File baru nanti dibuat

// --- INPUT GROUP (HELPER) ---
const InputGroup = ({ label, name, value, onChange, type = "text", placeholder }) => (
    <div className="mb-4">
       <label className="text-[10px] text-gray-400 block mb-1 uppercase tracking-wider">{label}</label>
       {type === 'textarea' ? (
         <textarea name={name} value={value} onChange={onChange} rows="3" placeholder={placeholder}
            className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-amber-500/50 outline-none resize-none" />
       ) : (
         <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder}
            className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white focus:border-amber-500/50 outline-none" />
       )}
    </div>
);

const EditInvitation = ({ initialData, selectedPackage = 'exclusive', onBack }) => {
  const audioRef = useRef(null); // Referensi ke Audio Player
  const [activeTab, setActiveTab] = useState('data'); 
  const [isInviteOpen, setIsInviteOpen] = useState(false);

  // DATA LENGKAP
  const [inviteData, setInviteData] = useState({
    pria: "Rizky Pratama", 
    wanita: "Anisa Zahra", 
    tanggal: "Minggu, 11 Januari 2026", 
    lokasi: "Grand Ballroom Hotel Mulia, Jakarta",
    mapUrl: "https://goo.gl/maps/...", // Link google maps
    fotoPria: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80", 
    fotoWanita: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80", 
    fotoSampul: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    musicUrl: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", // Contoh URL Musik MP3
    ...initialData
  });

  // DESIGN CONFIG
  const defaultTpl = TEMPLATES[selectedPackage]?.[0] || TEMPLATES['exclusive'][0];
  const [designConfig, setDesignConfig] = useState({
    templateId: defaultTpl.id,
    componentName: defaultTpl.component,
    colorPalette: 'gold_dark',
  });

  const handleDataChange = (e) => setInviteData({ ...inviteData, [e.target.name]: e.target.value });
  
  const handleDesignChange = (tpl) => {
      setDesignConfig({ 
        templateId: tpl.id, 
        componentName: tpl.component, 
        colorPalette: tpl.overrideColor || designConfig.colorPalette // Jika tema punya warna khusus
      });
      setIsInviteOpen(false); // Reset cover
      if(audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
  };

  // --- LOGIKA BUKA UNDANGAN & MUSIK ---
  const handleOpenInvite = () => {
      setIsInviteOpen(true);
      // Play musik saat tombol diklik (Browser policy butuh interaksi user)
      if(audioRef.current) {
          audioRef.current.play().catch(e => console.log("Autoplay blocked:", e));
      }
  };

  const handleCloseInvite = () => {
      setIsInviteOpen(false);
      if(audioRef.current) {
          audioRef.current.pause();
          audioRef.current.currentTime = 0; // Reset musik ke awal
      }
  };

  // --- RENDERER DINAMIS ---
  const renderTemplate = () => {
    const palette = COLOR_PALETTES[designConfig.colorPalette] || COLOR_PALETTES['gold_dark'];
    const props = {
        data: inviteData,
        themeColors: palette,
        isInviteOpen,
        onOpen: handleOpenInvite,   // Oper fungsi buka
        onClose: handleCloseInvite  // Oper fungsi tutup
    };

    switch (designConfig.componentName) {
      case 'TemplateExclusiveV1': return <TemplateExclusiveV1 {...props} />;
      case 'TemplateExclusiveV2': return <TemplateExclusiveV2 {...props} />;
      case 'TemplatePremiumV1': return <TemplatePremiumV1 {...props} />;
      default: return <TemplateExclusiveV1 {...props} />;
    }
  };

  return (
    <section className="h-screen bg-[#0b0f19] text-white flex flex-col md:flex-row overflow-hidden font-sans">
      
      {/* Audio Element Hidden */}
      <audio ref={audioRef} src={inviteData.musicUrl} loop />

      {/* --- PANEL EDITOR (KIRI) --- */}
      <div className="w-full md:w-[400px] flex flex-col z-20 border-r border-white/10 bg-[#111827] shadow-2xl">
        <div className="p-5 border-b border-white/10 flex items-center gap-3 bg-black/20">
             <button onClick={onBack} className="p-2 hover:bg-white/10 rounded-full"><svg className="w-5 h-5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button>
             <div><h2 className="font-bold text-sm">Editor Studio</h2><p className="text-[10px] text-amber-500 uppercase">Paket {selectedPackage}</p></div>
        </div>

        {/* Tabs */}
        <div className="flex text-[10px] font-bold uppercase text-center cursor-pointer border-b border-white/10 bg-[#1f2937]">
            <div onClick={() => setActiveTab('data')} className={`flex-1 py-3 ${activeTab==='data'?'text-amber-500 border-b-2 border-amber-500':'text-gray-400'}`}>1. Data & Aset</div>
            <div onClick={() => setActiveTab('design')} className={`flex-1 py-3 ${activeTab==='design'?'text-amber-500 border-b-2 border-amber-500':'text-gray-400'}`}>2. Tema & Musik</div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
            {activeTab === 'data' ? (
                <div className="space-y-6 animate-fade-in">
                    <div><h3 className="text-xs font-bold text-amber-500 mb-3">Mempelai</h3>
                    <InputGroup label="Pria" name="pria" value={inviteData.pria} onChange={handleDataChange} />
                    <InputGroup label="Wanita" name="wanita" value={inviteData.wanita} onChange={handleDataChange} /></div>
                    
                    <div><h3 className="text-xs font-bold text-amber-500 mb-3">Acara</h3>
                    <InputGroup label="Tanggal" name="tanggal" value={inviteData.tanggal} onChange={handleDataChange} />
                    <InputGroup label="Lokasi" name="lokasi" type="textarea" value={inviteData.lokasi} onChange={handleDataChange} /></div>

                    <div><h3 className="text-xs font-bold text-amber-500 mb-3">Foto (URL)</h3>
                    <InputGroup label="Cover Utama" name="fotoSampul" value={inviteData.fotoSampul} onChange={handleDataChange} />
                    <div className="grid grid-cols-2 gap-2">
                        <InputGroup label="Foto Pria" name="fotoPria" value={inviteData.fotoPria} onChange={handleDataChange} />
                        <InputGroup label="Foto Wanita" name="fotoWanita" value={inviteData.fotoWanita} onChange={handleDataChange} />
                    </div></div>
                </div>
            ) : (
                <div className="space-y-8 animate-fade-in">
                    {/* Musik Input */}
                    <div>
                        <h3 className="text-xs font-bold text-amber-500 mb-3">Musik Latar</h3>
                        <InputGroup label="URL Audio (MP3)" name="musicUrl" value={inviteData.musicUrl} onChange={handleDataChange} placeholder="https://..." />
                        <p className="text-[10px] text-gray-500 italic mt-1">*Musik akan otomatis berputar saat undangan dibuka.</p>
                    </div>

                    {/* Template Picker */}
                    <div>
                        <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">Pilih Tampilan ({TEMPLATES[selectedPackage]?.length || 0})</h3>
                        <div className="grid grid-cols-2 gap-3">
                            {(TEMPLATES[selectedPackage] || []).map((tpl) => (
                                <div key={tpl.id} onClick={() => handleDesignChange(tpl)}
                                    className={`relative rounded-xl border-2 p-3 cursor-pointer transition hover:scale-[1.02] ${designConfig.templateId === tpl.id ? 'border-amber-500 bg-amber-500/10' : 'border-white/10 bg-[#1f2937]'}`}>
                                    <div className="h-16 w-full bg-gray-800 rounded mb-2 flex items-center justify-center text-[9px] text-gray-500">{tpl.name}</div>
                                    <p className="text-[10px] font-bold text-white leading-tight">{tpl.name}</p>
                                    <p className="text-[9px] text-gray-400 leading-tight mt-1 line-clamp-2">{tpl.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Color Picker */}
                    <div>
                         <h3 className="text-xs font-bold text-gray-400 uppercase mb-3">Ganti Nuansa Warna</h3>
                         <div className="flex flex-wrap gap-3">
                            {Object.entries(COLOR_PALETTES).map(([key, colors]) => (
                                <div key={key} onClick={() => setDesignConfig({...designConfig, colorPalette: key})}
                                     className={`w-8 h-8 rounded-full cursor-pointer border-2 shadow-sm ${designConfig.colorPalette === key ? 'border-white scale-110' : 'border-transparent'}`}
                                     style={{background: `linear-gradient(135deg, ${colors.primary} 50%, ${colors.background} 50%)`}} />
                            ))}
                         </div>
                    </div>
                </div>
            )}
        </div>
      </div>

      {/* --- PREVIEW HP (KANAN) --- */}
      <div className="flex-1 relative flex items-center justify-center bg-[#0b0f19] p-4">
         <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px'}}></div>
         <div className="relative z-10 w-[320px] h-[650px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl overflow-hidden ring-1 ring-white/20">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-24 bg-black rounded-b-xl z-50"></div>
            {renderTemplate()}
         </div>
      </div>
    </section>
  );
};

export default EditInvitation;