import React from 'react';

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "Gratis",
      desc: "Cukup untuk acara syukuran kecil.",
      features: ["Masa aktif 3 hari", "Batas 50 tamu", "Tema Standar", "Tanpa Musik"],
      buttonText: "Coba Gratis",
      isPopular: false,
    },
    {
      name: "Premium",
      price: "Rp 99.000",
      desc: "Pilihan favorit calon pengantin.",
      features: ["Masa aktif selamanya", "Tamu Tanpa Batas", "Semua Pilihan Tema", "Musik Latar", "Fitur Kirim WhatsApp"],
      buttonText: "Pilih Premium",
      isPopular: true, // Ini yang akan kita highlight
    },
    {
      name: "Exclusive",
      price: "Rp 199.000",
      desc: "Fitur terlengkap & prioritas support.",
      features: ["Semua Fitur Premium", "Custom Domain (.com)", "Hapus Watermark", "Prioritas Support 24/7"],
      buttonText: "Hubungi Kami",
      isPopular: false,
    },
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Paket Harga Transparan</h2>
          <p className="text-gray-600">Tidak ada biaya tersembunyi. Pilih sesuai kebutuhan acara Anda.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl p-8 border transition-all duration-300 flex flex-col
                ${plan.isPopular 
                  ? "border-red-500 shadow-2xl scale-105 z-10 bg-white" 
                  : "border-gray-200 hover:border-red-300 hover:shadow-lg bg-gray-50"
                }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-red-500 text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide">
                  PALING LARIS
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800">{plan.name}</h3>
                <p className="text-gray-500 text-sm mt-2">{plan.desc}</p>
              </div>

              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
              </div>

              <ul className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-600 text-sm">
                    <svg className="w-5 h-5 text-green-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 rounded-xl font-bold transition duration-300
                ${plan.isPopular 
                  ? "bg-red-500 text-white hover:bg-red-600 shadow-lg shadow-red-500/30" 
                  : "bg-white text-gray-800 border-2 border-gray-200 hover:border-red-500 hover:text-red-500"
                }`}>
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;