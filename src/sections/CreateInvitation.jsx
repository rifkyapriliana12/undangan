import React, { useState } from 'react';

// --- IKON ---
const Icons = {
  Check: () => <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>,
  ArrowRight: () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>,
  Back: () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>,
  Lock: () => <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
};

const CreateInvitation = ({ onBack, onSubmitOrder }) => {
  const [step, setStep] = useState(1);
  const [selectedPlan, setSelectedPlan] = useState('premium'); // Default Premium
  const [formData, setFormData] = useState({
    pria: '', wanita: '', tanggal: '', lokasi: '', musik: '', domain: ''
  });

  // DATA PAKET LENGKAP
  const plans = {
    basic: { 
      id: 'basic', name: "Basic", price: "Gratis", color: "gray", 
      desc: "Undangan teks simpel tanpa foto.",
      features: ["Desain Clean", "Tanpa Musik", "Tanpa Galeri"] 
    },
    premium: { 
      id: 'premium', name: "Premium", price: "Rp 99.000", color: "rose", 
      desc: "Tema floral, musik & foto bulat.",
      features: ["Desain Floral", "Musik Latar", "1 Foto Sampul", "Peta Link"] 
    },
    exclusive: { 
      id: 'exclusive', name: "Exclusive", price: "Rp 199.000", color: "amber", 
      desc: "Full screen foto, peta embed & animasi.",
      features: ["Desain Mewah", "Background Full", "Peta Embed", "Prioritas"] 
    }
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmitOrder({ ...formData, paket: selectedPlan });
  };

  const activeColor = plans[selectedPlan].color;

  return (
    <section className="min-h-screen bg-[#0b0f19] flex items-center justify-center p-4 font-sans relative overflow-hidden">
      
      {/* Background Glow Dinamis */}
      <div className={`absolute top-0 left-0 w-[800px] h-[800px] bg-${activeColor}-600/10 rounded-full blur-[150px] pointer-events-none transition-colors duration-1000`}></div>
      
      <div className="w-full max-w-6xl bg-[#111827]/80 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row relative z-10 min-h-[650px]">
        
        {/* === SIDEBAR KIRI (INFO) === */}
        <div className="w-full md:w-[35%] bg-black/40 p-8 flex flex-col border-b md:border-b-0 md:border-r border-white/5">
           <button onClick={onBack} className="self-start flex items-center gap-2 text-gray-400 hover:text-white text-sm mb-10 transition">
             <Icons.Back /> Kembali
           </button>
           
           <h2 className="text-3xl font-bold text-white mb-2">Studio Pembuatan</h2>
           <p className="text-gray-400 text-sm leading-relaxed mb-10">
             Buat undangan pernikahan digital impian Anda hanya dalam beberapa langkah mudah.
           </p>

           {/* Stepper */}
           <div className="space-y-0 relative">
              <div className="absolute left-[15px] top-4 bottom-4 w-[2px] bg-gray-800 -z-10"></div>
              
              <div className={`flex items-center gap-4 py-4 transition-all ${step >= 1 ? 'opacity-100' : 'opacity-50'}`}>
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 text-sm font-bold z-10 bg-[#111827] ${step >= 1 ? 'border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'border-gray-700 text-gray-500'}`}>1</div>
                 <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Langkah 1</p>
                    <p className="font-bold text-white">Pilih Paket</p>
                 </div>
              </div>

              <div className={`flex items-center gap-4 py-4 transition-all ${step >= 2 ? 'opacity-100' : 'opacity-50'}`}>
                 <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 text-sm font-bold z-10 bg-[#111827] ${step >= 2 ? 'border-white text-white shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'border-gray-700 text-gray-500'}`}>2</div>
                 <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">Langkah 2</p>
                    <p className="font-bold text-white">Isi Data & Fitur</p>
                 </div>
              </div>
           </div>

           {/* Ringkasan Harga */}
           <div className="mt-auto pt-8">
              <div className={`p-5 rounded-2xl border border-${activeColor}-500/20 bg-gradient-to-br from-${activeColor}-900/20 to-transparent`}>
                <div className="flex justify-between items-center">
                   <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Paket Terpilih</p>
                      <h3 className={`text-xl font-bold capitalize text-${activeColor}-400`}>{plans[selectedPlan].name}</h3>
                   </div>
                   <span className="text-white font-mono text-lg font-bold bg-white/10 px-3 py-1 rounded-lg border border-white/5">{plans[selectedPlan].price}</span>
                </div>
              </div>
           </div>
        </div>

        {/* === KONTEN KANAN (FORM WIZARD) === */}
        <div className="w-full md:w-[65%] p-8 relative flex flex-col bg-gradient-to-b from-white/5 to-transparent">
          
          {/* --- STEP 1: PILIH PAKET --- */}
          {step === 1 && (
            <div className="animate-fade-in flex flex-col h-full">
              <div className="mb-6">
                 <h3 className="text-2xl font-bold text-white mb-2">Pilih Kategori</h3>
                 <p className="text-sm text-gray-400">Sesuaikan dengan kebutuhan acara dan budget Anda.</p>
              </div>

              <div className="grid gap-4 flex-1 content-start overflow-y-auto pr-2 custom-scrollbar">
                {Object.values(plans).map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`relative flex items-center justify-between p-5 rounded-2xl border transition-all duration-300 group text-left
                      ${selectedPlan === plan.id 
                        ? `border-${plan.color}-500 bg-${plan.color}-500/10 shadow-[0_0_30px_rgba(0,0,0,0.2)] scale-[1.01]` 
                        : 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/10'
                      }
                    `}
                  >
                    <div>
                      <h4 className={`text-lg font-bold flex items-center gap-2 ${selectedPlan === plan.id ? 'text-white' : 'text-gray-300'}`}>
                        {plan.name}
                        {selectedPlan === plan.id && <span className={`text-[10px] bg-${plan.color}-500 text-white px-2 py-0.5 rounded-full`}>Aktif</span>}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1 mb-2">{plan.desc}</p>
                      <div className="flex gap-2 text-[10px] text-gray-500">
                         {plan.features.map((f, i) => <span key={i} className="bg-black/20 px-2 py-1 rounded border border-white/5">{f}</span>)}
                      </div>
                    </div>
                    <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors
                      ${selectedPlan === plan.id ? `bg-${plan.color}-500 border-${plan.color}-500 text-white` : 'border-gray-600 text-transparent'}
                    `}>
                      <Icons.Check />
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex justify-end pt-6 mt-auto border-t border-white/5">
                <button onClick={() => setStep(2)} className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  Lanjut Isi Data <Icons.ArrowRight />
                </button>
              </div>
            </div>
          )}

          {/* --- STEP 2: ISI DATA (DINAMIS) --- */}
          {step === 2 && (
            <form onSubmit={handleSubmit} className="animate-fade-in flex flex-col h-full">
              <div className="mb-6">
                 <h3 className="text-2xl font-bold text-white mb-2">Detail Pernikahan</h3>
                 <p className="text-sm text-gray-400">Masukkan informasi utama untuk undangan Anda.</p>
              </div>
              
              <div className="space-y-5 overflow-y-auto pr-2 custom-scrollbar flex-1 pb-4">
                
                {/* DATA UTAMA (SEMUA PAKET) */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1 font-bold">Mempelai Pria</label>
                    <input required name="pria" onChange={handleChange} placeholder="Nama Panggilan" className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:border-white focus:bg-black/60 transition outline-none" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1 font-bold">Mempelai Wanita</label>
                    <input required name="wanita" onChange={handleChange} placeholder="Nama Panggilan" className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:border-white focus:bg-black/60 transition outline-none" />
                  </div>
                </div>

                <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1 font-bold">Tanggal Acara</label>
                    <input type="date" required name="tanggal" onChange={handleChange} className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:border-white focus:bg-black/60 transition outline-none [color-scheme:dark]" />
                </div>

                <div className="space-y-1">
                    <label className="text-xs text-gray-400 ml-1 font-bold">Lokasi / Gedung</label>
                    <textarea required name="lokasi" rows="2" onChange={handleChange} placeholder="Alamat Lengkap..." className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:border-white focus:bg-black/60 transition outline-none resize-none" />
                </div>

                {/* --- INPUT DINAMIS BERDASARKAN PAKET --- */}
                <div className={`pt-4 border-t border-dashed border-white/10 mt-4`}>
                   <div className="flex justify-between items-center mb-4">
                      <p className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${selectedPlan === 'basic' ? 'text-gray-500' : `text-${activeColor}-400`}`}>
                        {selectedPlan === 'basic' ? <><Icons.Lock/> Fitur Multimedia Terkunci</> : `✨ Fitur ${plans[selectedPlan].name}`}
                      </p>
                      {selectedPlan === 'basic' && <button type="button" onClick={() => setStep(1)} className="text-[10px] text-blue-400 hover:underline">Upgrade Paket</button>}
                   </div>

                   {/* JIKA BASIC: Tampilkan Pesan Terkunci */}
                   {selectedPlan === 'basic' && (
                     <div className="p-4 bg-gray-800/50 border border-gray-700 rounded-xl text-center">
                        <p className="text-xs text-gray-500">Upgrade ke Premium untuk menambahkan Musik & Foto.</p>
                     </div>
                   )}

                   {/* JIKA PREMIUM/EXCLUSIVE: Tampilkan Input */}
                   {selectedPlan !== 'basic' && (
                     <div className="space-y-4 animate-fade-in-up">
                        <div className="space-y-1">
                           <label className="text-xs text-gray-400 ml-1">Link Musik (YouTube/Spotify)</label>
                           <input name="musik" onChange={handleChange} placeholder="https://..." className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white focus:border-white transition outline-none" />
                        </div>
                        {selectedPlan === 'exclusive' && (
                          <div className="space-y-1">
                             <label className="text-xs text-gray-400 ml-1">Request Domain (.com)</label>
                             <input name="domain" onChange={handleChange} placeholder="misal: rani-dimas.com" className="w-full bg-black/40 border border-amber-500/30 rounded-xl p-3 text-amber-100 placeholder-amber-500/30 focus:border-amber-500 transition outline-none" />
                          </div>
                        )}
                     </div>
                   )}
                </div>
              </div>

              <div className="flex justify-end gap-4 pt-6 border-t border-white/5 mt-auto">
                <button type="button" onClick={() => setStep(1)} className="text-gray-400 hover:text-white px-4 text-sm font-medium">Ubah Paket</button>
                <button type="submit" className={`px-8 py-3 rounded-full font-bold text-white shadow-lg transition flex items-center gap-2 transform active:scale-95
                   ${selectedPlan === 'basic' ? 'bg-gray-600 hover:bg-gray-500' : 
                     selectedPlan === 'premium' ? 'bg-rose-600 hover:bg-rose-500' : 'bg-gradient-to-r from-amber-600 to-amber-700 hover:brightness-110'}
                `}>
                  Buat Undangan <Icons.Check />
                </button>
              </div>
            </form>
          )}

        </div>
      </div>
    </section>
  );
};

export default CreateInvitation;